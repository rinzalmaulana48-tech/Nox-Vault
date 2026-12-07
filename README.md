# Project-Port

Portingan game, dan launcher untuk memainkannya.

## NoxVault

Launcher game Android untuk layar landscape. Game Android yang terpasang dan game konsol lewat emulator tampil di satu tempat, dengan sampul, latar, dan info game yang dicari otomatis. Bisa dipakai dengan layar sentuh maupun gamepad.

![NoxVault di HP](NoxVault/docs/screenshots/beranda-hp.jpg)

**[Unduh APK terbaru di halaman Releases](https://github.com/rinzalmaulana48-tech/Project-Port/releases/latest)** (Android 8.0 ke atas)

### Fitur

**Perpustakaan game**
- Game Android dan ROM konsol dalam satu beranda, dikelompokkan per tab: Terbaru, Favorit, koleksi buatanmu, lalu tiap platform yang punya game.
- 12 platform: Android, PS1, PS2, PSP, SNES, GBA, NDS, N64, GameCube, Wii, Dreamcast, 3DS. Emulatornya dikenali otomatis (NetherSX2/AetherSX2, ARMSX2, DuckStation, PPSSPP, Snes9x EX+, Pizza Boy GBA, melonDS, Dolphin, Redream, Azahar, RetroArch, dan lainnya), dan emulator per konsol bisa diganti.
- Folder ROM dipindai otomatis. Deteksi otomatis membaca subfolder seperti `ROMs/ps2` dan menambahkan semua konsol sekaligus. Game banyak disk (`.m3u`) tampil sebagai satu game.
- Lima tampilan: Galeri, Grid, Gelembung, Daftar, dan Rak.
- Ketuk sekali untuk main, tahan untuk membuka menu game. Cari di semua platform, urutkan per tab, dan tombol Acak.
- Kontrol gamepad penuh: L1/R1 ganti tab, X menu, Y favorit, R3 ganti tampilan, Start pengaturan.

**Sampul dan info game**
- Dicari otomatis dari lima sumber gratis: Libretro Thumbnails, GameTDB, LaunchBox Games Database, SteamGridDB, dan IGDB.
- GameTDB membaca ID langsung dari header ROM GameCube, Wii, NDS, dan 3DS, jadi sampulnya tepat walau nama file berantakan.
- **Cari gambar online**: pilih sendiri sampul, fanart, screenshot, atau logo dari LaunchBox dan GameTDB. Atau pakai gambar dari galeri.
- Info rilis, genre, developer, publisher, ringkasan, dan tombol **Tonton trailer**.

**Tampilan**
- Tema Gelap, Terang, Hitam pekat (OLED), atau ikuti sistem, dengan 6 warna aksen.
- Latar memakai artwork game yang dipilih, 4 latar buatan NoxVault, atau gambar sendiri.
- Efek latar: Buram, Polos, Piksel; Warna asli, Hitam putih, Sepia, Warna aksen; tingkat gelap; dan gerak pelan.
- **Video pratinjau** diputar di latar dari folder video atau file pilihan per game.
- Efek suara menu dan musik latar (Nox Ambient atau file sendiri).

**Catatan main**
- **Statistik**: waktu main total, per hari, per konsol, dan game yang paling lama dimainkan.
- **Koleksi** buatan sendiri yang tampil sebagai tab.
- **RetroAchievements**: progres achievement dan lencananya per game.
- **Cadangkan dan pulihkan** semua data ke satu file ZIP, bisa dipindah ke HP baru.

### Screenshot

| | |
|---|---|
| ![Galeri](NoxVault/docs/screenshots/galeri.jpg) | ![Detail game](NoxVault/docs/screenshots/detail.jpg) |
| Galeri | Detail game |
| ![Statistik](NoxVault/docs/screenshots/statistik.jpg) | ![Koleksi](NoxVault/docs/screenshots/koleksi.jpg) |
| Statistik | Koleksi |
| ![Tampilan Rak](NoxVault/docs/screenshots/tampilan-rak.jpg) | ![Tampilan Gelembung](NoxVault/docs/screenshots/tampilan-gelembung.jpg) |
| Tampilan Rak | Tampilan Gelembung |
| ![Tema terang](NoxVault/docs/screenshots/tema-terang.jpg) | ![Efek latar](NoxVault/docs/screenshots/efek-latar.jpg) |
| Tema terang, aksen biru | Pengaturan efek latar |
| ![Console](NoxVault/docs/screenshots/pengaturan-console.jpg) | ![RetroAchievements](NoxVault/docs/screenshots/achievement.jpg) |
| Pengaturan console | RetroAchievements |

Screenshot selain yang pertama dibuat dari tes otomatis dengan sampul contoh.

### Pasang

1. Unduh `NoxVault-0.4.0.apk` dari [Releases](https://github.com/rinzalmaulana48-tech/Project-Port/releases/latest).
2. Buka file-nya dan izinkan pemasangan dari sumber ini kalau diminta.
3. Buka NoxVault, lalu tambahkan folder ROM di Pengaturan > Console atau pilih game Android di Pengaturan > Android.

Kode, cara build, dan detail tiap versi ada di [NoxVault/README.md](NoxVault/README.md).
