# Preview karakter – Al Capone

- `01_capone_pilih_gaya.png`: gaya A (Kartun Tebal, kepala besar) vs gaya B (proporsi dewasa, mirip borninlore), plus close-up wajah di samping foto asli.
- `02_capone_empat_era.png`: rig yang sama dalam empat era (1917, 1929, 1934, 1946), gaya B.

Karakter digambar dengan kode (SVG) di `src/capone.tsx`, bukan gambar AI, jadi bisa langsung dianimasikan di Remotion.
Foto referensi (domain publik, Wikimedia Commons): `public/ref_capone_1930.jpg`, `public/ref_capone_mugshot.jpg`.

Render ulang: `COMP=SheetStyle SC=1 node stills.mjs out 0` (atau `SheetEras`, `SheetErasTebal`).
