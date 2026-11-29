#!/bin/sh
# Host-side runner (root), installed at /usr/local/sbin/eazyaccess-outreach.sh. The model never holds a key:
#  1. root, inside the container, runs the Gmail and Resend checks from trusted copies (/root/outreach)
#  2. Hermes (user hermes, --yolo, no key readable) researches and writes drafts + outbox/<day>.tsv
#  3. root sends each outbox line through send-resend.mjs, whose guards refuse repeats, >25/day, out-of-window
# The guards use root's own send-log (state/send-log.csv); Hermes gets a copy after each run.
# Trusted scripts and secrets live in /srv/eazyaccess-trusted (root only, outside the agent's mount).
set -u
T=/srv/eazyaccess-trusted; W=/opt/data/eazyaccess; HW=/srv/hermes/data/eazyaccess
TODAY=$(TZ=Europe/London date +%F)
exec 9>/run/eazyaccess-outreach.lock; flock -n 9 || exit 0
if [ "$TODAY" \< "${SEND_FROM:-2026-11-30}" ] || [ "$TODAY" \> 2026-12-05 ]; then echo "outside window"; exit 0; fi
[ -f "$T/state/$TODAY.done" ] && { echo "already ran today"; exit 0; }
note() { docker exec -u hermes -e HOME=/opt/data hermes hermes send -t telegram -q -s "eazy/access outreach $TODAY" "$1" || true; }
R() { docker exec -u root -e HOME=/root -e OUTREACH_LOG=/root/outreach/send-log.csv -w $W hermes "$@"; }
docker exec -u root hermes sh -c 'rm -rf /root/outreach /root/.config/eazyaccess; mkdir -p /root/.config' &&
docker cp -q "$T/bin" hermes:/root/outreach && docker cp -q "$T/state/send-log.csv" hermes:/root/outreach/send-log.csv && docker cp -q "$T/secrets" hermes:/root/.config/eazyaccess &&
docker exec -u root hermes sh -c 'chown -R root:root /root/outreach /root/.config; chmod -R go-rwx /root' || { note "Not run: could not stage trusted scripts. Nothing sent."; exit 1; }
mkdir -p $HW/reports $HW/outbox; CH=$HW/reports/$TODAY.checks.txt
R python3 /root/outreach/gmail-check.py 3 > $CH 2>&1; grep -q GMAIL_CHECK_OK $CH || { note "Not run: Gmail check failed. Nothing sent."; exit 1; }
R python3 /root/outreach/resend-status.py >> $CH 2>&1; grep -q RESEND_CHECK_OK $CH || { note "Not run: Resend check failed. Nothing sent."; exit 1; }
chown -R 10000:10000 $HW/reports $HW/outbox
docker exec -u hermes -e HOME=/opt/data -w $W hermes sh -c 'timeout 3h hermes --provider openai-codex -m gpt-6-astra -z "$(cat prompt.md)" --yolo' > $T/state/$TODAY.agent.log 2>&1
OB=$HW/outbox/$TODAY.tsv; SENT=0; REF=0
if [ -f "$OB" ]; then
  cp "$OB" $T/state/$TODAY.outbox.tsv
  while IFS="$(printf '\t')" read -r to subj html txt lead touch; do
    case "$html$txt" in *..*|/*) REF=$((REF+1)); continue;; esac
    case "$html" in inventory/shopify/*.html) ;; *) REF=$((REF+1)); continue;; esac
    case "$txt" in inventory/shopify/*.txt) ;; *) REF=$((REF+1)); continue;; esac
    if R node /root/outreach/send-resend.mjs "$to" "$subj" "$html" "$txt" "$lead" "$touch" </dev/null; then SENT=$((SENT+1)); sleep 30; else REF=$((REF+1)); fi
  done < $T/state/$TODAY.outbox.tsv
fi
docker cp -q hermes:/root/outreach/send-log.csv $T/state/send-log.csv; cp $T/state/send-log.csv $HW/inventory/shopify/leads/outreach/send-log.csv; chown 10000:10000 $HW/inventory/shopify/leads/outreach/send-log.csv; touch $T/state/$TODAY.done
REP=$HW/reports/$TODAY.txt; [ -f "$REP" ] && B=$(head -c 3500 "$REP") || B="(Hermes wrote no report.)"
note "$B

Runner: $SENT sent, $REF refused or skipped."
