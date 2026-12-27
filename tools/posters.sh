#!/bin/sh
set -eu
for t in ".35 -.38 .82 0" "-.3 .55 .14 1" ".51 .15 -.55 2"; do
  set -- $t
  python tools/render.py "$@" | convert -size 1600x1600 -depth 8 rgba:- -flip -resize 1200 -quality 92 dist/assets/knot$4.webp
done
convert dist/assets/knot0.webp -resize 640 -quality 87 dist/assets/knot-compact.webp
