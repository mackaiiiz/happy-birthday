/* =========================================================
   MEDIA PENGGANTI — FOTO, AVATAR, WALLPAPER, VIDEO
   ---------------------------------------------------------
   Semua gambar di game punya "kunci" (nama di kiri).
   Selama nilainya null, game memakai gambar bawaan (ilustrasi SVG).

   Cara mengganti:
   1. Taruh file di assets/img/ (foto) atau assets/video/ (video).
   2. Tulis jalurnya di sini, misalnya:
        'avatar-bima': 'assets/img/bima.jpg',
   3. Simpan, lalu muat ulang halaman.

   Format foto : .jpg .jpeg .png .webp .gif
   Format video: .mp4 .webm .mov  (otomatis diputar sebagai video)
   Ukuran saran: avatar 400×400 (persegi), foto 1080×1440 (potret 3:4),
                 wallpaper 1170×2532 (potret penuh), poster 800×600.
   Video untuk foto/kamera sebaiknya tanpa suara atau suara pelan,
   kecuali video di album Tersembunyi/lampiran (suara diputar saat dibuka).
   ========================================================= */
window.MEDIA = {
  /* ---------- GALERI › TERBARU: foto-foto Nakula sendiri (urutan lama → baru) ---------- */
  'galeri-01': 'assets/img/galeri-01.jpg',
  'galeri-02': 'assets/img/galeri-02.jpg',
  'galeri-03': 'assets/img/galeri-03.jpg',
  'galeri-04': 'assets/img/galeri-04.jpg',
  'galeri-05': 'assets/img/galeri-05.jpg',
  'galeri-06': 'assets/img/galeri-06.jpg',
  'galeri-07': 'assets/img/galeri-07.jpg',
  'galeri-08': 'assets/img/galeri-08.jpg',
  'galeri-09': 'assets/img/galeri-09.jpg',
  'galeri-10': 'assets/img/galeri-10.jpg',
  'galeri-11': 'assets/img/galeri-11.jpg',
  'galeri-12': 'assets/img/galeri-12.jpg',
  'galeri-13': 'assets/img/galeri-13.jpg',
  'galeri-14': 'assets/img/galeri-14.jpg',
  'galeri-15': 'assets/img/galeri-15.jpg',
  'galeri-16': 'assets/img/galeri-16.jpg',
  'galeri-17': 'assets/img/galeri-17.jpg',
  'galeri-18': 'assets/img/galeri-18.jpg',
  'galeri-19': 'assets/img/galeri-19.jpg',
  'galeri-20': 'assets/img/galeri-20.jpg',
  'galeri-21': 'assets/img/galeri-21.jpg',
  'galeri-22': 'assets/img/galeri-22.jpg',
  'galeri-23': 'assets/img/galeri-23.jpg',
  'galeri-24': 'assets/img/galeri-24.jpg',


  /* ---------- LAYAR KUNCI & LAYAR UTAMA ---------- */
  'wallpaper': 'assets/img/wallpaper.jpg',            // wallpaper HP (empat sahabat). Dipakai di layar kunci, kode sandi, dan layar utama.

  /* ---------- LAYAR JUDUL & ENDING ---------- */
  'judul-latar': null,          // gambar latar layar judul "Happy Birthday" (mis. sosok bergaun putih). Akan diberi efek gelap + grain.
  'poster-1': null,             // kotak foto atas di poster ending (mis. kamar gelap / pintu kamar mandi)
  'poster-2': null,             // kotak foto bawah di poster ending (mis. siluet empat sahabat)

  /* ---------- AVATAR / FOTO PROFIL ---------- */
  'avatar-nakula': 'assets/img/avatar-nakula.jpg',        // Nakula (profil Pengaturan, X)
  'avatar-grup': 'assets/img/avatar-grup.jpg',          // grup Pria Pria Pemberani
  'avatar-bima': 'assets/img/avatar-bima.jpg',
  'avatar-juna': 'assets/img/avatar-juna.jpg',
  'avatar-yudis': 'assets/img/avatar-yudis.jpg',
  'avatar-unknown': null,       // nomor tak dikenal (sebelum ketahuan Sadewa). Bawaan: siluet abu-abu
  'avatar-sadewa': 'assets/img/avatar-sadewa.jpg',        // Sadewa (IT), setelah ketahuan + pengirim email
  'avatar-ibu': 'assets/img/avatar-ibu.jpg',
  'avatar-tara': 'assets/img/avatar-tara.jpg',          // Kak Tara
  'avatar-ratmi': 'assets/img/avatar-ratmi.jpg',      // Bu Ratmi (ibu kos)
  'avatar-naia': 'assets/img/avatar-naia.jpg',
  'avatar-marketing': 'assets/img/avatar-marketing.jpg',    // grup Tim Marketing
  'avatar-aya': 'assets/img/avatar-aya.jpg',
  'avatar-rani': null,
  'avatar-laundry': null,
  'avatar-satpam': null,
  'x-banner': 'assets/img/x-banner.jpg',             // gambar sampul profil X Nakula

  /* ---------- FOTO DI CHAT ---------- */
  'chat-car': 'assets/img/mobil.jpg',             // foto mobil berangkat (dikirim Bima jam 09.12)
  'chat-rest': 'assets/img/bakso-rest-area.jpg',            // foto rest area (dikirim Bima jam 11.40)
  'chat-cakeOpen': 'assets/img/kue.jpg',        // foto kue "12.12" yang dikirim Nakula ke grup
  'chat-letterCard': 'assets/img/surat.jpg',      // foto kartu "Happy birthday to us — S" yang dikirim Nakula ke grup

  /* ---------- KAMERA (jendela bidik) — boleh video, diputar berulang tanpa suara ---------- */
  'kamera-jalan': 'assets/video/jalan.mp4',         // kamera belakang di jalan (Babak 2.4). Video disarankan: jalan gelap, sosok samar di ujung.
  'kamera-kamar': null,         // kamera belakang di kamar
  'kamera-depan': null,         // kamera depan

  /* ---------- GALERI › TERBARU ---------- */
  'foto-car': 'assets/img/mobil.jpg',
  'foto-rest': 'assets/img/bakso-rest-area.jpg',
  'foto-lunch': 'assets/img/makan-siang.jpg',           // makan siang
  'foto-report': null,          // tangkapan layar laporan error
  'foto-jalan': null,           // HASIL jepretan Nakula di jalan (Babak 2.4). Sadewa berdiri di ujung gelap. Boleh video.
  'foto-selfie': null,          // hasil kamera depan

  /* ---------- GALERI › TERSEMBUNYI (foto/video yang diambil Sadewa) ---------- */
  'tersembunyi-h1': 'assets/img/diam-01.jpg',       // 12 Des 2025 21.02 · Nakula tersenyum (foto pertama)
  'tersembunyi-h2': 'assets/img/diam-02-tidur.jpg',       // 20 Des 2025 · tidur
  'tersembunyi-h3': 'assets/img/diam-03-meja.jpg',       // 14 Jan 2026 · meja kerja
  'tersembunyi-h4': 'assets/img/diam-04-tidur.jpg',       // 14 Feb 2026 · tidur
  'tersembunyi-h5': 'assets/img/diam-16-piyama.jpg',       // 3 Apr 2026 · travel pulang kampung
  'tersembunyi-h6': 'assets/img/diam-06-meja.jpg',       // 22 Jun 2026 · tertawa di meja kerja
  'tersembunyi-h7': 'assets/img/diam-15-kucing.jpg',       // 5 Agu 2026 · tidur
  'tersembunyi-h8': 'assets/img/diam-17-pribadi.jpg',       // PRIBADI (selalu diburamkan di game)
  'tersembunyi-h9': 'assets/img/diam-09-tidur.jpg',       // 4 Nov 2026 · tidur
  'tersembunyi-h10': 'assets/img/diam-10-lorong.jpg',      // 11 Des 2026 23.59 · jendela kamar dari lorong
  'tersembunyi-h11': 'assets/img/diam-07-kamera.jpg',      // 12 Des 2026 · 2 menit lalu · Nakula di lantai
  'tersembunyi-isi-1': 'assets/img/diam-13-punggung.jpg', 'tersembunyi-isi-2': 'assets/img/diam-12-kamar.jpg', 'tersembunyi-isi-3': 'assets/img/diam-11-tangan.jpg', 'tersembunyi-isi-4': 'assets/img/diam-16-piyama.jpg',
  'tersembunyi-isi-5': 'assets/img/diam-02-tidur.jpg', 'tersembunyi-isi-6': 'assets/img/diam-15-kucing.jpg', 'tersembunyi-isi-7': 'assets/img/diam-04-tidur.jpg', 'tersembunyi-isi-8': 'assets/img/diam-06-meja.jpg',
  'tersembunyi-isi-9': 'assets/img/diam-03-meja.jpg', 'tersembunyi-isi-10': 'assets/img/diam-07-kamera.jpg', 'tersembunyi-isi-11': 'assets/img/diam-10-lorong.jpg', 'tersembunyi-isi-12': 'assets/img/diam-01.jpg',
  'tersembunyi-isi-13': 'assets/img/diam-09-tidur.jpg', 'tersembunyi-isi-14': 'assets/img/diam-14-pribadi.jpg',   // kotak-kotak pengisi (tidak bisa dibuka)

  /* ---------- LAMPIRAN EMAIL SADEWA (214 foto) ---------- */
  'lampiran-1': 'assets/img/diam-01.jpg',           // 12 Des 2025 · kamera depan, tersenyum
  'lampiran-2': 'assets/img/diam-03-meja.jpg',           // meja kerja
  'lampiran-3': 'assets/img/diam-02-tidur.jpg',           // tidur
  'lampiran-4': 'assets/img/diam-17-pribadi.jpg',           // travel
  'lampiran-5': 'assets/img/diam-04-tidur.jpg',           // tangkapan layar WhatsApp
  'lampiran-6': 'assets/img/diam-06-meja.jpg',           // PRIBADI
  'lampiran-7': 'assets/img/diam-14-pribadi.jpg',           // tidur
  'lampiran-8': 'assets/img/diam-10-lorong.jpg',           // meja kerja
  'lampiran-9': 'assets/img/diam-15-kucing.jpg',           // PRIBADI
  'lampiran-10': 'assets/img/diam-08-pribadi.jpg',          // lorong lantai 2
  'lampiran-11': 'assets/img/diam-13-punggung.jpg',          // tidur
  'lampiran-12': 'assets/img/diam-07-kamera.jpg',          // PRIBADI
  'lampiran-13': 'assets/img/diam-16-piyama.jpg',          // kamera depan, gelap
  'lampiran-14': 'assets/img/diam-09-tidur.jpg',          // tangkapan layar WhatsApp
  'lampiran-15': 'assets/img/diam-12-kamar.jpg',          // PRIBADI
  'lampiran-16': 'assets/img/diam-11-tangan.jpg',          // Nakula di lantai, baru saja
  'lampiran-isi-1': 'assets/img/diam-15-kucing.jpg', 'lampiran-isi-2': 'assets/img/diam-04-tidur.jpg', 'lampiran-isi-3': 'assets/img/diam-06-meja.jpg', 'lampiran-isi-4': 'assets/img/diam-03-meja.jpg',
  'lampiran-isi-5': 'assets/img/diam-07-kamera.jpg', 'lampiran-isi-6': 'assets/img/diam-10-lorong.jpg', 'lampiran-isi-7': 'assets/img/diam-01.jpg', 'lampiran-isi-8': 'assets/img/diam-09-tidur.jpg',
  'lampiran-isi-9': 'assets/img/diam-14-pribadi.jpg', 'lampiran-isi-10': 'assets/img/diam-13-punggung.jpg', 'lampiran-isi-11': 'assets/img/diam-12-kamar.jpg',

  /* ---------- KARTU ADEGAN (benda di kamar) ---------- */
  'adegan-kue-tertutup': null,  // kotak kue di meja, masih tertutup
  'adegan-kue-terbuka': null    // kue "12.12" dengan dua lilin setengah terbakar
};
