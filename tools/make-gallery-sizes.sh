#!/usr/bin/env bash
# Makes the smaller copies the screenshot gallery loads:
#   sized/<name>-1280.webp for the slider and sized/<name>-320.webp for the thumbnails, plus
#   sized/<name>-2560.webp for high-DPI screens when the original is at least 2560px wide.
# Full screen uses the original file. Existing copies are skipped; pass --force to redo them.
# Pass a folder to only do that one, e.g. "Images/Project Screenshots/Portfolio Website".
# Pass --quality <n> to override the WebP quality of the slider copies (default 80). Screenshots
# with large smooth gradients band at 80; the Portfolio Website ones use --quality 95.
# Sharp RGB-to-YUV conversion is always on: it keeps thin coloured text and edges crisp.
# Needs ImageMagick 7 (magick).
set -euo pipefail
cd "$(dirname "$0")/.."
force=""
root="Images/Project Screenshots"
quality=80
while [ $# -gt 0 ]; do
  case "$1" in
    --force) force="--force" ;;
    --quality) quality="$2"; shift ;;
    *) root="$1" ;;
  esac
  shift
done
find "$root" -path '*/sized' -prune -o -type f -name '*.webp' -print | while IFS= read -r src; do
  dir=$(dirname "$src"); name=$(basename "$src" .webp)
  mkdir -p "$dir/sized"
  widths="1280 320"
  [ "$(magick identify -format '%w' "$src")" -ge 2560 ] && widths="2560 $widths"
  for w in $widths; do
    out="$dir/sized/$name-$w.webp"
    [ -f "$out" ] && [ "$force" != "--force" ] && continue
    q=$([ "$w" = 320 ] && echo 70 || echo "$quality")
    magick "$src" -strip -resize "${w}x>" -quality "$q" -define webp:use-sharp-yuv=true "$out"
    echo "made $out"
  done
done
