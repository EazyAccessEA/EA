#!/usr/bin/env python3
"""Lists Resend emails whose last event is bounced or complained. Never prints the key."""
import json, re, sys, urllib.request
from pathlib import Path
key = re.search(r"^RESEND_API_KEY=(.+)$", (Path.home() / ".config/eazyaccess/resend.env").read_text(), re.M).group(1).strip()
req = urllib.request.Request("https://api.resend.com/emails?limit=100", headers={"Authorization": f"Bearer {key}", "User-Agent": "outreach-check"})
try:
    rows = json.load(urllib.request.urlopen(req, timeout=30))["data"]
except Exception as e:
    print(f"RESEND_CHECK_FAILED: {type(e).__name__}"); sys.exit(2)
for r in rows:
    if r.get("last_event") in ("bounced", "complained"):
        print(f"{r['last_event'].upper()}\t{r['created_at'][:10]}\t{','.join(r['to'])}")
print(f"RESEND_CHECK_OK {len(rows)} checked")
