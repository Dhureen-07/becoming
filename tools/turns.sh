#!/bin/bash
# Fallback rotation sequence, rendered from the same mesh as the live sculpture.
set -euo pipefail
mkdir -p dist/assets/turn
for t in ".35 -.38 .82 0" "-.3 .55 .14 1" ".51 .15 -.55 2"; do
  set -- $t
  for i in {1..35}; do
    RENDER_SIZE=640 python tools/render.py "$1" "$(awk -v y="$2" -v i="$i" 'BEGIN{print y+6.283185*i/36}')" "$3" "$4" | convert -size 640x640 -depth 8 rgba:- -flip -resize 520 -quality 78 dist/assets/turn/$4-$i.webp
  done
done
