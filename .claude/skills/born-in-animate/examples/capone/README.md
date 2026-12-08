# Contoh: "If You Had Been Born as Al Capone" (v3)

Video acuan gaya Born In Animate: 599,3 detik, 254 shot, 11 bab. Proyek aslinya ada di `capone-video/` di repo ini, dengan komposisi `Capone2`.

| File | Isi |
|---|---|
| `naskah.txt` | Naskah VO lengkap (1.503 kata), sebagai contoh struktur cerita |
| `shots/s1.tsx` … `s6.tsx` | Semua shot v3 (cold open s/d bab XI + penutup). Import-nya sudah disesuaikan dengan template, jadi file bisa disalin ke `src/shots/` proyek baru dan langsung terkompilasi |
| `contact_sheet_tiap10dtk.jpg` | Satu frame setiap 10 detik dari video final |
| `03_capone_4_gaya_vektor.png` | Empat gaya yang ditawarkan; yang dipilih adalah **no. 1, semi-realis garis tipis** |
| `04_capone_full_body_gaya1.png` | Badan penuh gaya 1 |
| `02_capone_empat_era.png` | Satu tokoh dalam empat era |

## Mencari pola shot
```bash
grep -n "phoneEar\|Split"      shots/*.tsx   # telepon
grep -n "EnvPass\|EnvelopeH"   shots/*.tsx   # suap / amplop
grep -n "Scissors\|Singer"     shots/*.tsx   # aksi tangan (cukur, jahit)
grep -n "Extra"                shots/*.tsx   # kerumunan / figuran
grep -n "Memory\|PhotoFrame"   shots/*.tsx   # kilas balik
grep -n "ChapterBlack"         shots/*.tsx   # kartu bab
grep -n "Courtroom\|GavelH"    shots/*.tsx   # sidang
grep -n "Cell\|broomPose"      shots/*.tsx   # penjara
```
Kode shot `O..` adalah cold open; `B, T, H, M, V, F, K, Q, A, P, L` adalah bab-bab; `C1..C11` adalah kartu bab.
Watermark, kartu bab, dan kartu akhir memakai `BRAND` dari `src/brand.ts`. Naskahnya masih menyebut nama kanal lama ("Born in Legend").
