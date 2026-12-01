# Craft Anything di Project-Port

[Craft Anything](https://github.com/storytold/craft-anything) dipasang sebagai **git submodule** di
`tools/craft-anything`. Status upstream: *early alpha*, lisensi MIT / Apache-2.0, ditulis 100% Rust.

## Apa fungsinya?

Craft Anything adalah mesin *reverse engineering* + pembuat ulang (*rebuild*) berbasis AI. Kamu
arahkan ke sebuah target (website, aplikasi desktop/HP, game, atau file), bilang apa yang mau
dibuat, lalu ia bekerja dalam 4 langkah:

1. **Study** – memeriksa target asli dengan alat inspeksi sungguhan (tampilan halaman di berbagai
   lebar layar, struktur file, cara program berjalan).
2. **Build** – sebuah *coding agent* (utamanya Claude Code milikmu sendiri) membuat proyek **baru**
   dalam bahasa/engine yang kamu minta (mis. Rust, Godot, Unity, Unreal).
3. **Check** – hasilnya dibandingkan dengan aslinya dan dilaporkan apa yang belum sama.
4. **Ready** – jalankan/mainkan hasilnya, atau minta perubahan lalu ia memperbaikinya.

### Dua mode akses

- **Clean room** (default): tidak membaca isi dalam program asli (kode, aset, source halaman).
  Hanya memakai yang terlihat dari luar: screenshot, teks, layout, warna, font, dan gambar yang kamu
  berikan. Cocok untuk membuat versi orisinal yang "terinspirasi" tanpa menyalin.
- **Deep**: semua alat aktif (disassembler, pseudo-C, Ghidra bila terpasang, membaca JavaScript,
  dll.) — untuk pemakaian pribadi. Aktifkan dengan `--deep` di CLI.

### Fitur lain

- **320 tool**, masing-masing tersedia sebagai perintah CLI **dan** tool MCP, sehingga agent AI
  apa pun bisa memakainya (`craft-anything-cli mcp`).
- Mendukung program native, .NET, Java, Android, Apple, Electron/JS, website, firmware, packet
  capture, database, dan file game.
- Aplikasi desktop (mode *Simple* dan *Advanced* workbench), CLI, dan versi web.

## Relevansi untuk Project-Port (porting game)

Untuk porting game, alur yang paling berguna:

```sh
# cek instalasi, coding agent, dan engine yang tersedia
craft-anything-cli doctor

# pelajari sebuah file/game tanpa membangun apa pun
craft-anything-cli commands            # daftar semua tool

# bangun ulang gameplay ke engine/bahasa lain (butuh Claude Code yang sudah login)
craft-anything-cli rebuild <path-atau-url-game> "Recreate this game's gameplay in Godot"
craft-anything-cli rebuild - "A snake game in Rust" --rounds 1
```

> Catatan legal: lisensi Craft Anything tidak memberi hak atas game/aplikasi yang kamu analisis.
> Untuk game milik pihak lain, gunakan mode Clean room dan buat aset/nama/level sendiri; jangan
> mendistribusikan salinan karya berhak cipta.

## Cara pasang & build

```sh
# setelah clone Project-Port
git submodule update --init --depth 1

# butuh Rust >= 1.97
cd tools/craft-anything
cargo install --path apps/craft-anything-cli     # CLI -> `craft-anything-cli`
cargo run --release -p craft-anything             # aplikasi desktop (perlu lib GUI, lihat bawah)
```

Di Debian/Ubuntu, aplikasi desktop juga butuh:

```sh
sudo apt-get install build-essential libxkbcommon-dev libxkbcommon-x11-0 libwayland-dev \
  libx11-dev libxrandr-dev libxi-dev libgl1-mesa-dev libgtk-3-dev
```

Installer siap pakai (Windows, macOS, Linux, FreeBSD) juga ada di
[halaman Releases](https://github.com/storytold/craft-anything/releases).

## Update submodule

```sh
git submodule update --remote tools/craft-anything
git add tools/craft-anything && git commit -m "Update craft-anything"
```
