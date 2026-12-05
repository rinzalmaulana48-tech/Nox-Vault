# Paket visual: overlay teks dan grafis

Semua ada di `v2/core.tsx` dan `v2/tpl.tsx`. Prop `at` adalah frame lokal saat elemen muncul; pakai `a(detik)` supaya pas dengan kata di VO. Setiap elemen punya SFX otomatis (lihat `audio.md`).

| Komponen | Tampilan | Kapan dipakai |
|---|---|---|
| `LocTag text sub` | Kotak gelap di kiri bawah dengan strip merah, misalnya "CHICAGO / 1919" | Lokasi atau tahun baru |
| `NameTitle text` | Huruf besar Luckiest Guy, krem dengan outline gelap dan bayangan merah, miring −5° | Pertama kali tokoh penting muncul, atau julukan ("SCARFACE") |
| `ChapterBlack num title` | Layar hitam, lencana mahkota emas, "CHAPTER I" (Playfair), judul besar (Pirata One), dan `BRAND.handle` | Awal setiap bab |
| `Bubble text tail` | Balon krem bergaris gelap dengan ekor l/r/b | Kalimat yang diucapkan tokoh (bukan narator), maksimal 6 kata |
| `Stamp text` | Stempel merah membanting, default "REMEMBER" | Setiap "Remember…", vonis ("GUILTY: TAX EVASION"), status ("UNSOLVED") |
| `Arrow name` | Nama dengan panah melengkung yang tergambar ke tokoh | Mengenalkan tokoh dalam satu frame ("YOUR FATHER") |
| `Word t` | Angka atau kata besar yang membesar lalu mengecil | Angka yang diucapkan ("AGE 14", "7 TONS", "NO. 85"), **selalu di atas adegan nyata** |
| `FlashW at=[…]` | Kilat putih | Tembakan, blitz kamera |
| `PhotoFrame` + `Memory` | Foto berbingkai sepia atau abu-abu | Kilas balik, foto napi |
| `Split` | Layar terbelah miring | Telepon |
| `Newspaper`, `Doc`, `Newspaper2` | Koran atau dokumen dengan headline | Berita, kontrak, catatan pajak |
| `Cross` | Silang merah | Musuh tersingkir (di foto atau papan) |
| `typeOn(t, f, at)` | Efek mesin ketik | Dokumen dan telegram |

**Lapisan tetap di `Film.tsx`:** `Vig o=0.42` (vignette), `Grain`, dan `Handle` (watermark kecil di kanan atas, opacity 0.75).

## Aturan
- **Tidak ada subtitle terbakar.** Teks di layar hanya label dan judul, sama seperti video referensi. (`Subtitles` karaoke tersedia di `cap/kit.tsx` kalau pengguna memintanya, tapi bawaannya mati.)
- Maksimal 1–2 overlay per shot, dan jangan menutupi wajah.
- Overlay muncul **tepat pada kata**-nya. Jangan muncul di awal shot kalau katanya baru diucapkan di tengah.
- Jangan membuat shot yang hanya berisi teks besar di ruangan kosong. Angka harus menempel pada adegan: "7 TONS" di atas mobil lapis baja, "1 WALL" di garasi.
- Font (OFL) ada di `public/fonts` dan dimuat oleh `useFonts2()`: Luckiest Guy (judul), Fredoka (UI dan balon), Caveat (tulisan tangan), Pirata One + Playfair Display (kartu bab).
- Kartu akhir: judul kanal, "TELL ME IN THE COMMENTS", dan kolom "Next life: …". Lihat shot terakhir di `examples/capone/shots/s6.tsx`.
