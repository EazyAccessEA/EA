// Shop-check sign-up: one email address, subscribed to our Klaviyo list with consent recorded.
// Klaviyo then sends the welcome series (the shop check first). Gates as the contact form:
// A Turnstile, B validation, C honest success, D rate limit, E no storage or logging of the address,
// G the Klaviyo key stays on the server and consent is only ever recorded for the address that submitted.
import { turnstileCheck, OUR_FAULT, alert, reply, readForm, recipientKey } from "./contact.js";

export const KLAVIYO_URL = "https://a.klaviyo.com/api/profile-subscription-bulk-create-jobs";
export const KLAVIYO_REVISION = "2026-10-15"; // checked against developers.klaviyo.com on 1 Dec 2026
const MAX = 4000;
const EMAIL_RE = /^[^\s@<>"',;]{1,64}@[^\s@<>"',;]{1,190}\.[a-z]{2,24}$/i;

export async function handleSubscribe(request, env, fetchFn = fetch, ctx) {
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: { allow: "POST" } });
  if (Number(request.headers.get("content-length") || 0) > MAX) return reply(request, 400, { ok: false, errors: { form: "That form is too long." } }, "subscribe");

  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const { success: underLimit } = await env.CONTACT_RL.limit({ key: ip });
  if (!underLimit) return reply(request, 429, { ok: false, errors: { form: "Too many tries. Please wait a minute." } }, "subscribe");

  const form = await readForm(request, MAX);
  if (typeof form === "string") return reply(request, 400, { ok: false, errors: { form: "We couldn't read that form." } }, "subscribe");

  const spam = await turnstileCheck(form.get("cf-turnstile-response"), ip, env, new URL(request.url).hostname, fetchFn);
  if (spam) {
    if (OUR_FAULT.test(spam)) alert(env, ctx, fetchFn, `spam check broken (${spam})`, "sign-up"); else console.error("subscribe:", spam);
    return reply(request, 403, { ok: false, errors: { form: "Spam check failed. Please try again." } }, "subscribe");
  }

  const email = String(form.get("email") ?? "").replace(/\s+/g, "").toLowerCase();
  if (email.length > 254 || !EMAIL_RE.test(email)) return reply(request, 400, { ok: false, errors: { email: "Please check your email address." } }, "subscribe");

  // Anyone can type any address, so consent is only real once the owner confirms it: the Klaviyo list must use
  // double opt-in (we never send historical_import, which would skip it). One try per address a minute, so the
  // form can't be used to flood someone with confirmation emails.
  const { success: recipientOk } = await env.AUTOREPLY_RL.limit({ key: `signup:${recipientKey(email)}` });
  if (!recipientOk) return reply(request, 429, { ok: false, errors: { form: "Too many tries. Please wait a minute." } }, "subscribe");

  if (!env.KLAVIYO_API_KEY || !env.KLAVIYO_LIST_ID) {
    alert(env, ctx, fetchFn, "sign-up not configured (KLAVIYO_API_KEY or KLAVIYO_LIST_ID missing)", "sign-up");
    return reply(request, 502, { ok: false, errors: { form: "Sign-up isn't working right now. Please try again later." } }, "subscribe");
  }
  try {
    const r = await fetchFn(KLAVIYO_URL, {
      method: "POST",
      headers: {
        authorization: `Klaviyo-API-Key ${env.KLAVIYO_API_KEY}`,
        revision: KLAVIYO_REVISION,
        accept: "application/vnd.api+json",
        "content-type": "application/vnd.api+json",
      },
      body: JSON.stringify({
        data: {
          type: "profile-subscription-bulk-create-job",
          attributes: {
            custom_source: "eazyaccess.org shop check sign-up",
            profiles: { data: [{ type: "profile", attributes: { email, subscriptions: { email: { marketing: { consent: "SUBSCRIBED" } } } } }] },
          },
          relationships: { list: { data: { type: "list", id: env.KLAVIYO_LIST_ID } } },
        },
      }),
    });
    if (!r.ok) throw Object.assign(new Error("klaviyo failed"), { code: `HTTP_${r.status}` });
  } catch (e) {
    alert(env, ctx, fetchFn, `sign-up failed (${e?.code || "network"})`, "sign-up"); // code only, never the address (gate E)
    return reply(request, 502, { ok: false, errors: { form: "That didn't go through. Please try again." } }, "subscribe");
  }
  try { env.ENQUIRIES?.writeDataPoint({ indexes: ["signup"], blobs: ["/services/shop-audit", "", "signup"], doubles: [1] }); } catch {}
  return reply(request, 200, { ok: true }, "subscribe");
}
