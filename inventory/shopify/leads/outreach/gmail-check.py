#!/usr/bin/env python3
"""Read-only Gmail check for the daily outreach: replies from logged addresses, bounces, spam.
Uses IMAP with a Google app password in ~/.config/eazyaccess/gmail.env
(GMAIL_USER=..., GMAIL_APP_PASSWORD=...). Never prints the password or message bodies,
only sender, date, subject and which logged address each message matches.
Usage: gmail-check.py [days=3]   Exit 2 if the credentials are missing or login fails."""
import csv, email, imaplib, os, sys
from datetime import date, timedelta
from email.header import decode_header, make_header
from pathlib import Path

env = Path.home() / ".config/eazyaccess/gmail.env"
cfg = dict(l.strip().split("=", 1) for l in env.read_text().splitlines() if "=" in l) if env.exists() else {}
user, pw = cfg.get("GMAIL_USER"), (cfg.get("GMAIL_APP_PASSWORD") or "").replace(" ", "")
if not user or not pw:
    print("GMAIL_CHECK_FAILED: no credentials"); sys.exit(2)

days = int(sys.argv[1]) if len(sys.argv) > 1 else 3
since = (date.today() - timedelta(days=days)).strftime("%d-%b-%Y")
log = Path(os.environ.get("OUTREACH_LOG") or Path(__file__).with_name("send-log.csv"))
rows = list(csv.DictReader(log.open()))
addrs = {r["to"].lower() for r in rows if r.get("to")}
domains = {a.split("@")[1] for a in addrs}

def h(v): return str(make_header(decode_header(v or "")))

try:
    m = imaplib.IMAP4_SSL("imap.gmail.com"); m.login(user, pw)
except Exception as e:
    print(f"GMAIL_CHECK_FAILED: {type(e).__name__}"); sys.exit(2)

for box in ('"[Gmail]/All Mail"', '"[Gmail]/Spam"'):
    m.select(box, readonly=True)
    _, ids = m.search(None, f'(SINCE "{since}")')
    for i in ids[0].split():
        _, d = m.fetch(i, "(BODY.PEEK[])")
        msg = email.message_from_bytes(d[0][1])
        frm = email.utils.parseaddr(msg.get("From", ""))[1].lower()
        subj, when = h(msg.get("Subject")), msg.get("Date", "")
        if frm == user.lower():
            continue
        if frm.startswith(("mailer-daemon", "postmaster")) or "undeliver" in subj.lower():
            raw = msg.as_string().lower()
            hit = sorted(a for a in addrs if a in raw)
            if hit: print(f"BOUNCE\t{box}\t{when}\t{','.join(hit)}\t{subj}")
            continue
        if frm in addrs or frm.split("@")[-1] in domains:
            auto = msg.get("Auto-Submitted", "no").lower() != "no" or "auto" in subj.lower() or "out of office" in subj.lower()
            print(f"{'AUTO_REPLY' if auto else 'REPLY'}\t{box}\t{when}\t{frm}\t{subj}")
m.logout()
print("GMAIL_CHECK_OK")
