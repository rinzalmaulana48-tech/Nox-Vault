# NoxVault

Launcher game Android untuk layar landscape. Satu tempat untuk game Android yang terpasang dan game konsol yang dijalankan lewat emulator.

Versi: 0.6.0

## Yang baru di 0.6.0

- **Ganti nama game.** Tahan game lalu pilih Ganti nama, atau buka Detail > Ganti nama. Hanya nama di NoxVault yang berubah; file ROM dan aplikasinya tidak disentuh. Nama baru tetap dipakai setelah pindai ulang dan ikut disimpan di cadangan. "Pakai nama asli" mengembalikan nama dari file atau label aplikasi.
- **Atur posisi dan ukuran gambar.** Di Detail ada Atur sampul, Atur latar, dan Atur logo. Geser gambar dengan jari dan cubit untuk memperbesar, atau pakai tombol Perbesar, Perkecil, Kiri, Kanan, Atas, Bawah (bisa dengan gamepad). Logo bisa diperkecil, diperbesar, dan diratakan kiri, tengah, atau kanan. Atur ulang mengembalikan posisi bawaan.
- Pengaturan posisi berlaku di semua tampilan (Galeri, Grid, Gelembung, Daftar, Rak, Cari, Detail, dan latar beranda) dan ikut disimpan di cadangan. Kalau sampul, latar, atau logo diganti dengan gambar lain, posisinya kembali ke bawaan karena gambar baru punya bentuk berbeda.

## Yang baru di 0.5.2

- **PlayStation Vita** dengan Vita3K, Vita3K Plus, Vita3K+ ZM, dan EmuCoreV. Vita3K membuka game yang sudah dipasang di dalamnya lewat Title ID (misalnya `PCSE00120`), jadi pasang game-nya dulu di Vita3K. Di folder ROM, taruh file `.vpk` (Title ID dan judul dibaca otomatis dari `param.sfo`, termasuk VPK di atas 4 GB) atau file `.psvita`: file teks berisi Title ID, seperti di ES-DE. Title ID di nama file juga dikenali, misalnya `Persona 4 Golden [PCSE00120].psvita`.
- **14 konsol baru:** PlayStation Vita, Sega CD / Mega-CD, Sega 32X, Arcade (MAME / FBNeo), Neo Geo, PC Engine / TurboGrafx-16, Neo Geo Pocket / Color, WonderSwan / Color, Atari Lynx, Atari 2600, Virtual Boy, 3DO, MSX / MSX2, dan Commodore 64.
- **Emulator baru:** MAME4droid 2024, MAME4droid (0.139), NEO.emu, PCE.emu, NGP.emu, Swan.emu, Lynx.emu, 2600.emu, MSX.emu, C64.emu, dan core RetroArch FinalBurn Neo, MAME 2003-Plus, Genesis Plus GX (Sega CD), Beetle PCE FAST, Beetle NeoPop, Beetle WonderSwan, Handy, Stella, Beetle VB, Opera, blueMSX, VICE.
- Deteksi otomatis folder mengenali `psvita`, `vita`, `segacd`, `32x`, `arcade`, `mame`, `fbneo`, `neogeo`, `pce`, `tg16`, `ngp`, `wonderswan`, `lynx`, `atari2600`, `virtualboy`, `3do`, `msx`, `c64`, dan nama sejenisnya.
- Sampul untuk konsol baru dicari dari Libretro Thumbnails, LaunchBox, dan IGDB. Untuk Arcade, nama file pendek seperti `mslug.zip` belum tentu cocok dengan sampul; ganti nama file atau pilih sampul lewat Cari gambar online.

## Yang baru di 0.5.1

- **Bahasa Inggris.** Pengaturan > Tampilan > Bahasa: Ikuti sistem, Bahasa Indonesia, atau English. Ikuti sistem memakai bahasa Indonesia kalau bahasa HP Indonesia, selain itu bahasa Inggris. Yang sudah memakai versi lama tetap di bahasa Indonesia sampai diganti.
- **Bentuk sampul.** Pengaturan > Tampilan > Bentuk sampul: Kotak game 3:4 (bawaan), Steam 2:3, Persegi 1:1, Lebar 4:3, atau Layar 16:9. Berlaku di Galeri, Grid, Gelembung, Daftar, Rak, Cari, menu game, dan Detail.
- **Ukuran sampul**: Kecil, Sedang, Besar, Sangat besar. Galeri tetap menyesuaikan tinggi layar.
- **Gambar utuh atau dipotong.** "Penuhi bentuk" memotong sampul supaya pas; "Gambar utuh" menampilkan seluruh gambar dengan sisa ruang diisi versi buram dari gambar yang sama. Berguna kalau memakai 16:9 dengan sampul kotak.
- **Warna aksen lebih banyak**: Amber, Oranye, Kuning, Hijau muda, Hijau, Toska, Biru muda, Biru, Nila, Ungu, Merah muda, Merah, Perak, **Ikuti wallpaper** (Android 12 ke atas), dan **Pilih sendiri** dengan penggeser warna. Kecerahan aksen disesuaikan otomatis supaya teks dan bingkai fokus tetap terbaca di tema gelap maupun terang.
- Semua paket emulator dari 0.5 sekarang terdaftar di manifest, jadi Android 11 ke atas tidak menyembunyikannya (sebelumnya sebagian bisa tampil "Belum terpasang" walau sudah terpasang).

## Yang baru di 0.5

- **Nintendo Switch.** Platform baru dengan emulator Eden, Eden Nightly, Kenji-NX, dan Skyline. File `.nsp`, `.xci`, `.nca`, `.nro`, `.nso`. Kunci dan firmware Switch diatur di dalam emulatornya sendiri.
- **Pilihan emulator Wii dan GameCube.** Selain Dolphin resmi, sekarang ada Dolphin MMJR, Dolphin MMJR2, dan RetroArch (core Dolphin). Format `.dol`, `.elf`, `.tgc`, dan `.m3u` ikut dikenali.
- **Platform baru:** NES, Game Boy, Game Boy Color, Master System, Mega Drive / Genesis, Game Gear, Sega Saturn, Wii U (Cemu), dan PS3 (aPS3e, khusus game ISO).
- **Emulator tambahan untuk konsol lama:** ePSXe, FPse, FPseNG (PS1); NetherSX2 Turnip, Play!, EmuCoreX (PS2); RetroArch PPSSPP (PSP); GBA.emu, Linkboy, SkyEmu (GBA); melonDS Nightly, NooDS, SeedlessDS (NDS); Mupen64Plus AE (N64); AzaharPlus, Citra, Citra Canary, Citra MMJ, Mandarine, Panda3DS (3DS).
- **Judul pakai logo game.** Judul di Galeri dan halaman Detail bisa tampil sebagai logo game (Clear Logo dari LaunchBox, atau logo SteamGridDB kalau API key diisi). Atur di Pengaturan > Tampilan > Judul game. Per game: **Ganti logo** dari galeri, **Jadikan logo** dari Cari gambar online, **Pakai logo otomatis**, atau **Pakai teks** untuk game yang logonya kurang cocok. Logo pilihan sendiri ikut dicadangkan.
- Deteksi otomatis folder mengenali nama folder baru, misalnya `switch`, `nes`, `gb`, `gbc`, `megadrive` / `genesis`, `mastersystem`, `gamegear`, `saturn`, `wiiu`, `ps3`.

## Yang baru di 0.4

- **Cadangkan dan pulihkan** (Pengaturan > Data). Satu file ZIP berisi favorit, waktu main dan riwayat sesi, koleksi, sampul dan latar pilihan sendiri, emulator per konsol, aplikasi Android yang ditampilkan, dan pengaturan tampilan. API key tidak ikut. Game dicocokkan dari konsol dan nama file ROM, jadi bisa dipakai di HP baru; data untuk game yang belum terpindai dipasang otomatis setelah foldernya ditambahkan.
- **Koleksi.** Buat koleksi sendiri ("Sedang dimainkan", "RPG", dan sebagainya) dari menu game atau Pengaturan > Koleksi. Tiap koleksi jadi tab di beranda, setelah Favorit.
- **Statistik** (ikon grafik di bar atas). Total waktu main, 7 hari terakhir, waktu per hari, per konsol, dan game yang paling lama dimainkan.
- **RetroAchievements** (Pengaturan > Achievement). Isi nama pengguna dan Web API Key, lalu progres achievement tampil di beranda dan halaman Detail, lengkap dengan lencananya.
- **Video pratinjau.** Pilih folder berisi video (MP4, WEBM, MKV) yang namanya sama dengan file ROM atau judul game, atau pilih video per game di halaman Detail. Video diputar di latar setelah game dipilih 1,5 detik, tanpa suara kecuali dinyalakan; musik latar dipelankan selama video bersuara diputar.
- **Tema dan warna aksen.** Gelap, Terang, Hitam pekat (OLED), atau ikuti sistem; aksen Amber, Biru, Hijau, Merah muda, Ungu, atau Merah.
- **Efek gambar latar.** Buram, Polos, atau Piksel; warna asli, Hitam putih, Sepia, atau Warna aksen; tingkat gelap yang bisa diatur; dan gerak pelan. Ada pratinjau langsung di Pengaturan > Tampilan.
- **Sumber gambar baru: GameTDB dan LaunchBox.** GameTDB memberi sampul resmi GameCube, Wii, NDS, dan 3DS dari ID di header ROM. LaunchBox Games Database memberi sampul, fanart, screenshot, logo, info game, dan tautan trailer YouTube. Tombol **Cari gambar online** di halaman Detail menampilkan semua gambar dari keduanya untuk dipilih sebagai sampul atau latar, dan **Tonton trailer** membuka video dari LaunchBox.

## Yang baru di 0.3

- **Lebih lancar.** APK yang dibagikan sekarang build rilis (R8, tanpa kode debug). Carousel memperbesar sampul lewat lapisan grafis tanpa menghitung ulang tata letak, latar diburamkan dari gambar kecil 72 px dan baru berganti setelah fokus berhenti, gambar disimpan di cache disk 300 MB, dan database hanya ditulis untuk baris yang berubah.
- **Efek suara terdengar.** Efek suara sekarang memakai volume media (sebelumnya memakai jalur suara sistem yang di banyak HP dibisukan), dimuat sejak aplikasi dibuka, dan file-nya dinaikkan volumenya.
- **Geser dan ketuk.** Daftar game bisa digeser dan berhenti pas di satu sampul. Ketuk sekali untuk main, tahan untuk membuka menu game (Main, Detail dan gambar, Favorit, Ganti emulator). Di gamepad, X membuka menu yang sama.
- **Lima tampilan.** Galeri, Grid, Gelembung, Daftar, dan Rak (dikelompokkan per konsol, atau Favorit / Pernah dimainkan / Belum dimainkan). Ganti dari ikon di bar atas, dari Pengaturan > Tampilan, atau tombol R3.
- **Pengaturan dirapikan.** Menu di kiri: Tampilan, Audio, Sampul, Console, Android, Tentang. Semua konsol jadi satu halaman Console: tombol Tambah ROM untuk memilih konsol lalu foldernya, dan Deteksi otomatis yang membaca nama subfolder (misal `ROMs/ps2`, `ROMs/snes`) lalu menambahkan semua konsol sekaligus.
- **Waktu main.** Lama bermain dicatat kira-kira, dari saat game dibuka sampai kembali ke NoxVault, dan tampil di detail dan daftar.
- **Acak.** Tombol di bar bawah untuk memilih game secara acak dari tab yang sedang dibuka.

## Yang baru di 0.2

- **Tab di atas, bukan rail di kiri.** Urutannya: Terbaru, Favorit (kalau ada), lalu hanya platform yang punya game. L1 dan R1 pindah tab.
- **Tampilan beranda baru**: judul besar, sampul terpilih lebih besar di kiri, dan baris info (Rilis, Genre, Developer, Publisher) di bawahnya.
- **Sampul dan latar otomatis** dari empat sumber gratis (lihat di bawah).
- **Latar belakang**: gambar game yang dipilih (di-blur), salah satu dari 4 latar buatan NoxVault, atau gambar sendiri. Tiap game bisa punya latar sendiri lewat halaman Detail.
- **Efek suara menu** saat geser game, ganti tab, buka, kembali, favorit, dan main. Bisa dimatikan dan diatur volumenya.
- **Musik latar**: Nox Ambient (dibuat khusus untuk NoxVault) atau file musik sendiri. Berhenti saat game dibuka.
- **Cari** di semua platform, dan **urutan** per tab: terakhir dimainkan, judul A–Z, atau baru ditambah.
- **Pindai otomatis** tiap 12 jam di latar belakang (WorkManager), dan saat aplikasi dibuka kalau sudah lebih dari 30 menit.
- **Game banyak disk**: file `.m3u` untuk PS1, PS2, dan Dreamcast tampil sebagai satu game, disk di dalamnya disembunyikan.
- **Platform baru**: PS1, NDS, N64, GameCube, Wii, Dreamcast, 3DS.
- **ARMSX2** sebagai pilihan emulator PS2 selain NetherSX2/AetherSX2.
- **Perbaikan**: Pizza Boy GBA sekarang menerima ROM lewat extra `rom_uri`, sesuai cara aplikasinya membaca file.

## Sumber sampul

| Urutan | Sumber | Perlu apa | Memberi |
|---|---|---|---|
| 1 | [libretro-thumbnails](https://github.com/libretro-thumbnails) | Tidak perlu akun | Sampul kotak, screenshot, layar judul (konsol) |
| 2 | [GameTDB](https://www.gametdb.com) | Tidak perlu akun | Sampul resmi GameCube, Wii, NDS, 3DS (dari ID di header ROM) |
| 3 | [LaunchBox Games Database](https://gamesdb.launchbox-app.com) | Tidak perlu akun | Sampul, fanart, screenshot, logo, rilis, developer, publisher, genre, ringkasan, trailer |
| 4 | [SteamGridDB](https://www.steamgriddb.com) | API key gratis | Sampul tegak dan gambar hero (konsol dan Android) |
| 5 | [IGDB](https://www.igdb.com) | Client ID dan Secret gratis dari akun Twitch | Sampul, artwork, tanggal rilis, genre, developer, publisher, ringkasan |
| 6 | Galeri | Tidak ada | Sampul atau latar pilihan sendiri per game |

Sumber berikutnya hanya mengisi bagian yang masih kosong. LaunchBox tidak punya API publik, jadi NoxVault membaca halaman web-nya dengan jeda antar permintaan; kalau tata letak situsnya berubah, sumber ini bisa berhenti bekerja sampai NoxVault diperbarui. Kunci diisi di Pengaturan > Sampul. Nama ROM yang mengikuti No-Intro atau Redump paling mudah dicocokkan dengan Libretro; NoxVault juga mencocokkan judul yang mirip (misalnya "Okami" dengan "Ookami").

TheGamesDB dan ScreenScraper juga gratis, tapi kuncinya harus diminta manual ke pengelolanya, jadi belum dipasang.

## Emulator yang dikenali

| Platform | Emulator |
|---|---|
| PS1 | DuckStation, ePSXe, FPse, FPseNG, RetroArch (PCSX ReARMed) |
| PS2 | NetherSX2 / AetherSX2, NetherSX2 Turnip, ARMSX2, Play!, EmuCoreX |
| PSP | PPSSPP / PPSSPP Gold, RetroArch (PPSSPP) |
| PS3 | aPS3e (game ISO) |
| NES | NES.emu, iNES, RetroArch (Mesen, FCEUmm) |
| SNES | RetroArch (Snes9x), Snes9x EX+ |
| Game Boy, Game Boy Color | Pizza Boy GBC, My OldBoy!, GBC.emu, Linkboy, SkyEmu, RetroArch (Gambatte) |
| GBA | Pizza Boy GBA, My Boy!, GBA.emu, Linkboy, SkyEmu, RetroArch (mGBA) |
| NDS | melonDS, melonDS Nightly, DraStic, NooDS, SeedlessDS, RetroArch (melonDS DS) |
| N64 | M64Plus FZ, Mupen64Plus AE, RetroArch (Mupen64Plus-Next) |
| GameCube, Wii | Dolphin, Dolphin MMJR, Dolphin MMJR2, RetroArch (Dolphin) |
| Wii U | Cemu |
| 3DS | Azahar (penerus Lime3DS), AzaharPlus, Citra / Citra Canary, Citra MMJ, Mandarine, Panda3DS |
| Switch | Eden, Eden Nightly, Kenji-NX, Skyline |
| Master System, Game Gear | MasterGear, MD.emu, Pizza Boy SC, RetroArch (Genesis Plus GX) |
| Mega Drive / Genesis | MD.emu, Pizza Boy SC, RetroArch (Genesis Plus GX, PicoDrive) |
| Saturn | Yaba Sanshiro 2, Saturn.emu, RetroArch (Beetle Saturn) |
| Dreamcast | Redream, Flycast, RetroArch (Flycast) |
| Semua | Pilih aplikasi tiap kali main |

ePSXe, NooDS, SeedlessDS, Citra MMJ, dan RetroArch butuh path file asli, jadi folder ROM-nya harus dari memori internal atau kartu SD (bukan penyimpanan cloud). Banyak emulator Switch, 3DS, dan versi modifikasi Dolphin tidak ada di Play Store; tombol Pasang tidak tampil untuk emulator seperti itu.

Cara membuka tiap emulator mengikuti aturan peluncuran Android di [ES-DE](https://gitlab.com/es-de/emulationstation-de) (lisensi MIT) dan **belum diuji di perangkat**. Kalau satu emulator gagal, pilih "Pilih aplikasi tiap kali main" sebagai cadangan. PS Vita belum didukung karena Vita3K membuka game lewat ID judul, bukan file.

## Kontrol gamepad

D-pad pindah fokus, A main, B kembali, X menu game, Y favorit, L1/R1 ganti tab, R3 ganti tampilan, Start pengaturan, Select cari. Semua petunjuk di bar bawah juga bisa diketuk.

## Build

Butuh JDK 17 atau lebih baru dan Android SDK 35.

```bash
./gradlew assembleRelease        # APK: app/build/outputs/apk/release/app-release.apk
./gradlew assembleDebug          # APK debug, lebih lambat, untuk pengembangan
./gradlew testDebugUnitTest      # unit test + screenshot Robolectric
```

Screenshot layar tersimpan di `app/build/screenshots/`.

## Struktur kode

```
app/src/main/java/com/nox/noxvault/
  model/      Platform dan daftar emulator
  rom/        Aturan ekstensi, judul, pencocokan nama Libretro, m3u (tanpa Android, diuji)
  launch/     LaunchPlanner (rencana intent, diuji) dan GameLauncher
  data/       Room, pemindai folder ROM, aplikasi terpasang, repository
  art/        Pencari sampul: Libretro, GameTDB, LaunchBox, SteamGridDB, IGDB
  ra/         RetroAchievements: API, parser (diuji), sinkron progres
  audio/      Efek suara (SoundPool) dan musik latar (MediaPlayer)
  settings/   Pengaturan tersimpan
  work/       Pemindaian dan pencarian sampul di latar belakang
  ui/         Compose: beranda, detail, cari, pengaturan, latar, tema
```

## Batasan

- Pencarian sampul butuh internet dan berjalan di latar belakang, jadi sampul muncul bertahap.
- APK ditandatangani `signing/noxvault-debug.keystore`, kunci debug dengan kata sandi publik `android`. Kunci yang sama dengan 0.2 supaya bisa dipasang menimpa versi lama. Ini bukan kunci untuk Play Store: untuk rilis publik pakai keystore sendiri yang tidak disimpan di repo.
- Video pratinjau hanya dari file di perangkat. Trailer LaunchBox dibuka di YouTube, tidak diputar di dalam NoxVault.
- RetroAchievements hanya membaca progres. Game dicocokkan dari judul, jadi hack, homebrew, dan subset tidak ikut.
- Waktu main dihitung dari jam, bukan dari emulator, jadi kalau game ditinggal terbuka tetap terhitung (maksimal 12 jam per sesi).

## Lisensi pihak ketiga

- Font Barlow dan Barlow Semi Condensed, SIL Open Font License 1.1. Lihat `licenses/Barlow-OFL.txt`.
- Efek suara dari [Kenney Interface Sounds](https://kenney.nl/assets/interface-sounds), CC0. Lihat `licenses/Kenney-Interface-Sounds-CC0.txt`.
- Musik Nox Ambient dibuat untuk proyek ini.
- Gambar sampul tetap milik pemegang hak ciptanya dan hanya diunduh untuk ditampilkan di perangkat pengguna.
