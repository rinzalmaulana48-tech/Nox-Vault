#!/usr/bin/env bash
# Gabung bagian render dengan FILTER concat (bukan concat demuxer: timebase tiap bagian bisa beda -> frame beku!),
# lalu mux audio/mix.wav. Keluaran: out/video_only.mp4, out/final.mp4 (CRF 17), out/share.mp4 (CRF 25, kecil).
set -euo pipefail
cd "$(dirname "$0")/.."
N=$(cat out/parts/count)
IN=(); F=""; L=""
for ((i=0;i<N;i++)); do IN+=(-i out/parts/part$i.mp4); F+="[$i:v]setpts=PTS-STARTPTS,fps=30,format=yuv420p[v$i];"; L+="[v$i]"; done
F+="${L}concat=n=$N:v=1:a=0[v]"
ffmpeg -v error -y "${IN[@]}" -filter_complex "$F" -map "[v]" -c:v libx264 -crf 17 -preset medium -threads 3 -color_range tv out/video_only.mp4
echo "frames: $(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 out/video_only.mp4)"
if [ -f audio/mix.wav ]; then
  ffmpeg -v error -y -i out/video_only.mp4 -i audio/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest -movflags +faststart out/final.mp4
  ffmpeg -v error -y -i out/final.mp4 -c:v libx264 -crf 25 -preset medium -threads 3 -c:a copy -movflags +faststart out/share.mp4
  echo "OK -> out/final.mp4, out/share.mp4"
else
  echo "audio/mix.wav belum ada: jalankan scripts/make_audio.py lalu ulangi skrip ini"
fi
