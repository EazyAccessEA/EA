#!/bin/sh
# Gate R4: every non-heading, non-blank line in shopify-rules.md must carry
# "[src: URL, fetched YYYY-MM-DD]" or say "NOT VERIFIED". Exits 1 otherwise.
f="${1:-$(dirname "$0")/shopify-rules.md}"
bad=$(grep -n -v -E '^[[:space:]]*$|^#' "$f" | grep -v -E '\[src: https?://[^ ,]+, fetched [0-9]{4}-[0-9]{2}-[0-9]{2}\]|NOT VERIFIED')
if [ -n "$bad" ]; then
  echo "FAIL: lines without a source or NOT VERIFIED in $f:"
  echo "$bad"
  exit 1
fi
echo "PASS: $(grep -c -v -E '^[[:space:]]*$|^#' "$f") lines checked in $f, all sourced or NOT VERIFIED"
