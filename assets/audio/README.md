# Audio — HAPPY BIRTHDAY (TENGAH MALAM)

Game ini **sudah berbunyi tanpa file audio apa pun**. Setiap suara punya pengganti sintetis (dibuat otomatis dengan Web Audio).

Untuk mengganti suara: taruh file **.mp3** dengan nama persis seperti di tabel ke folder ini (`assets/audio/`). Game otomatis memakai file itu. Tidak perlu mengubah kode.

- Nama file huruf kecil, contoh: `assets/audio/door_break.mp3`.
- Suara pendek: 0,2–3 detik, tanpa jeda kosong di awal.
- Suara **LOOP** diulang terus sampai adegannya selesai. Buat ujungnya menyambung mulus ke awal.
- Saat file belum ada, konsol browser menampilkan pesan 404 dari folder ini. Itu normal.
- Suara keyboard/notifikasi bawaan iPhone & WhatsApp tidak bisa disertakan karena berhak cipta. Versi sintetis di game sudah dibuat mirip. Kalau punya rekaman sendiri yang boleh dipakai, simpan dengan nama `key.mp3`, `msg_in.mp3`, `notif.mp3`, `send.mp3`.

## File yang sudah disertakan

Folder ini sudah berisi 40 file mp3 buatan sendiri (sintesis fisik: benturan kayu & logam, gesekan derit, napas dengan resonansi mulut, gema kamar/kamar mandi/lorong). Semuanya bebas dipakai, tidak ada sampel pihak lain.

`breath` (napas panik, sembunyi di kamar mandi) · `phone_breath` (napas Sadewa lewat telepon, dipakai selama `sadewa_call1–4` belum ada) · `heartbeat` · `footsteps_double` · `run_double` · `stairs` · `steps_hall` · `steps_inside` · `knock` · `knock3` · `knock_hard` · `door_handle` · `door_rattle` · `door_open` · `door_close` · `door_break` (pintu didobrak) · `key_insert` · `key_turn` · `bolt` · `bolt_outside` · `bathroom_lock` · `screw` · `screw_drop` · `gate_open` · `gate_close` · `gate_lock` · `phone_throw` · `phone_hit` · `drip` · `hum` · `room_tone` · `light_buzz` · `mcb_click` · `shutter` · `motor_pass` · `ambient_street` · `crowd` · `hum_fifth` (senandung "Selamat Ulang Tahun") · `song_tonight` (kotak musik untuk ending, melodi orisinal)

Belum ada (masih memakai suara sintetis bawaan atau subtitle): `sadewa_call1–4`, `gc01–gc30`, nada notifikasi/keyboard/dering.

Mau mengganti salah satunya? Timpa saja file dengan nama yang sama. Kekerasan suara diatur otomatis lewat tabel `MIXF` di `js/audio.js`.

**Lagu ending asli** ("Tonight You Belong to Me" dari YouTube) tidak bisa disertakan karena rekamannya berhak cipta. Kalau kamu punya izin/versi yang boleh dipakai, simpan sebagai `song_tonight.mp3` untuk menimpa versi kotak musik.

## Semua suara efek

| Nama file | Kapan diputar | Isi yang disarankan | Loop |
|---|---|---|---|
| **Utama** | | | |
| `song_tonight.mp3` | 7.4 ending | Lagu "But Tonight You Belong to Me" (masuk pelan dari hening, seolah dari HP lain di ruangan). Baris terakhir teks bertahan sampai lagu ini habis. Rekaman populer masih berhak cipta: pakai cover bebas royalti / rekaman sendiri. |  |
| `groupcall_birthday.mp3` | 3.2 telepon grup | (Opsional) satu rekaman utuh telepon grup. Kalau ada, rekaman per baris gc01–gc30 tidak dipakai. |  |
| `crowd.mp3` | 3.2 telepon grup | Latar rumah ramai persiapan akad (dipakai kalau tidak ada rekaman utuh). | LOOP |
| `hum_fifth.mp3` | 3.2 (baris gc25) | Senandung "peserta kelima": pelan, lambat, sedikit sumbang. |  |
| **HP & chat** | | | |
| `notif.mp3` | banner pesan masuk | Nada notifikasi pesan (dua nada pendek). |  |
| `notif_unknown.mp3` | pesan dari nomor 1212 / Sadewa | Nada notifikasi yang lebih gelap. |  |
| `msg_in.mp3` | pesan masuk saat chat sedang dibuka | "Pop" pendek. |  |
| `send.mp3` | pesan terkirim | "Swup" pendek. |  |
| `key.mp3` | setiap huruf diketik | Klik keyboard iPhone. |  |
| `key_space.mp3` | spasi | Klik spasi (sedikit lebih berat). |  |
| `key_delete.mp3` | hapus (backspace) | Klik hapus. |  |
| `vibrate.mp3` | getar | Dengung getar HP. |  |
| `ringtone.mp3` | telepon masuk | Nada dering. | LOOP |
| `ringback.mp3` | menelepon keluar | Nada sambung. | LOOP |
| `call_end.mp3` | telepon ditutup | Bunyi telepon berakhir. |  |
| `unlock.mp3` | kode sandi benar | Klik buka kunci. |  |
| `lock_error.mp3` | sandi salah / tombol mati | Bunyi gagal. |  |
| `shutter.mp3` | kamera / screenshot | Suara jepret. |  |
| `power_off.mp3` | ending: layar padam | Desis listrik turun. |  |
| **Jalan pulang (Babak 1–2)** | | | |
| `ambient_street.mp3` | Babak 1–2 | Angin malam, jalan sepi. | LOOP |
| `crickets.mp3` | Babak 1–2 | Jangkrik. | LOOP |
| `motor_pass.mp3` | Babak 1 | Satu motor lewat lalu menjauh. |  |
| `footsteps_double.mp3` | Babak 1–2 | Langkah sepatu di aspal, kadang ada langkah kedua yang terlambat. | LOOP |
| `run_double.mp3` | Babak 2.4 | Nakula berlari, ada langkah lain ikut berlari. | LOOP |
| `heartbeat.mp3` | Babak 2.4 | Detak jantung. | LOOP |
| `gate_open.mp3` | akhir Babak 2 | Pagar besi kos dibuka (berderit). |  |
| **Kos & kamar (Babak 3)** | | | |
| `gate_close.mp3` | 3.1 | Pagar besi ditutup (klang). |  |
| `gate_lock.mp3` | 3.1 | Gembok pagar dikunci. |  |
| `stairs.mp3` | 3.1 | Naik tangga ke lantai 2. |  |
| `key_turn.mp3` | 3.1, 6.3 | Kunci diputar di pintu kamar. |  |
| `door_open.mp3` | 3.1, 7.1 | Pintu kamar dibuka pelan (berderit). |  |
| `door_close.mp3` | 3.1, 7.1 | Pintu ditutup. |  |
| `bolt.mp3` | 3.1 | Gerendel digeser dari dalam. |  |
| `room_tone.mp3` | Babak 3–6 | Suara kamar sunyi. | LOOP |
| `hum.mp3` | Babak 3–5 | Dengung listrik lampu. | LOOP |
| `light_buzz.mp3` | lampu berkedip | Kedip lampu. |  |
| **Teror (Babak 5–7)** | | | |
| `mcb_click.mp3` | 5.1 | Saklar sekring dimainkan dari lorong. |  |
| `steps_hall.mp3` | 5.2 | Langkah di lorong, berhenti di depan pintu. |  |
| `knock.mp3` | (cadangan) | Satu ketukan. |  |
| `knock3.mp3` | 5.2, 7.1 | Tiga ketukan pelan. |  |
| `knock_hard.mp3` | 5.4 | Pintu digedor empat kali. |  |
| `door_handle.mp3` | 5.2, 6.3, 7.1 | Gagang pintu ditekan/diputar dari luar. |  |
| `key_insert.mp3` | 6.3 | Kunci serep dimasukkan ke lubang kunci. |  |
| `door_rattle.mp3` | 6.3 | Pintu bergetar, ditahan gerendel. |  |
| `screw.mp3` | 6.3 | Obeng memutar sekrup engsel gerendel. | LOOP |
| `screw_drop.mp3` | 7.1 | Sekrup terakhir jatuh ke lantai. |  |
| `bolt_outside.mp3` | 7.1 | Gerendel dilepas dari luar. |  |
| `steps_inside.mp3` | 7.1 | Langkah masuk ke kamar. |  |
| `bathroom_lock.mp3` | 7.1 | Pintu kamar mandi dikunci. |  |
| `drip.mp3` | Babak 7 | Tetes keran. | LOOP |
| `breath.mp3` | Babak 7, telepon Sadewa | Napas cepat tertahan. | LOOP |
| `sting.mp3` | (cadangan) | Dengung tegang. |  |
| **Ending** | | | |
| `door_break.mp3` | 7.3 | BRAK: pintu kamar mandi didobrak, kusen pecah. |  |
| `phone_throw.mp3` | 7.3 | HP terlempar (desir udara). |  |
| `phone_hit.mp3` | 7.3 | HP membentur keramik. |  |
| `glitch.mp3` | 7.3 | Layar rusak: desis listrik + glitch digital. |  |

## Suara Sadewa di telepon (Babak 5.2)

Empat telepon yang **wajib diangkat** pemain. Setiap telepon memutar satu rekaman:

| Nama file | Kalimat (lihat `VOICE` di `js/story.js`) |
|---|---|
| sadewa_call1.mp3 | Hai, Na. Kamu angkat. I didn't think you would. Ngomong sesuatu dong. "Pergi" juga tidak apa-apa. |
| sadewa_call2.mp3 | Kamu tahu saya ngapain jam tujuh kurang tiga belas tadi? Saya duduk di kasur kamu dan nyanyi buat kamar kosong. It sounded better than your friends did. |
| sadewa_call3.mp3 | Napas kamu cepat kalau lagi nahan nangis. Saya dengar. Pelan-pelan. I'm not going anywhere. |
| sadewa_call4.mp3 | Saya di luar, Na. Bisa dengar? |

Selama file belum ada, yang terdengar hanya napas pelan + subtitle. Mau suara robot bawaan browser sebagai pengganti sementara? Ubah `const PAKAI_TTS = false;` menjadi `true` di `js/story.js`.

## Telepon grup jam 00.00 (Babak 3.2) — rekaman per baris

Rekam tiap baris jadi satu file. Game memutar baris berikutnya setelah file sebelumnya selesai, dan subtitle tetap tampil. Kalau sebuah file tidak ada, baris itu hanya tampil sebagai subtitle dengan jeda bawaan. `me` = Nakula.

| Nama file | Siapa | Kalimat |
|---|---|---|
| gc01.mp3 | bima | MAS KULAAA |
| gc02.mp3 | juna | Kul? kedengeran ga? |
| gc03.mp3 | me | kedengeran.. ini kok rame banget |
| gc04.mp3 | yudis | rumah Juna udah kayak pasar. tenda baru dipasang jam sebelas |
| gc05.mp3 | juna | diem dulu. hitungan ketiga. satu.. dua.. |
| gc06.mp3 | juna | 🎵 Selamat ulang tahun… selamat ulang tahun… |
| gc07.mp3 | yudis | 🎵 …selamat ulang tahun, aki-aki… |
| gc08.mp3 | bima | 🎵 selamat ulang tahuuun mas Kulaaa |
| gc09.mp3 | me | HAHAHA suara kalian jelek banget sumpah |
| gc10.mp3 | bima | tiup lilinnya mas!! |
| gc11.mp3 | me | lilin apaan, aku ga punya kue.. eh ada deng. kue misterius |
| gc12.mp3 | yudis | jangan dimakan. siapa tau isinya pelet |
| gc13.mp3 | juna | YUD. |
| gc14.mp3 | bima | make a wish mas |
| gc15.mp3 | me | (pelan) semoga.. kalian bahagia terus. sama semoga aku bisa tidur cukup wkwk |
| gc16.mp3 | yudis | wish paling menyedihkan tahun ini |
| gc17.mp3 | juna | Kul. lu beneran udah aman di kamar? |
| gc18.mp3 | me | udah jun. pintu kekunci, gerendel juga |
| gc19.mp3 | juna | oke. besok gua jemput di pool travel. jangan telat, anjir |
| gc20.mp3 | me | siap. makasih ya kalian. serius |
| gc21.mp3 | bima | sayang mas Kula 🥺 |
| gc22.mp3 | juna | udah, kita tidur. Aya sama Naia udah ngomel dari tadi. |
| gc23.mp3 | yudis | selamat ulang tahun, aki-aki. jangan mati dulu sebelum gua bayar utang |
| gc24.mp3 | bima | dadah mas, jgn lupa makan kuenya |
| gc25.mp3 | (hening) | [hening sebentar · ada yang bersenandung pelan, lambat] |
| gc26.mp3 | juna | …lu denger ga barusan? kayak ada yang nyenandung |
| gc27.mp3 | yudis | itu Bima |
| gc28.mp3 | bima | BUKAN AKU |
| gc29.mp3 | juna | tidur. bye, Kul. |
| gc30.mp3 | (hening) |  |

Urutan & teks baris ada di `GC_LINES` (`js/story.js`). Kalau kamu menambah/mengurangi baris, penomoran file ikut bergeser.
