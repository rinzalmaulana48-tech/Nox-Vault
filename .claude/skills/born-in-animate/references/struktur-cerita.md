# Struktur cerita "If You Had Been Born as …"

Contoh lengkapnya ada di `examples/capone/naskah.txt`: 1.503 kata, VO 10 menit (sekitar 150 kata/menit), 11 bab.

## Sudut pandang
- **Orang kedua sepanjang video:** "You're born on…", "You own this city." Penonton seolah menjalani hidup si tokoh.
- Kalimatnya pendek dan berirama. Banyak memakai pola tiga: "The mayor takes your calls. The police take your money. Reporters take your picture."
- Fakta sejarah dipakai apa adanya, termasuk tanggal, angka, dan nama. Jangan mengarang kejadian, dan tandai bagian yang masih diperdebatkan sejarawan.

## Kerangka (proporsi untuk video 10 menit)
| Bagian | Durasi | Isi |
|---|---|---|
| **Cold open** | 0:00–0:45 | Puncak hidupnya ("Chicago, 1929. You own this city."), lalu bocoran kejatuhan dan akhir hidupnya. Ditutup dengan "But none of that has happened yet. Right now, it's 1899." |
| Bab I (lahir) | ±45 dtk | Tanggal lahir, keluarga, pekerjaan orang tua, sifat kecil yang kelak penting |
| Bab II–IV | ±1,5 mnt/bab | Guru atau mentor, luka atau nama julukan, keluarga sendiri |
| Bab V–VII | ±1,5 mnt/bab | Naik ke puncak: peluang besar, musuh pertama, menjadi bos |
| **CTA tengah** | ±7 dtk, di sekitar menit 6 | "Quick pause. Who should be born next? Drop a name in the comments." Musik diturunkan. |
| Bab VIII–IX | ±1,5 mnt/bab | Kesalahan fatal yang melanggar aturan sang mentor, lalu lawan tak terduga |
| Bab X–XI | ±1,5 mnt/bab | Hukuman, kemunduran, akhir hidup |
| **Penutup** | ±30 dtk | Bookend ke tokoh atau gambar pembuka, pertanyaan moral ("would you have taken it?"), dan ajakan "who should be born next?" + nama kanal |

Kartu bab dibuat sekitar setiap 50–100 detik. Judulnya pendek dan berupa julukan, tempat, atau benda, bukan kalimat. Contoh dari video Capone: Brooklyn, The Gentleman Gangster, Scarface, Sonny, The Greatest Favor, Flowers, The Boss, Valentine's Day, The Accountant, Number 85, Palm Island.

## Motif "REMEMBER" (setup lalu payoff)
Tanam 3–5 motif yang diucapkan langsung, misalnya "Remember that rule." atau "Remember those numbers." Masing-masing harus dibayar di akhir cerita.

| Setup | Payoff |
|---|---|
| Aturan Torrio: "Violence is bad for business." | Pembantaian Valentine's Day melanggarnya, lalu "You killed the fear business." |
| Bohong soal luka perang | "most days you couldn't tell the story either way" |
| Nama "Sonny" | Sonny menjenguk ayah yang lupa namanya |
| Angka "One city. $100M. 26." | "Seven men. One wall. One morning." |
| Nomor napi 40886 | "It gets shorter.", lalu menjadi No. 85 |

Di layar, setiap kata "Remember…" mendapat `<Stamp>` merah, dan payoff-nya memakai visual yang sama dengan setup-nya.

## Aturan menulis
- Setiap kalimat harus bisa digambar. "He's reading." berarti tangan memegang buku besar. Hindari kalimat abstrak tanpa adegan.
- Angka penting diucapkan, karena nanti akan dimunculkan sebagai `<Word>` di dalam adegan.
- Ironi dramatis: beri tahu penonton nasib si tokoh lebih dulu, lalu biarkan mereka menonton dia berjalan ke sana.
- Kalimat terakhir menyebut nama kanal (`BRAND`).

## Naskah VO untuk Google AI Studio (TTS)
- Satu suara narator pria, tempo sedang dengan jeda dramatis.
- Satu paragraf naskah menjadi satu blok. Tidak ada label nama di dalam teks.
- Tuliskan arahan gaya per bagian, misalnya "cold open: tenang, mengancam", "CTA: santai, langsung ke penonton", "penutup: pelan, getir".
- Simpan sebagai `naskah.txt`. File ini dipakai `align_script.py` agar ejaan nama tetap benar di `vo_words.json`.
