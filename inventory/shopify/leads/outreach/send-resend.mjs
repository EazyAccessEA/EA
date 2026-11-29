// Sends ONE outreach email through Resend, exactly as built (logo, colours, direct links).
// Usage: node inventory/shopify/leads/outreach/send-resend.mjs <to> <subject> <draft.html> <draft.txt> [lead] [touch]
// Guards (hold whichever agent runs it): refuses an address already in send-log.csv, refuses past
// DAILY_CAP (default 25) sends today, refuses outside SEND_FROM..SEND_UNTIL, and logs every send itself.
// Key: RESEND_API_KEY in ~/.config/eazyaccess/resend.env (never committed, never printed).
// From info@eazyaccess.org so replies land in the Google Workspace inbox; Resend only signs.
import { readFileSync, appendFileSync } from "node:fs";
import { homedir } from "node:os";

const [to, subject, htmlPath, textPath, lead = "", touch = "email 1"] = process.argv.slice(2);
if (!to || !subject || !htmlPath || !textPath) {
  console.error("usage: send-resend.mjs <to> <subject> <draft.html> <draft.txt>");
  process.exit(2);
}
const LOG = process.env.OUTREACH_LOG || new URL("./send-log.csv", import.meta.url);
const today = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" });
const from = process.env.SEND_FROM || "2026-11-29", until = process.env.SEND_UNTIL || "2026-12-05";
if (today < from || today > until) { console.error(`REFUSED outside window ${from}..${until}`); process.exit(3); }
const rows = readFileSync(LOG, "utf8").trim().split("\n").slice(1).map((l) => l.split(","));
const addr = to.trim().toLowerCase();
if (!/^[a-z0-9._%+'-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(addr)) { console.error("REFUSED not one bare address"); process.exit(3); }
if (rows.some((r) => (r[3] || "").toLowerCase() === addr)) { console.error(`REFUSED ${addr} already in send-log.csv`); process.exit(3); }
const cap = Number(process.env.DAILY_CAP || 25);
if (rows.filter((r) => r[0] === today).length >= cap) { console.error(`REFUSED daily cap ${cap} reached`); process.exit(3); }
const env = readFileSync(`${homedir()}/.config/eazyaccess/resend.env`, "utf8");
const key = (env.match(/^RESEND_API_KEY=(.+)$/m) || [])[1]?.trim();
if (!key) { console.error("RESEND_API_KEY missing in ~/.config/eazyaccess/resend.env"); process.exit(2); }

// Drop the To:/Subject: header lines the builders put at the top of the .txt drafts.
const text = readFileSync(textPath, "utf8").replace(/^(To|Subject): .*\n/gm, "").trimStart();
const html = readFileSync(htmlPath, "utf8");

const r = await fetch("https://api.resend.com/emails", {
  method: "POST",
  headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
  body: JSON.stringify({ from: "eazy/access <info@eazyaccess.org>", reply_to: "info@eazyaccess.org", to: [addr], subject, html, text }),
});
const body = await r.json().catch(() => ({}));
if (!r.ok) { console.error(`FAILED ${r.status} ${JSON.stringify(body)}`); process.exit(1); }
const due = new Date(Date.now() + 10 * 864e5).toLocaleDateString("en-CA", { timeZone: "Europe/London" });
const clean = (v) => String(v).replace(/[,\n]/g, " ");
appendFileSync(LOG, [today, lead, addr.split("@")[1], addr, `resend:${body.id}`, touch, due, ""].map(clean).join(",") + "\n");
console.log(body.id);
