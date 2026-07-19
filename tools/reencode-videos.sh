#!/usr/bin/env bash
# Re-encode project videos for the web and generate poster images.
#
# - Scales down to max 1920px wide, H.264 CRF 23, faststart for streaming.
# - Replaces each .mp4 IN PLACE, but only if the result is smaller.
#   (Original full-quality files remain available in git history.)
# - Writes a poster frame for each video:
#     assets/videos/projects/1/Foo.mp4
#       -> assets/images/derived/videos/projects/1/Foo-poster.webp
#
# Requires ffmpeg. Re-run after adding videos (already-small files are
# simply kept; posters are refreshed).
set -euo pipefail
cd "$(dirname "$0")/.."

find assets/videos/projects -type f -iname '*.mp4' | sort | while read -r src; do
  rel="${src#assets/videos/}"
  posterdir="assets/images/derived/videos/$(dirname "$rel")"
  poster="${posterdir}/$(basename "${src%.*}")-poster.webp"
  mkdir -p "$posterdir"

  tmp="${src%.mp4}.tmp.mp4"
  ffmpeg -nostdin -loglevel error -y -i "$src" \
    -vf "scale='min(1920,iw)':-2" \
    -c:v libx264 -crf 23 -preset medium -pix_fmt yuv420p \
    -c:a aac -b:a 128k \
    -movflags +faststart \
    "$tmp"

  if [ "$(stat -c%s "$tmp")" -lt "$(stat -c%s "$src")" ]; then
    mv "$tmp" "$src"
    echo "reencoded: $src"
  else
    rm "$tmp"
    echo "kept (already smaller): $src"
  fi

  ffmpeg -nostdin -loglevel error -y -ss 1 -i "$src" \
    -frames:v 1 -vf "scale='min(960,iw)':-1" \
    -c:v libwebp -quality 80 \
    "$poster"
done
echo "ALL VIDEOS DONE"
