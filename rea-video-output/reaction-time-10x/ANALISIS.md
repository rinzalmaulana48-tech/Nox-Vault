# Bedah video: "What If Your Reaction Time Was 10x Faster?"

Sumber: Drive `What If Your Reaction Time Was 10x Faster_.mp4` (74,5 MB). File asli tidak di-commit.
Bahan: `mos/m_1..m_5.jpg` (1 frame tiap 3 detik), `fr/` (frame detail), `transcript.txt` (narasi lengkap dengan waktu).

## 1. Data teknis
| Hal | Nilai |
|---|---|
| Durasi | 7:13 (432,9 dtk) |
| Resolusi / fps | 1920×1080, **24 fps** (rasa film) |
| Bingkai | letterbox hitam atas-bawah, gambar aktif 1920×944 (±2:1, sinematik) |
| Jumlah shot | ±200 (rata-rata ±2,2 dtk per shot) |
| Audio | stereo 44,1 kHz, −15,1 LUFS, LRA 5,1 LU |
| Teks layar | hampir tidak ada subtitle; hanya label data di dalam adegan |

## 2. Cara pembuatan (kesimpulan)
**Animasi 2.5D/3D: lingkungan 3D low-poly bergaya kartun + karakter stickman datar.**
- **Lingkungan 3D sungguhan** (bukan AI): ada perspektif yang konsisten saat kamera berputar (kamar tidur dari atas, stadion, ruang pingpong). Ada cahaya volumetrik (sinar dari jendela, lampu stadion), depth of field (latar blur), bloom, grain halus, dan motion blur di transisi swipe. Kemungkinan dibuat di Blender (toon/NPR shading) atau After Effects 3D.
- **Karakter stickman sangat sederhana**:
  - kepala bulat hitam;
  - mata dan mulut berupa garis putih;
  - badan dan lengan berupa tongkat hitam;
  - tepian bercahaya (rim light oranye atau biru) mengikuti sumber cahaya.
- **Identitas karakter hanya dari aksesori warna**:
  - tokoh utama: hoodie merah;
  - teman: topi kuning;
  - pemain lain: topi hijau;
  - ilmuwan: jas putih dan kacamata;
  - striker: ikat kepala biru;
  - agen misterius: fedora dan kacamata hitam;
  - anak pemungut bola: kaos hijau.
- **Palet warna**: senja ungu–oranye (siang/sore) dan biru–ungu malam (stadion, kamar). Semua shot memakai satu "color grade" yang sama, jadi terasa sinematik.
- Bukan AI video: geometrinya stabil, tidak ada morphing, dan karakternya konsisten di 200 shot.

## 3. Struktur cerita (ini kunci kenapa videonya enak ditonton)
| Waktu | Bagian | Isi |
|---|---|---|
| 0:00–0:35 | **Cold open / hook** | Kekuatan langsung ditunjukkan di situasi sehari-hari: tangkap lalat, tangkap cangkir kopi sebelum jatuh. Teman kaget: "How did you do that?" |
| 0:35–0:40 | Judul | "WHAT IF YOUR REACTION TIME WAS 10x FASTER?" + "A STICKMAN WHAT IF" |
| 0:40–1:15 | Sains singkat | Mata, lalu otak, lalu otot (label di layar). Tes penggaris: orang normal 30 cm, kamu 3 mm |
| 1:15–1:58 | Montase sehari-hari | Pot bunga jatuh, HP terlepas, bola dilempar, mobil terobos lampu merah |
| 1:58–3:27 | Eskalasi | Game online (30 menang beruntun, dituduh cheat), pingpong 21–0, baseball 160 km/jam = 0,4 dtk, tinju |
| 3:27–4:30 | Alur utama: sepak bola | Penalti 0,45 dtk, 9/10 diselamatkan, timnas, "the wall", dites doping, lari 100 m didiskualifikasi karena false start (aturan nyata) |
| 4:30–4:48 | Harga yang dibayar | Dunia terasa lambat, film seperti slideshow, sakit kepala, lapar terus, bosan |
| 4:48–5:30 | Klimaks | Final Piala Dunia, 120 menit 0–0, adu penalti |
| 5:30–6:28 | **Dilema moral** | Kabel kamera TV putus di atas anak pemungut bola: pilih bola atau anak. Ia memilih anak dan kalah final. Stadion hening, lalu replay diputar dan semua berdiri bertepuk tangan |
| 6:28–7:00 | **Twist / cliffhanger** | Mobil hitam, agen: "something a lot faster than a football… Get in the car." |
| 7:00–7:13 | CTA | "Which sport would YOU dominate?" + tombol Subscribe |

Pola yang bisa ditiru:
- hook aksi dalam 5 detik pertama;
- sudut pandang orang kedua ("you");
- kalimat sangat pendek;
- eskalasi bertingkat, dari hal sehari-hari ke dunia;
- angka nyata sebagai bukti;
- sisi negatif dari kekuatan itu;
- dilema emosional;
- cliffhanger di akhir;
- CTA berupa pertanyaan untuk mengundang komentar.

## 4. Kamera dan editing
- Rata-rata ±2,2 dtk per shot. Gerakan kamera 3D:
  - dolly in/out;
  - orbit;
  - top-down;
  - low angle hero;
  - POV;
  - close-up ekstrem wajah atau tangan.
- **Slow motion** dipakai sebagai bahasa visual utama ("dunia terasa lambat"). Momen tangkapan dibuat melambat, lalu kembali normal.
- Transisi: kebanyakan cut biasa. Ada swipe dengan motion blur, flash putih (lampu stadion), dan zoom ke mata.
- Grafis data menyatu di adegan:
  - "30 cm / 3 mm";
  - "0.20 s";
  - "160 km/h = 0.4 s";
  - garis jarak "11 m";
  - "9/10";
  - papan skor flip "21 : 0";
  - "120:00 / 0 : 0";
  - lingkaran target, garis lintasan bola.
- Insert UI: layar game (crosshair), grafik batang, siaran TV.

## 5. Audio
- **Narator utama** berbahasa Inggris, gaya dokumenter, tenang, kalimat pendek. Ada **beberapa suara karakter**: teman, lawan, komentator, pembawa berita, agen. Bisa diisi TTS multi-speaker seperti yang kita pakai (Google AI Studio).
- **Musik**: orkestra atau sinematik ringan yang berubah sesuai babak (santai, tegang, epik, hening, haru). Musik diturunkan saat narasi; total −15 LUFS.
- **SFX padat**: whoosh tiap gerakan cepat, "tap" saat menangkap, bola, sorak penonton, kabel putus, sirine/klakson, sunyi total saat dilema.

## 6. Bisa dibuat di sini? Ya.
| Aspek | Tingkat kesulitan | Catatan |
|---|---|---|
| Karakter stickman | **Mudah** (jauh lebih mudah dari Capone semi-realis) | Kepala bulat, mata garis, tongkat. Rig lengan/kaki + IK yang sudah ada bisa dipakai ulang |
| Ekspresi | Mudah | Cukup bentuk mata dan mulut garis putih |
| Lingkungan sore/malam dengan cahaya | Sedang | Langit gradasi, siluet kota, jendela menyala, sinar cahaya, DOF blur, grain, letterbox |
| Kamera 3D (orbit, top-down) | Sedang–sulit | Remotion 2.5D (lapisan SVG + CSS 3D) cukup untuk dolly, parallax, dan tilt. Orbit 360° atau top-down sungguhan butuh 3D (`@remotion/three`), render lebih lambat |
| Slow motion, angka, papan skor | Mudah | Animasi kode |
| Narasi + SFX + musik | Sudah ada alurnya | TTS AI Studio, musik dari Anda, SFX sintesis |

**Rekomendasi pipeline:**
- Remotion seperti proyek Capone.
- Karakter stickman 2D yang berdiri di "panggung" 2.5D.
- Pencahayaan sinematik: rim light pada karakter, sinar volumetrik, blur latar, grain, letterbox 2:1.
- 24 fps.
- 3D sungguhan (`@remotion/three`) hanya untuk beberapa shot yang benar-benar butuh, misalnya stadion dan kamar dari atas.

Perkiraan hasil: 75–85% mirip nuansanya. Yang tidak bisa sama persis adalah cahaya volumetrik fisik ala Blender; ini didekati dengan gradien dan blur.

Catatan orisinalitas: kita membuat gaya stickman sendiri (warna, aksesori, logo/seri sendiri), bukan menyalin karakter atau merek kanal "A Stickman What If".

## 7. Yang dibutuhkan untuk mulai
1. Topik "What If…" Anda dan naskah. Saya bisa menuliskan naskahnya mengikuti struktur di bagian 3.
2. Voice over (narator + suara karakter), misalnya dari Google AI Studio seperti sebelumnya.
3. Musik latar (opsional, seperti 3 lagu Capone).
4. Langkah pertama yang disarankan: **uji gaya 10–15 detik** (1 adegan hook) sebelum video penuh.
