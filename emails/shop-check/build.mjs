// Builds the four shop-check welcome emails for Klaviyo: HTML (house layout from src/email.js) and plain text.
// Copy source: inventory/strategy/welcome-emails.md. Design: Paper, page "Emails — shop check welcome series".
// Run: node emails/shop-check/build.mjs  ->  emails/shop-check/out/
import { mkdirSync, writeFileSync } from "node:fs";
import { COMPANY, esc, heading, para } from "../../src/email.js";

const ORIGIN = process.env.EMAIL_ORIGIN || "https://eazyaccess.org"; // EMAIL_ORIGIN only for local previews
const SIGNOFF = "Abdur-Rahman"; // owner's sign-off (1 Dec 2026)
const INK = "#0B0B0C", TEXT2 = "#3F3F44", TEXT3 = "#5E5E62", GROUND = "#F3F3F1", RULE = "#E2E2DF";
const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const OUT = new URL(process.env.EMAIL_ORIGIN ? "./preview/" : "./out/", import.meta.url);

// Klaviyo template tags: unsubscribe link and the account's organisation address are required in marketing email.
const UNSUB = "{% unsubscribe_link %}";

const hero = (file, alt, href) => {
  const img = `<img src="${ORIGIN}/images/email/${file}" width="496" alt="${esc(alt)}" style="display:block;width:100%;max-width:496px;height:auto;border:0;border-radius:14px">`;
  return `<div style="margin:22px 0 24px">${href ? `<a href="${esc(href)}" style="text-decoration:none">${img}</a>` : img}</div>`;
};
const steps = (items) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 8px">${items
    .map(([n, title, body]) => `<tr><td style="border-top:1px solid ${RULE};padding:16px 0;width:28px;vertical-align:top;font:600 17px/26px ${SANS};color:${TEXT3}">${n}</td><td style="border-top:1px solid ${RULE};padding:16px 0;vertical-align:top"><div style="font:600 17px/26px ${SANS};color:${INK}">${esc(title)}</div><div style="font:400 17px/26px ${SANS};color:${TEXT2};padding-top:4px">${esc(body)}</div></td></tr>`)
    .join("")}</table>`;
const button = (href, label) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:6px 0 22px"><tr><td style="background:#141416;border-radius:999px"><a href="${esc(href)}" style="display:inline-block;padding:14px 24px;font:600 16px/20px ${SANS};color:#FFFFFF;text-decoration:none">${esc(label)}</a></td></tr></table>`;
const signoff = `<p style="margin:22px 0 0;color:${INK}">${esc(SIGNOFF)}<br><span style="color:${TEXT3}">eazy/access</span></p>`;

function wrap({ preheader, body }) {
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">
<style>@media (max-width:480px){.outer{padding:20px 10px!important}.card{padding:28px 18px!important}}</style></head>
<body style="margin:0;padding:0;background:${GROUND}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${GROUND}"><tr><td class="outer" align="center" style="padding:32px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">
<tr><td style="padding:0 4px 20px"><a href="${ORIGIN}/" style="text-decoration:none"><img src="${ORIGIN}/brand/wordmark-email.png" width="140" height="27" alt="eazy/access" style="display:block;border:0;width:140px;height:auto"></a></td></tr>
<tr><td class="card" style="background:#FFFFFF;border-radius:20px;padding:36px 32px;font:400 17px/1.55 ${SANS};color:${INK}">${body}</td></tr>
<tr><td style="padding:20px 4px 0;font:400 12px/1.5 ${SANS};color:${TEXT3}">You're getting this because you asked for the shop check at eazyaccess.org. <a href="${UNSUB}" style="color:${INK};text-decoration:underline">Unsubscribe</a></td></tr>
<tr><td style="padding:8px 4px 0;font:400 12px/1.5 ${SANS};color:${TEXT3}">${esc(COMPANY.line)}</td></tr>
</table></td></tr></table></body></html>`;
}

const AUDIT = `${ORIGIN}/services/shop-audit#form`;
const GUIDE = `${ORIGIN}/guides/web-designer-stopped-replying`;
const CHECKS = [
  ["1", "Find Add to basket", "Open a product page and don't scroll. Can you see the button? In 11 of the 18 shops we audited, you couldn't. In the worst one it was four screens down."],
  ["2", "Count to three", "Load your home page with the browser closed first. If the main picture isn't there by three seconds, it's slow. Most of the shops we checked took longer than that."],
  ["3", "Look at what covers the page", "When a product page opens, is there a cookie box, a pop-up or a chat button sitting on top of it? Five of the 18 had something covering most of the screen before the shopper saw a single product."],
  ["4", "Read your prices outside", "Stand by a window and read a price and a button label. Pale grey text on white fails here first."],
  ["5", "Buy something", "Go all the way to the payment step. Count the screens, and note anything that made you stop and think."],
];
const FIXES = [
  ["1", "Button under the first photo", "Put the price, the options and the button straight under the first photo."],
  ["2", "Description and reviews below", "Move the long description and the reviews below the button."],
  ["3", "Fewer swatches on show", "Show swatches as a short list with a \"more\" link, not a grid of 40."],
];

const EMAILS = [
  {
    slug: "1-shop-check", day: 0, subject: "Your shop check", preheader: "Five things to check on your phone. It takes about ten minutes.",
    html: heading("Your shop", "check") + para("Hi,") + para("Here's the shop check you asked for. Do it on your own phone, on mobile data, the way a customer would.")
      + hero("hero-1-sage.jpg", "See your shop like a customer. Five things to check on your phone. It takes about ten minutes.")
      + steps(CHECKS) + `<div style="height:1px;background:${RULE};margin:8px 0 20px"></div>`
      + para("Write down what you find. If you'd like a second pair of eyes, reply to this email and tell me which one surprised you.") + signoff,
    text: ["Hi,", "Here's the shop check you asked for. Do it on your own phone, on mobile data, the way a customer would.",
      ...CHECKS.map(([n, t, b]) => `${n}. ${t}. ${b}`),
      "Write down what you find. If you'd like a second pair of eyes, reply to this email and tell me which one surprised you."],
  },
  {
    slug: "2-the-button", day: 3, subject: "The button four screens down", preheader: "Why Add to basket ends up so far from the top, and how to bring it back.",
    html: heading("The button four screens", "down") + para("Hi,")
      + para("The problem we find most is Add to basket sitting too far down a phone screen. It happens when a page is laid out for a desktop, where the button sits beside the photos. On a phone everything stacks, and the photos, swatches, description and reviews pile up above it.")
      + hero("hero-2-slate.jpg", "Bring the button back up. Price, options and the button, straight under the first photo.")
      + para("Three things usually bring it back up:") + steps(FIXES) + `<div style="height:1px;background:${RULE};margin:8px 0 20px"></div>`
      + para("Check one product page tonight and see where your button lands.") + signoff,
    text: ["Hi,", "The problem we find most is Add to basket sitting too far down a phone screen. It happens when a page is laid out for a desktop, where the button sits beside the photos. On a phone everything stacks, and the photos, swatches, description and reviews pile up above it.",
      "Three things usually bring it back up:", ...FIXES.map(([n, t, b]) => `${n}. ${t}. ${b}`), "Check one product page tonight and see where your button lands."],
  },
  {
    slug: "3-the-guide", day: 7, subject: "If your web designer has gone quiet", preheader: "How to get your domain and hosting back in your own hands.",
    html: heading("If your web designer has gone", "quiet") + para("Hi,")
      + para("If the person who built your site has stopped answering, and nobody else knows the logins, this one is for you.")
      + para("We wrote a short guide on what to do about it. It starts with one last email and a deadline, then shows you how to find out who holds your domain and your hosting, and what to do if it's a .uk name.")
      + hero("hero-3-teal.jpg", "Your site, your keys. Get your domain and hosting back in your own hands.", GUIDE)
      + button(GUIDE, "Read the guide") + signoff,
    text: ["Hi,", "If the person who built your site has stopped answering, and nobody else knows the logins, this one is for you.",
      "We wrote a short guide on what to do about it. It starts with one last email and a deadline, then shows you how to find out who holds your domain and your hosting, and what to do if it's a .uk name.",
      `Read the guide: ${GUIDE}`],
  },
  {
    slug: "4-the-audit", day: 10, subject: "Want us to check your shop?", preheader: "It's free, and you get it in writing with screenshots.",
    html: heading("Want us to check your", "shop?") + para("Hi,") + para("If you'd rather not do the shop check yourself, we'll do it for you.")
      + para("We open your shop on a phone, measure it, and send you a written list of what we find, ranked by what we think each problem is costing you. Each one comes with a screenshot and a fixed price for the fix. It's free, and you're under no obligation to buy anything.")
      + para("All we need is your shop's web address.")
      + hero("hero-4-dusk.jpg", "Let us check your shop. It's free, and you get it in writing with screenshots.", AUDIT)
      + button(AUDIT, "Get my free audit") + signoff,
    text: ["Hi,", "If you'd rather not do the shop check yourself, we'll do it for you.",
      "We open your shop on a phone, measure it, and send you a written list of what we find, ranked by what we think each problem is costing you. Each one comes with a screenshot and a fixed price for the fix. It's free, and you're under no obligation to buy anything.",
      "All we need is your shop's web address.", `Get my free audit: ${AUDIT}`],
  },
];

mkdirSync(OUT, { recursive: true });
const plainFooter = `You're getting this because you asked for the shop check at eazyaccess.org. Unsubscribe: ${UNSUB}\n${COMPANY.line}`;
for (const e of EMAILS) {
  writeFileSync(new URL(`${e.slug}.html`, OUT), wrap({ preheader: e.preheader, body: e.html }));
  writeFileSync(new URL(`${e.slug}.txt`, OUT), [...e.text, `${SIGNOFF}\neazy/access`, "--", plainFooter].join("\n\n") + "\n");
}
writeFileSync(new URL("flow.json", OUT), JSON.stringify(EMAILS.map(({ slug, day, subject, preheader }) => ({ slug, day, subject, preheader })), null, 2) + "\n");
console.log(`Built ${EMAILS.length} emails in emails/shop-check/out/`);
if (SIGNOFF.startsWith("[")) console.warn("WARNING: SIGNOFF is still a placeholder. Set it before loading into Klaviyo.");
