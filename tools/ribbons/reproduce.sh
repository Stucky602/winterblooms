#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
out=${1:-"$PWD"}
mkdir -p "$out"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
g++ -std=c++17 -O3 drop.cpp -o "$tmp/drop"
"$tmp/drop" "$tmp/live.bin" > "$tmp/new.json"
cmp "$tmp/new.json" settled.json
g++ -std=c++17 -O3 verify.cpp -o "$tmp/verify"
"$tmp/verify" "$tmp/live.bin"
g++ -std=c++17 -O3 contacts.cpp -o "$tmp/contacts"
"$tmp/contacts" "$tmp/live.bin"
node check.cjs
node review.cjs "$tmp" "$out"
node landings.cjs "$tmp/live.bin" | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 880x960 -framerate 30 -i - -an -pix_fmt yuv420p -c:v libx264 -threads 3 -crf 16 -preset veryfast -movflags faststart "$out/Winter-Blooms-Ribbon-Drops-v1.4.7.mp4"
