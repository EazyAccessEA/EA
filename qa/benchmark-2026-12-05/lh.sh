#!/bin/bash
# usage: lh.sh label url  -> 3 mobile (375x812) + 3 desktop runs, JSON summaries
out="$(dirname "$0")/lh"; label=$1; url=$2
for i in 1 2 3; do
  lighthouse "$url" --quiet --chrome-flags="--headless=new" --output=json --output-path="$out/$label-m$i.json" \
    --form-factor=mobile --screenEmulation.mobile --screenEmulation.width=375 --screenEmulation.height=812 --screenEmulation.deviceScaleFactor=3 >/dev/null 2>&1
  lighthouse "$url" --quiet --chrome-flags="--headless=new" --output=json --output-path="$out/$label-d$i.json" --preset=desktop >/dev/null 2>&1
done
echo "done $label"
