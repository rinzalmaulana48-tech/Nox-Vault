# NoxVault

Launcher game Android untuk layar landscape. Satu tempat untuk game Android yang terpasang dan game konsol yang dijalankan lewat emulator.

Versi: 0.1.0 (MVP pertama)

## Yang sudah jalan

- **Game Android**: aplikasi yang menandai dirinya sebagai game muncul otomatis. Aplikasi lain bisa dicentang manual di Pengaturan > Android. Emulator tidak ikut dihitung sebagai game.
- **Game konsol**: PSP, PS2, SNES, GBA. Pilih folder ROM lewat pemilih folder Android (SAF), lalu NoxVault memindainya berdasarkan ekstensi file, sampai 4 level subfolder.
- **Main lewat emulator**: tiap platform punya pilihan emulator. Kalau emulator belum terpasang, ada tombol Pasang ke Play Store.
- **Favorit dan riwayat main**: disimpan di database Room.
- **Tema gelap dan terang**: tombol di header, pilihan disimpan.
- **Gamepad**: D-pad untuk pindah fokus, A pilih, B kembali, X detail, Y favorit, L1/R1 ganti platform.
- **Status kosong, memuat, dan gagal** di tiap layar.

## Emulator yang dikenali

| Platform | Emulator | Cara membuka |
|---|---|---|
| PSP | PPSSPP / PPSSPP Gold | `ACTION_VIEW` + URI file |
| PS2 | NetherSX2 / AetherSX2 | `ACTION_MAIN` + extra `bootPath` |
| SNES | RetroArch (core Snes9x) | path file + core libretro |
| SNES | Snes9x EX+ | `ACTION_VIEW` + URI file |
| GBA | Pizza Boy GBA | `ACTION_VIEW` + URI file |
| GBA | RetroArch (core mGBA) | path file + core libretro |
| Semua | Pilih aplikasi tiap kali main | dialog pilihan Android |

Daftar ini ditulis sendiri dari dokumentasi publik tiap emulator dan **belum diuji di perangkat**. Kalau satu emulator gagal, pilih "Pilih aplikasi tiap kali main" sebagai cadangan.

## Build

Butuh JDK 17 atau lebih baru dan Android SDK 35.

```bash
./gradlew assembleDebug          # APK: app/build/outputs/apk/debug/app-debug.apk
./gradlew testDebugUnitTest      # unit test + screenshot Robolectric
```

Screenshot layar tersimpan di `app/build/screenshots/`.

Atau buka folder `NoxVault/` di Android Studio, lalu Run.

## Struktur kode

```
app/src/main/java/com/nox/noxvault/
  model/      Platform dan daftar emulator
  rom/        Aturan ekstensi, perapian judul, konversi path (tanpa Android, diuji)
  launch/     LaunchPlanner (rencana intent, diuji) dan GameLauncher (menjalankan intent)
  data/       Room, pemindai folder ROM, pembaca aplikasi terpasang, repository
  ui/         Compose: beranda, detail, pengaturan, tema
```

## Batasan versi ini

- Sampul game belum diunduh. Game konsol tampil sebagai kartu judul, game Android memakai ikon aplikasinya.
- Pemindaian berjalan saat folder ditambah atau tombol Pindai ulang ditekan, belum otomatis di latar belakang.
- APK debug ditandatangani kunci debug. Untuk rilis perlu keystore sendiri.

## Lisensi pihak ketiga

Font Barlow dan Barlow Semi Condensed, SIL Open Font License 1.1. Lihat `licenses/Barlow-OFL.txt`.
