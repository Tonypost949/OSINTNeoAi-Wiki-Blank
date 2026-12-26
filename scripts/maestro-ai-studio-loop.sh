#!/usr/bin/env bash
# AI Studio export/test loop (terminal). Fail-closed: no Maestro = no pass.
set -u
cd "$(dirname "$0")/.." || exit 2
MAESTRO="$(command -v maestro || true)"
[ -z "$MAESTRO" ] && [ -x "$HOME/.maestro/bin/maestro" ] && MAESTRO="$HOME/.maestro/bin/maestro"
if [ -z "$MAESTRO" ]; then echo "MAESTRO NOT INSTALLED — test NOT run, NOT a pass"; exit 2; fi
"$MAESTRO" --version || exit 2
python3 -m http.server 8765 --bind 127.0.0.1 >/tmp/wiki-maestro-http.log 2>&1 &
SRV=$!; trap 'kill $SRV 2>/dev/null' EXIT
sleep 1
WIKI_URL="http://127.0.0.1:8765" "$MAESTRO" test .maestro/wiki-blank-web.yaml
