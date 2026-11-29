#!/usr/bin/env python3
"""Root-only Gmail helper for reply drafts (IMAP, app password in ~/.config/eazyaccess/gmail.env).
  gmail-draft.py fetch <sender>      -> prints the latest message from <sender> as JSON (subject, message_id, body)
  gmail-draft.py save <json-file>    -> files a reply draft in Gmail Drafts; JSON has to, subject, message_id, body
Never sends anything. Never prints the password."""
import email, imaplib, json, sys, time
from email.message import EmailMessage
from email.utils import parseaddr
from pathlib import Path

cfg = dict(l.strip().split("=", 1) for l in (Path.home() / ".config/eazyaccess/gmail.env").read_text().splitlines() if "=" in l)
user, pw = cfg["GMAIL_USER"], cfg["GMAIL_APP_PASSWORD"].replace(" ", "")
m = imaplib.IMAP4_SSL("imap.gmail.com"); m.login(user, pw)

def text_of(msg):
    part = next((p for p in msg.walk() if p.get_content_type() == "text/plain"), None)
    if part is None: return ""
    return part.get_payload(decode=True).decode(part.get_content_charset() or "utf-8", "replace")

if sys.argv[1] == "fetch":
    m.select('"[Gmail]/All Mail"', readonly=True)
    _, ids = m.search(None, "FROM", f'"{sys.argv[2]}"')
    last = ids[0].split()[-1]
    _, d = m.fetch(last, "(BODY.PEEK[])")
    msg = email.message_from_bytes(d[0][1])
    body = text_of(msg)
    body = "\n".join(l for l in body.splitlines() if not l.startswith(">"))[:6000]  # drop our quoted email
    print(json.dumps({"to": parseaddr(msg["From"])[1], "subject": str(email.header.make_header(email.header.decode_header(msg["Subject"] or ""))),
                      "message_id": msg["Message-ID"] or "", "body": body}))
elif sys.argv[1] == "save":
    j = json.loads(Path(sys.argv[2]).read_text())
    r = EmailMessage()
    r["From"] = f"eazy/access <{user}>"; r["To"] = j["to"]
    r["Subject"] = j["subject"] if j["subject"].lower().startswith("re:") else "Re: " + j["subject"]
    if j.get("message_id"): r["In-Reply-To"] = r["References"] = j["message_id"]
    r.set_content(j["body"])
    m.append('"[Gmail]/Drafts"', "\\Draft", imaplib.Time2Internaldate(time.time()), r.as_bytes())
    print("DRAFT_SAVED")
m.logout()
