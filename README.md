# Project-Port

Portingan game, dan launcher untuk memainkannya.

---

# NoxVault

**NoxVault adalah launcher game untuk Android yang dibuat khusus untuk layar landscape.** Semua game kamu, baik game Android yang terpasang maupun game konsol lama (PS1, PS2, PSP, SNES, GBA, NDS, N64, GameCube, Wii, Dreamcast, 3DS), dikumpulkan di satu beranda yang rapi, lengkap dengan sampul, gambar latar, dan info game yang dicari otomatis dari internet.

Bayangkan seperti "rak game" pribadi di HP. Kamu tidak perlu lagi membuka emulator satu per satu lalu mencari file ROM di folder. Cukup pilih sampul gamenya di NoxVault dan tekan **Main**: NoxVault membuka emulator yang tepat dan langsung memuat game itu.

NoxVault cocok untuk HP yang dipakai miring dengan controller, tablet, dan handheld gaming Android. Bisa dipakai dengan layar sentuh maupun gamepad.

![NoxVault di HP](NoxVault/docs/screenshots/beranda-hp.jpg)

> **Penting:** NoxVault adalah *launcher*, bukan emulator. NoxVault tidak menyertakan game, ROM, ataupun BIOS. Untuk memainkan game konsol, kamu perlu memasang emulatornya sendiri (misalnya PPSSPP atau NetherSX2) dan memakai file game milikmu sendiri.

## Unduh

**[Unduh APK terbaru di halaman Releases](https://github.com/rinzalmaulana48-tech/Project-Port/releases/latest)**

| | |
|---|---|
| Versi | 0.4.0 |
| Android | 8.0 (Oreo) ke atas |
| Ukuran | sekitar 2,6 MB |
| Orientasi | Landscape |
| Internet | Hanya untuk mencari sampul, info game, dan RetroAchievements. Game tetap bisa dibuka tanpa internet. |

## Cara kerja singkat

1. **Tambahkan game.** Pilih folder ROM kamu di Pengaturan > Console, atau centang game Android yang ingin ditampilkan di Pengaturan > Android.
2. **Tunggu sebentar.** NoxVault memindai folder, mengenali konsolnya dari jenis file, lalu mencari sampul dan info tiap game di latar belakang.
3. **Pilih dan main.** Geser ke game yang diinginkan, lalu ketuk sampulnya atau tekan A di gamepad. NoxVault membuka emulator yang cocok dengan game itu.

---

## Daftar fitur

### 1. Beranda dengan tab per platform

![Galeri](NoxVault/docs/screenshots/galeri.jpg)

- Bagian atas berisi tab: **Terbaru**, **Favorit**, **koleksi buatanmu**, lalu tiap platform yang punya game (Android, PS1, PS2, dan seterusnya). Tab untuk platform tanpa game tidak ditampilkan, jadi beranda tetap bersih.
- Judul game terpilih tampil besar, sampulnya diperbesar, dan baris info di bawahnya menampilkan progres achievement, tanggal rilis, genre, developer, atau publisher.
- Gambar latar ikut berganti sesuai game yang dipilih.
- Pojok kanan atas menampilkan jam dan baterai, karena NoxVault biasanya dipakai layar penuh.
- **Ketuk sekali** untuk langsung main. **Tahan** untuk membuka menu game.

### 2. Lima gaya tampilan

Ganti tampilan dari ikon di bar atas, dari Pengaturan > Tampilan, atau tombol R3 di gamepad.

| Galeri | Grid |
|---|---|
| ![Galeri](NoxVault/docs/screenshots/galeri.jpg) | ![Grid](NoxVault/docs/screenshots/tampilan-grid.jpg) |
| Satu baris sampul yang bisa digeser, dan sampul terpilih diperbesar. | Banyak sampul sekaligus dalam kotak-kotak. |
| **Gelembung** | **Daftar** |
| ![Gelembung](NoxVault/docs/screenshots/tampilan-gelembung.jpg) | ![Daftar](NoxVault/docs/screenshots/tampilan-daftar.jpg) |
| Sampul bulat yang bisa digeser. | Daftar teks dengan ikon kecil, cocok untuk koleksi besar. |
| **Rak** | |
| ![Rak](NoxVault/docs/screenshots/tampilan-rak.jpg) | |
| Dikelompokkan per rak: per konsol di tab Terbaru, Favorit, dan koleksi, atau Favorit / Pernah dimainkan / Belum dimainkan di tab platform. | |

### 3. Banyak platform, emulator dikenali otomatis

NoxVault mengenali konsol dari ekstensi file, lalu membuka emulator yang terpasang di HP kamu. Emulator untuk tiap konsol bisa diganti di Pengaturan > Console.

| Platform | Jenis file | Emulator yang didukung |
|---|---|---|
| PlayStation (PS1) | cue, chd, pbp, m3u, iso, img, ecm | DuckStation, RetroArch (PCSX ReARMed) |
| PlayStation 2 | iso, chd, cso, gz, cue, m3u | NetherSX2 / AetherSX2, ARMSX2 |
| PlayStation Portable | iso, cso, chd, pbp | PPSSPP / PPSSPP Gold |
| Super Nintendo | sfc, smc, fig, swc, bs, zip | RetroArch (Snes9x), Snes9x EX+ |
| Game Boy Advance | gba, zip | Pizza Boy GBA, My Boy!, RetroArch (mGBA) |
| Nintendo DS | nds, dsi, zip | melonDS, DraStic, RetroArch (melonDS DS) |
| Nintendo 64 | n64, z64, v64, zip | M64Plus FZ, RetroArch (Mupen64Plus-Next) |
| GameCube | iso, gcm, gcz, rvz, ciso | Dolphin |
| Wii | iso, wbfs, rvz, wia, gcz, wad | Dolphin |
| Dreamcast | cdi, gdi, chd, cue, m3u | Redream, Flycast, RetroArch (Flycast) |
| Nintendo 3DS | 3ds, cci, cxi, 3dsx, app | Azahar (penerus Lime3DS) |
| Semua konsol | | "Pilih aplikasi tiap kali main", sebagai cadangan kalau emulator lain gagal |

- Kalau emulator yang dipilih belum terpasang, NoxVault memberi tahu dan menawarkan untuk membuka Play Store.
- **Game banyak disk** (PS1, PS2, Dreamcast) cukup dibuat satu file `.m3u`. Game itu tampil sebagai satu game, dan file disk di dalamnya disembunyikan.

![Pengaturan console](NoxVault/docs/screenshots/pengaturan-console.jpg)

### 4. Game Android

- Pilih sendiri game Android yang ingin ditampilkan dari daftar aplikasi terpasang. Hanya aplikasi yang kamu centang yang masuk ke beranda.
- Ikon aplikasi dipakai sebagai sampul sementara, lalu diganti sampul yang lebih bagus kalau ditemukan di SteamGridDB.
- Dari menu game kamu bisa langsung membuka Info aplikasi Android.

### 5. Pemindaian folder ROM otomatis

- Tambahkan satu folder per konsol, atau pakai **Deteksi otomatis**: pilih folder induk (misalnya `ROMs/`), lalu NoxVault membaca nama subfolder seperti `ps2`, `psp`, `snes`, `gba` dan menambahkan semua konsol sekaligus.
- Folder dipindai ulang otomatis setiap 12 jam di latar belakang, dan saat NoxVault dibuka kalau pemindaian terakhir sudah lebih dari 30 menit.
- Game baru langsung muncul. Game yang file-nya dihapus juga ikut hilang dari beranda.
- Judul dirapikan otomatis dari nama file. Contohnya `Okami (USA) [!].iso` jadi "Okami".

### 6. Sampul, gambar latar, dan info game otomatis

![Detail game](NoxVault/docs/screenshots/detail.jpg)

NoxVault mencari gambar dan info dari lima sumber gratis. Sumber berikutnya hanya mengisi bagian yang masih kosong.

| Sumber | Perlu akun? | Memberi |
|---|---|---|
| [Libretro Thumbnails](https://github.com/libretro-thumbnails) | Tidak | Sampul kotak, screenshot, layar judul game konsol |
| [GameTDB](https://www.gametdb.com) | Tidak | Sampul resmi GameCube, Wii, NDS, 3DS. Dicocokkan dari ID di dalam file ROM, jadi tetap tepat walau nama file berantakan. |
| [LaunchBox Games Database](https://gamesdb.launchbox-app.com) | Tidak | Sampul, fanart, screenshot, logo, tanggal rilis, developer, publisher, genre, ringkasan cerita, link trailer |
| [SteamGridDB](https://www.steamgriddb.com) | API key gratis | Sampul tegak dan gambar besar, termasuk untuk game Android |
| [IGDB](https://www.igdb.com) | Client ID gratis dari akun Twitch | Sampul, artwork, tanggal rilis, genre, developer, publisher, ringkasan |

- Pencocokan judul toleran: "Okami" tetap cocok dengan "Ōkami", dan salah ketik kecil masih dikenali.
- **Cari gambar online** di halaman Detail menampilkan semua gambar dari LaunchBox dan GameTDB, dikelompokkan per jenis (sampul, latar, screenshot, logo). Pilih satu, lalu jadikan sampul atau latar.
- **Gambar sendiri**: sampul dan latar tiap game bisa diganti dengan gambar dari galeri HP. Pilihan sendiri tidak akan ditimpa pencarian otomatis.
- Halaman Detail menampilkan semua info game: rilis, genre, developer, publisher, nama file, ukuran, folder, emulator, riwayat main, waktu main, achievement, dan ringkasan cerita.

![Pengaturan sampul](NoxVault/docs/screenshots/pengaturan-sampul.jpg)

### 7. Menu game cepat

![Menu game](NoxVault/docs/screenshots/menu-game.jpg)

Tahan sampul atau tekan X di gamepad untuk membuka menu: **Main**, **Detail dan gambar**, **Favorit**, **Koleksi**, **Tonton trailer**, dan **Ganti emulator** (atau **Info aplikasi** untuk game Android).

### 8. Favorit dan koleksi

| | |
|---|---|
| ![Koleksi](NoxVault/docs/screenshots/koleksi.jpg) | ![Pengaturan koleksi](NoxVault/docs/screenshots/pengaturan-koleksi.jpg) |

- Tandai game favorit dengan bintang, lewat tombol Y atau menu game. Semua favorit dikumpulkan di tab Favorit.
- **Koleksi** buatan sendiri, misalnya "Sedang dimainkan", "RPG", atau "Main bareng". Satu game bisa masuk ke beberapa koleksi.
- Tiap koleksi muncul sebagai tab di beranda. Ganti nama atau hapus koleksi di Pengaturan > Koleksi. Menghapus koleksi tidak menghapus game-nya.

### 9. Cari, urutkan, dan acak

![Cari](NoxVault/docs/screenshots/cari.jpg)

- **Cari** judul atau nama file di semua platform sekaligus. Ketuk hasilnya untuk langsung main, atau tahan untuk membuka menu game.
- **Urutkan** game per tab: terakhir dimainkan, judul A–Z, atau baru ditambah.
- **Acak**: bingung mau main apa? Tombol ini memilihkan game secara acak dari tab yang sedang dibuka.

### 10. Statistik dan waktu main

![Statistik](NoxVault/docs/screenshots/statistik.jpg)

- Waktu main dicatat otomatis, dari saat game dibuka sampai kamu kembali ke NoxVault.
- Halaman **Statistik** (ikon grafik di bar atas) menampilkan:
  - total waktu main dan waktu 7 hari terakhir
  - jumlah sesi dan jumlah game yang pernah dimainkan
  - grafik waktu main per hari (ketuk batangnya untuk melihat angkanya)
  - waktu main per konsol
  - daftar game yang paling lama dimainkan
- Riwayat "terakhir dimainkan" juga tampil di beranda dan halaman Detail.

### 11. RetroAchievements

![RetroAchievements](NoxVault/docs/screenshots/achievement.jpg)

- Hubungkan akun [RetroAchievements](https://retroachievements.org) dengan nama pengguna dan Web API Key (ada di retroachievements.org > Settings > Keys).
- Progres achievement tiap game (misalnya "12/40") tampil di beranda dan halaman Detail, lengkap dengan lencana yang sudah terbuka dan yang masih terkunci.
- Mendukung PS1, PS2, PSP, SNES, GBA, NDS, N64, GameCube, Wii, Dreamcast, dan 3DS.
- Progres diperbarui otomatis paling sering tiap 6 jam. NoxVault hanya membaca progres dan tidak mengubah apa pun di akunmu.

### 12. Video pratinjau dan trailer

- Pilih satu folder berisi video (MP4, WEBM, MKV). Video yang namanya sama dengan file ROM atau judul game diputar otomatis di latar setelah game dipilih 1,5 detik, seperti di konsol modern.
- Video juga bisa dipilih per game dari halaman Detail.
- Tanpa suara secara bawaan. Kalau suara video dinyalakan, musik latar otomatis dipelankan.
- **Tonton trailer** membuka trailer resmi game di YouTube, dari data LaunchBox.

### 13. Tema dan efek latar

| | |
|---|---|
| ![Tema terang](NoxVault/docs/screenshots/tema-terang.jpg) | ![Efek latar](NoxVault/docs/screenshots/efek-latar.jpg) |
| Tema terang dengan aksen biru | Pengaturan efek latar dengan pratinjau langsung |

- **Tema**: Gelap, Terang, Hitam pekat (hemat baterai di layar OLED), atau Ikuti sistem.
- **Warna aksen**: Amber, Biru, Hijau, Merah muda, Ungu, atau Merah. Semua kombinasi sudah dicek supaya teks tetap mudah dibaca.
- **Latar belakang**: gambar game yang dipilih, salah satu dari 4 latar buatan NoxVault (Pintu brankas, Langit malam, Garis CRT, Polos), atau satu gambar sendiri untuk semua game.
- **Efek gambar latar**:
  - Efek: **Buram**, **Polos** (tajam apa adanya), atau **Piksel** (gaya game lawas)
  - Warna: **Warna asli**, **Hitam putih**, **Sepia**, atau **Warna aksen**
  - **Gelap latar** yang bisa diatur, supaya teks tetap terbaca
  - **Gerak pelan**: latar bergerak halus, zoom dan geser perlahan

### 14. Suara dan musik

- **Efek suara menu** saat geser game, ganti tab, membuka menu, kembali, menandai favorit, dan mulai main. Bisa dimatikan dan diatur volumenya.
- **Musik latar**: Nox Ambient (dibuat khusus untuk NoxVault) atau file musik sendiri (MP3, OGG, M4A, WAV). Musik berhenti saat game dibuka dan lanjut lagi saat kamu kembali.

### 15. Cadangkan dan pulihkan

![Cadangan](NoxVault/docs/screenshots/cadangan.jpg)

- Simpan semua data ke satu file ZIP: favorit, waktu main dan riwayat sesi, koleksi, sampul dan latar pilihan sendiri, emulator per konsol, daftar game Android, dan pengaturan tampilan.
- Pulihkan di HP yang sama atau HP baru. Data dicocokkan per game dari konsol dan nama file ROM, jadi tetap cocok walau lokasi foldernya berbeda.
- Kalau folder ROM belum ditambahkan, data untuk game itu menunggu dan dipasang otomatis setelah game-nya terpindai.
- Favorit dan waktu main digabung, tidak ditimpa. API key tidak ikut disimpan di file cadangan.

### 16. Kontrol gamepad

| Tombol | Fungsi |
|---|---|
| D-pad / stik | Pindah pilihan |
| A | Main / pilih |
| B | Kembali |
| X | Menu game |
| Y | Favorit |
| L1 / R1 | Ganti tab |
| R3 | Ganti tampilan |
| Start | Pengaturan |
| Select | Cari |

Semua petunjuk tombol di bar bawah juga bisa diketuk langsung di layar.

---

## Privasi

- Semua data (daftar game, waktu main, koleksi, pengaturan) disimpan hanya di HP kamu.
- NoxVault hanya menghubungi internet untuk mencari gambar dan info game (Libretro, GameTDB, LaunchBox, SteamGridDB, IGDB) dan untuk RetroAchievements kalau kamu menghubungkannya.
- API key yang kamu isi disimpan di HP dan tidak ikut ke file cadangan.
- Tidak ada iklan, tidak ada akun NoxVault, dan tidak ada pelacakan.

## Pertanyaan umum

**Apakah NoxVault berisi game?**
Tidak. NoxVault hanya menampilkan dan membuka game yang sudah ada di HP kamu.

**Game tidak terbuka di emulator tertentu?**
Ganti emulator untuk konsol itu di Pengaturan > Console, atau pilih "Pilih aplikasi tiap kali main" sebagai cadangan.

**Sampul tidak muncul?**
Pencarian sampul butuh internet dan berjalan bertahap di latar belakang. Nama file mengikuti No-Intro atau Redump paling mudah dicocokkan. Kamu juga bisa memakai "Cari gambar online" atau memilih gambar sendiri.

**Bisa dipasang menimpa versi lama?**
Bisa. Semua versi ditandatangani dengan kunci yang sama, jadi data lama tetap ada.

## Batasan

- Cara membuka tiap emulator mengikuti aturan peluncuran Android dari [ES-DE](https://gitlab.com/es-de/emulationstation-de). Belum semua emulator diuji langsung di perangkat.
- PS Vita belum didukung, karena Vita3K membuka game lewat ID judul, bukan file.
- LaunchBox tidak punya API resmi, jadi NoxVault membaca halaman web-nya. Kalau tampilan situsnya berubah, sumber ini bisa berhenti bekerja sampai NoxVault diperbarui.
- Waktu main dihitung dari jam, bukan dari emulator, jadi game yang ditinggal terbuka tetap terhitung (maksimal 12 jam per sesi).
- RetroAchievements dicocokkan dari judul, jadi hack, homebrew, dan subset tidak ikut.

## Riwayat versi

- **0.4.0**: cadangan dan pulihkan, koleksi, statistik, RetroAchievements, video pratinjau, tema dan warna aksen, efek latar, sumber gambar GameTDB dan LaunchBox, Cari gambar online, trailer.
- **0.3.0**: APK rilis yang lebih ringan dan lancar, efek suara diperbaiki, geser dan ketuk untuk main, lima tampilan, pengaturan dirapikan, deteksi folder otomatis, waktu main, tombol acak.
- **0.2.0**: tab di atas, sampul dan latar otomatis, efek suara dan musik latar, cari dan urutkan, pindai otomatis, game banyak disk, platform baru (PS1, NDS, N64, GameCube, Wii, Dreamcast, 3DS), ARMSX2.
- **0.1.0**: versi pertama, dengan game Android, PS2, PSP, SNES, dan GBA.

Detail teknis, cara build, dan struktur kode ada di [NoxVault/README.md](NoxVault/README.md).

## Lisensi pihak ketiga

- Font Barlow dan Barlow Semi Condensed, SIL Open Font License 1.1.
- Efek suara dari [Kenney Interface Sounds](https://kenney.nl/assets/interface-sounds), CC0.
- Musik Nox Ambient dibuat khusus untuk proyek ini.
- Gambar sampul dan nama game adalah milik pemegang hak ciptanya masing-masing. Gambar hanya diunduh untuk ditampilkan di perangkat pengguna.
