#!/usr/bin/env bash
# Render film panjang dalam beberapa bagian (2 proses paralel, masing-masing --concurrency=1 --gl=swangle).
# Pakai: bash scripts/render_parts.sh [KOMPOSISI=Film] [FRAME_PER_BAGIAN=3000]
# Bagian yang sudah selesai (out/parts/partN.mp4.done) dilewati, jadi aman diulang setelah gagal.
set -uo pipefail
cd "$(dirname "$0")/.."
COMP="${1:-Film}"; STEP="${2:-3000}"
# baris "Film  30  1920x1080  900 (30.00 sec)" -> 900
TOTAL=$(npx remotion compositions src/index.ts 2>/dev/null | awk -v c="$COMP" '$1==c {for(i=1;i<NF;i++) if($i ~ /^[0-9]+$/ && $(i+1) ~ /^\(/) print $i}' | head -1)
[ -n "$TOTAL" ] || { echo "tidak bisa membaca durasi $COMP"; exit 1; }
mkdir -p out/parts
R=(); s=0; while [ $s -lt $TOTAL ]; do e=$((s+STEP-1)); [ $e -ge $TOTAL ] && e=$((TOTAL-1)); R+=("$s-$e"); s=$((e+1)); done
echo "$COMP: $TOTAL frame, ${#R[@]} bagian"
one() {
  local i=$1 P=out/parts/part$1.mp4
  if [ -s "$P.done" ]; then echo "skip part$i"; return 0; fi
  echo "START part$i ${R[$i]} $(date +%T)"
  npx remotion render src/index.ts "$COMP" "$P" --concurrency=1 --gl=swangle --crf=18 --muted --frames="${R[$i]}" > out/parts/log$i.txt 2>&1
  if [ -s "$P" ]; then echo ok > "$P.done"; echo "DONE part$i $(date +%T)"; else echo "FAIL part$i (lihat out/parts/log$i.txt)"; fi
}
( for ((i=0;i<${#R[@]};i+=2)); do one $i; done ) &
( for ((i=1;i<${#R[@]};i+=2)); do one $i; done ) &
wait
for ((i=0;i<${#R[@]};i++)); do [ -s out/parts/part$i.mp4.done ] || { echo "MISSING part$i"; exit 1; }; done
echo "${#R[@]}" > out/parts/count
echo "RENDER OK -> jalankan: bash scripts/concat_parts.sh"
