/* =========================================================
   DATA — isi HP Nakula sebelum cerita dimulai.
   Semua teks bisa diubah di sini tanpa menyentuh logika.
   ========================================================= */
(function () {
  const NUM = {
    unknown: '+62 878-xxxx-1212',
    n1: '+62 821-xxxx-1212',
    n2: '+62 857-xxxx-1212',
    n3: '+62 813-xxxx-1212',
    sms: '+62 811-xxxx-1212',
    sadewa: '+62 812-xxxx-1212'
  };

  const PEOPLE = {
    me: { name: 'Nakula', color: '#5e5ce6' },
    bima: { name: 'Bima', color: '#f59e0b', nameColor: '#ffb36b' },
    juna: { name: 'Juna', color: '#ef4444', nameColor: '#ff7b8a' },
    yudis: { name: 'Yudis', color: '#06b6d4', nameColor: '#53bdeb' },
    ibu: { name: 'Ibu', color: '#d946ef' },
    tara: { name: 'Mas Tara', color: '#10b981' },
    ratmi: { name: 'Bu Ratmi', color: '#a16207' },
    sadewa: { name: 'Sadewa (IT)', color: '#475569' },
    unknown: { name: NUM.unknown, color: '#3b4a54' }
  };

  // m(from, text, time, extra)
  const m = (from, text, time, x) => Object.assign({ from, text, time, type: 'text', ticks: 3 }, x || {});

  function chats() {
    return {
      grup: {
        id: 'grup', kind: 'group', name: 'kita mau makan tempe goreng dan es teh', pinned: true, members: 'Bima, Juna, Yudis, Kamu',
        status: 'Bima, Juna, Yudis, Kamu',
        messages: [
          { type: 'day', text: 'HARI INI' },
          m('juna', 'otw jakarta. doain ga macet', '09.04'),
          m('bima', '', '09.12', { type: 'photo', photo: 'car', text: '' }),
          m('bima', 'BYE INDONESIA, JAKARTA AIM KAMINGGGG', '09.12'),
          m('yudis', 'aduh bima duduk depan, matilah kita guys', '09.13'),
          m('me', 'hati-hati yaa kalian 🥹 aku nyusul besok subuh', '09.20'),
          m('bima', '', '11.40', { type: 'photo', photo: 'rest', text: '' }),
          m('bima', 'rest area duly mas, baksonya JOSJISS', '11.41'),
          m('yudis', 'bima udah makan 3 kali dari jam 9', '11.42'),
          m('juna', 'ingettttt besok akad jam 8, subuh udah harus di rumah', '16.02'),
          m('bima', 'Naia udh nyampe jkt blom', '16.05'),
          m('juna', 'udah. lagi gladi sama penghulu. Aya nangis tiga kali wkwk', '16.06'),
          m('yudis', 'nangis kenapa. nyesel?', '16.07'),
          m('juna', 'YUDISSS', '16.07'),
          m('juna', 'Kul, kado lu udah dibungkus belom. Aya nanya terus', '19.15'),
          m('me', 'udah dong. tinggal dikasih pitaaa', '19.22'), 
          m('me', 'kado buat Aya sama Naia, dua-duanya', '19.22'),
          m('bima', 'AKY DSURUH SUSUN KURSI 200 BIJI MASA', '20.40'),
          m('yudis', 'cocok bim, akhirnya lu berguna', '20.41'),
          m('juna', 'Naia minta foto bareng. lu harus sampe sebelum jam 7 ya Kul. ga ada alasan', '21.30'),
          m('me', 'iya iyaaa. aku masih lembur nih, laporan corrupt terusssss', '21.31'),
          m('yudis', 'padahal 2 jam lagi mau ultah loh, kok masih lembur si', '21.33'),
          m('bima', 'mas Kula udh pulang blm;((((', '23.02', { unread: true }),
          m('juna', 'KULAAAAA BALES NGAPA', '23.20', { unread: true }),
          m('yudis', 'wah inimah diculik alien', '23.31', { unread: true })
        ],
        unread: 3
      },
      marketing: {
        id: 'marketing', kind: 'group', name: 'Marketingtingting', status: 'Mas Tara, Dimas, Rani, Kamu',
        messages: [
          { type: 'day', text: 'HARI INI' },
          m('x:Mas Tara', 'Senin presentasi laporan akhir tahun ya teman-teman. Jam 9 tepat.', '17.02'),
          m('x:Dimas', 'siap kak', '17.05'),
          m('x:Rani', 'siap 🙏', '17.06'),
          m('x:Dimas', 'Kula masih di kantor? lampu lantai 3 masih nyala tuh', '21.48'),
          m('me', 'masih kakk, bentar lagi pulang', '21.50')
        ]
      },
      ibu: {
        id: 'ibu', kind: 'dm', name: 'Ibu', status: 'terakhir dilihat kemarin 21.10', messages: [
          { type: 'day', text: 'KEMARIN' },
          m('ibu', 'Nak.. slmat ulang tahun ya. Semoga pjg umur dan sehat selalu,.\nIbu transfer buat makan KM ya..', '20.31'),
          m('me', 'makasih buu, iya nanti aku makann', '20.45'),
          m('ibu', 'Jangan kerja terus.. Salam buat temanmu y nak', '20.47'),
          m('me', 'iyaaa siappp', '20.45')
        ]
      },
      tara: {
        id: 'tara', kind: 'dm', name: 'Mas Tara', status: 'terakhir dilihat hari ini 22.52', messages: [
          { type: 'day', text: 'SELASA, 10 NOV' },
          m('tara', 'Kul, soal omongan anak-anak, abaikan aja ya. Nanti beres sendiri.', '18.12'),
          m('me', 'iya mas wkwk, makasih', '18.20'),
          { type: 'day', text: 'HARI INI' },
          m('tara', 'Kul, laporan akhir tahun hari ini ya. Senin presentasi. Aman yaa?', '09.30'),
          m('me', 'siap mass', '09.31')
        ]
      },
      ratmi: {
        id: 'ratmi', kind: 'dm', name: 'Bu Ratmi (ibu kos)', status: 'terakhir dilihat hari ini 19.20', messages: [
          { type: 'day', text: 'KAMIS, 3 DES' },
          m('ratmi', 'Mas Kula, tadi ada teman kantornya mau kasih kejutan ulang tahun, minta kunci serep. Sudah ibu kasih ya..', '20.11'),
          m('me', 'oh iya buu, makasihh', '20.40')
        ]
      },
      naia: {
        id: 'naia', kind: 'dm', name: 'Naia', status: 'terakhir dilihat hari ini 22.10', messages: [
          { type: 'day', text: 'RABU, 9 DES' },
          m('x:Naia', 'MAMAS KULAAAA jangan telat yaa sabtu! kita mau foto barenggg!! HARUSSSSS YAAA', '13.20'),
          m('me', 'iyaaaa, pasti dateng naiaa!! selamat yaa', '13.40')
        ]
      },
      sadewa: {
        id: 'sadewa', kind: 'dm', name: 'Sadewa (IT)', status: 'terakhir dilihat baru saja', number: NUM.sadewa, buried: true, messages: [
          { type: 'day', text: 'JUMAT, 12 DES 2025' },
          m('sadewa', 'Terima kasih untuk malam ini, Nakula. I won\'t forget it.', '20.31'),
          m('me', 'sama-samaa! makasih jugaa. selamat ulang tahun juga yaa, ternyata kita sama hehe', '20.40')
        ]
      }
    };
  }

  const ORDER = ['grup', 'marketing', 'tara', 'naia', 'ibu', 'ratmi', 'sadewa'];

  // riwayat nomor yang diblokir (read-only)
  const BLOCKED = [
    {
      id: 'n1', name: NUM.n1, messages: [
        { type: 'day', text: 'SENIN, 3 AGU 2026' },
        m('n', 'Selamat sore, Nakula.', '16.48'),
        m('n', 'Kamu kelihatan capek hari ini.', '16.48'),
        m('me', 'halo? maaf ini siapa ya?', '16.55'),
        m('n', 'Presentasi tadi tidak sesuai harapan kamu, kan. Kamu tersenyum waktu semua orang bertepuk tangan, tapi tanganmu gemetar waktu memegang remote.', '16.56'),
        m('me', 'ini temen kantor ya? makasih, tapi ini siapa ya', '17.01'),
        m('n', 'Kopi di meja kamu dingin lagi sejak jam sembilan. Kamu tidak jadi minum. Matamu merah. Did something happen?', '17.02'),
        m('me', 'ini siapa ya sebenarnya', '17.10'),
        m('n', 'Someone who notices.', '17.10'),
        m('me', '? aku ga nyaman kalau ga tau ini siapa', '17.14'),
        m('n', 'Istirahat, Na. Sleep tight.', '17.14'),
        { type: 'day', text: 'RABU, 5 AGU 2026' },
        m('n', 'Kamu balas Juna jam 21.14. Bima jam 21.19.', '02.00'),
        m('n', 'Saya menunggu sampai jam dua pagi.', '02.00'),
        m('me', 'wtf? what a creep', '07.12'),
        m('n', 'Sorry. Sorry. Saya tidak bermaksud bikin kamu takut.', '07.12'),
        { type: 'day', text: 'KAMIS, 20 AGU 2026' },
        m('n', 'Lima belas hari kamu baca pesan saya dan tidak membalas.', '01.58'),
        m('n', 'I counted.', '01.58'),
        m('n', 'Apa saya serendah itu di mata kamu?', '01.59'),
        m('me', 'gila', '08.03'),
        { type: 'sys', text: 'Kamu memblokir kontak ini.' }
      ]
    },
    {
      id: 'n2', name: NUM.n2, messages: [
        { type: 'day', text: 'RABU, 16 SEP 2026' },
        m('n', 'Please. Jangan blokir saya lagi.', '23.12'),
        m('n', 'Saya cuma mau ngobrol.', '23.12'),
        m('me', 'aku udh bilang ga nyaman', '23.15'),
        m('n', 'You just don\'t know me yet.', '23.15'),
        { type: 'sys', text: 'Kamu memblokir kontak ini.' }
      ]
    },
    {
      id: 'n3', name: NUM.n3, messages: [
        { type: 'day', text: 'MINGGU, 25 OKT 2026' },
        m('n', 'Saya akan terus ganti nomor selama perlu.', '00.09'),
        m('n', 'Kamu tidak bisa blokir orang, Na. Only a number.', '00.09'),
        { type: 'sys', text: 'Kamu memblokir kontak ini.' }
      ]
    }
  ];

  const CONTACTS = [
    { id: 'aya', name: 'Aya (adik Juna)', num: '+62 812-2201-4410' },
    { id: 'bima', name: 'Bima', num: '+62 813-9921-0057', chat: 'grup', fav: true },
    { id: 'ibu', name: 'Ibu', num: '+62 811-2780-3321', chat: 'ibu', fav: true },
    { id: 'juna', name: 'Juna', num: '+62 812-7705-1180', chat: 'grup', fav: true },
    { id: 'tara', name: 'Mas Tara', num: '+62 815-6602-8812', chat: 'tara' },
    { id: 'laundry', name: 'Laundry Bu Sri', num: '+62 857-1103-2290' },
    { id: 'naia', name: 'Naia', num: '+62 821-4471-0907', chat: 'naia' },
    { id: 'satpam', name: 'Pak Darmo (satpam kantor)', num: '+62 878-5512-0081' },
    { id: 'ratmi', name: 'Bu Ratmi (kos)', num: '+62 812-3390-7714', chat: 'ratmi' },
    { id: 'rani', name: 'Rani Marketing', num: '+62 819-2234-6610' },
    { id: 'sadewa', name: 'Sadewa (IT)', num: NUM.sadewa, chat: 'sadewa', note: 'Disimpan 12 Des 2025' },
    { id: 'yudis', name: 'Yudis', num: '+62 838-1020-3344', chat: 'grup', fav: true }
  ];

  const RECENTS = [
    { name: 'Juna', kind: 'missed', time: '23.15', n: 1 },
    { name: 'Bima', kind: 'missed', time: '23.29', n: 7 },
    { name: 'Ibu', kind: 'in', time: 'Kemarin', n: 1 },
    { name: 'Mas Tara', kind: 'out', time: 'Kemarin', n: 1 },
    { name: 'Bu Ratmi (kos)', kind: 'in', time: 'Kamis', n: 1 }
  ];

  const SMS = [
    { id: 'op', name: 'INFO KUOTA', time: '22.00', msgs: [{ from: 'x', text: 'Sisa kuota internet Anda 312 MB, berlaku s.d. 12/12/2026. Beli paket tambahan *123#.', time: '22.00' }] },
    { id: 'bank', name: 'BANK', time: 'Kemarin', msgs: [{ from: 'x', text: 'JANGAN BERIKAN KODE INI KE SIAPAPUN. Kode OTP Anda 482910. Berlaku 5 menit.', time: 'Kemarin 20.52' }] },
    { id: 'kurir', name: 'KURIR', time: 'Kamis', msgs: [{ from: 'x', text: 'Paket Anda sudah diterima oleh Yang pada 03-12-2026 14:12. Terima kasih.', time: 'Kamis 14.13' }] }
  ];

  const MAILS = [
    { id: 'tara', from: 'Tara', addr: 'tara@office.co.id', subject: 'Re: Laporan Akhir Tahun', time: '22.51', unread: true, body: 'Kul, maaf ya jadi malam. Makasih banget, hati-hati pulangnya.\n\nTara' },
    { id: 'drive3', from: 'Sistem Drive Kantor', addr: 'noreply@drive.office.co.id', subject: 'File tidak dapat dibuka: Laporan_Akhir_Tahun_v3.xlsx', time: '22.50', body: 'File "Laporan_Akhir_Tahun_v3.xlsx" tidak dapat dibuka karena format atau ekstensi file tidak valid.\n\nPerubahan terakhir: 22.49 oleh (akun admin sistem).\n\nPesan ini dikirim otomatis.' },
    { id: 'drive2', from: 'Sistem Drive Kantor', addr: 'noreply@drive.office.co.id', subject: 'File tidak dapat dibuka: Laporan_Akhir_Tahun_v3.xlsx', time: '20.42', body: 'File "Laporan_Akhir_Tahun_v3.xlsx" tidak dapat dibuka karena format atau ekstensi file tidak valid.\n\nPerubahan terakhir: 20.41 oleh (akun admin sistem).\n\nPesan ini dikirim otomatis.' },
    { id: 'drive1', from: 'Sistem Drive Kantor', addr: 'noreply@drive.office.co.id', subject: 'File tidak dapat dibuka: Laporan_Akhir_Tahun_v3.xlsx', time: '19.05', body: 'File "Laporan_Akhir_Tahun_v3.xlsx" tidak dapat dibuka karena format atau ekstensi file tidak valid.\n\nPerubahan terakhir: 19.04 oleh (akun admin sistem).\n\nPesan ini dikirim otomatis.' },
    { id: 'hr', from: 'HR', addr: 'hr@office.co.id', subject: 'Selamat Ulang Tahun, Rekan Desember! 🎉', time: 'Sen, 7 Des', body: 'Kepada Yth.\nSeluruh Karyawan\ndi tempat\n\nDengan hormat,\n\nMemasuki bulan Desember, Tim HR ingin menyampaikan selamat ulang tahun kepada rekan-rekan yang berulang tahun pada bulan ini:\n\n03 Desember — Rani (Marketing)\n09 Desember — Pak Hendra (Finance)\n12 Desember — Nakula (Marketing)\n12 Desember — Sadewa (IT)\n21 Desember — Dimas (Marketing)\n28 Desember — Bu Lestari (HR)\n\nSemoga senantiasa diberikan kesehatan, kebahagiaan, serta kelancaran dalam setiap pekerjaan dan langkah ke depan. Terima kasih atas dedikasi dan kontribusi yang telah diberikan selama ini.\n\nHormat kami,\n\nTim Human Resources' },   
    { id: 'fin', from: 'Finance', addr: 'finance@office.co.id', subject: 'Konfirmasi Rekonsiliasi Dana Kampanye "Akhir Tahun Bersama"', time: 'Sen, 9 Nov', body: 'Yth. Nakula,\n\nDalam rekonsiliasi anggaran kampanye "Akhir Tahun Bersama" kami menemukan selisih sebesar Rp86.000.000 antara invoice vendor (Pixelmatra) dan realisasi pekerjaan.\n\nMohon penjelasan Saudara sebagai penanggung jawab kampanye paling lambat akhir bulan. Apabila belum ada penjelasan sampai batas waktu tersebut, perkara ini akan kami serahkan kepada Tim Pemeriksa Internal (HR, Finance, dan IT untuk penelusuran data digital).\n\nHormat kami,\nDivisi Finance\n\n— — —\nBalasan Nakula (Sen, 9 Nov 16.40):\nBaik, saya akan cek ulang bersama vendor. Terima kasih.' }
  ];

  // foto-foto lama Nakula (gambarnya diatur di assets/media.js › galeri-01 … galeri-24)
  const PHOTOS_RECENT = [
    { id: 'g01', key: 'galeri-01', art: 'lunch', cap: 'Kamis, 1 Jan 2026 · 00.12' },
    { id: 'g02', key: 'galeri-02', art: 'lunch', cap: 'Sabtu, 17 Jan 2026 · 16.40' },
    { id: 'g03', key: 'galeri-03', art: 'lunch', cap: 'Minggu, 8 Feb 2026 · 15.02' },
    { id: 'g04', key: 'galeri-04', art: 'lunch', cap: 'Sabtu, 14 Feb 2026 · 13.10' },
    { id: 'g05', key: 'galeri-05', art: 'lunch', cap: 'Senin, 16 Mar 2026 · 08.03' },
    { id: 'g06', key: 'galeri-06', art: 'lunch', cap: 'Jumat, 3 Apr 2026 · 19.20' },
    { id: 'g07', key: 'galeri-07', art: 'lunch', cap: 'Sabtu, 18 Apr 2026 · 10.44' },
    { id: 'g08', key: 'galeri-08', art: 'lunch', cap: 'Minggu, 10 Mei 2026 · 09.30' },
    { id: 'g09', key: 'galeri-09', art: 'lunch', cap: 'Rabu, 27 Mei 2026 · 22.15' },
    { id: 'g10', key: 'galeri-10', art: 'lunch', cap: 'Sabtu, 6 Jun 2026 · 14.00' },
    { id: 'g11', key: 'galeri-11', art: 'lunch', cap: 'Sabtu, 6 Jun 2026 · 14.06' },
    { id: 'g12', key: 'galeri-12', art: 'lunch', cap: 'Minggu, 21 Jun 2026 · 17.30' },
    { id: 'g13', key: 'galeri-13', art: 'lunch', cap: 'Jumat, 10 Jul 2026 · 20.11' },
    { id: 'g14', key: 'galeri-14', art: 'lunch', cap: 'Jumat, 10 Jul 2026 · 20.12' },
    { id: 'g15', key: 'galeri-15', art: 'lunch', cap: 'Sabtu, 1 Agu 2026 · 21.40' },
    { id: 'g16', key: 'galeri-16', art: 'lunch', cap: 'Minggu, 30 Agu 2026 · 17.48' },
    { id: 'g17', key: 'galeri-17', art: 'lunch', cap: 'Sabtu, 19 Sep 2026 · 17.52' },
    { id: 'g18', key: 'galeri-18', art: 'lunch', cap: 'Minggu, 4 Okt 2026 · 06.40' },
    { id: 'g19', key: 'galeri-19', art: 'lunch', cap: 'Sabtu, 24 Okt 2026 · 21.05' },
    { id: 'g20', key: 'galeri-20', art: 'lunch', cap: 'Minggu, 1 Nov 2026 · 13.22' },
    { id: 'g21', key: 'galeri-21', art: 'lunch', cap: 'Minggu, 15 Nov 2026 · 16.03' },
    { id: 'g22', key: 'galeri-22', art: 'lunch', cap: 'Sabtu, 28 Nov 2026 · 11.10' },
    { id: 'g23', key: 'galeri-23', art: 'lunch', cap: 'Kamis, 3 Des 2026 · 18.35' },
    { id: 'g24', key: 'galeri-24', art: 'lunch', cap: 'Selasa, 8 Des 2026 · 12.20' },
    { id: 'car', art: 'carDeparture', cap: 'Jumat, 11 Des · 09.12 · dari Bima' },
    { id: 'rest', art: 'restArea', cap: 'Jumat, 11 Des · 11.40 · dari Bima' },
    { id: 'lunch', art: 'lunch', cap: 'Jumat, 11 Des · 12.30' }
  ];

  const MY_NOTES = [
    { id: 'kado', title: 'kado nikahan Aya dan Naia', date: 'Rabu, 9 Des 2026', body: 'kado nikahan Aya dan Naia\n\n- set piring keramik (udah beli ✔)\n- kartu ucapan → tulis tangan!\n- pita krem\n- bungkus di kantor jumat sore\n\njangan lupa bawa pas berangkat travel 04.30' },
    { id: 'belanja', title: 'belanja bulanan', date: 'Minggu, 6 Des 2026', body: 'belanja bulanan\n\n- sabun cuci\n- kopi sachet (yang kemarin ga habis2 kebuang 😭)\n- roti tawar (JANGAN lupa dimakan kali ini)\n- mi instan\n- deterjen' },
    { id: 'konten', title: 'ide konten Q1', date: 'Selasa, 1 Des 2026', body: 'ide konten Q1\n\n1. series "kerja dari pantry"\n2. behind the scene campaign Akhir Tahun Bersama\n3. Q&A tim marketing\n\n(tanya mas Tara soal budget, katanya masih direkonsiliasi finance??)' }
  ];

  const NA_NOTES = [
    { n: '01', title: 'Just checking', date: 'Sabtu, 20 Desember 2025, 23.47', body: 'Ini cuma tes.\n\nKalau kamu menemukan ini, Nakula, kamu pasti cerita. Kamu selalu cerita. Screenshot, kirim ke grup, Yudis bikin lelucon, selesai.\n\nKalau kamu tidak pernah bilang apa-apa, berarti kamu tidak pernah buka aplikasi ini.\n\nGood night, Na.' },
    { n: '02', title: 'Results', date: 'Sabtu, 27 Desember 2025, 01.12 · Diedit 4 kali', body: 'Tujuh hari. Kamu tidak bilang apa-apa.\n\nMinggu ini kamu buka HP 1.140 kali. Tidak sekali pun ke sini.\n\nSo this is mine, then. Satu kamar di rumah kamu yang kamu sendiri tidak tahu ada.\n\nDi sini saya boleh bilang apa saja.\n\nKamu cantik, Na. Saya tidak pernah bilang itu ke kamu. Jadi saya bilang di sini.' },
    { n: '03', title: "Pantry", date: "Senin, 29 Desember 2025, 22.10", body: "Saya ke pantry lagi malam ini. Jam yang sama. Kursi yang sama.\n\nSaya masak mi instan dua bungkus. Satu untuk kamu, kalau kamu datang.\n\nKamu tidak datang.\n\nMinya mengembang sampai dingin. Saya makan dua-duanya. Rasanya tidak enak sama sekali, Na. Tapi saya habiskan, karena itu milik kamu.\n\nBesok saya coba lagi." },
    { n: '04', title: "Tahun baru", date: "Kamis, 1 Januari 2026, 00.03", body: "Kembang api.\n\nKamu upload story jam 00.00 tepat. Kamu, Juna, Bima, Yudis, di atap kos Bima. Kamu pakai topi kertas warna emas dan kamu tertawa dengan mulut terbuka lebar sekali.\n\nSaya yang pertama melihat story itu. Sebelum mereka. Sebelum siapa pun.\n\nSaya selalu yang pertama.\n\nHappy new year, cantik. Tahun ini kamu akan mulai melihat saya. I promise." },
    { n: '05', title: 'Hal-hal yang saya tahu', date: 'Rabu, 14 Januari 2026, 22.30 · Diedit 9 kali', body: '- Kamu ketik "wkwk" kalau benar-benar lucu, "HAHAHA" kalau mau orang tahu kamu ketawa.\n- Kamu bilang maaf meminta sesuatu.\n- Kamu cek tas dua kali sebelum pulang. Dompet, charger, dompet lagi.\n- Kamu beli kopi tiap pagi dan selalu sisa setengah. Kamu lupa makan kalau sedang sibuk. Roti di laci kamu sudah berjamur sejak Senin.\n- Kamu tidur miring ke kiri, menghadap tembok, HP terbuka di atas bantal.\n- Kamu tidak pernah mengunci HP sebelum tidur.\n\nYang terakhir itu favorit saya.\n\nGod, you\'re beautiful when you don\'t know anyone\'s looking. Saya bisa menulis daftar ini sampai pagi.' },
    { n: '06', title: "Kopi", date: "Senin, 9 Februari 2026, 08.12", body: "Saya datang jam enam pagi hari ini.\n\nGelas kopi kamu yang kemarin masih di meja. Setengah. Dingin. Ada bekas bibir kamu di pinggirnya.\n\nSaya cuci gelasnya. Saya taruh lagi di tempat yang sama, posisinya sama persis.\n\nKamu datang jam delapan lewat sepuluh. Kamu tidak sadar ada yang berubah.\n\nKamu tidak pernah sadar, Na. Itu yang paling saya suka dari kamu, dan itu juga yang paling saya benci." },
    { n: '07', title: 'Empat belas februari', date: 'Sabtu, 14 Februari 2026, 23.58', body: 'Sweater abu-abu. Kamu di kamar seharian.\n\nTidak ada yang kirim apa-apa ke kamu. Sebelas kali kamu buka chat untuk mengecek. Lalu kamu bilang ke Bima "valentine itu kapitalis" dan ketawa, dan taruh HP, dan menatap langit-langit dua puluh menit.\n\nSaya ikut menatap dua puluh menit itu.\n\nSaya mau kirim sesuatu. Tidak jadi. Kamu pasti tanya dari siapa, dan saya harus bohong.\n\nI don\'t want to lie to you.\n\nAneh ya. Kita berdua sendirian malam ini, dan kita tidak tahu satu sama lain sendirian.\n\nWell. Kamu tidak tahu.' },
    { n: '08', title: 'Ketawa kamu', date: 'Kamis, 19 Maret 2026, 00.41 · Diedit 7 kali', body: 'Kamu ketawa di meeting tadi karena Juna. Ketawa yang jelek. Yang asli. Cantik sekali.\n\nSaya dengar rekamannya sembilan belas kali.\n\nSaya tidak tahu dia bilang apa. Saya tidak peduli. Yang saya peduli cuma satu: bukan saya.\n\nKenapa bukan saya.\n\nKENAPA BUKAN SAYA.\n\nSaya bisa lucu, Na. Saya bisa. Kamu cuma tidak pernah kasih saya kesempatan, kamu lewat meja saya kayak lewat tembok.\n\nFuck.\n\nOke. Oke. Saya tidur dulu ya, cantik. Love you.' },
    { n: '09', title: "Hujan", date: "Kamis, 9 April 2026, 18.30", body: "Hujan deras.\n\nKamu kasih payung kamu ke anak magang yang rumahnya jauh. Kamu sendiri lari ke halte. Basah. Kemeja putih kamu jadi tembus pandang di bahu.\n\nBodoh.\n\nCantik, tapi bodoh.\n\nSaya berdiri di seberang jalan dengan payung. Saya bisa saja menyeberang. Saya bisa saja bilang \"Na, pakai ini.\" Kamu pasti senyum dan bilang \"makasih kak!\" dan lupa nama saya besoknya.\n\nJadi saya diam di sana sampai bus kamu datang.\n\nSaya tidak mau jadi orang yang kamu lupa. Saya mau jadi orang yang tidak bisa kamu lupakan." },
    { n: '10', title: 'Lima bulan', date: 'Selasa, 12 Mei 2026, 02.14', body: 'Lima bulan sejak kamu duduk di sebelah saya.\n\nHari ini kamu lewat meja saya delapan kali. Dua kali kamu melihat ke arah saya. Bukan ke saya. Ke ruang server di belakang saya.\n\nKamu tidak pernah melihat saya, Na. Saya sudah mulai terbiasa.\n\nI don\'t think people are supposed to get used to that.\n\nKadang saya buka folder ini dan baca dari awal, dan saya mikir, orang macam apa yang menulis begini. Then I keep writing.\n\nMaaf. Kamu tidak tahu saya minta maaf untuk apa. Itu yang paling menyedihkan.' },
    { n: '11', title: 'Bima', date: 'Senin, 22 Juni 2026, 23.15 · Diedit 21 kali', body: 'Dia rangkul bahu kamu waktu makan siang. Sebelas detik. Saya hitung.\n\nDia panggil kamu mas. Dia typo semua kata. Dia berisik dan ceroboh dan kamu lihat dia kayak dia bagian terbaik dari hari kamu.\n\nSaya benci dia.\n\nNo. Saya benci betapa gampangnya buat dia.\n\nI caught myself imagining the office without him. Lebih sepi. Kamu akan cari orang buat diajak ngobrol, dan orang terdekat adalah saya.\n\nSaya tulis ini supaya tetap jadi pikiran.\n\nIt stays a thought.\n\nIt stays a thought.' },
    { n: '12', title: "Kalian", date: "Jumat, 17 Juli 2026, 03.22 · Diedit 2 kali", body: "YUDIS BILANG KAMU \"TUA\" DI GRUP DAN KAMU KETAWA.\n\nJUNA MARAHIN KAMU KARENA LUPA MAKAN DAN KAMU BILANG \"IYA BAWEL\" PAKAI EMOT HATI.\n\nBIMA KIRIM VOICE NOTE EMPAT MENIT DAN KAMU DENGAR SAMPAI HABIS. DUA KALI.\n\nSaya kirim kamu satu pesan dan kamu tidak buka selama lima belas hari.\n\nFuck.\n\nFuck fuck fuck.\n\nMaaf. Saya tidak seharusnya menulis seperti itu di sini. Ini tempat untuk kamu. Bukan untuk mereka.\n\nTapi mereka tidak pantas, Na. Mereka tidak tahu kamu seperti saya tahu kamu." },
    { n: '13', title: 'Today i said hello', date: 'Senin, 3 Agustus 2026, 21.40', body: 'Saya chat kamu hari ini. Nomor baru.\n\nKamu balas "halo? maaf ini siapa ya?".\n\nKamu kasih senyum ke orang asing.\n\nNa. NA. Kamu balas saya. Saya baca "halo" itu mungkin seratus kali. Saya tidak bisa tidur.\n\nYou are so careless with your kindness. Kamu tinggalkan di mana-mana, siapa saja boleh pungut.\n\nSaya pungut.' },
    { n: '14', title: 'Lima belas hari', date: 'Kamis, 20 Agustus 2026, 02.03 · Diedit 14 kali', body: 'Kamu blokir saya.\n\nLima belas hari kamu baca dan tidak balas, lalu kamu blokir saya.\n\nKamu bisa bilang tidak suka. Kamu bisa bilang saya bikin kamu takut. I would have understood. Saya tidak bodoh.\n\nTapi kamu tekan satu tombol. Kayak saya spam. Kayak saya paket yang tidak pernah kamu pesan.\n\nKamu pikir kamu siapa.\n\nNo. Bukan begitu. Kamu boleh. Of course you can.\n\nTapi kenapa rasanya kayak kamu yang jahat di sini.\n\nFine. Blokir itu cuma pintu. Saya masih pegang kunci rumahnya.' },
    { n: '15', title: "Rumah sakit", date: "Kamis, 27 Agustus 2026, 23.40", body: "Ibu kamu masuk IGD sore ini. Kamu izin pulang cepat, muka kamu pucat sekali.\n\nSaya ikut. Saya duduk di parkiran rumah sakit sampai jam sebelas. Lampu lorong lantai dua. Kamu tidur sambil duduk di kursi plastik.\n\nKamu kelihatan kecil sekali.\n\nJam 23.14 saya buka laptop di mobil. Akun kantor kamu. Satu email. Satu angka.\n\nTidak ada yang akan cek kamu ada di mana malam ini, Na. Tidak ada yang pernah cek.\n\nSemoga ibu kamu cepat sembuh. Saya serius. Saya juga mau kenal beliau suatu hari." },
    { n: '16', title: 'Kamu belum kenal saya', date: 'Rabu, 16 September 2026, 23.20', body: 'Nomor kedua. Empat menit kamu blokir.\n\nKamu belajar. Saya juga.\n\nTapi tetap kamu yang paling cantik waktu marah. Jangan tersinggung. Itu fakta.\n\nKamu bilang kamu tidak kenal saya. Itu bukan alasan untuk berhenti, Na. Itu justru alasan untuk lanjut.' },
    { n: '17', title: "Selasa", date: "Selasa, 13 Oktober 2026, 23.10", body: "Hari ini mereka mulai bicara tentang kamu.\n\n\"Katanya Nakula dapat fee dari vendor.\"\n\nSaya yang menulis surat ke HR pagi tadi. Tanpa nama. Tiga paragraf. Saya tulis ulang sembilan kali supaya kedengarannya seperti orang yang khawatir, bukan orang yang marah.\n\nKamu tidak tahu. Kamu makan siang di pantry seperti biasa. Kamu masih senyum ke semua orang yang lewat.\n\nBesok senyumnya akan dibalas lebih pelan.\n\nSaya tidak menyesal.\n\nSaya cuma mau mereka berhenti memandang kamu seperti kamu milik semua orang." },
    { n: '18', title: 'Pintu yang lupa kamu tutup', date: 'Sabtu, 17 Oktober 2026, 23.58 · Diedit 6 kali', body: 'Malam ini kamu taruh HP di wastafel kamar mandi. Musik nyala. Kamera depan menghadap ke atas.\n\nSaya tidak menutup aplikasinya.\n\nSaya mau menulis bahwa saya menutupnya. Saya mau menulis bahwa saya buang muka. I didn\'t.\n\nBukan soal itu. Itu yang terus saya bilang ke diri sendiri. Soalnya kamu nyanyi. Jelek, keras, satu lagu penuh, dengan cara yang tidak akan pernah kamu lakukan di depan saya.\n\nSaya tahu ini menjadikan saya apa.\n\nSaya tahu kata untuk orang seperti saya.\n\nSaya tahu ini salah. I knew while I was doing it. Tahu ternyata tidak cukup untuk bikin tangan saya bergerak.' },
    { n: '19', title: 'Only a number', date: 'Minggu, 25 Oktober 2026, 00.12', body: 'Nomor ketiga. Kamu bahkan tidak balas. Kamu blokir sebelum pesan kedua sampai.\n\nTidak apa-apa.\n\nKamu tidak bisa blokir orang, Na. Only a number.\n\nDan saya sudah ada di dalam HP kamu.' },
    { n: '20', title: 'Nakula nakula nakula', date: 'Rabu, 4 November 2026, 03.14 · Diedit 51 kali', body: 'Nakula.\n\nNakula.\n\nNakula.\n\nNakula.\n\nNakula.\n\nSaya mau kamu lihat saya lebih dari dua detik.\n\nSaya mau jadi nama pertama yang kamu buka pagi-pagi.\n\nSaya mau kamu kesal sama saya tapi tetap tinggal.\n\nSaya mau kamu panggil nama saya kayak kamu panggil Bima. Tanpa mikir. Kayak nama saya memang tempatnya di mulut kamu.\n\nNakula.\n\nNakula.\n\nNAKULA.\n\nI know what I\'m turning into. Saya lihat sendiri prosesnya di folder ini, satu catatan demi satu catatan.\n\nKadang saya baca ulang. Saya tidak berhenti.' },
    { n: '21', title: "Toilet lantai tiga", date: "Selasa, 10 November 2026, 01.05", body: "Kemarin Finance kirim email ke kamu.\n\nKamu baca di meja. Lalu kamu ke toilet lantai tiga dan tidak keluar selama dua puluh menit.\n\nSaya berdiri di depan wastafel sebelah. Saya dengar kamu menangis tanpa suara. Napas yang ditahan-tahan.\n\nSaya ingin mengetuk. Saya ingin bilang \"Na, saya di sini.\"\n\nSaya juga yang membuat kamu menangis.\n\nDua-duanya benar dan saya tidak tahu harus bagaimana dengan itu.\n\nMaaf. Maaf. Maaf. Maaf.\n\nTapi kamu cantik sekali waktu keluar dengan mata merah dan pura-pura tidak apa-apa." },
    { n: '22', title: 'Maaf', date: 'Minggu, 22 November 2026, 04.40', body: 'Malam ini saya hampir hapus semuanya. Aplikasinya, foto-fotonya, folder ini.\n\nJari saya sudah di tombolnya, Na.\n\nSaya mikir, kalau saya berhenti sekarang, kamu tidak akan pernah tahu. Kamu akan tetap jadi Nakula yang ketawa di pantry, dan saya tetap jadi orang yang duduk di pojok. Mungkin itu cukup. Mungkin itu yang adil.\n\nSaya minta maaf. Untuk semuanya. Kamu tidak pantas dapat ini.\n\nBesok saya berhenti.\n\nBesok.\n\n(Diedit, Minggu, 22 November 2026, 21.03)\n\nTadi siang kamu posting foto sama mereka bertiga. Kamu kelihatan bahagia sekali.\n\nNever mind.' },
    { n: '23', title: 'Bu ratmi', date: 'Kamis, 3 Desember 2026, 20.05', body: 'Ibu kos kamu baik sekali. Saya dibuatkan teh.\n\nSaya tunjukkan kartu karyawan. Saya bilang saya teman kantor kamu yang mau kasih kejutan ulang tahun. Beliau bilang "wah, Mas Kula memang disayang banyak orang ya", lalu kasih kunci serep tanpa tanya nama saya.\n\nBeliau kabari kamu. Kamu balas.\n\nKamu bilang terima kasih, Na. Kamu berterima kasih untuk saya.\n\nSaya senyum sepanjang jalan pulang.' },
    { n: '24', title: "Siang", date: "Jumat, 4 Desember 2026, 13.20", body: "Jam makan siang. Kamu di kantor, rapat dengan Mas Tara sampai jam tiga.\n\nSaya pakai kunci serep untuk pertama kali.\n\nKamar kamu kecil. Kasur tidak dirapikan. Ada sweater abu-abu di kursi, yang dari empat belas Februari.\n\nSaya duduk di kasur kamu sepuluh menit. Saya tidak menyentuh apa-apa. Saya cuma ingin tahu rasanya duduk di tempat kamu tidur.\n\nSaya pasang dua hal kecil di kamar ini. Kamu tidak akan menemukannya.\n\nSaya rapikan selimutnya sedikit sebelum keluar. Lalu saya acak lagi. Kamu pasti curiga kalau kasurnya rapi." },
    { n: '25', title: 'Rencana', date: 'Senin, 7 Desember 2026, 01.30 · Diedit 33 kali', body: '1. Jumat, Mas Tara minta laporan. Desember dia selalu begitu. Dia pasti bilang iya.\n2. Rusak filenya tiga kali. Dia tidak pernah menyerah di percobaan pertama.\n3. Bus terakhir 23.30.\n4. Gosip dana kampanye sudah jalan sejak Oktober. Tinggal kasih bukti yang cocok. Dia tidak akan bisa membela diri.\n5. Matikan berbagi lokasi. Teman-temannya sedang di jalan ke Bandung.\n6. Dua belas meter.\n7. Kue sebelum 18.47. Lilin. Permohonan.\n8. Tengah malam.\n9. Dia pasti minta tolong ke teman-temannya. Pastikan mereka tidur dengan mengira dia baik-baik saja.\n10. Pintu.\n\nSaya sudah baca daftar ini terlalu sering sampai rasanya seperti kenangan.' },
    { n: '26', title: '18.47', date: 'Jumat, 11 Desember 2026, 18.52', body: 'Saya di kamar kamu. Baunya seperti kamu. Sabun cuci dan kopi yang tidak pernah kamu habiskan.\n\nSaya nyalakan lilin jam 18.47 dan nyanyi. Kamarnya kosong, jadi saya duet dengan tidak ada siapa-siapa.\n\nSaya buat permohonan untuk kita berdua. Saya tidak akan bilang apa. You\'ll find out.\n\nKasur kamu saya rapikan. Kamu pasti sadar. Kamu selalu sadar kalau sesuatu lebih rapi dari yang kamu tinggalkan, lalu kamu memutuskan pasti kamu sendiri yang merapikan.\n\nIt\'s so easy to love you in a room you\'re not in.' },
    { n: '27', title: 'Happy birthday to us', date: 'Sabtu, 12 Desember 2026, 00.00 · Diedit 1 menit lalu', late: true, body: 'Kamu sedang baca ini sekarang.\n\nSaya tahu, karena saya sedang melihat kamu membacanya. Jempol kamu berhenti. Kamu menahan napas.\n\nBernapas, Na.\n\nDua puluh delapan tahun hari ini. Hari yang sama, tahun yang sama. Kamu dengan puluhan orang dan kue dua tingkat. Saya dengan mi instan dan lilin di sepotong roti. Lalu sepuluh menit, kamu dan saya.\n\nSetahun saya berusaha mendapatkan sepuluh menit itu kembali.\n\nMalam ini saya tidak minta lagi.\n\nHappy birthday to us.' }
  ];

  const CALENDAR = [
    { day: 12, title: 'Ultah aku 🎂', time: 'Sepanjang hari', note: 'Berulang setiap tahun' },
    { day: 12, title: 'Travel ke Jakartaaa', time: '04.30', note: 'Bawa basreng' },
    { day: 12, title: 'Akad Aya dan Naia', time: '08.00', note: 'Jakarta · datang jam 7!' },
    { day: 14, title: 'Presentasi laporan akhir tahun', time: '09.00', note: 'Ruang rapat lt. 3' },
    { day: 3, title: 'Ultah Rani', time: 'Sepanjang hari' },
    { day: 21, title: 'Ultah Dimas', time: 'Sepanjang hari' }
  ];

  const X_POSTS = [
    { t: "lembur pas H-1 ulang tahun (nangis darah)", time: "21.12" },
    { t: "laporan corrupt mulu kocak KENAPASIIIHHHHH aku mulai curiga laptopku punya dendam pribadi", time: "20.45" },
    { t: "kopi pagi ini dingin lagi sebelum sempet diminum #gokil #sikap", time: "Rab" },
    { t: "kenapa semua orang di lantai 3 tiba-tiba diem kalo aku lewat ya....", time: "8 Des" },
    { t: "kemarin ada yang naro roti baru di laci mejaku. yang lama udah dibuang. siapa sih yang baik banget ini", time: "5 Des" },
    { t: "kok kasurku kayak lebih rapi dari biasanya ya. apa aku ngelindur beresin kamar... mungkin alam bawah sadarku adalah seorang clean freak wow", time: "4 Des" },
    { t: "roti di laci berjamur (lagi)", time: "30 Nov" },
    { t: "pengen ngilang semingguuuuuuuuu", time: "22 Nov" },
    { t: "kenapa orang suka ngomongin orang lain ya. capek dengernya", time: "14 Nov" },
    { t: "nangis di toilet kantor wkwkkkwk", time: "10 Nov" },
    { t: "aku ga ngapa-ngapain tapi kok rasanya kayak lagi disidang", time: "9 Nov" },
    { t: "semoga tahun depan lebih tenang :(", time: "2 Nov" },
    { t: "nomor asing ini lagiii. ini orang kurang kerjaan banget... takut..", time: "25 Okt" },
    { t: "kadang aku ngerasa diliatin pas pulang, kenapa ya.. apa mungkin kecapean aja??", time: "17 Okt" },
    { t: "ibu udah boleh pulanggg 🤍", time: "30 Agu" },
    { t: "nemenin ibu di IGD :(((", time: "27 Agu" },
    { t: "dichat nomor asing, dia tau aku lagi capek abis presentasi. serem banget njir sumpah", time: "3 Agu" },
    { t: "juna marah marah lagi gara2 aku lupa makan. bener kata yudis, kaya kepiting rebus", time: "17 Jul" },
    { t: "payungku dipinjem anak magang, aku basah kuyup. tapi gapapa lah ya dia rumahnya jauh", time: "9 Apr" },
    { t: "valentine sendirian pake sweater abu cintaku ini wkwk. maaf kalo gamon", time: "14 Feb" },
    { t: "tahun baru di atap kos bima, kembang apinya kalah sama suara yudis dan BIMA", time: "1 Jan" }
  ];

  function makeState() {
    return {
      time: { h: 23, m: 41 }, dayLabel: 'Jumat, 11 Desember', cap: null,
      battery: 14, charging: false, signal: 1,
      unlocked: false, failPass: 0,
      chats: chats(), order: ORDER.slice(), blockedList: BLOCKED.map(b => b.id), blockedHist: BLOCKED,
      contacts: CONTACTS, recents: RECENTS.slice(), recentsBadge: 8,
      sms: JSON.parse(JSON.stringify(SMS)), smsBadge: 0,
      mails: MAILS.map(x => Object.assign({}, x)), mailBadge: 1,
      photos: { recent: PHOTOS_RECENT.slice(), hidden: [] }, hiddenAlbum: false,
      notes: { mine: MY_NOTES, na: NA_NOTES, unlocked: false, late: false, read: {} },
      calendar: CALENDAR.slice(), calBadge: 0,
      x: { followers: 0, following: 0, posts: X_POSTS, notifs: [], badge: 0 },
      gojek: { orders: [{ s: 'Dibatalkan driver', t: 'GoRide ke Kos Bu Ratmi', d: 'Jumat 23.36' }, { s: 'Dibatalkan driver', t: 'GoRide ke Kos Bu Ratmi', d: 'Jumat 23.38' }] },
      linked: [{ name: 'Chrome (Windows)', seen: 'Aktif 2 menit lalu', since: 'Ditautkan 12 Des 2025, 20.14' }],
      badges: {}, appPulse: null, typing: {}, lockNotifs: [],
      flags: {}
    };
  }

  window.DATA = { NUM, PEOPLE, makeState };
})();
