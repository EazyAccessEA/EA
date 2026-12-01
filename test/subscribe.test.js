import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { handleSubscribe, KLAVIYO_URL, KLAVIYO_REVISION } from "../src/subscribe.js";

// Fake network: Turnstile answers `ok`; Klaviyo records each request and answers `status`.
function setup({ ok = true, status = 202, limitOk = true, recipientOk = true, key = "pk_test", list = "LIST1", alertUrl } = {}) {
  const calls = [];
  const e = { TURNSTILE_SECRET: "s", KLAVIYO_API_KEY: key, KLAVIYO_LIST_ID: list, ALERT_URL: alertUrl, CONTACT_RL: { limit: async () => ({ success: limitOk }) }, AUTOREPLY_RL: { limit: async () => ({ success: recipientOk }) } };
  const net = async (url, init) => {
    calls.push({ url, init });
    if (url === KLAVIYO_URL) return new Response(null, { status });
    if (url === alertUrl) return new Response("ok");
    return Response.json({ success: ok, hostname: "eazyaccess.org" });
  };
  return { e, net, calls, klaviyo: () => calls.filter((c) => c.url === KLAVIYO_URL) };
}
function post(fields = {}, { json = true } = {}) {
  const f = new FormData();
  for (const [k, v] of Object.entries({ email: "Owner@Example.co.uk", "cf-turnstile-response": "tok", ...fields })) if (v !== undefined) f.append(k, v);
  return new Request("https://eazyaccess.org/api/subscribe", { method: "POST", body: f, headers: { accept: json ? "application/json" : "text/html", "cf-connecting-ip": "1.2.3.4" } });
}

test("sign-up happy path: one Klaviyo subscribe call with consent, our list and the current revision", async () => {
  const s = setup();
  const r = await handleSubscribe(post(), s.e, s.net);
  assert.equal(r.status, 200);
  const [k] = s.klaviyo();
  assert.equal(k.init.headers.authorization, "Klaviyo-API-Key pk_test");
  assert.equal(k.init.headers.revision, KLAVIYO_REVISION);
  const body = JSON.parse(k.init.body);
  assert.equal(body.data.relationships.list.data.id, "LIST1");
  const p = body.data.attributes.profiles.data;
  assert.equal(p.length, 1);
  assert.equal(p[0].attributes.email, "owner@example.co.uk");
  assert.equal(p[0].attributes.subscriptions.email.marketing.consent, "SUBSCRIBED");
  assert.ok(!("historical_import" in body.data.attributes)); // never skip the list's own opt-in rules
});

test("gate A: failed spam check -> 403, Klaviyo never called", async () => {
  const s = setup({ ok: false });
  assert.equal((await handleSubscribe(post(), s.e, s.net)).status, 403);
  assert.equal(s.klaviyo().length, 0);
});

test("gate B: bad email -> 400, Klaviyo never called", async () => {
  for (const email of ["", "nope", "a@b", "x".repeat(250) + "@example.com"]) {
    const s = setup();
    assert.equal((await handleSubscribe(post({ email }), s.e, s.net)).status, 400, email.slice(0, 20));
    assert.equal(s.klaviyo().length, 0);
  }
});

test("gate C: Klaviyo error or missing key -> 502, never a fake 200", async () => {
  for (const opts of [{ status: 400 }, { status: 500 }, { key: "" }, { list: "" }]) {
    const s = setup(opts);
    assert.equal((await handleSubscribe(post(), s.e, s.net)).status, 502, JSON.stringify(opts));
  }
});

test("gate D: over the rate limit -> 429, Klaviyo never called", async () => {
  const s = setup({ limitOk: false });
  assert.equal((await handleSubscribe(post(), s.e, s.net)).status, 429);
  assert.equal(s.klaviyo().length, 0);
});

test("gate D: one address over its per-recipient limit -> 429, Klaviyo never called (no confirmation-email flooding)", async () => {
  const s = setup({ recipientOk: false });
  assert.equal((await handleSubscribe(post(), s.e, s.net)).status, 429);
  assert.equal(s.klaviyo().length, 0);
});

test("gate E: a failed sign-up alerts with a code only, never the address; nothing is logged", async () => {
  const s = setup({ status: 500, alertUrl: "https://ntfy.example/alerts" });
  await handleSubscribe(post(), s.e, s.net);
  const a = s.calls.find((c) => c.url === "https://ntfy.example/alerts");
  assert.ok(a);
  assert.doesNotMatch(a.init.body, /example\.co\.uk|owner/i);
  const src = readFileSync(new URL("../src/subscribe.js", import.meta.url), "utf8");
  assert.doesNotMatch(src, /console\.(log|error)\([^)]*email/);
});

test("gate G: the Klaviyo key never appears in any page sent to browsers", () => {
  const files = ["public/main.js", "pages/services/shop-audit.html"].map((f) => { try { return readFileSync(f, "utf8"); } catch { return ""; } });
  for (const f of files) assert.doesNotMatch(f, /KLAVIYO_API_KEY|pk_[a-z0-9]{10,}/i);
});

test("no-JS sign-up returns to the audit page with a flag", async () => {
  const s = setup();
  const r = await handleSubscribe(post({}, { json: false }), s.e, s.net);
  assert.equal(r.status, 303);
  assert.match(r.headers.get("location"), /\/services\/shop-audit\?signup=sent#form$/);
});
