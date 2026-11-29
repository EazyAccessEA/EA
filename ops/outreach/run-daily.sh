#!/bin/sh
# Host-side runner (root), installed at /usr/local/sbin/eazyaccess-outreach.sh. The model never holds a key.
# Rule: root never reads or writes a path in the agent's workspace (/opt/data, /srv/hermes/data). Every read and
# write there goes through `docker exec -u hermes`, so a planted symlink can only reach what hermes can already
# read. Keys are in the container only for the checks and for the sends, never while the agent runs or while
# drafts are being read.
#  1. root runs the Gmail and Resend checks from trusted copies (/root/outreach)
#  2. Hermes (user hermes, --yolo, no key present) researches and writes drafts + outbox/<day>.tsv
#  3. drafts are read as hermes into root-only storage, then keys are staged and root sends each one through
#     send-resend.mjs, whose guards refuse repeats, >25/day, out-of-window and anything but one bare address.
# The guards use root's own send-log (state/send-log.csv); Hermes gets a copy after each run.
set -u
T=/srv/eazyaccess-trusted; W=/opt/data/eazyaccess
TODAY=$(TZ=Europe/London date +%F)
exec 9>/run/eazyaccess-outreach.lock; flock -n 9 || exit 0
if [ "$TODAY" \< "${SEND_FROM:-2026-11-30}" ] || [ "$TODAY" \> 2026-12-05 ]; then echo "outside window"; exit 0; fi
[ -f "$T/state/$TODAY.done" ] && { echo "already ran today"; exit 0; }
H() { docker exec -i -u hermes -e HOME=/opt/data -w $W hermes "$@"; }               # as the agent's user
R() { docker exec -u root -e HOME=/root -e OUTREACH_LOG=/root/outreach/send-log.csv -w /root/outreach hermes "$@"; }
note() { H hermes send -t telegram -q -s "eazy/access outreach $TODAY" "$1" </dev/null || true; }
keys_in()  { docker cp -q "$T/secrets" hermes:/root/.config/eazyaccess && docker exec -u root hermes chmod -R go-rwx /root; }
keys_out() { docker exec -u root hermes rm -rf /root/.config/eazyaccess; }
ST=$T/state/$TODAY; rm -rf $ST; mkdir -p $ST; chmod 700 $ST

# 1. checks
docker exec -u root hermes sh -c 'rm -rf /root/outreach /root/.config/eazyaccess; mkdir -p /root/.config' &&
docker cp -q "$T/bin" hermes:/root/outreach && docker cp -q "$T/state/send-log.csv" hermes:/root/outreach/send-log.csv &&
keys_in || { keys_out; note "Not run: could not stage trusted scripts. Nothing sent."; exit 1; }
R python3 /root/outreach/gmail-check.py 3 > $ST/checks.txt 2>&1
R python3 /root/outreach/resend-status.py >> $ST/checks.txt 2>&1
keys_out
grep -q GMAIL_CHECK_OK $ST/checks.txt || { note "Not run: Gmail check failed. Nothing sent."; exit 1; }
grep -q RESEND_CHECK_OK $ST/checks.txt || { note "Not run: Resend check failed. Nothing sent."; exit 1; }
H sh -c 'mkdir -p reports outbox; rm -f reports/'"$TODAY"'.checks.txt; cat > reports/'"$TODAY"'.checks.txt' < $ST/checks.txt

# 2. research and drafts (no key in the container)
[ "${SKIP_AGENT:-}" = 1 ] || H sh -c 'timeout 3h hermes --provider openai-codex -m gpt-6-astra -z "$(cat prompt.md)" --yolo' </dev/null > $ST/agent.log 2>&1

# 3. read the outbox and every draft as hermes into root-only storage, then stage keys and send
H cat -- "outbox/$TODAY.tsv" </dev/null > $ST/outbox.tsv 2>/dev/null || : > $ST/outbox.tsv
SENT=0; REF=0; N=0; : > $ST/queue.tsv
while IFS="$(printf '\t')" read -r to subj html txt lead touch; do
  case "$html$txt" in *..*|/*) REF=$((REF+1)); continue;; esac
  case "$html" in inventory/shopify/*.html) ;; *) REF=$((REF+1)); continue;; esac
  case "$txt" in inventory/shopify/*.txt) ;; *) REF=$((REF+1)); continue;; esac
  N=$((N+1))
  H cat -- "$html" </dev/null > $ST/$N.html 2>/dev/null && H cat -- "$txt" </dev/null > $ST/$N.txt 2>/dev/null \
    && [ -s $ST/$N.html ] && [ -s $ST/$N.txt ] || { REF=$((REF+1)); continue; }
  printf '%s\t%s\t%s\t%s\t%s\n' "$N" "$to" "$subj" "$lead" "$touch" >> $ST/queue.tsv
done < $ST/outbox.tsv
if [ -s $ST/queue.tsv ]; then
  keys_in || { keys_out; note "Not run: could not stage keys for sending. Nothing sent."; exit 1; }
  while IFS="$(printf '\t')" read -r n to subj lead touch; do
    docker exec -i -u root hermes sh -c 'cat > /root/outreach/m.html' < $ST/$n.html &&
    docker exec -i -u root hermes sh -c 'cat > /root/outreach/m.txt' < $ST/$n.txt || { REF=$((REF+1)); continue; }
    if R node /root/outreach/send-resend.mjs "$to" "$subj" /root/outreach/m.html /root/outreach/m.txt "$lead" "$touch" </dev/null; then SENT=$((SENT+1)); sleep 30; else REF=$((REF+1)); fi
  done < $ST/queue.tsv
  keys_out
fi
docker exec -u root hermes cat /root/outreach/send-log.csv > $ST/send-log.csv && [ -s $ST/send-log.csv ] && cp $ST/send-log.csv $T/state/send-log.csv
docker exec -u root hermes rm -f /root/outreach/m.html /root/outreach/m.txt
H sh -c 'rm -f inventory/shopify/leads/outreach/send-log.csv; cat > inventory/shopify/leads/outreach/send-log.csv' < $T/state/send-log.csv
touch $T/state/$TODAY.done
B=$(H head -c 3500 -- "reports/$TODAY.txt" </dev/null 2>/dev/null) || B="(Hermes wrote no report.)"
note "$B

Runner: $SENT sent, $REF refused or skipped."
