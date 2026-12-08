# If You Had Been Born as Al Capone — video (~10 menit)

Proyek Remotion, komposisi `Capone` (1920×1080, 30 fps, 17.979 frame = 599,3 detik).

## Struktur
- `src/Film.tsx` — daftar shot (waktu mulai → komponen), bab, subtitle karaoke.
- `src/cap/` — karakter gaya 1 (`chars.tsx`), latar/props (`world.tsx`), overlay teks (`kit.tsx`), kamera (`shot.tsx`), shot per bab (`shots1.tsx` … `shots6.tsx`).
- `src/vo_words.json` — timestamp kata dari VO (sudah dikoreksi ejaannya).
- `assets/capone-voiceover-full.mp3` — VO asli.
- `tools/make_audio_capone.py` — musik + SFX sintetis orisinal, ducking, master −14 LUFS.
- `tools/check_balance.py` — cek VO vs latar (pita 300–4000 Hz).
- `tools/render_capone.sh` — render 4 bagian lalu digabung.

## Cara build ulang
```bash
npm install
ffmpeg -i assets/capone-voiceover-full.mp3 -ar 48000 -ac 1 public/vo.wav
bash tools/render_capone.sh                      # -> out/capone_video_only.mp4 (bisu)
python3 tools/make_audio_capone.py --vo public/vo.wav --out audio/ --dur 599.3
python3 tools/check_balance.py
ffmpeg -i out/capone_video_only.mp4 -i audio/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest out/capone_final.mp4
```
Render wajib `--concurrency=1 --gl=swangle` (sudah ada di skrip).
