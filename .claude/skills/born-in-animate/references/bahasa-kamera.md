# Bahasa kamera, framing, dan lokasi

## Ritme
- **Satu frasa VO = satu shot**, 1,5–3,5 detik. Video Capone berisi 254 shot dalam 599 detik, rata-rata 2,4 detik.
- Potongan shot jatuh di awal frasa. Waktunya diambil dari `vo_words.json`, lalu dimasukkan sebagai `[detik, Shot]` di `ROWS`.
- Di dalam shot, gunakan `a(detikFilm)` untuk mengubah detik VO menjadi frame lokal. Contoh: `at={a(60.6)}` membuat overlay muncul tepat saat kata itu diucapkan.
- Kartu bab berdurasi 2–2,6 detik dan diletakkan sebelum kalimat pertama bab itu.

## Kamera (`v2/tpl.tsx`, `cap/kit.tsx`)
- **Kamera tidak pernah diam.**
  - `push(f, d, z0, z1, x, y, dx, dy)`: zoom pelan, biasanya 1.00 → 1.05–1.12.
  - `drift(f, d, {x,y,z}, {x,y,z})`: geser pelan untuk wide shot lokasi.
- Easing setengah ease-out ditambah linear, jadi gerakan tidak berhenti mendadak di akhir shot.
- `Sc` menyusun shot:
  - `bg` adalah latar, diblur `blur={4–12}` untuk MCU/CU agar tokoh menonjol, dengan parallax `pbg` (0.3 untuk langit atau kota jauh).
  - `mid` adalah tokoh.
  - `fg` adalah benda atau orang di depan dengan parallax 1.15, boleh diblur `fgBlur` untuk efek over-the-shoulder.
- `shake` dipakai untuk ledakan atau tembakan, `base` untuk warna dasar.
- `camKeys(f, [[frame, cam], …])` dipakai untuk gerak multi-titik, misalnya pan dari satu tokoh ke tokoh lain.

## Framing (`v2/core.tsx`)
| Helper | Isi bingkai | Dipakai untuk |
|---|---|---|
| `CU(x, k)` | kepala dan bahu | reaksi, kalimat emosional, julukan |
| `MCU(x, k)` | dada ke atas | default untuk tokoh yang berbicara |
| `MED(x, k)` | pinggang ke atas | dua tokoh, aksi tangan, telepon |
| `FULL(x, floor, h)` | seluruh badan | lokasi baru, berjalan, kerumunan |
| insert | tangan atau benda di `Table` | amplop, jam, kunci, koran, uang, dokumen |

- Komposisi sepertiga: tokoh di x sekitar 600 atau 1300, ruang kosong diisi judul atau balon.
- Over-the-shoulder: tokoh `back` di `fg` (MCU besar, sedikit blur), lawan bicara di `mid`.
- Pola **lokasi baru** adalah wide `drift` + `LocTag`, lalu MCU tokoh, lalu insert tangan, lalu reaksi CU.

## Transisi dan perangkat visual
- **Potongan langsung** dipakai hampir di semua shot. Fade hitam (`Fade`, `Blk`) hanya untuk bab atau kematian.
- `Split`: layar terbelah miring untuk percakapan telepon (dua `Sc`, satu di tiap sisi).
- `PhotoFrame` (sepia atau abu-abu, miring) dan `Memory` dipakai untuk kilas balik dan kebohongan.
- `FlashW`: kilat putih untuk tembakan dan blitz kamera wartawan.
- `SpeedLines` untuk kejutan, `WallShadow` untuk ancaman dari luar layar, `Tint` untuk suasana.
- **Bookend:** shot penutup memakai lokasi dan sudut yang sama dengan cold open.

## Lokasi siap pakai (`v2/loc*.tsx`)
- `loc.tsx`:
  - `CityNight`, `Street` (time: day/dusk/night, snow, shops, laundry)
  - `Office` (night, city, wall), `BigDesk`, `Garage`, `Cell` (alc, tally, light)
  - `Treasury`, `Mansion` (sunset), `QuietRoom`, `Armchair`, `Seat`, `HangLamp`
  - pencahayaan: `Shaft` (berkas cahaya jendela), `Pool` (kolam cahaya lampu)
- `loc2.tsx`: `Flat`, `Barbershop`, `Classroom`, `SchoolDesk`, `GarageExt`, `Bar` (sign), `CafeTable`, `Church`
- `loc3.tsx`: `Brewery`, `Alley`, `FlowerShop`, `Counter`, `Hospital`, `BedFront`, `Harbor`, `ChiMap` (peta wilayah)
- `loc4.tsx`: `Ballpark`, `SoupKitchen`, `Lexington` (lobi hotel), `Hallway`, `Nightclub`, `Courtroom`
- Properti dunia (`cap/world.tsx`):
  - kendaraan: Car, Train, Ship
  - perabot dan benda rumah: Desk, DeskLamp, Ledger, Calendar, Bars, Cot, BarberChair, Crib, SewingMachine, Flowers, Wreath, Clock, Mirror
  - benda kecil: Money, Envelope, Phone, Ticket, Cards, Magazine, Bottle, Barrel, Keys, Crown
  - lainnya: TommyGun, Gavel, PressCamera, BallotBox, Photo, Silhouette, dan lainnya

**Standar lokasi** (pelajaran v3): setiap lokasi minimal punya:
- 3 lapis kedalaman;
- tekstur (bata, wallpaper, serat kayu, plester retak);
- 5 atau lebih properti kecil;
- cahaya berarah (jendela atau lampu) dan bayangan di lantai;
- figuran latar kalau tempatnya publik.

Lokasi baru dibuat dengan pola yang sama: komponen `({uid, f, …})` yang menggambar SVG di koordinat dunia 1920×1080 (boleh melebar ±700 untuk pan).
