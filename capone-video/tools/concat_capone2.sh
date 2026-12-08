#!/usr/bin/env bash
# Gabung 6 bagian render v2 dengan filter concat (aman walau timebase/pix_fmt tiap bagian berbeda), lalu mux audio.
set -euo pipefail
cd "$(dirname "$0")/.."
IN=(); F=""
for i in 0 1 2 3 4 5; do IN+=(-i out/parts2/part$i.mp4); F+="[$i:v]setpts=PTS-STARTPTS,fps=30,format=yuv420p[v$i];"; done
F+="[v0][v1][v2][v3][v4][v5]concat=n=6:v=1:a=0[v]"
ffmpeg -v error -y "${IN[@]}" -filter_complex "$F" -map "[v]" -c:v libx264 -crf 17 -preset medium -threads 3 -color_range tv out/capone2_video_only.mp4
echo "frames: $(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 out/capone2_video_only.mp4)"
ffmpeg -v error -y -i out/capone2_video_only.mp4 -i audio2/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart out/capone2_final.mp4
ffmpeg -v error -y -i out/capone2_final.mp4 -c:v libx264 -crf 25 -preset medium -threads 3 -c:a copy -movflags +faststart out/capone2_share.mp4
echo CONCAT_OK
