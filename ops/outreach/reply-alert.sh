#!/bin/sh
# Every 15 min (eazyaccess-reply-alert.timer): Telegram alert for each NEW reply or bounce from an outreach contact.
# Root-only; the Gmail password is staged into the container just for the check, then removed.
set -u
T=/srv/eazyaccess-trusted; SEEN=$T/state/alert-seen.txt; touch $SEEN
exec 9>/run/eazyaccess-alert.lock; flock -n 9 || exit 0
docker exec -u root hermes sh -c 'rm -rf /root/alert; mkdir -p /root/alert /root/.config' &&
docker cp -q $T/bin/gmail-check.py hermes:/root/alert/ && docker cp -q $T/state/send-log.csv hermes:/root/alert/ &&
docker cp -q $T/secrets hermes:/root/alert/cfg || exit 1
OUT=$(docker exec -u root -e HOME=/root/alerthome -e OUTREACH_LOG=/root/alert/send-log.csv hermes sh -c 'mkdir -p /root/alerthome/.config && cp -r /root/alert/cfg /root/alerthome/.config/eazyaccess && chmod -R go-rwx /root; python3 /root/alert/gmail-check.py 2; rm -rf /root/alert /root/alerthome')
echo "$OUT" | grep -q GMAIL_CHECK_OK || exit 1
echo "$OUT" | grep -E "^(REPLY|BOUNCE)" | while IFS= read -r L; do
  grep -qxF "$L" $SEEN && continue; echo "$L" >> $SEEN
  K=$(echo "$L" | cut -f1); WHO=$(echo "$L" | cut -f4); SUBJ=$(echo "$L" | cut -f5)
  [ "$K" = REPLY ] && echo "$WHO" >> $T/state/new-replies.txt
  [ "$K" = REPLY ] && M="New reply from $WHO: \"$SUBJ\". Answer it from info@." || M="Bounce: $WHO. It will be left out of future sends."
  docker exec -u hermes -e HOME=/opt/data hermes hermes send -t telegram -q -s "eazy/access outreach" "$M" || true
done

# Reply drafts: for each new REPLY, fetch it (root), have Hermes draft without tools, file the draft in Gmail (root).
for WHO in $(cat $T/state/new-replies.txt 2>/dev/null); do
  # root never touches the agent's workspace: the prospect's text goes to Hermes on stdin, and Gmail
  # credentials are in the container only while fetching and while saving, never while Hermes drafts.
  mkdir -p $T/state/drafts; S=$(date +%s)
  G() { docker exec -u root -e HOME=/root/dh hermes python3 /root/dh/bin/gmail-draft.py "$@"; }
  creds_in() { docker exec -u root hermes sh -c 'mkdir -p /root/dh/.config /root/dh/bin; chmod -R go-rwx /root' && docker cp -q $T/secrets hermes:/root/dh/.config/eazyaccess && docker cp -q $T/bin/gmail-draft.py hermes:/root/dh/bin/; }
  creds_out() { docker exec -u root hermes rm -rf /root/dh; }
  creds_in || { creds_out; continue; }
  J=$(G fetch "$WHO"); creds_out; [ -n "$J" ] || continue
  OUTD=$(printf "%s" "$J" | python3 -c 'import json,sys; print(json.load(sys.stdin)["body"].replace("PROSPECT_EMAIL","").replace("<<<DRAFT","").replace("DRAFT>>>",""))' \
    | docker exec -i -u hermes -e HOME=/opt/data -w /opt/data/eazyaccess hermes sh -c 'P="$(cat draft-prompt.md)

PROSPECT_EMAIL
$(cat)
PROSPECT_EMAIL"; timeout 10m hermes --provider openai-codex -m gpt-6-astra -t clarify -z "$P"' 2>&1)
  BODY=$(echo "$OUTD" | sed -n '/^<<<DRAFT$/,/^DRAFT>>>$/p' | sed '1d;$d')
  if [ -n "$BODY" ]; then
    printf "%s" "$J" | BODY="$BODY" python3 -c 'import json,os,sys; j=json.load(sys.stdin); j["body"]=os.environ["BODY"]; print(json.dumps(j))' > $T/state/drafts/$S.json
    creds_in && docker cp -q $T/state/drafts/$S.json hermes:/root/dh/d.json && G save /root/dh/d.json | grep -q DRAFT_SAVED \
      && M="Draft reply to $WHO is in Gmail Drafts. Read it, edit if needed, and send." || M="Could not save the draft for $WHO. Answer it yourself."
  else M="Could not draft a reply to $WHO. Answer it yourself."; fi
  creds_out
  docker exec -u hermes -e HOME=/opt/data hermes hermes send -t telegram -q -s "eazy/access outreach" "$M" || true
done
rm -f $T/state/new-replies.txt
