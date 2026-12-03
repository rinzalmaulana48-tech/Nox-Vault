#!/usr/bin/env bash
set -uo pipefail
cd "$(dirname "$0")/.."
mkdir -p out/parts
R=( "0-4499" "4500-8999" "9000-13499" "13500-17978" )
for i in 0 1 2 3; do
  P=out/parts/part$i.mp4
  if [ -s "$P.done" ]; then echo "skip part$i"; continue; fi
  echo "START part$i ${R[$i]} $(date +%T)"
  npx remotion render src/index.ts Capone $P --concurrency=1 --gl=swangle --crf=18 --muted --frames=${R[$i]} 2>&1 | grep -E "Rendered [0-9]+/|Encoded [0-9]+/[0-9]+$|rror" | awk 'NR%40==0 || /rror/' 
  if [ -s "$P" ]; then echo ok > "$P.done"; echo "DONE part$i $(date +%T)"; else echo "FAIL part$i"; exit 1; fi
done
printf "file 'part0.mp4'\nfile 'part1.mp4'\nfile 'part2.mp4'\nfile 'part3.mp4'\n" > out/parts/list.txt
ffmpeg -v error -y -f concat -safe 0 -i out/parts/list.txt -c copy out/capone_video_only.mp4 && echo "ALL DONE $(date +%T)"
