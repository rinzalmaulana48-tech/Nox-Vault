# Render, QA, dan pelajaran dari video Capone

## Render
- **Wajib** memakai `--concurrency=1 --gl=swangle`, karena di container cloud nilai yang lebih tinggi membuat Chromium crash.
- `scripts/render_parts.sh Film 3000` membagi film menjadi beberapa bagian dan menjalankan 2 proses paralel. Bagian yang sudah `.done` dilewati, jadi aman dijalankan ulang. Untuk 10 menit, waktunya sekitar 30 menit.
- `scripts/concat_parts.sh` menggabungkan bagian dengan **filter concat**.
  - **Jangan** memakai concat demuxer `-c copy` pada bagian dari render yang berbeda waktu. Timebase-nya bisa berbeda, dan hasilnya frame beku selama beberapa menit. Ini pernah terjadi di Capone v2: detik 300–500 membeku.
- Kirim `out/share.mp4` (CRF 25, sekitar 150 MB untuk 10 menit). `out/final.mp4` (CRF 17) disimpan sebagai master.

## Langkah QA (urut)
1. **Sebelum render:** buat still di titik sekitar 60% durasi **setiap shot** (`node stills.mjs`, skala 0.5), lalu cocokkan dengan kalimat VO pada waktu yang sama.
2. **Sesudah render:** jalankan `scripts/contact_sheet.sh out/final.mp4` pada **file final**, bukan pada bagian-bagiannya. Periksa lembar kontak per 60 detik dan pastikan `beku >8 dtk: tidak ada`.
3. Untuk audio, jalankan `check_balance.py`. Kalau sempat, dengarkan potongan 30 detik di cold open, CTA, dan bab penjara.
4. Laporkan dengan jujur apa yang tidak bisa dicek, misalnya belum didengar langsung atau belum ditonton real-time.

## Daftar periksa per shot (dari 254 shot Capone v2 → v3)
**Wajah dan ekspresi**
- [ ] Wajah pemeran pendukung simetris dan menghadap depan, tidak miring. Penyebab lama: wajah 3/4 dipakai di badan yang menghadap depan, dan ini mengenai 69 shot.
- [ ] Ekspresi cocok dengan narasi: korban kaget, bukan tersenyum. Tokoh di sel gelap tidak ceria. Tokoh yang bingung tidak tersenyum santai.
- [ ] Perban atau luka berada di tempat yang disebut narasi (pipi kiri, bukan hidung).

**Tangan dan properti** (masalah terbesar v2)
- [ ] Setiap benda **digenggam**: tidak melayang di depan kepalan, tidak menempel di punggung tangan, tidak menutupi kepala.
- [ ] Kata kerja di narasi **bergerak** di layar: gunting membuka-menutup, jarum jahit naik-turun, pena menulis, sapu maju-mundur, palu mengetuk, kapak mengayun.
- [ ] Telepon menempel di telinga. Bayi digendong dua lengan. Jabat tangan memperlihatkan jari. Kunci terlihat sebagai gantungan kunci, bukan bola.
- [ ] Kamera wartawan dipegang di depan wajah, dengan lampu kilat di tangan.

**Pose**
- [ ] Narasi "sitting" berarti tokoh benar-benar duduk (`sit`, `Seat`, `ChairBack`, `sitHands`).
- [ ] Tangan di pinggang bukan pose bawaan. Lengan tidak lurus kaku seperti papan atau orang-orangan sawah.
- [ ] Orang menghadap dinding: telapak menempel di dinding dan kepala menunduk (`wallPose`), bukan tangan membentuk huruf Y.
- [ ] Orang jatuh terbaring di lantai, bukan papan miring yang melayang.
- [ ] Berjalan memakai `walkPose` (lutut menekuk, badan naik-turun), bukan meluncur.

**Figuran dan kerumunan**
- [ ] Tidak ada figuran kembar: indeks `Extra` berbeda, tinggi dan baju bervariasi.
- [ ] Angka di narasi masuk akal di layar. "10.000 pelayat" tidak boleh hanya 8 orang; pakai baris berlapis dan siluet.

**Lingkungan**
- [ ] Lokasi sesuai narasi. "Working the door" berarti ada pintunya. Rumah tokoh A tidak dipakai untuk tokoh B.
- [ ] Ada 3 lapis kedalaman, tekstur, properti kecil, cahaya berarah, dan bayangan lantai. Tidak ada dinding polos atau fasad yang diulang-ulang.
- [ ] Benda historis tepat era (mobil 1920-an, bukan mobil generik).

**Grafis**
- [ ] Tidak ada shot yang hanya berisi teks atau simbol abstrak. Ganti dengan aksi nyata (penyakit menjadi tokoh lemah di ranjang rumah sakit; "the others do the rest" menjadi bayangan dan kilat tembakan).
- [ ] Peta tidak di-zoom sampai hanya terlihat satu warna polos.

## Kesalahan teknis yang pernah terjadi
- Frame beku 3 menit karena concat demuxer → sekarang wajib filter concat dan cek file final.
- Waktu ganda di `ROWS` (dua shot di detik yang sama) membuat durasi shot 0 → urutkan `ROWS` dan pastikan setiap detik unik.
- `uid` ganda dalam satu frame membuat clipPath bertabrakan, dan wajah terpotong → `uid` harus unik per instance.
- `END` lebih pendek dari VO memotong kalimat terakhir → `END` = durasi `public/vo.wav`.
