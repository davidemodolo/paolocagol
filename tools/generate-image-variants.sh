#!/usr/bin/env bash
# Generate responsive WebP variants for all project images.
#
#   assets/images/projects/1/Foo.png
#     -> assets/images/derived/projects/1/Foo-480.webp
#        assets/images/derived/projects/1/Foo-960.webp
#        assets/images/derived/projects/1/Foo-1600.webp
#        assets/images/derived/projects/1/Foo-2560.webp
#
# Images narrower than a target width are NOT upscaled - the file is still
# written under that name so every srcset candidate always exists.
#
# Requires ffmpeg with libwebp. Re-run after adding/changing images;
# variants newer than their source are skipped.
set -euo pipefail
cd "$(dirname "$0")/.."

WIDTHS=(480 960 1600 2560)
QUALITY=82

find assets/images/projects -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' \) | sort | while read -r src; do
  rel="${src#assets/images/}"
  base="${rel%.*}"
  mkdir -p "assets/images/derived/$(dirname "$rel")"
  for w in "${WIDTHS[@]}"; do
    out="assets/images/derived/${base}-${w}.webp"
    [ "$out" -nt "$src" ] && continue
    ffmpeg -nostdin -loglevel error -y -i "$src" \
      -vf "scale='min(iw,${w})':-1" \
      -frames:v 1 -c:v libwebp -quality "$QUALITY" -compression_level 6 \
      "$out"
  done
  echo "variants: $src"
done
echo "ALL IMAGE VARIANTS DONE"
