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
mkdir -p $HW/reports $HW/outbox; CH=$HW/reports/$TODAY.checks.txt; rm -f "$CH"
R python3 /root/outreach/gmail-check.py 3 > $CH 2>&1; grep -q GMAIL_CHECK_OK $CH || { note "Not run: Gmail check failed. Nothing sent."; exit 1; }
R python3 /root/outreach/resend-status.py >> $CH 2>&1; grep -q RESEND_CHECK_OK $CH || { note "Not run: Resend check failed. Nothing sent."; exit 1; }
docker exec -u root hermes rm -rf /root/.config/eazyaccess
chown -R 10000:10000 $HW/reports $HW/outbox
docker exec -u hermes -e HOME=/opt/data -w $W hermes sh -c 'timeout 3h hermes --provider openai-codex -m gpt-6-astra -z "$(cat prompt.md)" --yolo' > $T/state/$TODAY.agent.log 2>&1
OB=$HW/outbox/$TODAY.tsv; SENT=0; REF=0
if [ -f "$OB" ]; then
  cp --no-dereference "$OB" $T/state/$TODAY.outbox.tsv; [ -L "$OB" ] && : > $T/state/$TODAY.outbox.tsv
  docker cp -q "$T/secrets" hermes:/root/.config/eazyaccess && docker exec -u root hermes chmod -R go-rwx /root
  SD=$T/state/send-$TODAY; rm -rf $SD; mkdir -p $SD; N=0; ROOT=$(realpath $HW/inventory/shopify)
  safe() { # $1 = path relative to the workspace; prints a root-owned copy, or nothing if unsafe
    F=$HW/$1; [ -f "$F" ] && [ ! -L "$F" ] || return 1
    case "$(realpath "$F")" in "$ROOT"/*) ;; *) return 1;; esac
    N=$((N+1)); cp --no-dereference "$F" $SD/$N.${1##*.} && echo $SD/$N.${1##*.}; }
  while IFS="$(printf '\t')" read -r to subj html txt lead touch; do
    case "$html" in *.html) ;; *) REF=$((REF+1)); continue;; esac
    case "$txt" in *.txt) ;; *) REF=$((REF+1)); continue;; esac
    H=$(safe "$html") && X=$(safe "$txt") || { REF=$((REF+1)); continue; }
    docker cp -q "$H" hermes:/root/outreach/m.html && docker cp -q "$X" hermes:/root/outreach/m.txt || { REF=$((REF+1)); continue; }
    if R node /root/outreach/send-resend.mjs "$to" "$subj" /root/outreach/m.html /root/outreach/m.txt "$lead" "$touch" </dev/null; then SENT=$((SENT+1)); sleep 30; else REF=$((REF+1)); fi
  done < $T/state/$TODAY.outbox.tsv
fi
docker cp -q hermes:/root/outreach/send-log.csv $T/state/send-log.csv; rm -f $HW/inventory/shopify/leads/outreach/send-log.csv; cp $T/state/send-log.csv $HW/inventory/shopify/leads/outreach/send-log.csv; chown 10000:10000 $HW/inventory/shopify/leads/outreach/send-log.csv; docker exec -u root hermes rm -rf /root/.config/eazyaccess /root/outreach/m.html /root/outreach/m.txt; touch $T/state/$TODAY.done
REP=$HW/reports/$TODAY.txt; [ -f "$REP" ] && [ ! -L "$REP" ] && B=$(head -c 3500 "$REP") || B="(Hermes wrote no report.)"
note "$B

Runner: $SENT sent, $REF refused or skipped."
