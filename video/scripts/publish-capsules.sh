#!/bin/sh
# TUTOR-CAPSULE2 — compresses rendered capsules (video/out/<slug>-<locale>.mp4)
# into the web app (public/training/capsules), streaming-ready (~5 MB each).
#   sh video/scripts/publish-capsules.sh [slug ...]
cd "$(dirname "$0")/../.." || exit 1
FF=video/node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe
[ -x "$FF" ] || FF=ffmpeg
mkdir -p public/training/capsules
SLUGS=${*:-"welcome platform safety pedagogy online families policies"}
for s in $SLUGS; do for loc in fr en; do
  src=video/out/$s-$loc.mp4
  [ -f "$src" ] || { echo "missing $src"; continue; }
  "$FF" -hide_banner -loglevel error -y -i "$src" -c:v libx264 -crf 30 -preset slow -tune animation -pix_fmt yuv420p \
    -c:a aac -b:a 112k -movflags +faststart "public/training/capsules/$s-$loc.mp4" && echo "published $s-$loc"
done; done
