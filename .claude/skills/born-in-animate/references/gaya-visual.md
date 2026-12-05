# Gaya visual: karakter, warna, pose, tangan

Pratinjau gaya ada di `examples/capone/`:
- `03_capone_4_gaya_vektor.png`: gaya yang dipilih adalah **no. 1, semi-realis garis tipis**.
- `04_capone_full_body_gaya1.png`: badan penuh.
- `02_capone_empat_era.png`: empat era tokoh.

## Garis dan warna
- Outline `OL = #1d1820` (`cap/kit.tsx`). Ketebalannya di `cap/chars.tsx`: kepala `HOW 7.8`, detail `HFINE 4.6`, badan `OW 4.4`, detail badan `FINE 2.6`. Koordinat kepala 600×800 dan badan 1000×1780, lalu diskalakan.
- Warna datar ditambah **satu** tingkat bayangan cel (`c1`/`c1s`, `skin`/`skinSh`). Tidak ada gradien di badan.
- Palet dasar ada di `SEMI` (`cap/geo.ts`):
  - kulit `#e6b08c` / `#c98d6a`
  - jas `#30334a` dengan garis-garis `#4a4e6a`
  - dasi `#8e2236`
  - topi `#cfc8bd`
- Warna UI: krem `CREAM #fff3dc`, merah `RED #c8283c`, emas `GOLD #ffcf5a`.
- Palet era atau lokasi:
  - masa kecil: cokelat dan bata hangat
  - kantor malam: merah marun, kayu, dan jendela kota biru
  - penjara: abu-biru dingin
  - Florida: oranye senja dan palem
  - kilas balik: `Memory` (sepia) atau `Memory purple` (mimpi buruk)

## Proporsi dan wajah
- **Proporsi dewasa normal**, bukan chibi atau kepala besar. Anak kecil memakai `hs` sekitar 1.55–1.6.
- **Wajah pemeran pendukung simetris dan menghadap depan.** Mata, hidung, dan mulut berada di garis tengah. Ini aturan dari perbaikan v3: wajah 3/4 pada badan yang menghadap depan terlihat miring.
- Kelopak mata berat (`eye: 'heavy'`) untuk tokoh licik, `'round'` untuk tokoh polos.
- Ekspresi:
  - `mouth`: neutral, smile, grin, open, frown, talk, o
  - `brow`: neutral, angry, sad, up
  - `eyes`: auto (berkedip sendiri), open, closed, half, wide
  - `look`: −1..1 (arah lirikan)
- **Ekspresi harus cocok dengan narasi.** Guru yang dipukul tidak boleh tersenyum, dan napi di sel gelap tidak boleh ceria.

## Membuat tokoh
```tsx
import {mk, OUT} from '../cap/chars';
const FACE = {hair: 'slick', hairC: '#2a2024', w: 168, jaw: 122, chin: 556, eye: 'heavy', nose: 0.95, age: 0.2, hat: 'fedora', hatC: '#3a3440'};
export const Tokoh = mk(OUT.boss, FACE, 1 /*hs kepala*/, 0.98 /*lebar badan*/);
export const TokohMuda = mk(OUT.young, {...FACE, hat: 'none', age: 0.05}, 1, 0.9);
// pakai: <Tokoh f={f} uid="unik" {...MCU(1200)} mouth="talk" brow="up" look={-0.3} pose={...} />
```
- Pilihan wajah:
  - `hair`: slick, part, bald, curly, bob, bun, kid, wavy, none
  - `must`: thick, thin
  - lainnya: `glasses`, `hat` (fedora, bowler, cap, police, boater, newsboy), `female`, `age` 0..1 (kerutan, uban), `stubble`, `scars`, `cigar`
- Pakaian `OUT.*`: boss, silk, brown, young, teen, kid, prisonAtl, prisonAlc, robe, torrio, dark, obanion, wilson, ness, cop, guard, judge, mayor, father, worker, waiter, mother, sister, mae, maeOld. Bisa juga membuat `Outfit` sendiri dengan `top`: suit, vest, shirt, robe, dress, uniform, judge, sweater.
- **Satu tokoh punya beberapa era** (kostum dan usia berbeda), seperti `Capone era=` kid, teen, young, boss, silk, prisonAtl, prisonAlc, old. Pergantian era menandai babak hidup.
- `back` membuat tampak belakang (untuk over-the-shoulder), `flip` membuat tokoh menghadap kiri.
- `uid` harus unik per shot (dipakai untuk id clipPath SVG).

## Figuran
- `<Extra i={n} kind="man|worker|gang|woman|kid|mourner|cop|prisoner" …/>`: setiap indeks menghasilkan wajah, kulit, rambut, topi, baju, dan tinggi yang berbeda.
- `walk={1}` membuat siklus jalan dengan lutut menekuk. Kalau tidak diberi pose, dipakai pose diam yang bernapas.
- **Jangan ada kembar.** Indeks figuran dalam satu shot harus berbeda, dan posisinya dibuat bervariasi.
- Kerumunan besar ("10.000 pelayat") dibuat dari 2–3 baris figuran berskala berbeda, ditambah lapisan siluet di belakang.

## Pose dan tangan (`v2/hands.tsx`)
- `Pose`:
  - lengan: `armL/armR` (derajat dari badan), `elbL/elbR`
  - tangan: `handL/handR` (relax, fist, point, open, cigar, hold)
  - properti: `propL/propR`
  - kaki: `legL/legR`, `kneeL/kneeR`
  - lainnya: `sit`, `head`, `breathe`
- `reach(side, x, y, {hand, prop, bend})`: IK lengan, artinya tangan menuju titik (x, y) di koordinat badan. `toBody(fig, X, Y)` mengubah titik layar menjadi koordinat badan.
- Pose siap pakai: `phoneEar(side)` (telepon di telinga dengan stand), `sitHands('knees'|'clasp'|'lap')`, `reporterPose`, `broomPose(ph)`, `wallPose(i)`.
- `walkPose(f)` dan `idlePose(i, f)` ada di `v2/extras.tsx`.
- Properti yang bisa digenggam:
  - Scissors, Comb, Pen, Receiver, BroomH, Axe, GavelH, KeyRing, Watch, Tape
  - Book, Newspaper2, Board, PressCam, FlashGun, Stem (bunga), EnvelopeH
  - Ladle, Bowl, Fabric, Bat, Pistol, Baby
- Insert tangan close-up:
  - `ARM.<baju>({x, y, ang, s, hand, prop: inHand(ang, <Benda/>)})`
  - `EnvPass` (amplop berpindah tangan)
  - `Handshake`
  - `Singer` (mesin jahit)
- **Aturan tangan:**
  - Benda selalu di dalam genggaman, tidak boleh melayang di depan kepalan.
  - Aksi yang disebut narasi (menggunting, menjahit, menulis, menelepon, menyapu, mengetuk palu) harus **bergerak** di layar.
  - Tangan di pinggang bukan pose bawaan.
