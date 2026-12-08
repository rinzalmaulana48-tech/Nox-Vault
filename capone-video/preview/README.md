# Preview karakter – Al Capone

- `01_capone_pilih_gaya.png`: gaya A (Kartun Tebal, kepala besar) vs gaya B (proporsi dewasa, mirip borninlore), plus close-up wajah di samping foto asli.
- `02_capone_empat_era.png`: rig yang sama dalam empat era (1917, 1929, 1934, 1946), gaya B.

Karakter digambar dengan kode (SVG) di `src/capone.tsx`, bukan gambar AI, jadi bisa langsung dianimasikan di Remotion.
Foto referensi (domain publik, Wikimedia Commons): `public/ref_capone_1930.jpg`, `public/ref_capone_mugshot.jpg`.

Render ulang: `COMP=SheetStyle SC=1 node stills.mjs out 0` (atau `SheetEras`, `SheetErasTebal`).
- `03_capone_4_gaya_vektor.png`: Capone 1929 setengah badan, proporsi dewasa seperti borninlore, dalam 4 gaya vektor: semi-realis garis tipis, garis tebal & kontras, flat tanpa outline, noir 1920-an. Dibuat oleh `style-explore/capone_styles.py` (satu geometri, 4 gaya).
- `04_capone_full_body_gaya1.png`: Capone 1929 full body (depan) dalam gaya 1 (semi-realis garis tipis), plus close-up, palet warna dan daftar ciri kostum.
- `04b_capone_full_body_besar.png`: full body saja, ukuran besar (1000 × 1780).
  Dibuat oleh `style-explore/capone_fullbody.py`. Kepalanya diambil langsung dari `capone_styles.py` (`svg_for(..., parts='head')`), jadi wajahnya sama persis dengan close-up.
  Render ulang: `python3 capone_fullbody.py sheet.html "file://$PWD/../public/fonts" && node shot.cjs $PWD/sheet.html ../preview/04_capone_full_body_gaya1.png`
