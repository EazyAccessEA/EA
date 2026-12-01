// eazyaccess.org — static page plus one contact endpoint.
// Gates (PLAN.md): A Turnstile, B validation, C honest success, D rate limit, E no storage.
import { COMPANY, esc, layout, heading, para, row, table, quote, link } from "./email.js";

export const INBOX = "info@eazyaccess.org";
export const MAX_BODY = 20000;
export const FROM = { email: "enquiries@eazyaccess.org", name: "eazy/access" };
export const NEEDS = ["new-site", "redesign", "shop", "fix-or-speed", "not-sure"];
export const BUDGETS = ["under-3k", "3-8k", "8-20k", "20k-plus", "not-sure"];
export const TIMELINES = ["asap", "1-3-months", "3-6-months", "flexible"];

const EMAIL_RE = /^[^\s@<>"',;]{1,64}@[^\s@<>"',;]{1,190}\.[a-z]{2,24}$/i;
const oneLine = (s) => String(s ?? "").replace(/[\r\n\t]+/g, " ").trim();

export function validate(f) {
  const name = oneLine(f.get("name"));
  const email = oneLine(f.get("email")).toLowerCase();
  const message = String(f.get("message") ?? "").replace(/\r\n?/g, "\n").trim();
  const need = String(f.get("need") ?? "");
  const budget = String(f.get("budget") ?? "not-sure");
  const timeline = String(f.get("timeline") ?? "flexible");
  const errors = {};
  if (name.length < 1 || name.length > 100) errors.name = "Please give your name.";
  if (email.length > 254 || !EMAIL_RE.test(email)) errors.email = "Please check your email address.";
  if (message.length < 10 || message.length > 5000) errors.message = "A sentence or two about the project, please (up to 5,000 characters).";
  if (!NEEDS.includes(need)) errors.need = "Please pick what you need.";
  if (!BUDGETS.includes(budget)) errors.budget = "Please pick a budget.";
  if (!TIMELINES.includes(timeline)) errors.timeline = "Please pick a timeline.";
  return { ok: Object.keys(errors).length === 0, errors, data: { name, email, message, need, budget, timeline } };
}

// Free shop audit (kind=audit): a shop's web address and an email, nothing else.
// The address is reduced to a bare host, so nothing but a domain ever reaches our inbox or a link.
const HOST_RE = /^(?=.{4,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/;
export function shopHost(raw) {
  let s = oneLine(raw).toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "");
  s = s.split(/[/?#]/)[0];
  return HOST_RE.test(s) ? s : null;
}
export function validateAudit(f) {
  const email = oneLine(f.get("email")).toLowerCase();
  const host = shopHost(f.get("shop"));
  const errors = {};
  if (!host) errors.shop = "Enter the full address, like yourshop.co.uk";
  if (email.length > 254 || !EMAIL_RE.test(email)) errors.email = "Please check your email address.";
  return { ok: Object.keys(errors).length === 0, errors, data: { host, email } };
}

export const SITE = "https://eazyaccess.org"; // emails always link here, whichever host served the form
const HOSTS = ["eazyaccess.org", "www.eazyaccess.org"];

// Returns null when the spam check passes, otherwise a short reason code (logged, never shown).
// Codes that mean "our side is broken" rather than "a bot" trigger an alert.
export async function turnstileCheck(token, ip, env, host, fetchFn) {
  if (!env.TURNSTILE_SECRET) return "no-secret";
  if (!token) return "no-token";
  const body = new FormData();
  body.append("secret", env.TURNSTILE_SECRET);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  try {
    const r = await fetchFn("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const j = await r.json();
    if (j.success !== true) return `rejected:${(j["error-codes"] || []).join(",")}`;
    // The token must come from this site's form, not from our site key used elsewhere (local dev uses test keys).
    if (!env.TURNSTILE_SITEKEY && ![...HOSTS, host].includes(j.hostname)) return `wrong-host:${j.hostname}`;
    return null;
  } catch {
    return "siteverify-unreachable";
  }
}
export const OUR_FAULT = /^(no-secret|siteverify-unreachable|rejected:.*(invalid-input-secret|missing-input-secret|internal-error))/;

// A broken form is invisible otherwise: log the code and, if ALERT_URL is set (an ntfy/Telegram URL), ping it.
// Codes only. Never the enquiry's content (gate E).
export function alert(env, ctx, fetchFn, code, form = "contact form") {
  console.error("contact:", code);
  if (!env.ALERT_URL) return;
  const p = fetchFn(env.ALERT_URL, { method: "POST", body: `eazyaccess.org ${form}: ${code}` }).catch(() => {});
  ctx?.waitUntil?.(p);
}

// One person, one auto-reply bucket: "name+tag@" and Gmail's dotted variants share a key.
export function recipientKey(email) {
  let [user, domain] = email.toLowerCase().split("@");
  user = user.split("+")[0];
  if (domain === "gmail.com" || domain === "googlemail.com") { user = user.replace(/\./g, ""); domain = "gmail.com"; }
  return `to:${user}@${domain}`;
}

// Resend HTTP API (free tier). Mail stays on Google Workspace; Resend only signs as eazyaccess.org.
export const RESEND_URL = "https://api.resend.com/emails";
export async function sendMail(env, fetchFn, msg) {
  if (!env.RESEND_API_KEY) throw Object.assign(new Error("no api key"), { code: "NO_KEY" });
  const r = await fetchFn(RESEND_URL, {
    method: "POST",
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ from: `${FROM.name} <${FROM.email}>`, ...msg }),
  });
  if (!r.ok) throw Object.assign(new Error("resend failed"), { code: `HTTP_${r.status}` });
}

// Analytics Engine: one point per delivered enquiry. The form's page, its utm_source and the need chip only:
// nothing the visitor typed, no IP (gate E).
function countEnquiry(request, env, need) {
  let path = "", source = "";
  try { const u = new URL(request.headers.get("referer")); path = u.pathname; source = (u.searchParams.get("utm_source") || "").slice(0, 40); } catch {}
  try { env.ENQUIRIES?.writeDataPoint({ indexes: ["enquiry"], blobs: [path, source, need], doubles: [1] }); } catch {}
}

// No-JS fallback pages: each form posts back to the page it lives on, with a status flag.
const BACK = { contact: "/contact?contact=", audit: "/services/shop-audit?audit=", subscribe: "/services/shop-audit?signup=" };
export function reply(request, status, payload, kind = "contact") {
  const wantsJson = (request.headers.get("accept") || "").includes("application/json");
  if (wantsJson) return Response.json(payload, { status });
  const flag = status === 200 ? "sent" : status === 429 ? "slow" : status === 400 ? "invalid" : "failed";
  return Response.redirect(new URL(`${BACK[kind] || BACK.contact}${flag}${kind === "contact" ? "" : "#form"}`, request.url).toString(), 303);
}

// Reads a form with a hard byte cap: Content-Length can be absent or wrong (chunked uploads).
// Returns the FormData, or "big" / "bad".
export async function readForm(request, max) {
  try {
    const reader = request.body?.getReader();
    const chunks = [];
    let total = 0;
    while (reader) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > max) { await reader.cancel(); return "big"; }
      chunks.push(value);
    }
    return await new Response(new Blob(chunks), { headers: { "content-type": request.headers.get("content-type") || "" } }).formData();
  } catch {
    return "bad";
  }
}

export async function handleContact(request, env, fetchFn = fetch, ctx) {
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405, headers: { allow: "POST" } });
  const len = Number(request.headers.get("content-length") || 0);
  if (len > MAX_BODY) return reply(request, 400, { ok: false, errors: { form: "Message too long." } });

  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const { success: underLimit } = await env.CONTACT_RL.limit({ key: ip });
  if (!underLimit) return reply(request, 429, { ok: false, errors: { form: "Too many messages. Please wait a minute or email us directly." } });

  const form = await readForm(request, MAX_BODY);
  if (form === "big") return reply(request, 400, { ok: false, errors: { form: "Message too long." } });
  if (form === "bad") return reply(request, 400, { ok: false, errors: { form: "We couldn't read that form." } });
  const kind = form.get("kind") === "audit" ? "audit" : "contact";

  const spam = await turnstileCheck(form.get("cf-turnstile-response"), ip, env, new URL(request.url).hostname, fetchFn);
  if (spam) {
    if (OUR_FAULT.test(spam)) alert(env, ctx, fetchFn, `spam check broken (${spam})`); else console.error("contact:", spam);
    return reply(request, 403, { ok: false, errors: { form: "Spam check failed. Please try again or email us directly." } }, kind);
  }

  if (kind === "audit") return handleAudit(request, env, fetchFn, ctx, form);

  const v = validate(form);
  if (!v.ok) return reply(request, 400, { ok: false, errors: v.errors });
  const d = v.data;

  const NEED_LABEL = { "new-site": "A new website", redesign: "A redesign", shop: "An online shop", "fix-or-speed": "Fix or speed up a site", "not-sure": "Not sure yet" };
  const summary = `${NEED_LABEL[d.need]}\n\n${d.message}`;
  const origin = SITE;
  try {
    await sendMail(env, fetchFn, {
      to: INBOX,
      reply_to: d.email,
      headers: { "Auto-Submitted": "auto-generated" }, // RFC 3834: Gmail's vacation responder must not answer it
      subject: `Enquiry: ${d.name} (${d.need})`,
      text: `From: ${d.name} <${d.email}>\n${summary}`,
      html: layout({
        origin,
        preheader: `${d.name}: ${NEED_LABEL[d.need]}`,
        body: heading("New", "enquiry.")
          + table(row("From", esc(d.name)) + row("Email", link(`mailto:${d.email}`, d.email)) + row("Needs", esc(NEED_LABEL[d.need])))
          + quote(d.message)
          + `<p style="margin:20px 0 0;font-size:14px;color:#5E5E62">Reply to this email to answer them directly.</p>`,
      }),
    });
  } catch (e) {
    alert(env, ctx, fetchFn, `enquiry send failed (${e?.code})`); // code only, never the body (gate E)
    return reply(request, 502, { ok: false, errors: { form: `It didn't send. Please email ${INBOX} directly.` } });
  }
  countEnquiry(request, env, d.need);

  // The enquiry is delivered; an auto-reply failure must not report failure to the visitor,
  // but the visitor is only told "we've emailed you" when we actually did (gate C).
  // Caps: one per recipient a minute (tags and Gmail dots folded together), and a site-wide ceiling,
  // so the form can't be used to mail-bomb an address or burn the sending quota.
  const { success: recipientOk } = await env.AUTOREPLY_RL.limit({ key: recipientKey(d.email) });
  const { success: globalOk } = env.GLOBAL_RL ? await env.GLOBAL_RL.limit({ key: "all" }) : { success: true };
  if (!recipientOk || !globalOk) return reply(request, 200, { ok: true, confirmed: false });
  try {
    await sendMail(env, fetchFn, {
      to: d.email, // no visitor-chosen display name (anti-relay)
      reply_to: INBOX,
      headers: { "Auto-Submitted": "auto-replied" }, // RFC 3834: other autoresponders must not answer it
      subject: "We've got your message",
      // Fixed text only: never echo visitor content to an address we haven't verified (anti-relay).
      text: `Thanks for getting in touch. You'll get a reply from the person who'd build your site.\n\nTo add anything, reply to this email.\n\neazy/access\n${INBOX}\n\n${COMPANY.line}`,
      html: layout({
        origin,
        preheader: "A reply is coming from the person who'd build your site.",
        body: heading("Thanks for", "getting in touch.")
          + para("You'll get a reply from the person who'd build your site.")
          + para("To add anything, reply to this email.")
          + `<p style="margin:24px 0 0;color:#0B0B0C">eazy/access<br>${link(`mailto:${INBOX}`, INBOX)}</p>`,
      }),
    });
  } catch (e) {
    alert(env, ctx, fetchFn, `auto-reply failed (${e?.code})`);
    return reply(request, 200, { ok: true, confirmed: false });
  }
  return reply(request, 200, { ok: true, confirmed: true });
}

// Free shop audit. Same gates as an enquiry (A-E above), plus F: the auto-reply is fixed text and never
// echoes the shop address, so the form can't be used to send our mail to a stranger about any site.
async function handleAudit(request, env, fetchFn, ctx, form) {
  const v = validateAudit(form);
  if (!v.ok) return reply(request, 400, { ok: false, errors: v.errors }, "audit");
  const { host, email } = v.data;
  const shop = `https://${host}`;
  const psi = `https://pagespeed.web.dev/analysis?url=${encodeURIComponent(shop)}`;
  try {
    await sendMail(env, fetchFn, {
      to: INBOX,
      reply_to: email,
      headers: { "Auto-Submitted": "auto-generated" },
      subject: `Audit request: ${host}`,
      text: `Free shop audit requested.\n\nShop: ${shop}\nEmail: ${email}\n\nStart: ${psi}\n\nThey asked for this audit, so you can email it to them. Any further marketing email needs their consent.`,
      html: layout({
        origin: SITE,
        preheader: `Free audit for ${host}`,
        body: heading("New audit", "request.")
          + table(row("Shop", link(shop, host)) + row("Email", link(`mailto:${email}`, email)))
          + para(`Start with ${link(psi, "PageSpeed Insights for this shop")}, then check it on a phone.`)
          + `<p style="margin:20px 0 0;font-size:14px;color:#5E5E62">They asked for this audit, so you can email it to them. Any further marketing email needs their consent. Reply to this email to answer them directly.</p>`,
      }),
    });
  } catch (e) {
    alert(env, ctx, fetchFn, `audit send failed (${e?.code})`, "audit form");
    return reply(request, 502, { ok: false, errors: { form: `It didn't send. Please email ${INBOX} directly.` } }, "audit");
  }
  countEnquiry(request, env, "audit");

  const { success: recipientOk } = await env.AUTOREPLY_RL.limit({ key: recipientKey(email) });
  const { success: globalOk } = env.GLOBAL_RL ? await env.GLOBAL_RL.limit({ key: "all" }) : { success: true };
  if (!recipientOk || !globalOk) return reply(request, 200, { ok: true, confirmed: false }, "audit");
  try {
    await sendMail(env, fetchFn, {
      to: email,
      reply_to: INBOX,
      headers: { "Auto-Submitted": "auto-replied" },
      subject: "We've got your audit request",
      text: `Thanks for asking for a free shop audit.\n\nWe'll look at your shop on a phone, the way your customers do, and email the audit to this address: the problems we find, ranked, with a fixed price beside each fix.\n\nNothing to pay, and nothing else to do. To add anything, like a page you're worried about, reply to this email.\n\neazy/access\n${INBOX}\n\n${COMPANY.line}`,
      html: layout({
        origin: SITE,
        preheader: "We'll look at your shop on a phone and email you the audit.",
        body: heading("Your audit is", "on its way.")
          + para("We'll look at your shop on a phone, the way your customers do, and email the audit to this address: the problems we find, ranked, with a fixed price beside each fix.")
          + para("Nothing to pay, and nothing else to do. To add anything, like a page you're worried about, reply to this email.")
          + `<p style="margin:24px 0 0;color:#0B0B0C">eazy/access<br>${link(`mailto:${INBOX}`, INBOX)}</p>`,
      }),
    });
  } catch (e) {
    alert(env, ctx, fetchFn, `audit auto-reply failed (${e?.code})`, "audit form");
    return reply(request, 200, { ok: true, confirmed: false }, "audit");
  }
  return reply(request, 200, { ok: true, confirmed: true }, "audit");
}
