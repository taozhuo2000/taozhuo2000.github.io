#!/usr/bin/env bash
# Builds the WebP files shown on the site from the original paper figures.
#
#   images/papers/<paper>/<figure>.png    the original figure; never changed, opened when a reader zooms in
#   images/papers/<paper>/<figure>.webp   display copy, at most 1600px wide
#   images/papers/<paper>/card-*.webp     one part of a figure, cut out for a publication or blog card
#
# Run it again after adding or replacing a figure:  bash scripts/build-figures.sh
# It needs cwebp (macOS: brew install webp).
set -euo pipefail
cd "$(dirname "$0")/../images/papers"

if ! command -v cwebp >/dev/null; then
  echo "cwebp not found. On macOS, install it with: brew install webp" >&2
  exit 1
fi

encode() {
  cwebp -quiet -sharp_yuv -m 6 -q 86 -resize_mode down_only "$@"
}

for figure in */*.png; do
  encode -resize 1600 0 "$figure" -o "${figure%.png}.webp"
done

# card <figure> <x> <y> <width> <height> <card name>
card() {
  encode -crop "$2" "$3" "$4" "$5" -resize 880 0 "$1" -o "${1%/*}/card-$6.webp"
}

# Beside each paper in publication lists. One example per crop, so that it stays readable when small.
card cotel/qualitative.png 8 6 1080 474 paper
card dqr-detr/qualitative.png 8 14 1072 428 paper
card qacap/gradcam-comparison.png 0 134 1011 315 paper

# On the blog cards: a different example, since the homepage shows both.
card cotel/intro.png 372 4 1346 676 post
card dqr-detr/qualitative.png 1112 0 1088 440 post
card qacap/gradcam-comparison.png 0 452 1011 363 post
