#!/bin/sh
set -eu
python tools/cover.py
node -e "require('sharp')('/tmp/type.svg').png().toFile('/tmp/type.png')"
convert dist/assets/gate.webp -resize 1200x630^ -gravity center -extent 1200x630 /tmp/type.png -composite -quality 91 dist/assets/cover.jpg
