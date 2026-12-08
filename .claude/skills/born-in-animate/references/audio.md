# Audio: VO, musik latar, SFX, mixing

Semua dikerjakan `scripts/make_audio.py` (numpy, scipy, ffmpeg), dikendalikan oleh `audio_cues.json` di root proyek.

## Lapisan
1. **VO**
   - Dikompresi (ratio 3), dibatasi, lalu dinormalisasi ke puncak 0.85.
   - VO selalu di depan.
2. **Musik latar**
   - File dari pengguna di `assets/music/` (Capone memakai 3 lagu jazz/noir: Speakeasy Shadows, Prohibition Swing, Cellblock Echoes).
   - Setiap lagu disamakan kerasnya, lalu dipotong sesuai bab di `"music"`, dengan crossfade 1,5–2 detik.
   - Ganti lagu di pergantian babak besar. Contoh Capone: awal → bos (jazz cepat) → kembali → penjara (gelap).
   - Musik di-**duck 70%** saat VO bicara (detektor RMS 20 ms, ditahan 0,6 detik), dan pita 300–3500 Hz-nya dipotong lagi supaya kata-kata jelas.
   - `"music_dips"` menurunkan musik di CTA tengah dan momen hening.
3. **SFX sintetis** (orisinal, tanpa file luar)
   - Otomatis dari kode shot di `src/shots/s*.tsx`:
     - whoosh pelan di setiap potongan shot, kiri dan kanan bergantian
     - boom + whoosh di setiap kartu bab (komponen bernama `C1`, `C2`, …)
     - `Stamp` → bunyi stempel
     - `NameTitle` → whoosh + boom kecil
     - `Word` → pop
     - `LocTag` dan `Arrow` → swish
     - `Bubble` → blip
     - `Newspaper` → kertas
     - `Cross` → sabetan
     - `FlashW` dan `const fl = […]` → blitz kamera
   - SFX khusus per shot ditulis di `"sfx"` dengan format `["NamaShot", frameLokal, "ekspresi", gain, pan]`. Fungsi synth yang tersedia: `whoosh rustle scribble metal creak boom thump stamp camflash blip glass knock drip foghorn gull waves wind tick beep train whistle sweep whisper crash splash jingle typewriter`.
     - Contoh ombak: `["L01", 0, "waves(8.0, 1)", 0.05, 0]`
     - Contoh pintu sel: `["P11", 12, "boom(2.6, 1, 34)", 0.75, 0]`
   - `"quiet"` menandai rentang tanpa whoosh, untuk adegan hening yang diceritakan lewat SFX.
   - Tembakan dibuat teredam (`thump`) dan tidak realistis.

## Target
- Master −14 LUFS (diulang sampai selisihnya < 0,3), puncak < −0,3 dBFS.
- `check_balance.py audio`: median VO di atas bed (musik + SFX) ≥ 20 dB, dan tidak ada jendela 0,5 detik yang < 6 dB. Kalau ada, turunkan musik atau SFX di detik itu.
- Keluaran: `audio/mix.wav` (final), `music.wav`, `sfx.wav`, `bed.wav`, `vo_only.wav`.

## Tanpa musik dari pengguna
Buat musik sintetis orisinal. Fungsi instrumen sudah ada di skrip: `pad`, `piano`, `pluck_bass`, `brass`, `brush`, `kick`, `ride`, `pizz`, `musicbox`, `bell`. Contoh komposisinya ada di `capone-video/tools/make_audio_capone.py` (v1). **Jangan** memakai lagu komersial atau lagu yang sedang tren.
