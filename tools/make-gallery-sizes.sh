#!/usr/bin/env bash
# Makes the smaller copies the screenshot gallery loads:
#   sized/<name>-1280.webp for the slider and sized/<name>-320.webp for the thumbnails.
# Full screen uses the original file. Existing copies are skipped; pass --force to redo them.
# Needs ImageMagick 7 (magick).
set -euo pipefail
cd "$(dirname "$0")/.."
force=${1:-}
find "Images/Project Screenshots" -path '*/sized' -prune -o -type f -name '*.webp' -print | while IFS= read -r src; do
  dir=$(dirname "$src"); name=$(basename "$src" .webp)
  mkdir -p "$dir/sized"
  for w in 1280 320; do
    out="$dir/sized/$name-$w.webp"
    [ -f "$out" ] && [ "$force" != "--force" ] && continue
    q=$([ "$w" = 320 ] && echo 70 || echo 80)
    magick "$src" -strip -resize "${w}x>" -quality "$q" "$out"
    echo "made $out"
  done
done
