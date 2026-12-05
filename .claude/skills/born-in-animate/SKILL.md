---
name: born-in-animate
description: Gaya video "Born In Animate", gaya video Al Capone ("If You Had Been Born as Al Capone"). Biografi orang kedua ("you…") dari lahir sampai akhir, animasi 2D vektor semi-realis bergaris tipis, kamera 2.5D parallax yang selalu bergerak, shot pendek 1.5–3.5 detik, kartu bab hitam, label lokasi, judul nama, stempel REMEMBER, balon dialog, split-screen telepon, kilas balik sepia, musik latar + SFX sintetis, dan VO tanpa subtitle terbakar. Dibuat dengan Remotion. Pakai saat pengguna minta "gaya Born In Animate", "gaya/style video Capone", "If you had been born as …", "video biografi tokoh seperti video Capone", atau ingin membuat video sejenis dengan tokoh lain.
---

# Born In Animate

Skill ini membakukan gaya video **Al Capone v3** (`capone-video/` di repo ini; 10 menit, 254 shot) supaya bisa dipakai ulang untuk tokoh lain. Isinya:
- template Remotion lengkap: rig karakter, lokasi, properti, kamera, overlay, dan audio;
- skrip untuk render, mixing, dan pengecekan;
- pustaka contoh 250 shot.

Contoh hasil:
- `examples/capone/contact_sheet_tiap10dtk.jpg` berisi video Capone, satu frame tiap 10 detik.
- `examples/starter_template_sheet.jpg` berisi starter template.

**Baca sesuai tahap:**
| Tahap | File |
|---|---|
| Naskah dan struktur cerita | `references/struktur-cerita.md` |
| Karakter, warna, garis, pose, tangan, dan properti | `references/gaya-visual.md` |
| Shot, kamera, framing, dan lokasi | `references/bahasa-kamera.md` |
| Overlay teks dan grafis | `references/paket-visual.md` |
| Musik, SFX, dan mixing | `references/audio.md` |
| Render dan QA, beserta 20 kesalahan yang pernah terjadi | `references/qa-dan-pelajaran.md` |

---

## Alur kerja (berurutan)

### 1. Naskah (belum ada animasi)
1. Tentukan tokohnya: tokoh sejarah, tokoh publik domain, atau tokoh fiktif milik pengguna. **Jangan** memakai karakter game, film, atau IP milik orang lain.
2. Tulis narasi orang kedua dengan struktur yang dijelaskan di `struktur-cerita.md`:
   - cold open berisi angka dan bocoran;
   - kartu bab;
   - 2–3 motif "REMEMBER" yang dibayar di akhir;
   - CTA tengah;
   - bookend;
   - pertanyaan penutup.
3. Kirim naskahnya, lalu **tunggu persetujuan atau file VO dari pengguna.** Jangan mulai animasi sebelum VO ada, karena semua waktu shot mengikuti VO.

### 2. Proyek dan timestamp
```bash
bash .claude/skills/born-in-animate/scripts/new_project.sh <folder> <vo.mp3>   # salin template, VO -> public/vo.wav, npm install
cd <folder>
python3 scripts/transcribe.py public/vo.wav src/vo_words_raw.json             # timestamp per kata (faster-whisper)
python3 scripts/align_script.py naskah.txt src/vo_words_raw.json src/vo_words.json   # ejaan dari naskah, waktu dari audio
```
- Setel `END` di `src/Film.tsx` sama dengan durasi VO.
- Setel `BRAND` di `src/brand.ts` (watermark dan kartu bab).
- **Dengarkan atau baca transkripnya.** Kalau VO berbeda dari naskah, ikuti VO dan beri tahu pengguna.

### 3. Storyboard
- Satu shot untuk tiap frasa VO, 1,5–3,5 detik (Capone rata-rata 2,4 detik).
- Tulis tabelnya: detik mulai → kalimat VO → visual (siapa, di mana, tangan memegang apa) → kamera → overlay.
- **Setiap kata kerja di narasi harus terlihat di layar.** "He cuts hair" berarti gunting bergerak di tangan.
- Kalimat abstrak diubah jadi adegan nyata, bukan layar berisi teks saja.

### 4. Animasi
- Satu file per bab: `src/shots/s1.tsx`, `s2.tsx`, ….
- Setiap shot adalah `React.FC<SP>`, dan file mengekspor `ROWS = [[detik, Shot], …]`.
- Gabungkan semua `ROWS` di `src/Film.tsx`.
- Pola dasar setiap shot:
  ```tsx
  const X01: React.FC<SP> = ({f, d}) => (
    <Sc cam={push(f, d, 1.0, 1.06)} bg={<Office uid="x1o" />} blur={6}
      mid={<Tokoh f={f} uid="x1t" {...MCU(1200)} mouth="talk" pose={phoneEar('R')} />}>
      <LocTag f={f} text="CHICAGO" sub="1925" at={6} />
    </Sc>
  );
  ```
- Tokoh baru dibuat dengan `mk(OUT.x, {wajah}, hs, bw)`. Contohnya `Vito` di `template/src/shots/s1.tsx`.
- Figuran memakai `<Extra i={n} kind="…">`, dan setiap indeks menghasilkan orang yang berbeda.
- Cari shot serupa di `examples/capone/shots/s1–s6.tsx` lalu sesuaikan. Pustaka itu sudah mencakup sekitar 250 pola: telepon, amplop, koran, sidang, penjara, kerumunan, insert tangan, dan lainnya.

### 5. Cek frame (wajib, sebelum render penuh)
```bash
COMP=Film node stills.mjs out/st <frame> <frame> ...    # skala 0.5
```
- Periksa **setiap shot** di titik sekitar 60% durasinya, lalu cocokkan dengan kalimat VO pada waktu yang sama.
- Gunakan daftar periksa di `qa-dan-pelajaran.md`: wajah, tangan dan properti, pose, figuran kembar, dan lingkungan yang kosong.

### 6. Render, audio, dan gabung
```bash
bash scripts/render_parts.sh Film 3000            # beberapa bagian, 2 paralel, --concurrency=1 --gl=swangle
python3 scripts/make_audio.py --vo public/vo.wav --out audio/ --dur <END>   # pakai audio_cues.json
python3 scripts/check_balance.py audio            # VO harus >= 6 dB di atas bed
bash scripts/concat_parts.sh                      # filter concat + mux -> out/final.mp4, out/share.mp4
bash scripts/contact_sheet.sh out/final.mp4 out/sheets   # cek FILE FINAL per detik + deteksi frame beku
```
- Musik latar dari pengguna diletakkan di `assets/music/`, dan potongannya diatur di `audio_cues.json`.
- Kalau belum ada musik, buat musik sintetis orisinal. Jangan memakai lagu berhak cipta.

### 7. Kirim
- Kirim `out/share.mp4`.
- Laporkan isi per bab, apa yang **belum** diperiksa (misalnya belum didengar langsung), dan lokasi proyek.
- Jangan commit `out/`, `audio/`, `public/vo.wav`, atau `assets/music/`.

---

## Ciri gaya (ringkas)
| Unsur | Nilai |
|---|---|
| Format | 1920×1080, 30 fps, H.264 + AAC, sekitar 10 menit, sekitar 250 shot |
| Karakter | Vektor semi-realis, proporsi dewasa normal (bukan kepala besar). Garis `#1d1820` tipis, warna datar, satu tingkat bayangan cel, kelopak mata berat, wajah simetris menghadap depan |
| Palet | Hangat dan gelap: kayu, bata, krem `#fff3dc`, merah `#c8283c`, emas `#ffcf5a`. Warna per era: sepia untuk kilas balik, abu-biru untuk penjara, oranye senja untuk Florida |
| Kamera | Tidak pernah diam: `push` 1.00→1.05–1.12 atau `drift`. Latar diblur 4–12 px, dengan parallax bg/mid/fg |
| Framing | Kebanyakan MCU/CU/MED, wide hanya untuk lokasi baru. Insert tangan close-up untuk setiap aksi |
| Teks | Tanpa subtitle terbakar. Hanya label lokasi, judul nama, kata atau angka, stempel REMEMBER, balon, dan panah nama |
| Lapisan atas | Vignette 0.42, grain, watermark `BRAND.handle` di kanan atas |
| Audio | VO di depan, musik di-duck 70%, whoosh di tiap potongan, boom di kartu bab, master −14 LUFS |

## Catatan lingkungan
- Kebutuhan: Node + npm, ffmpeg, Python (numpy, scipy, Pillow), faster-whisper, dan Chromium di `/opt/pw-browsers/chromium`.
- Render 10 menit (18.000 frame) memakan waktu sekitar 30 menit di container cloud: 6 bagian × 3.000 frame, 2 proses paralel.
- Skill ini ada di repo (`.claude/skills/born-in-animate/`), jadi tidak hilang saat container direset.
