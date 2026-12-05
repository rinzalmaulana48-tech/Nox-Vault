#!/usr/bin/env bash
# Buat proyek video baru gaya Born In Animate dari template.
# Pakai: bash scripts/new_project.sh <folder-proyek> [vo.mp3|vo.wav]
# Hasil: folder Remotion siap pakai (npm install sudah jalan), VO diubah ke public/vo.wav (48 kHz mono) bila diberikan.
set -euo pipefail
SKILL="$(cd "$(dirname "$0")/.." && pwd)"
DEST="${1:?folder proyek}"; VO="${2:-}"
if [ -e "$DEST/src" ]; then echo "STOP: $DEST/src sudah ada (tidak ditimpa)"; exit 1; fi
mkdir -p "$DEST"
cp -r "$SKILL/template/." "$DEST/"
mkdir -p "$DEST/scripts" "$DEST/out" "$DEST/assets/music"
cp "$SKILL"/scripts/*.py "$SKILL"/scripts/*.sh "$DEST/scripts/"
rm -f "$DEST/scripts/new_project.sh"
cp "$SKILL/scripts/audio_cues.example.json" "$DEST/audio_cues.json"
printf 'node_modules/\nout/\naudio/\npublic/vo.wav\nassets/*.mp3\nassets/music/\n' > "$DEST/.gitignore"
if [ -n "$VO" ]; then
  ffmpeg -v error -y -i "$VO" -ar 48000 -ac 1 "$DEST/public/vo.wav"
  echo "VO: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$DEST/public/vo.wav") detik -> set END di src/Film.tsx"
fi
( cd "$DEST" && npm install --no-audit --no-fund >/dev/null && echo "npm install OK" )
echo "Siap: $DEST  (npx remotion studio src/index.ts)"
