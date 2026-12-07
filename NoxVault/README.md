# NoxVault

Launcher game Android untuk layar landscape. Satu tempat untuk game Android yang terpasang dan game konsol yang dijalankan lewat emulator.

Versi: 0.2.0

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
| 2 | [SteamGridDB](https://www.steamgriddb.com) | API key gratis | Sampul tegak dan gambar hero (konsol dan Android) |
| 3 | [IGDB](https://www.igdb.com) | Client ID dan Secret gratis dari akun Twitch | Sampul, artwork, tanggal rilis, genre, developer, publisher, ringkasan |
| 4 | Galeri | Tidak ada | Sampul atau latar pilihan sendiri per game |

Sumber berikutnya hanya mengisi bagian yang masih kosong. Kunci diisi di Pengaturan > Sampul. Nama ROM yang mengikuti No-Intro atau Redump paling mudah dicocokkan dengan Libretro; NoxVault juga mencocokkan judul yang mirip (misalnya "Okami" dengan "Ookami").

TheGamesDB dan ScreenScraper juga gratis, tapi kuncinya harus diminta manual ke pengelolanya, jadi belum dipasang.

## Emulator yang dikenali

| Platform | Emulator |
|---|---|
| PS1 | DuckStation, RetroArch (PCSX ReARMed) |
| PS2 | NetherSX2 / AetherSX2, ARMSX2 |
| PSP | PPSSPP / PPSSPP Gold |
| SNES | RetroArch (Snes9x), Snes9x EX+ |
| GBA | Pizza Boy GBA, My Boy!, RetroArch (mGBA) |
| NDS | melonDS, DraStic, RetroArch (melonDS DS) |
| N64 | M64Plus FZ, RetroArch (Mupen64Plus-Next) |
| GameCube, Wii | Dolphin |
| Dreamcast | Redream, Flycast, RetroArch (Flycast) |
| 3DS | Azahar (penerus Lime3DS) |
| Semua | Pilih aplikasi tiap kali main |

Cara membuka tiap emulator mengikuti aturan peluncuran Android di [ES-DE](https://gitlab.com/es-de/emulationstation-de) (lisensi MIT) dan **belum diuji di perangkat**. Kalau satu emulator gagal, pilih "Pilih aplikasi tiap kali main" sebagai cadangan. PS Vita belum didukung karena Vita3K membuka game lewat ID judul, bukan file.

## Kontrol gamepad

D-pad pindah fokus, A pilih, B kembali, X detail, Y favorit, L1/R1 ganti tab, Start pengaturan, Select cari. Semua petunjuk di bar bawah juga bisa diketuk.

## Build

Butuh JDK 17 atau lebih baru dan Android SDK 35.

```bash
./gradlew assembleDebug          # APK: app/build/outputs/apk/debug/app-debug.apk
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
  art/        Pencari sampul: Libretro, SteamGridDB, IGDB
  audio/      Efek suara (SoundPool) dan musik latar (MediaPlayer)
  settings/   Pengaturan tersimpan
  work/       Pemindaian dan pencarian sampul di latar belakang
  ui/         Compose: beranda, detail, cari, pengaturan, latar, tema
```

## Batasan

- Pencarian sampul butuh internet dan berjalan di latar belakang, jadi sampul muncul bertahap.
- APK debug ditandatangani kunci debug. Untuk rilis perlu keystore sendiri.

## Lisensi pihak ketiga

- Font Barlow dan Barlow Semi Condensed, SIL Open Font License 1.1. Lihat `licenses/Barlow-OFL.txt`.
- Efek suara dari [Kenney Interface Sounds](https://kenney.nl/assets/interface-sounds), CC0. Lihat `licenses/Kenney-Interface-Sounds-CC0.txt`.
- Musik Nox Ambient dibuat untuk proyek ini.
- Gambar sampul tetap milik pemegang hak ciptanya dan hanya diunduh untuk ditampilkan di perangkat pengguna.
