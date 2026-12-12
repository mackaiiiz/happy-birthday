# HAPPY BIRTHDAY

*(judul kerja: TENGAH MALAM)* · by mackeneeze

AU interaktif horor lewat layar HP. Pemain memegang HP Nakula pada malam Jumat, 11 Desember 2026, dari 23.41 sampai 01.20. Semua cerita terjadi lewat chat, telepon, notifikasi, email, dan aplikasi di HP.

Situs statis murni: HTML, CSS, dan JavaScript tanpa build step, tanpa dependensi, tanpa server.

## Menjalankan di komputer

Buka lewat server lokal (jangan klik dua kali `index.html`, karena file audio dimuat dengan `fetch`):

```bash
cd tengah-malam
python3 -m http.server 8000
# buka http://localhost:8000
```

## Deploy

Folder ini bisa langsung di-deploy apa adanya.

- **GitHub Pages:** push ke repo, lalu Settings › Pages › Deploy from a branch › `main` / root.
- **Cloudflare Pages / Netlify / Vercel:** pilih repo. Build command dikosongkan, output directory `/`.

## Mengedit isi game

**Baca `docs/PANDUAN-EDIT.md`.** Di sana dijelaskan tempat mengganti foto/video/avatar (`assets/media.js`), audio (`assets/audio/README.md`), dialog chat, telepon, email, laporan PDF, Notes, tweet, layar judul, dan ending.

## Struktur

```
index.html            layar judul, rangka HP, ending & poster
assets/media.js       daftar foto / video / avatar pengganti
assets/img/ video/    taruh foto & video di sini
assets/audio/         taruh mp3 di sini (lihat assets/audio/README.md)
assets/fonts/         font judul (Metal Mania) & laporan (Times/Tinos)
assets/emoji/         gambar emoji (set Noto/Google)
css/                  fonts.css, style.css, light.css (mode terang), revisi.css
js/data.js            isi HP sebelum cerita: chat lama, kontak, email, Notes, tweet, kalender
js/story.js           alur Babak 1–7 dan ending
js/apps.js            semua aplikasi + isi laporan PDF
js/art.js             ilustrasi bawaan (SVG)
js/audio.js           suara sintetis pengganti
js/ui.js, engine.js   mesin game
docs/PANDUAN-EDIT.md  panduan edit lengkap
docs/naskah.md        naskah awal (acuan cerita)
```

## Tampilan

- Semua huruf tidak tebal. Mode terang untuk semua aplikasi. Layar yang memang gelap (layar kunci, kamera, telepon, pemutar foto, PDF, ending) tetap gelap, dan warna status bar menyesuaikan otomatis.
- Chat meniru WhatsApp: wallpaper doodle, gelembung membulat dengan ekor di pesan pertama, avatar anggota di grup, kolom ketik berbentuk pil dengan tombol bulat hijau (mic berubah jadi kirim).
- Emoji digambar sebagai gambar kecil dari set **Noto (Google)** di `assets/emoji/` (seperti WhatsApp Web), jadi tampil sama di semua HP dan browser. Set emoji WhatsApp sendiri tidak bisa dipakai karena milik WhatsApp.

## Kontrol di dalam game

- **Buka kunci:** geser ke atas di layar kunci (atau ketuk tulisannya), lalu kode sandi **1212**.
- **Membalas chat:** ketuk kolom ketik. Balasan Nakula terketik sendiri huruf demi huruf, lalu tekan tombol kirim (atau tombol "kirim" di keyboard).
- **Kembali:** tombol ‹ di kiri atas, atau geser dari tepi kiri layar ke kanan.
- **Layar utama:** ketuk atau geser ke atas garis putih di bawah layar.
- **Petunjuk:** kalau bingung harus apa, tunggu sebentar. Pil putih berisi petunjuk akan muncul; ketuk untuk langsung ke tempat yang dimaksud. Ikon aplikasi tujuan juga berdenyut dan diberi badge merah.
- **Foto:** ketuk dua kali untuk memperbesar, geser untuk melihat bagian lain.
- **Papan Tombol (Telepon):** bisa menelepon nomor apa pun, termasuk 110/112. Coba setelah Babak 4.

## Cara mengubah cerita

- **Teks chat & alur:** `js/story.js`. Setiap babak adalah satu fungsi (`babak1` … `babak7`).
  - `sayG('teks')` / `sayU('teks')`: balasan Nakula (di grup / ke Sadewa). Pemain mengetuk kolom ketik, teks terketik sendiri, lalu pemain menekan kirim.
    Opsi: `{ speed: 'fast' | 'slow' | 'scared', typo: true, caps: true, deleteAfter: 900, ticks: 1 }`
  - `bima('…')`, `juna('…')`, `yudis('…')`, `dew('…')`: pesan masuk. Opsi `{ typing: ms, pre: ms }`.
  - `E.waitFor('event', { hint, app, go })`: menunggu pemain melakukan sesuatu (buka Peta, potret, dll.).
- **Isi HP sebelum cerita:** `js/data.js` (chat lama, 18 catatan "na", email, kontak, kalender, postingan X).
- **Email Sadewa:** di `babak5` (`mail.body`). **PDF lampiran:** fungsi `pdfPages()` di `js/apps.js`.
- **Teks layar hitam terakhir:** array `FINAL` di `js/story.js`.

## Audio

Semua suara sudah berbunyi lewat sintesis Web Audio. Untuk mengganti dengan suara asli, taruh file mp3 dengan nama yang tepat di `assets/audio/`. Daftar lengkap dan isi yang disarankan ada di `assets/audio/README.md`.

Suara Sadewa saat telepon memakai text-to-speech browser kalau file `sadewa_call1–4.mp3` belum ada.

Saat file mp3 belum ada, konsol browser akan menampilkan beberapa pesan 404 dari `assets/audio/`. Itu normal: game sedang mengecek file mana yang tersedia, lalu memakai suara sintetis untuk yang tidak ada.

## Gambar

Semua foto (wallpaper, foto jalan dengan sosok samar, kue, foto-foto di album tersembunyi) digambar sebagai SVG di `js/art.js`, jadi tidak ada file gambar yang wajib. Untuk memakai foto asli, ganti fungsi terkait di `js/art.js` agar mengembalikan `<img src="assets/img/nama.jpg">`.

## Uji coba

Parameter URL:

| Parameter | Fungsi |
|---|---|
| `?babak=5` | Mulai langsung dari Babak 5 (babak sebelumnya dilewati cepat, isi HP tetap lengkap) |
| `?speed=3` | Semua jeda 3× lebih cepat |
| `?auto=1&autostart=1` | Main otomatis dari awal sampai ending (untuk mengecek alur) |

Progres disimpan per babak di browser. Layar awal menampilkan tombol "Lanjutkan dari Babak N".

## Catatan konten

Fiksi. Berisi penguntitan, ancaman, pemerasan, kekerasan, dan teror psikologis. Foto pribadi di dalam game tidak pernah ditampilkan; hanya diburamkan dengan label "PRIBADI".
