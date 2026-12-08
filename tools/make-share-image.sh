#!/usr/bin/env bash
# Renders tools/share-image.html to Images/share-image.jpg (1200x630) with headless Chrome.
set -euo pipefail
cd "$(dirname "$0")/.."
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
chrome=$(command -v google-chrome-stable || command -v google-chrome || command -v chromium)
"$chrome" --headless=new --no-sandbox --hide-scrollbars --user-data-dir="$tmp/profile" \
  --allow-file-access-from-files --window-size=1200,630 --force-device-scale-factor=1 \
  --virtual-time-budget=6000 --screenshot="$tmp/share.png" "file://$PWD/tools/share-image.html" >/dev/null 2>&1
magick "$tmp/share.png" -strip -quality 86 -sampling-factor 4:2:0 Images/share-image.jpg
magick identify -format "Images/share-image.jpg: %wx%h, %b\n" Images/share-image.jpg
