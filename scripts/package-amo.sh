#!/bin/sh
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
OUT="$ROOT/web-ext-artifacts"
mkdir -p "$OUT"
rm -f "$OUT/DarkMode-0.1.0.zip"
cd "$ROOT"
zip -q -r "$OUT/DarkMode-0.1.0.zip" \
  manifest.json LICENSE content.js dark-mode.css popup.html popup.css popup.js icons \
  -x 'icons/logo.png'
printf 'Created %s\n' "$OUT/DarkMode-0.1.0.zip"
