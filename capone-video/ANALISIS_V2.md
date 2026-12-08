# Analisis Kesalahan Video Capone v2

Metode: saya mengambil 1 frame dari setiap shot (254 shot, di titik 60% durasinya), memeriksanya di resolusi 640 px, lalu mencocokkannya dengan kalimat VO pada waktu yang sama. Beberapa wajah juga saya periksa dari potongan resolusi penuh.

---

## 0. Kesalahan teknis paling parah (kesalahan saya, sudah diperbaiki)

**Detik 300–500 di video yang sudah dikirim hanya menampilkan satu gambar diam selama 3 menit 20 detik** (seluruh Bab VII bagian akhir, Bab VIII, Bab IX, dan awal Bab X).

- **Penyebab:** dua bagian render yang saya sambung ulang (perbaikan kalender dan pintu sel) punya format waktu internal yang berbeda. Penggabungan dengan cara biasa membuat frame-nya membeku.
- **Kenapa lolos:** cek glitch hanya saya jalankan pada tiap bagian, bukan pada file final.
- **Perbaikan:** penggabungan ulang memakai filter concat (`tools/concat_capone2.sh`). Mulai sekarang, file final juga wajib dicek per detik.

---

## 1. Muka karakter sampingan miring (69 dari 254 shot)

**Akar masalah ada di kode:** fungsi `Face` di `src/cap/chars.tsx` (dipakai semua karakter selain Capone) memakai susunan wajah 3/4 yang saya ambil dari desain Capone.

- mata di `cx−60` dan `cx+74` (tidak simetris)
- hidung di `cx+58`
- mulut di `cx+52`

Padahal bentuk kepala, telinga, badan, dan bahunya menghadap lurus ke depan. Akibatnya hidung dan mulut bergeser ke pipi kanan, dan garis bayangan pipi (`cx+128`) tampil seperti garis nyasar. Contoh yang paling parah: Torrio, Wilson, dan Galluccio.

**Shot yang kena:** O03 O11 O12 O13 O17 B01 B02 B06 B08 B09 B11 B12 B14 B16 T02 T04 T05 T06 T08 T11 H02 H03 H05 H11 M02 M05 M07 V01 V06 V09 V11 V13 V14 V15 V16 V17 F01 F03 F05 F06 F08 F14 F15 F21 K02 K03 K04 K10 K13 K20 K21 K25 Q04 Q10 Q17 A01 A02 A03 A04 A05 A07 A08 A09 A10 A19 A25 P22 L02 L06

**Perbaikan:** wajah karakter sampingan dibuat simetris dan menghadap depan. Mata, hidung, dan mulut diletakkan di garis tengah, telinga dibuat sama besar, dan garis pipi kanan yang nyasar dibuang. Sebagai opsi, ada mode 3/4 khusus yang kepala dan badannya ikut berputar.

---

## 2. Tangan dan properti tidak melakukan apa yang dikatakan narasi

| Shot | Narasi | Yang tampil | Seharusnya |
|---|---|---|---|
| **B08** | "Your father, Gabriele, cuts hair." | Ayah berdiri; satu tangan di sandaran kursi, satu menjuntai. Tidak memegang gunting atau sisir. | Tangan kanan memegang gunting yang membuka dan menutup di atas kepala pelanggan, tangan kiri memegang sisir. Ditambah satu insert close-up gunting memotong rambut. |
| **B09** | "Your mother, Teresa, sews…" | Ibu berdiri di belakang meja, tangan di meja. Mesin jahit ada di sampingnya tapi tidak dipakai dan tidak ada kain. | Ibu duduk di depan mesin jahit, kedua tangan mendorong kain di bawah jarum yang bergerak naik-turun, roda mesin berputar. Ditambah insert tangan dan jarum. |
| B16 | "you hit your teacher" | Lengan lurus kaku seperti tongkat. Guru malah **tersenyum**. | Lengan ditekuk lalu meninju, guru terhuyung dengan ekspresi kaget. |
| M04 | "You name him Albert Francis" | **Tangan mengepal menulis tanpa pena.** | Tangan memegang pena. |
| M05 | "Everybody calls him Sonny" | **Bayi melayang** di depan perut; tangan Capone di pinggang. | Bayi digendong di kedua lengan. |
| M06 | "Hold on to that name" | Kepalan bayi menempel pada lengan baju ukuran dewasa. | Tangan kecil bayi menggenggam jari Capone. |
| T03 | Jam saku | Rantai keluar dari punggung kepalan. | Jari memegang jam, rantai masuk ke saku rompi. |
| T07 | "…isn't about guns" | Pistol melayang di depan tangan, tidak digenggam. | Tangan Torrio mendorong pistol menjauh atau menutup laci. |
| V01 | Torrio menelepon | Benda kecil di depan dada, tidak terbaca sebagai telepon. | Gagang telepon menempel di telinga. |
| V04 | Bir dibuang | Aliran cairan tidak keluar dari mulut botol. | Aliran tersambung dengan mulut botol. |
| V09 | Pekerja brewery | **Tong melayang**, lengan terentang ke samping. | Tong dipeluk atau diangkat. |
| F03 | "arranges bouquets" | Tangan di meja, pot bunga di depan dada. | Tangan memegang dan menata tangkai bunga. |
| F06 | "laughs about it in the newspapers" | Memegang papan "BEER TRUCK HIJACKED", tidak tertawa. | Memegang koran sambil tertawa lebar. |
| **F09** | "One shakes his hand and holds on" | Dua tangan melebur jadi gumpalan, ditambah lingkaran merah aneh. | Dua tangan berjabat dengan jari terlihat. |
| F19, L17 | "hands you the keys" | Kunci tampil sebagai bola kuning dan cincin besar. | Gantungan kunci dengan 2–3 anak kunci yang jelas. |
| K13 | Membagi sup | Tangan pria tampil sebagai kipas jari di bawah mangkuk. | Dua tangan menerima mangkuk. |
| K25 | Penjahit mengukur | Pita ukur melayang, penjahit tidak memegangnya. | Penjahit memegang pita di dada Capone. |
| K26 | Cincin berlian | Berlian ada di punggung kepalan. | Berlian di jari manis. |
| A07 | Ness "smashing your breweries" | Berdiri dengan lengan terentang, **tidak ada kapak**. | Kapak diayunkan ke tong, bir menyembur. |
| A10 | "He's reading" | Close-up Wilson **tanpa buku atau dokumen**. | Wilson duduk memegang buku besar, matanya bergerak. |
| A22 | Palu hakim | Palu berdiri tegak seperti papan. | Tangan hakim mengetukkan palu. |
| P02 | Pakaian disita | Jas berupa kotak biru datar, papan nama dicoret melayang. | Tangan petugas mengambil jas dari tangan Capone. |
| P03 | Foto napi | Papan nomor melayang, tangan di pinggang. | Kedua tangan memegang papan nomor. |
| **P17, P25** | "a broom", menyapu | **Sapu melayang** menyilang badan, tidak dipegang. | Dua tangan memegang sapu yang bergerak maju-mundur. |
| O04, V12 | Amplop suap | Tangan penerima mengepal, amplop menempel di ujung lengan. | Jari menjepit amplop, telapak penerima terbuka. |
| O03 | "The mayor takes your calls" | Wali kota tidak memegang telepon. | Wali kota memegang gagang telepon. |
| O05, K09, Q18, A08, A24 | Wartawan | **Kamera melayang menutupi kepala wartawan.** | Kamera dipegang di depan wajah, dan lampu kilatnya dipegang tangan. |

---

## 3. Pose dan ekspresi tidak sesuai narasi

- **Berdiri padahal harus duduk:**
  - O10 dan P12: "sitting in a prison cell"
  - H02: "sitting with his sister"
  - B15: anak sekolah
  - O13, A05, A09: Wilson "a desk"
- **Tangan di pinggang dipakai sebagai pose bawaan** pada adegan yang tidak cocok: O10, P12, P17, F21 (Torrio pensiun), H09.
- **Ekspresi salah:**
  - B16: guru tersenyum saat dipukul.
  - P14: tersenyum di sel gelap.
  - P21: "It's awake now" tapi tersenyum ceria.
  - L09: tersenyum santai padahal sedang bingung.
- **H09 "You survive":** perban menempel di **hidung**, padahal lukanya di pipi kiri.
- **Gestur aneh:**
  - H11: menunjuk ke lantai.
  - K17: lengan menjuntai sampai lutut.
  - Q17: menunjuk dasi sendiri.
  - A01: lengan terentang seperti orang-orangan sawah.
  - P26: lengan lurus seperti papan.
- **O08 dan Q05:** tujuh orang di dinding garasi malah mengangkat tangan membentuk huruf Y atau hati, seperti menari. Seharusnya telapak tangan menempel di dinding dan kepala menunduk.
- **F15:** Torrio jatuh kaku seperti papan miring yang melayang di atas trotoar.
- **H01 "working the door":** tidak ada pintu sama sekali; Capone berdiri di tengah bar.

---

## 4. Karakter kembar dan kerumunan yang tidak meyakinkan

Karakter figuran dibuat dari satu cetakan: wajah, tinggi, baju, dan pose semuanya sama. Yang paling terasa:

- **Anak-anak:** B02 dan B07 (sembilan anak kembar dengan tinggi yang sama).
- **Kelompok orang dewasa:**
  - V06 (pelanggan bar)
  - F05 dan F07 (tiga anak buah bertumpuk)
  - F12 (hanya delapan orang untuk "10.000 pelayat")
  - K02 dan K03 (gangster dan pemilih)
  - K10 (antrean roti menghadap kamera, bukan berbaris)
  - Q04 (polisi palsu)
  - Q10 (pembaca koran)
  - A19 (dua belas juri kembar)
  - P07 (napi)
  - B01 (dua pria simetris)

Perlu variasi tinggi, bentuk badan, warna baju, rambut atau topi, dan pose. Kerumunan besar juga perlu lapisan siluet di belakang.

---

## 5. Lingkungan terlalu sederhana dibanding video Tommy Vercetti

Di video referensi, setiap lokasi punya:
- 3–4 lapisan kedalaman
- tekstur dinding (wallpaper, plester retak, kayu dengan serat)
- banyak properti kecil (asbak, botol, koran, poster, kabel, jam, pot, perabot)
- pencahayaan berarah (sorot jendela, lampu meja, bayangan karakter di lantai)
- figuran di latar

Kondisi video ini:

| Lokasi / shot | Masalah |
|---|---|
| Jalan kota (O01, B01, B11, B12, T01, K02, F14, A01, dll.) | Satu fasad bata berulang. Tidak ada pejalan kaki, mobil parkir, kios koran, tiang listrik, sampah, atau papan iklan. |
| Rumah Palm Island (O15, L01) | Kotak krem dengan pintu berbentuk elips cokelat yang menimpa jendela. Tidak ada taman, kolam, pagar, atau dermaga. |
| Kamar Capone tua (O16, L02–L04) | Dinding polos, dan kipas langit-langit melayang tanpa plafon. |
| Flat Brooklyn (B02, B05, B09) | Satu rak dan satu salib. Tidak ada kompor, jemuran, lantai kayu, atau pintu. |
| Barbershop (B03, B08) | Hanya kursi, cermin, dan tiang barber. Tidak ada wastafel, alat cukur di meja, pelanggan menunggu, atau koran. |
| Gereja (M01) | Dinding krem dengan tiga jendela. Tidak ada bangku, altar, pendeta, atau tamu. |
| Treasury dan gedung pengadilan (A02, A18) | Gedung bertiang yang sama persis, datar. |
| Brewery (V09, A07) | Tangki berupa kotak oranye datar. Tidak ada pipa, uap, atau tumpukan tong. |
| Kereta (V02, A27) | Datar; A27 hanya gerbong tanpa lokomotif. |
| Alcatraz (P06, P08) | Bukit dengan kotak putih, berlatar gedung kota. Tidak ada mercusuar, tembok penjara, atau kabut teluk. |
| Penjara Atlanta dan Alcatraz (P01, P27) | Tembok dengan satu pintu. |
| Sel (O10, P11–P14) | Ranjang dan ember. Tidak ada wastafel, tulisan di dinding, atau bayangan jeruji di lantai. |
| Mobil (K21, K24, Q04, F14) | Mobil kecil generik, bukan Cadillac 1928 dan bukan mobil polisi tahun 1920-an. |
| Peta (F02, F23) | Blok warna. F23 di-zoom sampai hanya terlihat merah polos. |

---

## 6. Gerakan masih kaku

- **Lengan dan kaki seperti pipa:** sendi tidak menekuk secara alami, dan banyak lengan lurus kaku (B16, H01, K17, P26).
- **Berjalan tanpa siklus jalan:** kaki hanya berayun seperti gunting tanpa lutut menekuk, dan badan meluncur (B17, F07, F18, P28).
- **Minim gerakan sekunder:** dada tidak bernapas, kepala tidak mengangguk, dan bahu tidak ikut bergerak saat tangan bergerak.
- **Aksi tangan tidak terjadi di layar:** menggunting, menjahit, menulis, menelepon, dan menyapu tidak dianimasikan. Bagian 2 di atas memuat semua kasusnya.

---

## 7. Grafis dan simbol yang tidak terbaca

- **F10 "The others do the rest":** hanya papan bunga di dinding gelap. Pesan "pembunuhan" tidak tersampaikan.
- **K31 "Being seen will bury you":** kotak abu-abu dengan lingkaran, tidak jelas benda apa.
- **P16:** ikon telepon berbentuk huruf T yang aneh.
- **P19:** penyakit sifilis digambarkan sebagai garis ungu abstrak.
- **Shot yang hanya berisi teks besar di ruangan kosong:** F16 "5 SHOTS", Q11 "7 MEN", Q12 "1 WALL", Q13, Q14, dan P05.
- **L18:** Torrio berjalan di depan rumah Palm Island milik Capone, jadi lokasinya salah.

---

## Usulan urutan perbaikan

1. **Wajah karakter sampingan** dibuat simetris. Cukup satu perbaikan di `Face`, dan 69 shot langsung ikut benar.
2. **Rig tangan dan properti:** tangan bisa memegang benda (gunting, sisir, pena, telepon, sapu, kapak, koran, palu, amplop, kunci), ditambah animasi aksi seperti menggunting, menjahit, menulis, dan menyapu. Setelah itu shot di bagian 2 diperbaiki satu per satu, dengan insert close-up tangan ala video Tommy.
3. **Pose duduk yang benar** (pinggul di kursi, lutut menekuk) dan ekspresi sesuai narasi.
4. **Generator figuran bervariasi** (tinggi, badan, warna, wajah, pose) dan kerumunan berlapis.
5. **Lingkungan detail:** setiap lokasi diberi tekstur, properti kecil, pencahayaan berarah, bayangan di lantai, dan figuran latar. Dimulai dari lokasi yang paling sering muncul: jalan, flat, barbershop, kantor, bar, sel, dan Palm Island.
6. **Siklus jalan** dengan lutut menekuk dan badan naik-turun, plus gerakan napas.
7. **Ganti shot yang hanya berisi teks atau simbol abstrak** dengan aksi nyata.
8. **Render, lalu cek file final** per detik dan cek glitch sebelum dikirim.
