#!/usr/bin/env bash
# Cek FILE FINAL per detik: ekstrak 1 frame/detik -> lembar kontak 10x6 (tiap lembar = 60 detik) + cek glitch.
# Pakai: bash scripts/contact_sheet.sh out/final.mp4 out/sheets
set -euo pipefail
V="${1:?video}"; D="${2:-out/sheets}"
mkdir -p "$D/fr"
ffmpeg -v error -y -i "$V" -vf "fps=1,scale=320:-1" "$D/fr/s%04d.jpg"
ffmpeg -v error -y -pattern_type glob -i "$D/fr/s*.jpg" -vf "tile=10x6:padding=4:color=black" "$D/sheet_%02d.jpg"
ls "$D"/sheet_*.jpg
# frame beku: detik berurutan yang identik lebih dari 8 detik = curiga (render/concat gagal)
python3 - "$D/fr" <<'PY'
import sys, glob, numpy as np
from PIL import Image
fs = sorted(glob.glob(sys.argv[1] + '/s*.jpg')); prev = None; run = 0; bad = []
for i, f in enumerate(fs):
    a = np.asarray(Image.open(f).convert('L'), dtype=np.float32)
    if prev is not None and np.abs(a - prev).mean() < 0.6: run += 1
    else:
        if run >= 8: bad.append((i - run - 1, i - 1))
        run = 0
    prev = a
if run >= 8: bad.append((len(fs) - run - 1, len(fs) - 1))
print('beku >8 dtk:', bad if bad else 'tidak ada')
PY
