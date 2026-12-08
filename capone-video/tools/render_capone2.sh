#!/usr/bin/env bash
# Render v2 dalam 6 bagian, 2 proses paralel (masing-masing --concurrency=1 --gl=swangle)
set -uo pipefail
cd "$(dirname "$0")/.."
mkdir -p out/parts2
R=( "0-2999" "3000-5999" "6000-8999" "9000-11999" "12000-14999" "15000-17978" )
one() {
  local i=$1 P=out/parts2/part$1.mp4
  if [ -s "$P.done" ]; then echo "skip part$i"; return 0; fi
  echo "START part$i ${R[$i]} $(date +%T)"
  npx remotion render src/index.ts Capone2 $P --concurrency=1 --gl=swangle --crf=18 --muted --frames=${R[$i]} > out/parts2/log$i.txt 2>&1
  if [ -s "$P" ]; then echo ok > "$P.done"; echo "DONE part$i $(date +%T)"; else echo "FAIL part$i"; fi
}
( one 0; one 2; one 4 ) &
( one 1; one 3; one 5 ) &
wait
for i in 0 1 2 3 4 5; do [ -s out/parts2/part$i.mp4.done ] || { echo "MISSING part$i"; exit 1; }; done
: > out/parts2/list.txt; for i in 0 1 2 3 4 5; do echo "file 'part$i.mp4'" >> out/parts2/list.txt; done
ffmpeg -v error -y -f concat -safe 0 -i out/parts2/list.txt -c copy out/capone2_video_only.mp4 && echo "ALL DONE $(date +%T)"
