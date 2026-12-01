import { test } from "node:test";
import assert from "node:assert/strict";
import { handleContact, INBOX, RESEND_URL, shopHost } from "../src/contact.js";

// Same fake network as worker.test.js: Turnstile answers `ok`; Resend records what it was asked to send.
let current;
function env({ limitOk = true, sendFails = false, autoReplyFails = false, recipientOk = true } = {}) {
  const sent = [];
  let calls = 0;
  current = {
    sent,
    TURNSTILE_SECRET: "test-secret",
    RESEND_API_KEY: "re_test",
    CONTACT_RL: { limit: async () => ({ success: limitOk }) },
    AUTOREPLY_RL: { limit: async () => ({ success: recipientOk }) },
    _send(body) {
      calls++;
      if ((sendFails && calls === 1) || (autoReplyFails && calls === 2)) return new Response("fail", { status: 500 });
      sent.push(body);
      return Response.json({ id: "m" + calls });
    },
  };
  return current;
}
const net = (ok) => async (url, init) =>
  url === RESEND_URL ? current._send(JSON.parse(init.body)) : Response.json({ success: ok, hostname: "eazyaccess.org" });
function post(fields, { json = true } = {}) {
  const f = new FormData();
  const base = { kind: "audit", shop: "https://www.Corner-Bakery.co.uk/products/loaf?ref=x", email: "owner@example.co.uk", "cf-turnstile-response": "tok" };
  for (const [k, v] of Object.entries({ ...base, ...fields })) if (v !== undefined) f.append(k, v);
  return new Request("https://eazyaccess.org/api/contact", { method: "POST", body: f, headers: { accept: json ? "application/json" : "text/html", "cf-connecting-ip": "1.2.3.4" } });
}

test("audit happy path: request reaches the inbox with the shop and reply-to, then a branded auto-reply", async () => {
  const e = env();
  const r = await handleContact(post({}), e, net(true));
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, confirmed: true });
  assert.equal(e.sent.length, 2);
  assert.equal(e.sent[0].to, INBOX);
  assert.equal(e.sent[0].reply_to, "owner@example.co.uk");
  assert.equal(e.sent[0].subject, "Audit request: corner-bakery.co.uk");
  assert.match(e.sent[0].text, /Shop: https:\/\/corner-bakery\.co\.uk\n/);
  assert.match(e.sent[0].text, /pagespeed\.web\.dev\/analysis\?url=https%3A%2F%2Fcorner-bakery\.co\.uk/);
  assert.equal(e.sent[1].to, "owner@example.co.uk");
  assert.equal(e.sent[1].subject, "We've got your audit request");
  assert.match(e.sent[1].html, /wordmark-email\.png/);
  assert.match(e.sent[1].text, /EAZY ACCESS LTD/);
  assert.doesNotMatch(e.sent[1].text + e.sent[1].html, /working day/i); // no reply-time promise (withdrawn 23 Nov 2026)
});

test("gate F: the audit auto-reply is fixed text and never echoes the shop address", async () => {
  const e = env();
  await handleContact(post({ shop: "evil-spam-offer.com" }), e, net(true));
  assert.equal(e.sent.length, 2);
  assert.doesNotMatch(e.sent[1].text + e.sent[1].html + e.sent[1].subject, /evil-spam-offer/);
});

test("gate B: shop address reduced to a bare host; anything else is refused with nothing sent", () => {
  assert.equal(shopHost("HTTPS://WWW.Shop.co.uk/a?b#c"), "shop.co.uk");
  assert.equal(shopHost("  shop.example.com  "), "shop.example.com");
  for (const bad of ["", "shop", "javascript:alert(1)", "<script>.co.uk", "a b.com", "shop.co.uk\r\nBcc: x@y.com", "-shop.com", "x".repeat(260) + ".com"]) {
    assert.equal(shopHost(bad), null, JSON.stringify(bad).slice(0, 40));
  }
});

test("gate B: bad shop or email -> 400 with field errors, nothing sent", async () => {
  for (const fields of [{ shop: "yourshop" }, { shop: undefined }, { email: "not-an-email" }]) {
    const e = env();
    const r = await handleContact(post(fields), e, net(true));
    assert.equal(r.status, 400, JSON.stringify(fields));
    const j = await r.json();
    assert.ok(j.errors.shop || j.errors.email);
    assert.equal(e.sent.length, 0);
  }
});

test("gate A: failed spam check -> 403, nothing sent", async () => {
  const e = env();
  const r = await handleContact(post({}), e, net(false));
  assert.equal(r.status, 403);
  assert.equal(e.sent.length, 0);
});

test("gate C: inbox send failure -> 502, never 200; auto-reply failure -> 200 but not confirmed", async () => {
  let e = env({ sendFails: true });
  assert.equal((await handleContact(post({}), e, net(true))).status, 502);
  e = env({ autoReplyFails: true });
  const r = await handleContact(post({}), e, net(true));
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, confirmed: false });
});

test("gate D: over the rate limit -> 429, nothing sent", async () => {
  const e = env({ limitOk: false });
  assert.equal((await handleContact(post({}), e, net(true))).status, 429);
  assert.equal(e.sent.length, 0);
});

test("no-JS audit form returns to the audit page's form, not the contact page", async () => {
  const r = await handleContact(post({}, { json: false }), env(), net(true));
  assert.equal(r.status, 303);
  assert.equal(new URL(r.headers.get("location")).pathname + new URL(r.headers.get("location")).search, "/services/shop-audit?audit=sent");
  const bad = await handleContact(post({ shop: "nope" }, { json: false }), env(), net(true));
  assert.match(bad.headers.get("location"), /\/services\/shop-audit\?audit=invalid#form$/);
});
