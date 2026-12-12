#!/usr/bin/env bash
# Generate responsive WebP variants for all project images.
#
#   assets/images/projects/1/Foo.png
#     -> assets/images/derived/projects/1/Foo-480.webp
#        assets/images/derived/projects/1/Foo-960.webp
#        assets/images/derived/projects/1/Foo-1600.webp
#        assets/images/derived/projects/1/Foo-2560.webp
#        assets/images/derived/projects/1/Foo-3840.webp   (4K: hero + lightbox)
#
# Images narrower than a target width are NOT upscaled - the file is still
# written under that name so every srcset candidate always exists.
#
# Requires ffmpeg with libwebp. Re-run after adding/changing images;
# variants newer than their source are skipped.
set -euo pipefail
cd "$(dirname "$0")/.."

WIDTHS=(480 960 1600 2560 3840)
QUALITY=82

# Images with black letterbox bars baked into the file: crop them out of the
# web variants (the originals stay untouched), otherwise they show as a dark
# line on the 16:9 tiles. Format: ffmpeg crop=w:h:x:y, measured on pure-black
# rows. After changing an entry, delete that image's derived files to rebuild.
declare -A CROP=(
  ["assets/images/projects/7/01_CyberpunkNightclub-01.png"]="crop=iw:ih-354:0:177"   # 177px top + bottom
  ["assets/images/projects/8/01_IGAthenaAgency1_1.png"]="crop=iw:ih-210:0:174"       # 174px top, 36px bottom
  ["assets/images/projects/2/01_MainHallPeople.jpg"]="crop=iw:ih-552:0:276"           # 276px top + bottom
)

find assets/images/projects -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' \) | sort | while read -r src; do
  rel="${src#assets/images/}"
  base="${rel%.*}"
  mkdir -p "assets/images/derived/$(dirname "$rel")"
  for w in "${WIDTHS[@]}"; do
    out="assets/images/derived/${base}-${w}.webp"
    [ "$out" -nt "$src" ] && continue
    ffmpeg -nostdin -loglevel error -y -i "$src" \
      -vf "${CROP[$src]:+${CROP[$src]},}scale='min(iw,${w})':-1" \
      -frames:v 1 -c:v libwebp -quality "$QUALITY" -compression_level 6 \
      "$out"
  done
  echo "variants: $src"
done
echo "ALL IMAGE VARIANTS DONE"
