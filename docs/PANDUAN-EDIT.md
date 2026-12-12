# Panduan Edit — HAPPY BIRTHDAY

Panduan ini menjelaskan **di mana** setiap bagian game berada dan **bagaimana** mengubahnya sendiri: foto, video, avatar, audio, chat, telepon, email, laporan PDF, Notes, tweet, sampai layar judul dan ending.

Tidak ada proses build. Ubah file, simpan, lalu muat ulang halaman di browser.

> **Cara uji cepat** (tambahkan di belakang alamat):
> - `?babak=5` — langsung mulai dari Babak 5 (1–7)
> - `?speed=3` — semua jeda 3× lebih cepat
> - `?babak=5&speed=3` — bisa digabung
>
> Untuk mencoba di laptop, jalankan server lokal di folder proyek (`python -m http.server` atau ekstensi **Live Server** di VS Code). Membuka `index.html` langsung dengan klik dua kali membuat audio pengganti tidak bisa dimuat.

---

## 1. Peta folder

```
index.html            layar judul, rangka HP, ending & poster
assets/media.js       ← DAFTAR FOTO / VIDEO / AVATAR PENGGANTI (isi di sini)
assets/img/           taruh foto di sini
assets/video/         taruh video di sini (buat foldernya kalau belum ada)
assets/audio/         taruh audio .mp3 di sini (daftar nama: assets/audio/README.md)
assets/fonts/         font (judul, laporan)
assets/emoji/         gambar emoji (set Noto/Google). Emoji apa pun di teks otomatis jadi gambar
css/fonts.css         daftar font
css/style.css         tampilan dasar HP
css/light.css         mode terang (iOS + WhatsApp)
css/revisi.css        telepon, peta, laporan, layar judul, layar rusak, poster
js/data.js            isi HP SEBELUM cerita dimulai (chat lama, kontak, email, Notes, tweet, kalender)
js/story.js           ALUR CERITA Babak 1–7 + ending (semua dialog yang muncul saat main)
js/apps.js            tampilan setiap aplikasi + isi laporan PDF
js/art.js             ilustrasi bawaan (SVG) yang dipakai kalau foto belum diganti
js/audio.js           suara sintetis pengganti
js/engine.js / ui.js  mesin game (tidak perlu diubah)
docs/naskah.md        naskah awal sebagai acuan cerita
```

---

## 2. Mengganti foto, avatar, wallpaper, dan video

Semua gambar punya **kunci**. Daftar lengkapnya ada di **`assets/media.js`**, lengkap dengan keterangan di mana gambar itu muncul.

1. Taruh file di `assets/img/` (foto) atau `assets/video/` (video).
2. Buka `assets/media.js`, cari kuncinya, ganti `null` dengan jalur file:
   ```js
   'avatar-bima': 'assets/img/bima.jpg',
   'foto-jalan': 'assets/video/jalan-sadewa.mp4',
   ```
3. Simpan, muat ulang.

**Format:** foto `.jpg .png .webp .gif`, video `.mp4 .webm .mov`. Kalau jalurnya berakhiran video, game otomatis memutarnya sebagai video.

**Kelompok kunci:**

| Kunci | Muncul di |
|---|---|
| `wallpaper` | layar kunci, kode sandi, layar utama |
| `judul-latar` | latar layar judul HAPPY BIRTHDAY (boleh video) |
| `poster-1`, `poster-2` | dua kotak foto di poster penutup (otomatis diberi warna merah-hitam) |
| `avatar-…` | foto profil: `avatar-nakula`, `avatar-grup`, `avatar-bima`, `avatar-juna`, `avatar-yudis`, `avatar-unknown` (nomor tak dikenal), `avatar-sadewa`, `avatar-ibu`, `avatar-tara`, `avatar-ratmi`, `avatar-naia`, dst. |
| `chat-…` | foto yang dikirim di chat: `chat-car`, `chat-rest` (Bima), `chat-cakeOpen` (kue), `chat-letterCard` (kartu "— S") |
| `kamera-jalan`, `kamera-kamar`, `kamera-depan` | jendela bidik Kamera (video diputar berulang tanpa suara) |
| `foto-…` | album Terbaru. **`foto-jalan`** = hasil jepretan Nakula di Babak 2.4, tempat Sadewa terlihat berdiri di ujung gelap. **Cocok diisi video.** |
| `tersembunyi-h1` … `h11` | album Tersembunyi (foto/video yang diambil Sadewa). Video diputar dengan suara saat dibuka. |
| `lampiran-1` … `16` | 214 lampiran email Sadewa |
| `…-isi-N` | kotak pengisi di kisi (tidak bisa dibuka) |
| `adegan-kue-tertutup`, `adegan-kue-terbuka` | kartu adegan saat membuka kotak kue |

**Ukuran yang disarankan:** avatar 400×400, foto 1080×1440 (potret), wallpaper 1170×2532, poster 800×600.

**Video Sadewa.** Rencana "pas Sadewa ngefoto itu video" bisa diisi di:
- `kamera-jalan` — jendela bidik saat Nakula memotret ke belakang,
- `foto-jalan` — hasil jepretannya (pemain membuka & memperbesar ini di Babak 5.5),
- `tersembunyi-h1…h11` dan `lampiran-…` — rekaman-rekaman Sadewa.

Catatan: foto berlabel **PRIBADI** (`tersembunyi-h8`, `lampiran-6/9/12/15`) selalu diburamkan oleh game.

---

## 3. Mengganti audio

Semua nama file audio, kapan diputar, dan isi yang disarankan ada di **`assets/audio/README.md`**. Taruh `.mp3` dengan nama persis seperti di sana. Ringkasnya:

- **Suara Sadewa di telepon:** `sadewa_call1.mp3` … `sadewa_call4.mp3`. Kalimatnya ada di `VOICE` (`js/story.js`, cari `const VOICE`).
- **Telepon grup jam 00.00:** satu file per baris, `gc01.mp3` … `gc30.mp3`. Tabel baris ke nomor ada di README audio. Teksnya di `GC_LINES` (`js/story.js`).
- **Lagu ending:** `song_tonight.mp3`.
- **Efek kos & teror:** `gate_open`, `gate_close`, `gate_lock`, `bolt`, `key_turn`, `door_handle`, `knock3`, `knock_hard`, `screw`, `bolt_outside`, `door_break`, `phone_throw`, `phone_hit`, dll.

Mau memindah atau menambah efek di cerita? Di `js/story.js` cari baris seperti:
```js
SFX.play('knock3', { vol: 0.9 });
E.caption('<small>[tiga ketukan di pintu kamar]</small>', 3000);   // teks keterangan suara
```

---

## 4. Mengubah dialog chat (saat bermain)

Semua dialog ada di **`js/story.js`**, berurutan per babak (cari `BABAK 1`, `BABAK 2`, …). Setiap baris adalah satu pesan:

| Perintah | Artinya |
|---|---|
| `await sayG('teks')` | Nakula mengirim ke **grup** (pemain mengetuk kolom ketik, lalu kirim) |
| `await sayU('teks')` | Nakula mengirim ke **Sadewa / nomor 1212** |
| `await bima('teks')` / `juna(...)` / `yudis(...)` | pesan masuk dari teman di grup |
| `await dew('teks')` | pesan masuk dari Sadewa |
| `await dews(['a', 'b', 'c'])` | beberapa pesan Sadewa beruntun |
| `await E.possess(G, 'teks')` | HP **mengetik sendiri** (Sadewa menyamar jadi Nakula) |
| `E.thought('(teks)', 3000)` | pikiran Nakula (teks miring di layar) |
| `E.caption('<small>[keterangan]</small>', 3000)` | keterangan suara |
| `await E.wait(2000)` | jeda 2 detik |

**Pilihan tambahan** (di dalam `{ }` setelah teks):

| Pilihan | Contoh | Efek |
|---|---|---|
| `caps: true` | `sayU('BERHENTI', { caps: true })` | pesan kapital/marah |
| `speed: 'fast' / 'slow' / 'scared'` | `{ speed: 'scared' }` | kecepatan & gaya ketik Nakula |
| `typo: true` | `{ typo: true }` | ada salah ketik lalu dihapus |
| `redo: 'teks salah'` | `{ redo: 'kok kamu tau nama grup akj' }` | mengetik versi salah dulu, dihapus, lalu yang benar |
| `hesitate: true` | | berhenti sebentar di tengah ketikan |
| `deleteAfter: 900` | | pesan terhapus sendiri setelah 0,9 detik |
| `photo: 'cakeOpen'` | `sayG('caption', { photo: 'letterCard' })` | mengirim foto (kunci gambar: `chat-cakeOpen`, `chat-letterCard`) |
| `ticks: 1 / 2 / 3` | | centang satu / dua abu / dua biru |
| `typing: 2000` | `dew('Mm.', { typing: 2200 })` | lama indikator "mengetik…" (ms) |
| `pre: 500` | | jeda sebelum pesan masuk (ms) |

**Contoh menambah balasan Juna:**
```js
await juna('Kul. kuenya dari siapa. serius.');
await juna('jawab, anjir.');          // ← baris baru
```

Tanda petik di dalam teks: tulis `\'` (misalnya `'It\'s fine.'`).

---

## 5. Isi HP sebelum cerita dimulai — `js/data.js`

| Bagian | Cari di `data.js` | Isi |
|---|---|---|
| Nomor Sadewa (disamarkan `xxxx`) | `const NUM` | semua nomor berakhiran 1212 |
| Nama & warna tokoh | `const PEOPLE` | nama, warna avatar, warna nama di grup |
| Chat lama | `function chats()` | grup (persiapan nikahan Aya & Naia), Tim Marketing, Ibu, Kak Tara, Bu Ratmi, Naia, Sadewa (IT) |
| Arsip nomor diblokir | `const BLOCKED` | 3 nomor (3 Agu, 16 Sep, 25 Okt 2026) |
| Kontak | `const CONTACTS` | `fav: true` = muncul di Favorit |
| Riwayat telepon | `const RECENTS` | |
| SMS | `const SMS` | |
| Email | `const MAILS` | Kak Tara, Sistem Drive, HR, Finance |
| Foto Terbaru | `const PHOTOS_RECENT` | |
| Catatan Nakula | `const MY_NOTES` | |
| **Notes Sadewa (folder "na")** | `const NA_NOTES` | 27 catatan. Nomor (`n`) diurutkan sendiri; yang terakhir harus "happy birthday to us" (`late: true` = baru muncul jam 00.00) |
| Kalender | `const CALENDAR` | |
| **Tweet Nakula (X)** | `const X_POSTS` | `{ t: 'isi', time: '27 Agu' }` |

Format tanggal di Notes: `'Kamis, 27 Agustus 2026, 23.40'`. Pastikan nama hari cocok dengan tanggalnya.

---

## 6. Telepon

**Telepon Sadewa (Babak 5.2)** — `js/story.js`, cari `5.2 telepon beruntun`.
- Pemain **wajib** mengangkat. Menolak atau mendiamkan membuat Sadewa mengirim pesan marah lalu menelepon lagi.
- Setelah 3 kali ditolak, tombol **Tolak hilang**; hanya ada **Terima**.
- `VOICE` = 4 kalimat Sadewa (satu per telepon). `ANGRY` = pesan setiap kali ditolak. `AFTER` = pesan setelah telepon diangkat.
- Tombol **Akhiri** saat telepon Sadewa tidak bisa dipakai (`canHang: false`).

**Telepon grup jam 00.00 (Babak 3.2)** — cari `const GC_LINES`. Setiap baris:
```js
[jeda_ms, 'siapa', 'kalimat', '[catatan suara]'],
// siapa: 'me' (Nakula), 'juna', 'bima', 'yudis', atau null (hening)
```

---

## 7. Email Sadewa & laporan PDF

- **Isi email:** `js/story.js`, cari `Please read this, my dear.` (teks `body`). Baris baru = `\n`, paragraf = `\n\n`.
- **Laporan PDF (lampiran):** `js/apps.js`, cari `function pdfPages()`. Setiap `P(\`...\`)` adalah satu halaman (HTML biasa: `<h2>`, `<p>`, `<table>`). Nomor halaman dihitung otomatis. Font laporan: Times New Roman (cadangan: Tinos).
- **Klarifikasi Nakula & balasan "i know. tapi saya ga butuh itu, kan?":** `js/story.js`, cari `Nakula mengklarifikasi`.

---

## 8. Layar judul, teks ending, dan poster

- **Layar judul:** `index.html`, bagian `<!-- layar pembuka: HAPPY BIRTHDAY -->`. Ubah kicker, subjudul, catatan, peringatan, dan `by mackeneeze` langsung di sana.
- **Font judul:** default *Metal Mania* (paling mirip Creepy Away). Kalau punya lisensi font Creepy Away, simpan sebagai `assets/fonts/judul.woff2`, otomatis dipakai.
- **Teks Dewa di layar hitam:** `js/story.js`, cari `const FINAL`. Satu baris = satu kalimat yang diketik lalu menghilang.
- **Poster penutup:** `index.html`, bagian `<!-- ending -->`: tagline (`ep-tag`), keterangan durasi (`ep-meta`), `by mackeneeze` (`ep-by`), logo kanan bawah (`ep-logo`), menu `main lagi · ke judul`.
- **Gambar poster:** `poster-1`, `poster-2` di `assets/media.js`.

---

## 9. Hal lain

- **Sandi HP & folder "na":** `1212`. Ada di `js/apps.js` (cari `'1212'`).
- **Peta:** ilustrasi di `js/art.js` (`function map`), panel bawah di `js/apps.js` (`UI.screens.maps`).
- **Warna & gaya:** `css/light.css` (warna WhatsApp/iOS) dan `css/revisi.css` (telepon, peta, judul, ending). Semua huruf dibuat tidak tebal di `css/revisi.css` baris paling atas.
- **Retak & glitch ending:** `js/story.js`, cari `breakScreen` (urutan & durasi) dan `css/revisi.css` bagian `7. layar HP rusak`.

---

## 10. Deploy

Push seluruh isi folder (yang berisi `index.html`) ke **akar** repo GitHub. Di Vercel pilih Framework **Other**, kosongkan Build Command & Output Directory. Di GitHub Pages pilih branch `main`, folder `/ (root)`.
