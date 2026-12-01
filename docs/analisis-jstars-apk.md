# Analisis APK: `JStarsVictoryVsPlus-1.0-android-arm64.apk`

| Item | Nilai |
|---|---|
| Package | `com.datfooldive.jstars` (versi 1.0) |
| Game | J-Stars Victory VS+ — PS Vita, title ID **PCSE00595** (rilis US) |
| Arsitektur | arm64-v8a saja, wajib **Vulkan** |
| Ukuran | 53,5 MB (48 file) |
| Nama proyek internal | **"Project Nativ"** (prefix simbol `nativ_`, string `Project Nativ online`) |

## Kesimpulan singkat

APK ini **bukan emulator biasa** dan **bukan so-loader**. Ini **static recompilation (AOT)**:
kode ARMv7/Thumb-2 dari `eboot.bin` Vita diterjemahkan **sebelumnya** menjadi kode ARM64 native,
lalu dikompilasi ke dalam `libmain.so`. Fungsi sistem Vita (GXM, audio, file, dll.) diganti
implementasi HLE (High-Level Emulation) yang banyak memakai kode **Vita3K**.

Bukti dari string di `libmain.so`:

- `an instruction the recompiler doesn't translate, at %#x`
- `call to %#x: neither recompiled code nor an import`
- `thread '%s': entry %#x is not recompiled code`
- `can't reserve the 4 GiB guest address space`
- `v3k_precompile_stats`, puluhan env var `VITA3K_*`, `USSERecompiler`, JNI `org_vita3k_emulator_EmuSurface`

## Struktur isi APK

```
lib/arm64-v8a/
  libmain.so            46 MB  inti: kode game hasil rekompilasi + runtime HLE + renderer Vulkan
                               (.text ≈ 40 MB; 271 fungsi import_sceGxm* diekspor)
  libvitaimport.so      27 KB  importer: membaca dump Vita milik user, verifikasi lisensi
  libSDL3.so            1.6 MB window, input, gamepad, audio (SDL3)
  libc++_shared.so             runtime C++ NDK
  libhook_impl.so,             adrenotools-style hook: memuat driver GPU custom (Turnip/Adreno),
  libmain_hook.so,             hook android_dlopen_ext / gsl_memory_alloc / fopen
  libgsl_alloc_hook.so,
  libfile_redirect_hook.so
assets/runtime/
  game.img              5.9 MB  image eboot (format "VRIM" v3, base 0x81000000)
  libc.img              404 KB  modul Vita SceLibc   (base 0x88000000)
  libfios2.img          208 KB  modul SceFios2       (base 0x8B000000)
  libsceavplayer.img     86 KB  modul SceAvPlayer    (base 0x8D000000)
  libscemp4.img          66 KB  modul SceMp4         (base 0x8C000000)
  shaders.txt            55 KB  "nativ shader recipes": daftar pipeline untuk pre-compile shader
assets/shaders-builtin/vulkan/   shader Vita3K: render_main, FXAA, bicubic, FSR (EASU/RCAS)
assets/skins/buttons.png         tombol touchscreen
classes.dex                      SDLActivity + JStarsActivity, GameDataActivity, RestartActivity
```

### Format `VRIM` (.img)

```
off 0x00  "VRIM"            magic
off 0x04  03 00 00 00       versi 3
off 0x08  00 00 00 81       alamat load guest (little-endian) -> 0x81000000
off 0x0C  f4 42 4f 00       ukuran segmen -> 0x4F42F4
off 0x10  01 00 00 00       jumlah segmen
off 0x14  ...               byte kode ARM Thumb-2 mentah (70 b5 = push {r4-r6,lr})
```

Image ini dipetakan ke ruang alamat guest 4 GiB yang disediakan (`reserve 4 GiB guest address
space`), sehingga data/rodata asli dan pointer di dalam game tetap valid. Kodenya sendiri
dijalankan dari versi ARM64 di `libmain.so`.

## Alur saat aplikasi jalan

1. **GameDataActivity** minta izin `MANAGE_EXTERNAL_STORAGE`, lalu minta user menaruh
   `app/PCSE00595` dan `patch/PCSE00595` (dump Vita milik user) di folder `JStars` di internal storage.
2. **libvitaimport.so** (`vita_import_run`) membaca `sce_sys/package/work.bin` (lisensi),
   mendekripsi PFS dan memverifikasi hash-tree `files.db` (HMAC-SHA1). Kalau lisensi salah → ditolak.
   Hasilnya ditaruh sebagai `fs/app0/...`.
3. **JStarsActivity** (SDLActivity) memuat `libmain.so` → `nativ_main`.
4. Runtime memetakan `*.img` ke memori guest, menjalankan kode hasil rekompilasi, dan setiap
   pemanggilan NID Vita diarahkan ke HLE (`import_sceGxm*` → Vulkan, Atrac9 decoder, audio,
   SceFios2/IO → file Android, trophy → `nativ_trophies.txt`).
5. Shader USSE (GPU Vita) diterjemahkan ke SPIR-V; `shaders.txt` + cache
   `jstars-pipelines-PCSE00595.dat` dipakai supaya tidak stutter. Ada upscaling FSR/FXAA.

**Data game (model, audio, dll.) tidak ada di APK** — user harus punya dump sendiri.
Tapi **kode game (eboot) dan modul Sony ada di dalam APK** (dalam bentuk .img dan hasil rekompilasi).

## Pendekatan port Vita → Android (perbandingan)

| Pendekatan | Cara | Performa | Cocok untuk |
|---|---|---|---|
| **so-loader** (gaya Rinnegatamante/vitasdk) | memuat `.so` Android asli di Vita | — | arah *sebaliknya* (Android→Vita); tidak berlaku di sini |
| **Emulator wrapper** | Vita3K Android + 1 game | paling lambat (JIT dynarmic) | prototipe cepat |
| **Static recompilation** (APK ini) | eboot ARMv7 → C/LLVM → ARM64, HLE untuk sistem | hampir native | game tunggal, butuh kerja per-game |
| **Decompilation / source port** | tulis ulang kode game jadi C/C++ | native penuh | proyek bertahun-tahun |

## Kalau mau membuat port sejenis (garis besar)

1. **Dump legal** game milik sendiri (Vita yang dimodifikasi + NoNpDrm/FAGDec) → `eboot.bin` terdekripsi (ELF/SELF).
2. **Parse ELF Vita**: segmen, relokasi, tabel import/export NID (`vita-elf-create`, `vita-libs-gen`, `db.yml` dari vitasdk).
3. **Recompiler**: disassemble ARMv7/Thumb-2 (Capstone), temukan semua fungsi + jump table, emit
   C atau LLVM IR per fungsi (register ARM jadi struct state, memori guest = base + offset 32-bit).
   Instruksi yang tidak dikenali → fallback interpreter (seperti pesan error di APK ini).
4. **HLE**: implementasi NID yang dipakai game (cek daftar import di ELF). Bagian terberat: **SceGxm → Vulkan**
   dan shader **USSE → SPIR-V** — bisa memakai ulang kode Vita3K (GPL-2.0, jadi port kamu juga wajib GPL-2.0).
5. **Shell Android**: SDL3 + Vulkan, NDK/CMake, importer data dari dump user, kontrol touchscreen.
6. Craft Anything (`tools/craft-anything`) bisa membantu tahap 2–3: parsing ELF, disassembly, pencarian fungsi (mode Deep).

## Catatan legal

- Vita3K berlisensi **GPL-2.0**: APK yang memakai kodenya wajib menyediakan source code.
- `game.img` dan `lib*.img` berisi kode Sony / Bandai Namco yang terdekripsi. Membagikannya = distribusi karya berhak cipta,
  walau aset game diminta dari dump user. Untuk port sendiri: **jangan sertakan eboot/modul Sony di APK**; biarkan semuanya
  diambil dari dump milik user saat instalasi (rekompilasi/terjemahan di perangkat atau tool terpisah).
