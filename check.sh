#!/bin/sh
set -eu
cd "$(dirname "$0")"
node local-api.mjs &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
sleep 1
kill -0 "$server"
mkdir -p results
for file in 22.10/*.js 29.10/*.js; do
  log="results/$(basename "$file" .js).txt"
  if k6 run --no-usage-report --quiet -e LOCAL_API=1 "$file" > "$log" 2>&1; then
    printf '%s  ' "$file"
    grep checks_succeeded "$log"
  else
    cat "$log"
    exit 1
  fi
done
