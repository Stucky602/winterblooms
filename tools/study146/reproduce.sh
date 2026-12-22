#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
out=${1:-"$PWD"}
mkdir -p "$out"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
for name in fixed live control ghost; do
  src=$name
  if [[ $name == fixed || $name == control ]]; then src=../ribbons/$name; fi
  extra=()
  if [[ $name == live || $name == ghost ]]; then src=drop; fi
  if [[ $name == ghost ]]; then extra=(-DGHOST_LAST); fi
  g++ -std=c++17 -O3 "${extra[@]}" "$src.cpp" -o "$tmp/$name"
  "$tmp/$name" "$tmp/$name.bin" > "$tmp/$name.json"
done
cmp "$tmp/live.json" settled.json
g++ -std=c++17 -O3 verify.cpp -o "$tmp/verify"
"$tmp/verify" "$tmp/live.bin"
"$tmp/verify" "$tmp/control.bin"
node ../ribbons/motion.cjs "$tmp"
node check.cjs
cp before.webp "$tmp/"
node review.cjs "$tmp" "$out"
node ../ribbons/movie.cjs "$tmp" | ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgba -s 1280x880 -framerate 30 -i - -an -pix_fmt yuv420p -c:v libx264 -threads 3 -crf 16 -preset veryfast -movflags faststart "$out/Winter-Blooms-Ribbon-Comparison-v1.4.6.mp4"
