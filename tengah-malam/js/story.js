/* =========================================================
   STORY — alur TENGAH MALAM, Babak 1 sampai 7.
   Urutan di sini mengikuti naskah. Ubah teks langsung di sini.
   ========================================================= */
(function () {
  const E = ENGINE;
  const S = () => UI.S;
  const G = "grup",
    U = "unknown";
  const amb = {};
  function loop(key, name, o) {
    if (E.skip) return;
    stopLoop(key);
    amb[key] = SFX.play(name, o);
  }
  function stopLoop(key, f) {
    if (amb[key]) {
      amb[key].stop(f);
      amb[key] = null;
    }
  }
  function stopAllLoops() {
    Object.keys(amb).forEach((k) => stopLoop(k, 0.02));
  }

  const sayG = (t, o) => E.say(G, t, o);
  const sayU = (t, o) => E.say(U, t, o);
  const bima = (t, o) => E.recv(G, "bima", t, o);
  const juna = (t, o) => E.recv(G, "juna", t, o);
  const yudis = (t, o) => E.recv(G, "yudis", t, o);
  const dew = (t, o) => E.recv(U, "unknown", t, o);
  // kalau pemain menelepon nomor darurat setelah Sadewa menguasai HP
  let sosCount = 0;
  UI.on("sos", () => {
    if (E.chapterNow < 4) return;
    sosCount++;
    const lines =
      sosCount === 1
        ? [
            "Polisi? Jam segini? :)",
            "Saya yang pegang jalur keluar HP ini, Na. Semua panggilan lewat saya dulu.",
          ]
        : ["Lagi?", "Kamu lucu sekali kalau sedang panik."];
    setTimeout(async () => {
      for (const l of lines) await E.recv(U, "unknown", l, { pre: 900 });
    }, 4500 / E.speed);
  });
  const dews = async (lines, o) => {
    for (const l of lines) await dew(l, o);
  };

  // pop-up blokir. kembali saat pemain menekan "Ya".
  async function askBlock(title) {
    if (E.skip) return;
    if (E.auto) {
      await E.wait(300);
      return;
    }
    for (;;) {
      const v = await UI.alert({
        title: title || "Blokir kontak ini?",
        body: "Kontak ini tidak akan bisa mengirim pesan atau menelepon kamu.",
        buttons: [
          { label: "Tidak", value: false },
          { label: "Ya", value: true, style: "danger" },
        ],
      });
      if (v) return;
      UI.thought("(blokir aja…)", 2000);
      await E.wait(1800);
    }
  }

  /* =========================================================
     BABAK 1 — 23.41, Ketinggalan Bus Terakhir
     ========================================================= */
  async function babak1() {
    E.chapter(1, "Ketinggalan Bus Terakhir");
    E.time(23, 41, "Jumat, 11 Desember");
    UI.capTime(23, 49);
    E.battery(14, false);
    // notifikasi di lock screen: paling atas = paling baru. Tampil menumpuk di bawah, ketuk untuk membuka daftarnya.
    S().lockNotifs = [
      {
        app: "calendar",
        title: "Kalender",
        body: "Besok · Travel ke Bandung 04.30",
        time: "23.40",
      },
      {
        app: "gojek",
        title: "Gojek",
        body: "Driver membatalkan pesananmu. Yuk, pesan lagi.",
        time: "23.38",
      },
      {
        app: "gojek",
        title: "Gojek",
        body: "Driver membatalkan pesananmu.",
        time: "23.36",
      },
      {
        app: "wa",
        title: "Yudis",
        body: "wah inimah diculik alien",
        time: "23.31",
      },
      {
        app: "phone",
        title: "Panggilan Tak Terjawab",
        body: "Bima (7)",
        time: "23.29",
      },
      { app: "wa", title: "Juna", body: "KULAAAAA BALES NGAPA", time: "23.20" },
      {
        app: "phone",
        title: "Panggilan Tak Terjawab",
        body: "Juna",
        time: "23.15",
      },
      {
        app: "wa",
        title: "Bima",
        body: "mas Kula udh pulang blm;((((",
        time: "23.02",
      },
      {
        app: "mail",
        title: "Tara",
        body: "Re: Laporan Akhir Tahun\nKul, maaf ya jadi malam. Makasih banget, hati-hati pulangnya.",
        time: "22.51",
      },
      {
        app: "mail",
        title: "Sistem Drive Kantor",
        body: "File tidak dapat dibuka: Laporan_Akhir_Tahun_v3.xlsx",
        time: "22.50",
      },
      {
        app: "sms",
        title: "INFO KUOTA",
        body: "Sisa kuota internet Anda 312 MB, berlaku s.d. 12/12/2026.",
        time: "22.00",
      },
      {
        app: "wa",
        title: "Dimas · Marketingtingting",
        body: "Kula masih di kantor? lampu lantai 3 masih nyala tuh",
        time: "21.48",
      },
    ];
    S().lockView = "stack";
    if (!E.skip) {
      UI.stack = [{ name: "lock" }];
      UI.render();
    }
    loop("street", "ambient_street", { vol: 0.14 });
    setTimeout(() => {
      if (!E.skip && E.chapterNow === 1) E.sfx("motor_pass");
    }, 5000);

    await E.waitFor("unlocked", {
      hint: "Geser ke atas, lalu masukkan kode sandi",
      every: 9000,
      auto: () => {
        S().unlocked = true;
        UI.stack = [{ name: "home" }];
        UI.render();
        UI.emit("unlocked");
      },
      skipDo: () => {
        S().unlocked = true;
      },
    });
    S().unlocked = true;

    await E.waitFor("chat:open", {
      test: (d) => d.id === G,
      app: "wa",
      hint: "Buka grup kita mau makan tempe goreng dan es teh",
      go: { name: "chat", p: { id: G } },
      hintNow: !E.auto,
      auto: () => UI.go("chat", { id: G }),
      already: () => UI.isOn("chat", "id", G),
    });
    await E.waitFor("chat:top", {
      timeout: 16000,
      auto: () => UI.emit("chat:top"),
    });
    await E.wait(2500);

    // 1.2
    await sayG("SUMPAAAHHH GUYS BARU BERESSSSSSS", {
      caps: true,
      speed: "fast",
    });
    await sayG("baru turun.. batreku juga habis..");
    await bima("MAS KULAAA", { caps: true });
    await bima("akhrinya nongollll, aku tlp 7x ga diangkt euy");
    await juna("lu dari jam 11 ga ada kabar, lu di mana sekarang");
    await sayG(
      "masih di halte depan kantor huhu, bus terakhir udah lewat pas aku turun",
    );
    await sayG(
      "laporanku corrupt 3x, jadi ngulang terus. baru kelar jam 11 lewat",
    );
    await yudis("3x?? kena santet ta");
    await juna("aduuhh");
    await juna("terus kenapa ga bilang?? kan bisa kita bantu mikir");
    await sayG("maaf junn, ga enak ganggu kalian :(");
    await juna("kebiasaan ah");
    await bima("gojek aj masss");
    await sayG(
      "udah bim, 2x dibatalin drivernya.. sekarang malah ga ada driver",
    );
    await yudis("duh susahh juga jam segini");
    await yudis("sini coba gua pesenin dari sini mas. share loc");
    await sayG("oke bentarrr");
    const loc = E.push(G, {
      from: "me",
      type: "loc",
      state: "pending",
      time: E.now(),
      ticks: 1,
      isNew: true,
    });
    E.refreshAll();
    await E.wait(4500);
    loc.state = "fail";
    E.refreshAll();
    E.sfx("lock_error", { vol: 0.12 });
    await E.wait(800);
    await sayG("kok gagal ya");
    await yudis("waduhh");
    await bima("sinyalnys susah kh mas???");
    await yudis("maps lu sendiri jalan ga mas?");

    // 1.3 Peta
    await E.waitFor("maps:route", {
      app: "maps",
      hint: 'Buka Peta, lalu ketuk "Kos Bu Ratmi"',
      go: { name: "maps", p: {} },
      auto: () => UI.go("maps", { route: 1 }),
    });
    await E.wait(1800);
    await sayG("bisa sih.. 2,3 km, 29 menit jalan..");
    await juna("jalan kaki jam segini???");
    await sayG("terus gimana jun, masa aku nunggu di halte sampe subuh?");
    await juna("ya gua juga ga tau. gua kesel aja lu sendirian");
    await yudis("ga membantu jun");
    await juna("YA MAAP");
    await yudis("jalan aja mas, lewat jalan gede. kita temenin chat");
    await bima("iyaa mas aku temenin smpe kosss!!");
    await juna("lewat jalan gede. JANGAN potong lewat gang. kabarin terus");
    await sayG("utiwiwww makasih ya, maaf ngerepotinn :(");
    await juna("sekali lagi minta maaf gua kick");
    await yudis("kick gw dong");
    await juna("bacot");

    // 1.4 Jalan kaki
    UI.capTime(23, 50);
    loop("steps", "footsteps_double", { vol: 0.4, p: 0.25 });
    await E.wait(2500);
    await sayG("udah jalann, lagi lewat indomaret, kok udah tutup ya");
    await yudis("beliin gua es krim mas");
    await sayG("TUTUP YUD", { caps: true, speed: "fast" });
    await juna("emang gajelas tuh kadal");
    await bima("mas jgn liat hp terus nnti nabrak tiang");
    await sayG("iyaaa bimmm");
    await sayG("anjir sinyalnya ilang timbul");
    await sayG("lampu jalan kok pada mati dehh, remang remang jadinya");
    await juna("tiati");
    await sayG("iyaa junn, oiya aku berangkat setengah 5 yaa besok");
    await bima("mas inget gak bntar lg tgl brp huehehehehe 🎂🎂");
    await sayG("INGET DONGGG");
    await yudis("ultah ke-28 di jalan ga tuhh");
    await sayG("gapapaa diss tar kalian rayain kalo aku udah sampe wkwk");
    E.battery(11);
    loop("steps", "footsteps_double", { vol: 0.42, p: 0.6 });
    await E.wait(3500);
    await sayG("eh kok kayak ada yang jalan di belakang aku ya", {
      hesitate: true,
    });
    await yudis("bayangan lu sendiri itu mas");
    await sayG("iya kali ya");
    await juna(
      "abis jam 12 kita tidur yaa Na, hp gua silent. tapi tetep kabarin sampe lu nyampe kos",
    );
    await sayG("okkk junn");
  }

  /* =========================================================
     BABAK 2 — 23.50, Nomor Tak Dikenal
     ========================================================= */
  async function babak2() {
    E.chapter(2, "Nomor Tak Dikenal");
    E.time(23, 50);
    UI.capTime(23, 57);
    E.ensureChat(U, {
      name: DATA.NUM.unknown,
      number: DATA.NUM.unknown,
      unknownAv: true,
      status: "online",
    });
    S().flags.unknownStarted = true;
    if (!E.skip) {
      SFX.play("vibrate", { dur: 1.2, vol: 0.35 });
      SFX.vibrate([600, 100, 600]);
      UI.shake();
    }
    await E.wait(600);
    await dew("Selamat malam, Nakula.", { typing: 0 });
    await sayU("halo, ini siapa ya?");
    await dews([
      "Kamu pasti capek ya.",
      "Tadi di halte kamu duduk lama sambil meluk tas kamu. Bahu kamu turun. You looked so tired, Na.",
      "Tapi kamu selalu bilang gapapa.",
      "Kamu berjalan lebih cepat ya, kalau sedang gugup. Did you know that?",
    ]);
    await sayU("?");
    await dew("Minimarket di sebelah kiri kamu sudah tutup, kan?");
    await dew("Belok kiri setelahnya. The road is brighter that way.");
    await sayU("ini siapa ya? kok tau aku lagi di jalan", { speed: "slow" });
    await dew("Kamu sendiri yang cerita. To everyone.");
    await dew("Just not to me.");
    await sayU("maksudnya?");
    await dew("Ur friends.");
    await sayU("wtf ini siapa? ga lucu");
    await dew("Belok kiri, Na.");
    // Peta terbuka sendiri sedetik
    if (!E.skip) {
      UI.go("maps", { left: 1 });
      E.sfx("light_buzz", { vol: 0.06 });
      await E.wait(2200);
      if (UI.cur.name === "maps") UI.back();
    }
    await sayU("gajelas sumpah");
    await dew("Nah. Tidak susah, kan? :)");
    await dew("You always listen in the end. Good boy.");
    await sayU("lu siapa sih anjing", { speed: "fast" });
    await dew("Language, Na.");
    await dew("Seseorang yang pernah kamu baikin.");
    await dew(
      "Kamu baik ke terlalu banyak orang. Wajar kalau saya tenggelam di antara mereka.",
    );
    await dew("It's fine. Saya sudah biasa.");
    await sayU("gua blok, sinting.", { speed: "fast" });
    await E.wait(700);
    await askBlock();
    S().chats[U].blocked = true;
    S().chats[U].readonly = "Kamu memblokir kontak ini.";
    E.sys(U, "Kamu memblokir kontak ini.");
    await E.wait(4000);
    S().chats[U].blocked = false;
    S().chats[U].readonly = null;
    E.sys(U, "Kamu membuka blokir kontak ini.");
    E.sfx("notif_unknown");
    await dew("That doesn't work on me.");
    await dew("Blokir itu cuma pintu, Na. Saya pegang kunci yang satunya.");
    await sayU("KOK KEBUKA SENDIRI ANJING", { caps: true, speed: "fast" });
    await dew("Jalan aja. You're slowing down.");
    await dew(
      "Kakimu pasti sakit. Sepatu itu sudah dua tahun dan kamu belum sempat beli yang baru.",
    );
    await dew(
      "Kamu mengusap mata barusan. Kamu hampir menangis, kan? Tidak apa-apa. Saya di sini.",
    );

    // 2.2
    await sayG("guys ada nomor aneh chat aku. kayaknya orang iseng");
    await yudis("?????");
    await bima("blok aj mas");
    await sayG("udah kublok, tapi kebuka sendiri... sumpah....");
    await yudis("anjir kobisa??? ngebug???");
    await juna("jangan dibales. jalan aja. berapa lama lagi?");
    await sayG("15 menitan");
    await yudis(
      "eh jangan-jangan ini orang yang dulu suka ganti-ganti nomor itu. cek deh",
    );

    // 2.3 Arsip kontak diblokir
    await dew("Sudah tiga kali kamu blokir saya tahun ini. Go and look.");
    await E.waitFor("chat:open", {
      test: (d) => !!d.blocked,
      app: "wa",
      hint: "WhatsApp › Diarsipkan · Kontak diblokir",
      go: { name: "wa-blocked", p: {} },
      auto: () => UI.go("chat", { blocked: "n1" }),
    });
    await E.waitFor("chat:open", {
      test: (d) => !!d.blocked && d.blocked !== "n1",
      timeout: 22000,
      hint: "Masih ada dua nomor lagi",
      every: 12000,
      auto: () => UI.go("chat", { blocked: "n2" }),
    });
    await E.wait(5000);
    await sayG("iya bener.. orang yang sama. dari agustus. udah 3 nomor..");
    await juna("Kul.. dari agustus dan lu ga pernah cerita??", { caps: false });
    await sayG("kupikir orang iseng doang jun. ga mau bikin ribet");
    await juna(
      "ga, bahaya. ini bukan iseng. senin kita lapor. screenshot semuanya",
    );
    await yudis("jangan bilang ngerepotin mas, lu gapernah ngerepotin");
    await bima("mas are u eko :((((( aks jadi tskuy mas");
    await sayG("gapapa bimm, bentar lagi sampe kok");

    // 2.4 Jangan menoleh
    loop("steps", "footsteps_double", { vol: 0.45, p: 0.9 });
    await dew("Jangan menoleh.", { typing: 0 });
    await sayG("guys.. aku mau foto belakangku deh aman gak ya..", {
      typo: true,
      speed: "scared",
    });
    await juna("hati-hati pokoknya, sambil jalan");
    // kamera belakang langsung terbuka sendiri
    if (!E.skip && !E.auto) {
      await E.wait(700);
      UI.go("camera", { front: false });
    }
    await E.waitFor("camera:shot", {
      test: (d) => !d.front,
      app: "camera",
      hint: "Buka Kamera, lalu potret ke belakang",
      go: { name: "camera", p: {} },
      auto: () => {
        UI.go("camera", {});
        setTimeout(() => UI.acts.shutter(), 300);
      },
      skipDo: () => {
        const id = "street1";
        S().photos.recent.push({
          id,
          img: "assets/img/foto-jalan.jpg",
          spot: { x: 0.66, y: 0.55 },
          svg: ART.street(true),
          cap: "Jumat, 11 Desember · 23.54 · kamera belakang",
          street: true,
        });
        S().flags.streetPhotoId = id;
      },
    });
    await E.wait(1500);
    await sayG("kosong. ga ada siapa-siapa");
    await dew("Ngefotoin saya, ya?");
    await dew("Muka kamu kena cahaya sedetik. You looked so frightened, Na.");
    await dew("Saya hampir mendekat.");
    await sayU("LU DI MANA BANGSAT", { caps: true, speed: "fast" });
    await dew("Same as always.");
    loop("steps", "run_double", { vol: 0.5 });
    loop("heart", "heartbeat", { vol: 0.35, every: 600 });
    await E.wait(6500);
    stopLoop("steps");
    stopLoop("heart", 0.4);
    E.sfx("gate_open", { vol: 0.35 });
    await E.wait(1500);
    await sayG("AKU ABIS LARIIII AKHIRNYA SAMPE", {
      typo: true,
      speed: "scared",
    });
    await bima("AKHRINYAAAAAA", { caps: true });
    await juna("kunci gerbang, kunci kamar, sekarang");
    E.battery(6);
  }

  /* =========================================================
     BABAK 3 — 23.58, Selamat Ulang Tahun
     ========================================================= */
  async function babak3() {
    E.chapter(3, "Selamat Ulang Tahun");
    E.time(23, 57);
    UI.capTime(23, 59);
    stopLoop("street", 1);
    if (!E.skip) {
      SFX.play("gate_close");
      SFX.play("gate_lock");
      SFX.play("stairs");
      SFX.play("key_turn");
      await E.wait(700);
      SFX.play("door_open", { vol: 0.07 });
      await E.wait(1500);
      SFX.play("door_close");
      await E.wait(500);
      SFX.play("key_turn");
      await E.wait(700);
      SFX.play("bolt");
      await E.wait(1800);
    }
    loop("room", "room_tone", { vol: 0.05 });
    await sayG("udah di kamar. udah kukunci semuaaa");
    await juna("jendela?");
    await sayG(
      "udahhhhh",
    );
    await juna("oke. charge hp Kul");
    E.battery(7, true);
    E.time(23, 58);
    await E.wait(12000);
    await sayG("eh");
    await sayG("di meja ada kotak kue");
    await sayG(
      "kalian yang nitip ke bu Ratmi ya?? 🥺 minggu lalu bu Ratmi bilang ada temen kantor minta kunci serep buat kejutan",
    );
    await bima("hah bkn aku mas...");
    await yudis("bukan. kado gua nyusul. alias belum beli");
    await juna("bukan kita, Kul.");
    await sayG("oh berarti anak kantor kali ya. mas Tara mungkin..");
    await juna("jangan dimakan dulu. cari tau itu dari siapa");
    await sayG("iya iya bawel");
    await E.wait(3000);

    // 3.2 Pukul 00.00
    UI.capTime(0, 6);
    E.time(0, 0, "Sabtu, 12 Desember");
    E.newDay();
    S().flags.midnight = true;
    S().notes.late = true;
    UI.refresh();
    await bima(
      "SELAMAT ULANG TAHUN MAS KULAAA 🎂🎉🎉 SEMOGAAAAAAAA pnjang umur sehat trs makin gantengg hehhehehe",
      { typing: 600, pre: 100 },
    );
    await yudis(
      "HBD MASSS udah 28 masih pulang jalan kaki lohyaa, sendi sehat semangat gowes",
      { typing: 700, pre: 100 },
    );
    await juna(
      "Selamat ulang tahun, Kul. Jangan ga enakan terus sama orang ya, kita semua sayang lu",
      { typing: 800, pre: 100 },
    );
    await sayG("MAKASIHHH 😭😭😭 love u guys", { caps: true });
    await E.wait(1200);
    await groupCall();
    E.log({
      name: "kita mau makan tempe goreng dan es teh",
      kind: "group",
      who: "5 peserta",
      time: E.now(),
      n: 1,
    });
    S().recentsBadge++;
    await E.waitFor("screen:phone", {
      app: "phone",
      hint: "Cek riwayat panggilan di Telepon",
      go: { name: "phone", p: { tab: "recents" } },
      timeout: 30000,
      auto: () => UI.go("phone", { tab: "recents" }),
    });
    await E.wait(2200);
    await sayG(
      "eh kok di riwayat tulisannya 5 peserta. kita kan berempat ya??",
    );
    await yudis("hantu ikut nyanyi");
    await bima("YUDIS JGN GITU PLLISSSS AKU SNDRIASN", { caps: true });
    await juna("UDAAHH TIDUR WOIII");
    S().chats[G].status = "Bima, Juna, Yudis · terakhir dilihat 00.03";
    E.refreshAll();

    // 3.3 Kue
    await E.wait(2500);
    await sayG(
      "aku tadi nyalain lilinnya.. terus baru sadar lilinnya udah agak meleleh. kayak udah pernah dinyalain sebelumnya",
      { photo: "cakeOpen", speed: "slow" },
    );
    await bima("HAH MAS BERARTI ADA YG NYALAIN DLUAN??", { caps: true });
    await juna("Kul.. kuenya dari siapa? cari tau dulu");
    await yudis(
      "lilin setengah kebakar di kamar orang yang lagi ga ada, damn. ini mesti dilapor mas, jujur janggalllll",
    );
    await juna("jangan nakut-nakutin dulu yud");
    await yudis("gua serius, Jun");
    await sayG("ada kartunya. bentar aku foto", { speed: "slow" });
    await sayG("ini", { photo: "letterCard" });
    await juna('"S"?');
    await juna("S siapa?");
    await bima("mas punya kenalan inisial S????");
    await yudis("Sule");
    await juna("GOBLOKK SERIUS ANJING");
    await juna("Kul jawaabbbb S siapa???");
    E.thought("(S…? siapa…?)", 2600);
    await E.wait(2200);
    // HP mengetik sendiri: Sadewa yang mengetik, berpura-pura jadi Nakula
    await E.possess(
      G,
      "OH AKU TAUU ini dari Sarah wkwk temen sedivisi aku. emang iseng banget anaknya, taun lalu dia naro kecoa mainan di mejaku wkwk",
    );
    await yudis("Sarah yg itu???");
    await bima(
      "kak Sarah yg ikut karaoke bareng kita bulan lalu kan?? yg nyanyi dangdut tuh??",
    );
    await juna(
      "Sarah yang bikin lu nangis gara-gara prank ulang tahun taun lalu? anjir tu anak. berlebihan menurut gua, Kul",
    );
    await juna("yaudah. tetep jangan dimakan. tidur sana");
    await E.possess(G, "iyaa jun hehe. makasih yaa semua, tidur gihhhh", {
      flick: 0,
    });
    await bima("met bobo masssss");
    S().chats[G].status = "Bima, Juna, Yudis · terakhir dilihat 00.05";
    E.refreshAll();
    E.thought("(…aku ga ngetik itu.)", 3200);
    await E.wait(2600);
    await dew("Kamu suka?");
    await dew(
      "Saya nyalakan jam 18.47. Rasanya tidak sopan membiarkan lilin terbakar tanpa permohonan.",
    );
    await dew("So I made one. Untuk kita berdua :)");
    await dew(
      "Sarah tidak keberatan namanya saya pinjam. Dia bahkan tidak tahu.",
    );
    if (!E.skip) {
      UI.flicker([140, 90]);
      SFX.play("light_buzz", { vol: 0.2 });
      loop("hum", "hum", { vol: 0.05 });
    }
    E.battery(7, true);
    await E.wait(1800);
    UI.dots({ green: true });
    await E.wait(3000);
    UI.dots({ green: false });
    await E.wait(1500);
  }

  /* Telepon grup jam 00.00.
     Audio: taruh rekaman per baris di assets/audio/ dengan nama gc01.mp3, gc02.mp3, dst
     (urutan sama dengan daftar GC_LINES di bawah). Kalau ada satu rekaman utuh, beri nama
     groupcall_birthday.mp3 — rekaman utuh dipakai sebagai latar, subtitle tetap jalan. */
  const GC_LINES = [
    // [jeda sebelum baris (ms), siapa, teks, catatan suara]
    [0, "bima", "MAS KULAAA"],
    [2200, "juna", "Kul? kedengeran ga?", ""],
    [2400, "me", "kedengeran.. ini kok rame banget", ""],
    [
      2600,
      "yudis",
      "rumah Juna udah kayak pasar. tenda baru dipasang jam sebelas",
      "",
    ],
    [3200, "juna", "diem dulu. hitungan ketiga. satu.. dua..", ""],
    [2600, "juna", "Selamat ulang tahun… selamat ulang tahun…"],
    [5200, "yudis", "…selamat ulang tahun, aki-aki…", ""],
    [4200, "bima", "selamat ulang tahuuun mas Kulaaa"],
    [3800, "me", "HAHAHA suara kalian jelek banget sumpah", ""],
    [2600, "bima", "tiup lilinnya mas!!", ""],
    [
      2400,
      "me",
      "lilin apaan, aku ga punya kue.. eh ada deng. kue misterius",
      "",
    ],
    [3000, "yudis", "jangan dimakan. siapa tau isinya pelet", ""],
    [2600, "juna", "YUDIS MULUT LUUUU", ""],
    [1800, "bima", "make a wish mas", ""],
    [
      2400,
      "me",
      "semoga.. kita bahagia terus. sama semoga aku bisa tidur cukup wkwk",
      "",
    ],
    [4600, "yudis", "budak korporatttt", ""],
    [2600, "juna", "Kul. lu beneran udah aman di kamar?", ""],
    [2800, "me", "udah jun. pintu kekunci, gerendel juga", ""],
    [
      2800,
      "juna",
      "oke. besok gua jemput di pool travel. jangan telat, anjir",
      "",
    ],
    [3000, "me", "HAHAHA aman ajaaa", ""],
    [2600, "bima", "sayang mas Kulaa", ""],
    [2400, "juna", "udah udahh ayo tidur", ""],
    [3200, "yudis", "selamat ulang tahun masss besok aku kasih duren", ""],
    [3600, "bima", "dadah mass jangan lupa boboo", ""],
    [2800, null, "", "[....happy birthday to you...]"],
    [4200, "juna", "…itu siapa yang nyanyi njir", ""],
    [3000, "yudis", "itu Bima", ""],
    [1800, "bima", "BUKAN AKU", ""],
    [2000, "juna", "tidur deh. gua matiin ya", ""],
    [2600, null, "", ""],
  ];
  async function groupCall() {
    if (E.skip) {
      E.push(G, {
        from: "juna",
        type: "call",
        text: "Panggilan suara grup",
        dur: "2 mnt",
        time: E.now(),
      });
      return;
    }
    let r;
    for (let i = 0; i < 4; i++) {
      r = await E.incomingCall({
        name: "kita mau makan tempe goreng dan es teh",
        sub: "Juna mengundang kamu ke panggilan grup",
        avatar: APPS.avatarFor(S().chats[G]),
        ring: 20000,
        autoChoice: "accept",
      });
      if (r === "accept") break;
      await juna(i === 0 ? "ANGKAT KULLL" : "angkat ih", { caps: i === 0 });
    }
    const callStart = Date.now();
    const av = (id, label, color) =>
      UI.photo("avatar-" + id, ART.avatar(label, color));
    const people = [
      { id: "me", name: "Kamu", avatar: av("nakula", "NK", "#03b4ea") },
      { id: "juna", name: "Juna", avatar: av("juna", "Juna", "#ef4444") },
      { id: "bima", name: "Bima", avatar: av("bima", "Bima", "#5e5ce6") },
      { id: "yudis", name: "Yudis", avatar: av("yudis", "Yudis", "#00e823") },
    ];
    const done = UI.callScreen.active({
      name: "kita mau makan tempe goreng dan es teh",
      group: people,
    });
    const whole = SFX.has("groupcall_birthday");
    const crowd = whole
      ? SFX.play("groupcall_birthday", { vol: 0.6 })
      : SFX.play("crowd", { vol: 0.08 });
    let fifth = null;
    let hung = false;
    done.then(() => {
      hung = true;
    });
    for (let i = 0; i < GC_LINES.length; i++) {
      const [gap, who, text, note] = GC_LINES[i];
      await Promise.race([E.wait(gap), done]);
      if (hung) break;
      UI.callScreen.talk(who);
      const nm =
        who === "me" ? "Kamu" : who ? (DATA.PEOPLE[who] || {}).name : "";
      UI.callScreen.sub(text ? nm + ": " + text : "", note);
      if (i === 24 && !fifth) fifth = SFX.play("hum_fifth", { vol: 0.08 });
      const key = "gc" + String(i + 1).padStart(2, "0");
      if (!whole && SFX.has(key)) {
        const h = SFX.play(key, { vol: 0.9 });
        await Promise.race([h.ended || E.wait(SFX.duration(key) * 1000), done]);
      }
    }
    crowd.stop(0.3);
    if (fifth) fifth.stop(0.5);
    UI.callScreen.end();
    UI.callOpen = false;
    // riwayat panggilan di chat grup (seperti WhatsApp), dari Juna yang menelepon duluan
    const secs = Math.max(
      60,
      Math.round(((Date.now() - callStart) / 1000) * E.speed),
    );
    E.push(G, {
      from: "juna",
      type: "call",
      text: "Panggilan suara grup",
      dur: Math.round(secs / 60) + " mnt",
      time: E.now(),
      isNew: true,
    });
    E.refreshAll();
  }

  /* =========================================================
     BABAK 4 — 00.07, Ini Siapa Sih
     ========================================================= */
  async function babak4() {
    E.chapter(4, "Ini Siapa Sih");
    E.time(0, 7);
    UI.capTime(0, 30);
    // 4.1
    await sayG(
      "guys tolong.. kuenya dari orang yang neror aku tadi. dia udah pernah masuk kamarku",
      { speed: "scared", typo: true, ticks: 2, deleteAfter: 1100 },
    );
    await E.wait(1800);
    await bima("kenapa mas? kok dihapus");
    await E.wait(800);
    await E.possess(
      G,
      "gajadi bim hehe. udah aman kok makasihh, aku tidur duluan yaa",
    );
    await bima("oh okee mas. met bobo, hbd lgiii heheh");
    S().chats[G].status = "Bima terakhir dilihat 00.09";
    E.refreshAll();
    await E.wait(1500);
    await sayG("BIM ITU BUKAN AKU", {
      caps: true,
      speed: "fast",
      ticks: 1,
      deleteAfter: 700,
    });
    await sayG("TOLONG", {
      caps: true,
      speed: "fast",
      ticks: 1,
      deleteAfter: 700,
    });
    E.thought("(telepon mereka!)", 3500);
    await E.waitFor("callout", {
      app: "phone",
      hint: "Telepon Juna, Bima, atau Yudis",
      go: { name: "phone", p: { tab: "fav" } },
      timeout: 30000,
      every: 9000,
      auto: () => UI.emit("callout"),
    });
    await E.wait(5000);
    await dew("Mereka sudah tidur, Na.");
    await dew("Juna silent HP-nya. He told you himself.");
    await dew("Kamu baca sendiri.");
    await dew("Dan pesan tadi udah kamu banget, kan?");
    await dew(
      "Saya punya waktu setahun untuk belajar cara kamu mengetik. Appreciate me :)",
    );

    // 4.2
    await sayU("lu apain hp gua bangsat", { speed: "fast" });
    await dew(
      "Menemani kamu. Seseorang harus menemani kamu, it's your birthday.",
    );
    await sayU("keluar dari hp gua, brengsek.", { speed: "fast" });
    await dew("Kasar sekali. I like it when you're honest.");
    await dew(
      "Saya sudah setahun di HP kamu. You never minded the company before.",
    );
    await sayU("setahun??");
    await dew("Tiga ratus enam puluh lima hari.");
    await dew(
      "Sandi HP kamu ulang tahun kita. Setiap kamu buka kunci, you let me in.",
    );
    await sayU('"kita"?', { speed: "slow" });
    await dew("Mm.", { typing: 2200 });
    await sayU("gua bakal lapor polisi.");
    await dew(
      "Pakai baterai tujuh persen? Sinyal satu bar? Jam dua belas malam?",
    );
    await dew("Memangnya polisi berguna?");
    await dew(
      "Laporkan saya hari Senin, Na. Saya ada di meja saya. I always am :)",
    );
    await sayU("gua ga takut sama lu");
    await dew(
      "Jangan gemetar gitu dong, Na. Kukumu juga jangan digigitin, ya?",
    );
    await dew("Kamu selalu begitu kalau takut.");
    await dew("You're doing it right now.");
    await sayU("APASIH ANJINGGG", { caps: true, speed: "fast" });
    await sayU(
      "temen-temen gua bakal tau. besok pagi mereka pasti nyariin gua",
      { typo: true },
    );
    await dew("Teman-teman kamu menyenangkan.");
    await dew(
      "But none of them seem to have stopped you from answering my messages.",
    );
    await sayU("gua jawab karena lu neror gua tolol", { speed: "fast" });
    await dew("Iya. And yet, here we are. Ngobrol.");
    await dew("Ini obrolan terpanjang kita dalam berbulan-bulan, Na.");
    await dew("Saya harusnya bersyukur, kan?");
    await sayU("gua ga akan pernah suka sama lu. siapa pun lu.");
    await dew("I know you don't.");
    await sayU("yaudah??? berhenti ganggu gua");
    await dew("Kamu terus minta saya berhenti seolah saya tidak paham.");
    await dew("Saya paham setiap katanya, Nakula.");
    await dew("I simply don't agree with what you want me to do about it.");
    await sayU("lu ga punya hak buat mutusin itu.");
    await dew(
      "Dan kamu tidak tahu rasanya setahun menginginkan orang yang bahkan hampir tidak ingat nama kamu.",
    );
    await dew("But I suppose we're both having a terrible evening.");

    // 4.3
    await sayU("INI SIAPA SIH???", { caps: true, speed: "fast" });
    await sayU("gua ga kenal lu. gua ga pernah ngapa-ngapain ke lu", {
      speed: "fast",
    });
    await dew("Kamu pernah. Itu masalahnya.");
    await dew("Kamu duduk di sebelah saya.");
    await sayU("kapan");
    await dews([
      "Setahun lalu. Hari ini, actually. Dua belas Desember. Ulang tahun kita yang ke-27.",
      "Di pantry. Jam 20.10. Saya sendirian, sama lilin yang saya tancapkan di sepotong roti.",
      "Semua orang ada di sisi kamu. Ada 10? 20 orang? yang membawakanmu kue dua tingkat.",
      "Tidak ada yang tahu saya juga ulang tahun hari itu.",
      "Kamu yang menemukan saya.",
      'Kamu bawakan kue di piring kertas dan bilang, "jangan sendirian pas ulang tahun."',
      "Terus kamu bercerita, kamu mengeluh email kantor di HP kamu error. Saya bilang biar saya betulkan.",
      "Kamu buka kunci HP kamu di depan saya. Satu, dua, satu, dua. I remember thinking it was a sign.",
    ]);
    await sayU("pantry.. yang benerin email..?", { speed: "slow", typo: true });
    await dew(
      "Cek kontak kamu. Saya orang yang kamu simpan lalu tidak pernah kamu ajak bicara lagi.",
    );
    await E.waitFor("contact:sadewa", {
      app: "phone",
      hint: "Telepon › Kontak › Sadewa (IT)",
      go: { name: "phone", p: { tab: "contacts" } },
      auto: () => UI.go("contact", { id: "sadewa" }),
      already: () => UI.isOn("contact", "id", "sadewa"),
    });
    await E.wait(3500);
    await E.wait(2500);
    await sayU("dewa?", { speed: "slow" });
    await dew("There it is.");
    await dew("Akhirnya.");
    await sayU("sadewa yang duduk di pojok..?");
    await dew("Iya. Yang tidak pernah kamu lihat.");
    await dew(
      "Kamu tidak tahu rasanya akhirnya dikenali, Na. You have no idea.",
    );
    await dew("Happy birthday to us ya.");
    // ganti nama: nomor 1212 = Sadewa (IT)
    const c = S().chats[U],
      old = S().chats.sadewa;
    c.name = "Sadewa (IT)";
    c.unknownAv = false;
    c.status = "online";
    DATA.PEOPLE.unknown.name = "Sadewa (IT)";
    DATA.PEOPLE.unknown.color = "#475569";
    c.messages = old.messages.concat(
      [
        {
          type: "sys",
          text: "Nomor " + DATA.NUM.unknown + " tersimpan sebagai Sadewa (IT).",
        },
      ],
      c.messages,
    );
    old.hidden = true;
    S().chats.sadewa = old;
    old.messages = [];
    S().contacts.find((x) => x.id === "sadewa").chat = U;
    E.refreshAll();

    // 4.4
    await sayU("dew, lu gila. sinting lu");
    await dew("Dew?");
    await dew("Kamu panggil saya Dew?");
    await dew("Sekali lagi, please. Saya mau dengar itu sekali lagi.");
    await sayU("dewa. lu sakit. lu butuh bantuan");
    await dew("Mungkin. But I'm very organised about it :)");
    await sayU(
      "itu cuma kue, dew. cuma sopan santun, basa basi. gua bakal ngelakuin itu ke siapa aja",
    );
    await dew("Jangan.", { typing: 400 });
    await dew("Don't make it small.");
    await dew("Jangan bilang itu bisa ke siapa saja.");
    await dew("It wasn't anyone. Itu saya.");
    await sayU("buat gua lu orang asing. bajingan asing.");
    await dew("Hati-hati, Na.");
    await dew(
      "HP kamu. Foto kamu. Chat kamu. Nomor teman-teman kamu. Nomor ibu kamu.",
    );
    await dew("Pilih kata-kata kamu dengan baik, oke?");
    await sayU("lu ngancem gua?");
    await dew("Saya memberi tahu. Tadi Juna minta kamu kabarin terus, kan.");
    await dew("Saya juga mengabari kamu sepanjang malam. You're welcome :)");
    await sayU(
      "dew, kita seumuran. lu bisa punya hidup sendiri yang lebih baik daripada ini.",
    );
    await dew("Hari yang sama. Tahun yang sama. Dua puluh delapan tahun.");
    await dew(
      "Dua puluh delapan tahun saya jadi orang yang tidak pernah dirayakan. Dua puluh delapan tahun kamu jadi orang yang selalu dirayakan.",
    );
    await dew(
      "Lalu sepuluh menit, kamu merayakan saya. Kamu paham apa yang terjadi ke saya setelah itu?",
    );
    await dew(
      "Saya pulang dan menangis di kamar mandi. Bukan karena sedih. Because someone saw me.",
    );
    await dew(
      "Itu hari terbaik dalam hidup saya, Na. Dan kamu bahkan tidak ingat.",
    );
    await sayU("gua bahkan ga inget muka lu, anjing");
    // indikator mengetik muncul-hilang enam kali, 8 detik tanpa pesan
    for (let i = 0; i < 6 && !E.skip; i++) {
      S().typing[U] = true;
      E.refreshAll();
      await E.wait(800);
      delete S().typing[U];
      E.refreshAll();
      await E.wait(550);
    }
    await dew("Kamu tidak ingat muka saya?", { typing: 0 });
    await dew("Kamu tidak ingat muka saya.", { typing: 0, pre: 700 });
    await dew("You don't remember my face.", { typing: 0, pre: 700 });
    await dew(
      "Saya ingat kamu beli kopi tiap pagi dan tidak pernah habis, selalu sisa setengah di meja sampai dingin. Saya ingat kamu lupa makan siang setiap dikejar deadline. Saya ingat roti di laci meja kamu, yang kamu biarkan sampai berjamur dua minggu.",
    );
    await dew(
      "Saya ingat kamu cek tas dua kali sebelum pulang. Saya ingat sweater abu-abu tanggal empat belas Februari, dan tidak ada yang kasih kamu apa-apa, dan kamu pura-pura tidak peduli.",
    );
    await dew("Dan kamu tidak ingat muka saya.");
    if (!E.skip) UI.shake();
    await dew("SAYA DUDUK EMPAT METER DARI KAMU SELAMA SETAHUN.", {
      caps: true,
      typing: 900,
    });
    await dew("HANYA EMPAT METER, SIALAN.", { caps: true, typing: 900 });
    await E.wait(1500);
    await dew("Fuck.", { typing: 300 });
    await dew("Maaf.");
    await dew("Maaf ya, sayang.");
    await dew("That was unbecoming. Saya tidak seharusnya begitu.");
    await dew(
      "Sudah malam. Kita sama-sama capek. Ayo lebih baik ke satu sama lain.",
    );
    await sayU("lu yang neror gua, dew");
    await dew("Saya tahu.");
    await dew("Saya tahu, Na. Saya tidak bodoh.");
    await dew(
      "Kadang saya baca ulang semua yang saya lakukan dan saya jijik sendiri.",
    );
    await dew("Then I see you laugh with Bima and I don't care anymore.");
    for (let i = 0; i < 8; i++) {
      await dew("Na.", { typing: 0, pre: 330 });
      if (!E.skip) SFX.vibrate(80);
    }
    await dew("Kamu sedang membaca. Saya bisa lihat.");
    await dew("Answer me.", { typing: 500 });
    await E.wait(2500);
  }

  /* =========================================================
     BABAK 5 — 00.31, Saya di Luar
     ========================================================= */
  const VOICE = [
    "Hai, Na. Kamu angkat akhirnya. I didn't think you would. Ngomong sesuatu dong. Please?",
    "Kamu tahu saya ngapain jam tujuh kurang tiga belas tadi? Saya duduk di kasur kamu dan nyanyi buat kamar kosong. It sounded better than your friends did.",
    "Napas kamu cepat kalau lagi nahan nangis. Saya dengar. Pelan-pelan aja, ya. I'm not going anywhere kok, cantik.",
    "Saya di luar, Na. Bisa dengar saya?",
  ];
  // Suara Sadewa di telepon. Ganti dengan rekaman: assets/audio/sadewa_call1.mp3 … sadewa_call4.mp3
  // (urutan sama dengan VOICE di atas). Selama file belum ada, yang terdengar hanya napas & desis sambungan,
  // dengan subtitle. Ubah PAKAI_TTS ke true kalau mau suara robot bawaan browser sebagai pengganti sementara.
  const PAKAI_TTS = false;
  async function sadewaVoice(i) {
    const key = "sadewa_call" + (i + 1);
    UI.callScreen.sub(
      VOICE[i],
      SFX.has(key) ? "" : "[napas pelan di seberang]",
    );
    if (SFX.has(key)) {
      const h = SFX.play(key, { vol: 0.5 });
      await Promise.race([h.ended, E.wait(SFX.duration(key) * 1000 + 200)]);
    } else if (PAKAI_TTS) {
      await Promise.race([SFX.speak(VOICE[i]), E.wait(VOICE[i].length * 85)]);
      await E.wait(600);
    } else {
      const nk = "sadewa_napas" + (i + 1);
      const b = SFX.play(
        SFX.has(nk) ? nk : SFX.has("phone_breath") ? "phone_breath" : "breath",
        { vol: 0.12, every: 1700 },
      );
      await E.wait(Math.max(3500, VOICE[i].length * 70));
      b.stop(0.3);
    }
    if (i === 3) {
      SFX.play("knock3", { vol: 0.9 });
      await E.wait(2600);
    }
    SFX.stopSpeak();
  }
  async function babak5() {
    E.chapter(5, "Saya di Luar");
    E.time(0, 31);
    UI.capTime(0, 37);
    const D = U;
    // 5.1 lampu
    if (!E.skip) {
      SFX.play("mcb_click");
      UI.dark(true);
      stopLoop("hum");
      await E.wait(2000);
      SFX.play("mcb_click");
      UI.dark(false);
      loop("hum", "hum", { vol: 0.05 });
      await E.wait(700);
      SFX.play("mcb_click");
      UI.dark(true);
      stopLoop("hum");
      await E.wait(1300);
      SFX.play("mcb_click");
      UI.dark(false);
      loop("hum", "hum", { vol: 0.05 });
    }
    await dew("Lampu kamar kamu indah malam ini.");
    await sayU("KELUAR DARI KAMAR GUA ANJING", { caps: true, speed: "fast" });
    await dew("Saya tidak berada di kamar kamu.");
    await sayU("TERUS LU TAU DARI MANA", { caps: true, speed: "fast" });
    await dew(
      "Kamu selalu terlihat cantik ketika pencahayaan di sekitar kamu tidak terlalu terang.",
    );
    await sayU("DIEM BRENGSEK", { caps: true, speed: "fast" });
    await dew("Ya?");
    await sayU("GUA GA SUKA, ANJING", { caps: true, speed: "fast" });
    await dew("Kamu tidak suka saya memuji kamu?");
    await sayU(
      "GUA BENCI SAMA LU. JANGAN PUJI GUA. JANGAN PANGGIL GUA CANTIK, JANGAN PANGGIL GUA SAYANG. ENYAH SANA",
      { caps: true, speed: "fast" },
    );
    await dew("Fine. Saya tidak akan memuji lagi. Saya cuma akan melihat.");

    // 5.2 telepon beruntun — pemain WAJIB mengangkat. Menolak hanya membuat Sadewa menelepon lagi.
    // Setelah 3 kali ditolak/didiamkan, tombol Tolak hilang: pilihannya cuma Terima.
    const ANGRY = [
      "Angkat, Na.",
      "Saya cuma mau dengar suara kamu.",
      "You keep hanging up like it ends something.",
      "ANGKAT.",
      "Angkat, sialan.",
      "Kamu pikir tombol merah itu menyelamatkan kamu?",
      "Sekarang.",
      "Saya bisa begini sampai pagi.",
    ];
    const AFTER = [
      "Terima kasih sudah angkat. Saya telepon lagi ya :)",
      "Satu lagi.",
      "Yang terakhir.",
    ];
    let declines = 0;
    for (let v = 0; v < VOICE.length; v++) {
      for (;;) {
        const noDec = declines >= 3;
        const r = await E.incomingCall({
          name: "Sadewa (IT)",
          avatar: APPS.avatarFor(S().chats[D]),
          ring: noDec ? 25000 : Math.max(7000, 12000 - declines * 1500),
          noDecline: noDec,
          autoChoice: "accept",
          skipResult: "accept",
        });
        if (r === "accept") break;
        declines++;
        E.log({ name: "Sadewa (IT)", kind: "missed", time: E.now(), n: 1 });
        S().recentsBadge++;
        if (!E.skip && UI.cur && UI.cur.name === "home") UI.render(true);
        await dew(ANGRY[Math.min(declines - 1, ANGRY.length - 1)], {
          typing: 300,
          pre: 100,
        });
        await E.wait(Math.max(600, 3500 - declines * 700));
      }
      if (!E.skip) {
        UI.callScreen.active({
          name: "Sadewa (IT)",
          avatar: APPS.avatarFor(S().chats[D]),
          canHang: false,
        });
        await sadewaVoice(v);
        UI.callScreen.setStatus("Panggilan berakhir");
        await E.wait(900);
        UI.callScreen.end();
        UI.callOpen = false;
      }
      E.log({ name: "Sadewa (IT)", kind: "in", time: E.now(), n: 1 });
      if (v < AFTER.length) {
        await dew(AFTER[v], { typing: 400, pre: 300 });
        await E.wait(2500);
      }
    }
    await dew("Angkat.", { typing: 200 });
    await dew("Sekarang.", { typing: 200 });
    await dew("Saya tahu kamu berada di kamar.");
    await dew("Saya tahu kamu sedang membaca pesan ini.");
    await dew("Nakula.");
    await sayU("LU DI MANA?", { caps: true, speed: "fast" });
    await dew("Buka pintunya.");
    await sayU("APA?!", { caps: true, speed: "fast" });
    await dew("Nakula.");
    await dew("Saya di luar.");
    if (!E.skip) {
      await E.wait(1200);
      SFX.play("steps_hall", { n: 3, vol: 0.35 });
      await E.wait(2400);
      SFX.play("knock3", { vol: 0.95, spacing: 0.7 });
      stopLoop("hum");
      stopLoop("room");
      await E.wait(3200);
      SFX.play("door_handle", { n: 2 });
      UI.shake();
      await E.wait(2600);
      loop("room", "room_tone", { vol: 0.04 });
    }

    // 5.3 blokir semua → SMS
    E.thought("(blokir. semuanya.)", 3500);
    await E.wait(1200);
    if (!E.skip) {
      const titles = [
        "Blokir Sadewa (IT)?",
        "Blokir " + DATA.NUM.unknown + "?",
        "Blokir " + DATA.NUM.sadewa + "?",
      ];
      for (let i = 0; i < titles.length; i++) {
        await askBlock(titles[i]);
        await E.wait([300, 900, 1600, 2600][i]);
      }
    }
    S().chats[D].blocked = true;
    S().chats[D].readonly = "Kamu memblokir kontak ini.";
    E.sys(D, "Kamu memblokir kontak ini.");
    await E.wait(2000);
    const sms = {
      id: "dew",
      name: DATA.NUM.sms,
      time: E.now(),
      unread: true,
      msgs: [],
    };
    S().sms.unshift(sms);
    const smsIn = async (t) => {
      sms.msgs.push({ from: "x", text: t, time: E.now() });
      sms.time = E.now();
      S().smsBadge++;
      if (!E.skip) {
        SFX.play("notif_unknown");
        SFX.vibrate(150);
        UI.banner({
          app: "sms",
          title: DATA.NUM.sms,
          body: t,
          onTap: () => UI.go("sms-thread", { id: "dew" }),
        });
        if (UI.isOn("sms-thread", "id", "dew") || UI.isOn("sms"))
          UI.render(true);
      }
      await E.wait(2600);
    };
    await smsIn(
      "Baiklah, WhatsApp boleh kamu blokir. SMS tidak butuh izin kamu.",
    );
    await smsIn("Saya kirim email. Baca dulu before you decide anything.");
    await smsIn("Dan berhenti tekan tombol blokir. Paham, cantik? :)");
    S().chats[D].blocked = false;
    S().chats[D].readonly = null;
    E.sys(D, "Kamu membuka blokir kontak ini.");

    // 5.4 email
    E.time(0, 38);
    UI.capTime(0, 50);
    const mail = {
      id: "dewa",
      from: "Sadewa",
      addr: "sadewa@office.co.id · Divisi IT",
      subject: "Please read this, my dear.",
      time: "00.38",
      unread: true,
      attach: true,
      body: 'Nakula,\n\nSaya kirim dari email kantor, karena ini satu-satunya alamat yang tidak bisa kamu blokir tanpa harus menjelaskan ke HR.\n\nLet me save you some time tonight.\n\nLaporan yang rusak tiga kali itu saya. Saya punya akses admin ke drive kantor, kamu tahu itu. Saya mau kamu pulang larut, dan sendirian. Lokasi yang tidak bisa dilihat teman-teman kamu, itu saya. Kuenya, saya. Peserta kelima di telepon ulang tahun kamu, that was me too.\n\nTerlampir 214 foto. Sebagian besar dari kamera depan kamu sendiri. Kamu di meja kerja. Kamu di travel pulang kampung. Kamu tidur, berkali-kali. You\'ll recognise them.\n\nDan beberapa yang kamu kira cuma milik kamu sendiri. Kamar kamu, lampu mati, HP bersandar di bantal, malam-malam waktu kamu merasa tidak ada yang melihat. Saya sudah melihat semuanya, Na. Semuanya. Dan kamu cantik. Paling cantik justru di saat-saat itu. I\'m not going to apologise for it.\n\nTapi foto bukan yang paling berbahaya. Itu cuma pembuka.\n\nKamu ingat gosip sejak 13 Oktober? Selisih Rp86 juta di kampanye "Akhir Tahun Bersama". Kamu diam, dan kamu pikir diam itu cukup. Orang-orang melihat kamu diam dan mulai bertanya kenapa. Itu pertanda baik, Na. Itu artinya mereka sudah siap percaya.\n\nIni yang akan mereka terima hari Senin, jam 07.00, di inbox HR, Finance, Kak Tara, dan direktur kamu:\n\nSatu. Tiga bukti transfer dari Pixelmatra ke rekening tabungan atas nama kamu. 3 September, 1 Oktober, 29 Oktober. Tanggalnya sama dengan tiga termin kampanye. Total Rp86 juta.\n\nDua. Percakapan WhatsApp kamu dengan kontak vendor. "Aman kak, 10% kayak biasa." Dengan "hehe" dan emot 🙏 yang selalu kamu pakai. Tidak ada yang akan curiga itu bukan kamu.\n\nTiga. Email persetujuan invoice yang digelembungkan, keluar dari akun kantor kamu. Log login mencatat laptop kamu, IP kos kamu, jam 23.14.\n\nEmpat. Riwayat perubahan file anggaran. Angkanya diubah dari akun kamu.\n\nLima. Semua itu sudah saya susun jadi laporan sembilan halaman. Rapi. Saya lampirkan PDF-nya supaya kamu bisa baca sendiri apa yang akan mereka baca. Saya bangga dengan yang itu.\n\nBrand yang menyewa kamu sebagai wajah kampanye akan memutus kontrak sebelum makan siang. Dua ribu tiga ratus pengikut Instagram kamu akan melihat "Marketing Muda Tersangka Penggelapan" di timeline sebelum kamu sempat sarapan. Ibu kamu akan membaca dari grup arisan. Juna, Bima, dan Yudistira akan membela kamu dua hari, mungkin tiga. Lalu mereka akan membaca log login itu juga.\n\nKamu mau bilang itu bukan kamu? Bilang saja. Ke siapa? HR akan mencatat. Finance akan mencatat. Dan kamu akan menjelaskan bahwa kamu difitnah oleh seseorang di divisi IT yang bahkan tidak kamu ingat mukanya.\n\nCan you hear how that sounds?\n\nIni yang akan terjadi.\n\nKalau kamu buka pintu sebelum jam 02.00, kita duduk di lantai kamar kamu, makan kuenya berdua, dan jadwal pengiriman itu saya batalkan. Tidak ada yang pernah melihat foto-foto ini. Tidak ada gosip yang jadi bukti.\n\nKalau tidak, semuanya terkirim sesuai jadwal. Akun privat kamu tidak akan privat lama.\n\nKamu tahu betapa orang-orang sayang sama kamu, Na. Imagine how quickly that can change.\n\nSaya tidak mau melakukannya. Please, jangan bikin saya melakukannya.\n\nYours, in every way you never agreed to,\nS.',
    };
    S().mails.unshift(mail);
    S().mailBadge++;
    if (!E.skip) {
      SFX.play("notif_unknown");
      SFX.vibrate(200);
      UI.banner({
        app: "mail",
        title: "Sadewa",
        body: "Please read this, my dear. 📎 2 lampiran",
        time: "00.38",
        onTap: () => UI.go("mail-view", { id: "dewa" }),
      });
    }
    await E.waitFor("mail:open", {
      test: (d) => d === "dewa",
      app: "mail",
      hint: "Buka Mail",
      go: { name: "mail-view", p: { id: "dewa" } },
      auto: () => UI.go("mail-view", { id: "dewa" }),
    });
    await E.waitFor("mail:end", {
      test: (d) => d === "dewa",
      timeout: 70000,
      every: 25000,
      hint: "Baca sampai habis",
      auto: () => UI.emit("mail:end", "dewa"),
    });
    await E.wait(4000);
    await dew(
      "Sudah kamu baca. Dua kali. Kamu balik lagi ke bagian log login. Lalu ke bagian ibu kamu.",
    );
    await sayU("itu bukan gua anjing", { speed: "slow" });
    await sayU(
      "dan foto-foto itu.. lu liat semuanya?? LU MENJIJIKKAN, SADEWA. GUA BENCI LU",
      { speed: "fast", typo: true },
    );
    await dew("Benci. Boleh. Saya terima.");
    await dew(
      "Tapi jangan bilang saya menjijikkan. Saya melihat kamu dengan cara yang paling jujur. Kamu cantik, Na. Itu bukan penghinaan.",
    );
    await sayU("JANGAN PANGGIL GUA GITU", { caps: true, speed: "fast" });
    await dew("Sorry. Kebiasaan :)");
    await dew("Saya tahu.");
    await dew(
      "Saya yang membuatnya. Setiap angkanya. Saya yang paling tahu itu bukan kamu.",
    );
    await dew(
      "But who else will believe you? Orang-orang sudah membicarakan kamu sejak Oktober. They've already decided, Na.",
    );
    await sayU("gua ga pernah nerima sepeser pun dari siapa pun");
    await dew(
      "Kamu orang paling jujur yang saya kenal. Itu kenapa ini menyenangkan. Kamu tidak punya satu pun cara untuk membela diri.",
    );
    await sayU("dew tolong.. gua ga salah apa-apa. lu tau itu", {
      speed: "scared",
    });
    await dew(
      "Justru karena kamu tidak salah, Na. Tidak ada yang bisa kamu perbaiki. Tidak ada yang bisa kamu minta maaf.",
    );
    await sayU("jangan kirim ke yang lain.. mereka ga tau apa-apa", {
      speed: "scared",
      typo: true,
    });
    await dew(
      "Bahkan sekarang kamu masih takut menyakiti mereka. You're still the kindest person I know.",
    );
    await dew("Then don't give me a reason.");
    await sayU("gua ga bakal lapor. sumpah. asal lu pergi");
    await dew(
      "Kamu belum pernah bohong ke saya sebelum malam ini. Jangan mulai di ulang tahun kita.",
    );
    await dew("Saya juga tidak mau begini, Na. Kamu pikir saya senang?");
    await dew("Saya benci diri saya sekarang. Really.");
    await dew("Tapi saya lebih benci kalau kamu pergi.");
    if (!E.skip) {
      UI.shotButton(true, "chat Sadewa");
      setTimeout(() => UI.shotButton(false), 9000 / E.speed);
    }
    await E.waitFor("screenshot", {
      timeout: 9000,
      auto: () => UI.emit("screenshot"),
    });

    // 5.4b lampiran
    E.thought("(lampirannya…)", 3000);
    await E.waitFor("pdf:end", {
      app: "mail",
      hint: "Buka lampiran PDF di email Sadewa",
      go: { name: "mail-view", p: { id: "dewa" } },
      every: 14000,
      auto: () => {
        UI.go("pdf", {});
        UI.emit("pdf:end");
      },
    });
    E.time(0, 52);
    UI.capTime(1, 7);
    await E.wait(1500);
    await sayG("ini bukan aku. sumpah bukan aku", {
      speed: "scared",
      ticks: 1,
      deleteAfter: 900,
    });
    await E.wait(1500);
    // Nakula mengklarifikasi ke Sadewa
    await sayU(
      "dew. gua ga pernah ngubah angka di file itu. transfer itu juga bukan ke rekening gua",
      { speed: "fast" },
    );
    await sayU(
      "dana termin itu ditahan finance dari oktober, lu tau sendiri. dan tanggal 27 agustus malem gua di rumah sakit nemenin ibu. ada buktinya. ada CCTV-nya. mas Tara juga tau masalah ini",
      { speed: "fast", typo: true },
    );
    await sayU("semua yang di laporan itu bohong. lu tau itu kan??", {
      speed: "fast",
    });
    await dew("i know.", { typing: 1400 });
    await dew("tapi saya ga butuh itu, kan?");
    await dew("Saya tidak butuh itu benar. Saya cuma butuh mereka percaya.");
    await dew("Dan mereka sudah setengah jalan sejak Oktober.");
    await sayU("BAJINGAN LU DEW", { caps: true, speed: "fast" });
    await dew("Mm. Selamat ulang tahun juga, Na.");
    if (!E.skip) {
      SFX.play("knock_hard", { n: 4 });
      UI.shake();
      await E.wait(2600);
    }

    // 5.5 tiga hadiah
    await dew(
      "Kamu harus lihat apa yang saya lihat. Anggap saja kado ulang tahun.",
    );
    await dew("Ada tiga. Buka berurutan, oke?");
    // hadiah 1
    await dew("Pengaturan. Privasi. Layanan Lokasi.");
    await E.waitFor("settings:location", {
      app: "settings",
      hint: "Pengaturan › Privasi & Keamanan › Layanan Lokasi",
      go: { name: "set-location", p: {} },
      auto: () => UI.go("set-location", {}),
    });
    await E.wait(3000);
    await E.waitFor("settings:profile", {
      timeout: 25000,
      hint: "Cek juga: Pengaturan › Umum › Manajemen VPN & Perangkat",
      every: 9000,
      go: { name: "set-profile", p: {} },
      auto: () => UI.go("set-profile", {}),
    });
    await E.wait(2500);
    await sayU("ini lu semua? pas lu benerin email gua?");
    await dew("Emailnya memang saya betulkan. Saya orang yang jujur, Na.");
    await dew(
      "Sambil itu, ya. Jam 20.14. Kamu ambil piring. Tiga menit. Cukup buat saya.",
    );
    // hadiah 2
    await dew("WhatsApp. Perangkat Tertaut.");
    await E.waitFor("wa:unlinked", {
      app: "wa",
      hint: "WhatsApp › ⚙︎ › Perangkat tertaut › Keluar",
      go: { name: "wa-linked", p: {} },
      auto: () => {
        UI.go("wa-linked", {});
        S().linked.splice(0, 1);
        UI.emit("wa:unlinked");
      },
    });
    await E.wait(1000);
    S().linked.push({
      name: "Chrome (Windows)",
      seen: "Aktif sekarang",
      since: "Ditautkan " + E.now(),
    });
    if (!E.skip) {
      SFX.play("notif_unknown");
      UI.banner({
        app: "wa",
        title: "WhatsApp",
        body: "Perangkat baru ditautkan: Chrome (Windows)",
      });
      if (UI.cur.name === "wa-linked") UI.render(true);
    }
    await E.wait(1800);
    await dew("Lucu, haha.");
    // hadiah 3
    await dew("Galeri.");
    if (!E.skip) {
      UI.dots({ green: true, orange: true });
      S().flags.forceGreen = true;
      S().flags.camBusy = true;
    }
    await E.wait(2500);
    await sayU("wtf, kamera gua nyala sendiri??", { speed: "fast" });
    await dew("Saya cuma mau lihat wajah kamu waktu membuka ini.");
    S().hiddenAlbum = true;
    S().photos.hidden = [
      {
        id: "h1",
        art: "faceFront",
        arg: "smile",
        cap: "Jumat, 12 Des 2025 · 21.02 · kamera depan (foto pertama)",
      },
      {
        id: "h2",
        art: "sleeping",
        cap: "Sabtu, 20 Des 2025 · 00.44 · kamera depan",
      },
      { id: "h3", art: "desk", cap: "Rabu, 14 Jan 2026 · 13.10 · meja kerja" },
      {
        id: "h4",
        art: "sleeping",
        cap: "Sabtu, 14 Feb 2026 · 01.31 · kamera depan",
      },
      {
        id: "h5",
        art: "sleeping",
        cap: "Jumat, 3 Apr 2026 · 23.20 · kamera depan",
      },
      {
        id: "h6",
        art: "desk",
        cap: "Senin, 22 Jun 2026 · 23.05 · karaoke kantor",
      },
      {
        id: "h7",
        art: "sleeping",
        cap: "Rabu, 5 Agu 2026 · 02.00 · kamera depan",
      },
      {
        id: "h8",
        art: "privateBlur",
        arg: 1,
        cap: "Sabtu, 17 Okt 2026 · 23.58 · kamar mandi",
        priv: true,
      },
      {
        id: "h9",
        art: "sleeping",
        cap: "Rabu, 4 Nov 2026 · 03.14 · kamera depan",
      },
      {
        id: "h10",
        art: "hallwayWindow",
        cap: "Jumat, 11 Des 2026 · 23.59 · dari lorong",
      },
      { id: "h11", art: "sleeping", cap: "Sabtu, 12 Des 2026 · 2 menit lalu" },
    ].map((x) => Object.assign({ key: "tersembunyi-" + x.id }, x));
    await E.waitFor("album:hidden", {
      app: "photos",
      hint: "Foto › Utilitas › Tersembunyi",
      go: { name: "album", p: { a: "hidden" } },
      auto: () => UI.go("album", { a: "hidden" }),
    });
    await E.wait(7000);
    const sid = S().flags.streetPhotoId;
    const idx = S().photos.recent.findIndex((p) => p.id === sid);
    S().flags.zoomHint = true; // tanda "ketuk 2×" berdenyut di ujung gelap foto
    await E.waitFor("photo:zoom", {
      test: (d) => d && d.id === sid,
      timeout: 60000,
      every: 12000,
      hint: "Buka foto jalan tadi di Terbaru, ketuk dua kali di ujung gelap",
      go: { name: "photo", p: { src: "recent", i: Math.max(0, idx) } },
      auto: () => {
        UI.go("photo", { src: "recent", i: Math.max(0, idx) });
        UI.emit("photo:zoom", { id: sid });
      },
    });
    S().flags.zoomHint = false;
    await E.wait(2500);
    await E.wait(2500);
    await sayG(
      "guys.. ada orang di foto tadi. dia ngikutin aku dari kantor..",
      { speed: "scared", ticks: 1, deleteAfter: 900 },
    );
    await dew("Dua belas meter. Saya sudah bilang.");
    UI.dots({ green: false, orange: false });
    S().flags.forceGreen = false;

    // bonus
    S().calendar.push({
      day: 12,
      title: "Ulang tahun kita 🎂",
      time: "00.00",
      note: "Yang pertama, berdua.",
      by: "S",
      creep: true,
    });
    S().calBadge++;
    if (!E.skip)
      UI.banner({
        app: "calendar",
        title: "Kalender",
        body: "Acara baru: Ulang tahun kita 🎂 · dibuat oleh S",
        onTap: () => UI.go("calendar", { d: 12 }),
      });
    await E.wait(3500);
    S().x.followers = 1;
    S().x.badge++;
    S().x.notifs.unshift({
      who: "@d.1212",
      t: "mulai mengikuti kamu",
      time: E.now(),
      new: true,
    });
    if (!E.skip)
      UI.banner({
        app: "x",
        title: "X",
        body: "@d.1212 mulai mengikuti kamu",
        onTap: () => UI.go("x", { tab: "notif" }),
      });
    E.battery(5, true);
    await E.wait(4000);
  }

  /* =========================================================
     BABAK 6 — 01.08, Folder "na"
     ========================================================= */
  async function babak6() {
    E.chapter(6, "Folder na");
    E.time(1, 8);
    UI.capTime(1, 19);
    await dew("Satu lagi, sebelum saya masuk.");
    await dew("Buka Catatan. Ada folder terkunci.");
    await dew("Sandinya 1212. Of course it is. Angka favorit saya.");
    await dew(
      "Setahun saya menulis untuk kamu di situ. You never once looked.",
    );
    await E.waitFor("notes:list", {
      test: (d) => d === "na",
      app: "notes",
      hint: 'Catatan › folder "na" (sandi 1212)',
      go: () => UI.acts.openNa(),
      auto: () => {
        S().notes.unlocked = true;
        UI.go("notes-list", { f: "na" });
      },
    });
    E.battery(4, true);
    // pemain bebas membaca; lanjut setelah catatan 18 dibuka lalu ditutup (atau 25 detik di catatan itu)
    const lastN = S().notes.na[S().notes.na.length - 1];
    await E.waitFor("note:open", {
      test: (d) => d === lastN.n,
      every: 45000,
      hint: 'Baca semua catatannya. Yang terakhir: "happy birthday to us"',
      auto: () => {
        UI.go("note", { f: "na", i: S().notes.na.length - 1 });
      },
    });
    await E.waitFor("note:close", { timeout: 25000, auto: () => UI.back() });
    // 6.3
    stopLoop("room");
    await E.wait(3000);
    if (!E.skip) {
      SFX.play("key_insert");
      SFX.play("key_turn");
      SFX.play("door_handle", { n: 1 });
      await E.wait(900);
      SFX.play("door_rattle");
      UI.shake();
    }
    await dew("Sudah selesai. Good.");
    await dew("Kamu pasang gerendel bulan Maret. Saya tahu.");
    await dew("Saya bawa obeng, Na.");
    loop("screw", "screw", { vol: 0.3 });
    await E.wait(7000);
  }

  /* =========================================================
     BABAK 7 — 01.20, Kamar Mandi
     ========================================================= */
  async function babak7() {
    E.chapter(7, "Kamar Mandi");
    E.time(1, 20);
    UI.capTime(1, 24);
    stopLoop("screw");
    if (!E.skip) {
      SFX.play("screw_drop");
      SFX.play("bolt_outside");
      SFX.play("door_open");
      SFX.play("steps_inside", { n: 4 });
      await E.wait(1200);
      E.thought("(ke kamar mandi!)", 2500);
      await E.wait(1600);
      SFX.play("door_close", { vol: 0.5 });
      await E.wait(200);
      SFX.play("bathroom_lock");
      UI.shake();
    }
    E.battery(2, false);
    UI.dots({ green: true });
    S().flags.forceGreen = true;
    S().flags.camBusy = true;
    loop("breath", "breath", { vol: 0.16, every: 1300 });
    loop("drip", "drip", { vol: 0.16 });
    await sayG("tolong... dia di kamar..", { ticks: 1, speed: "scared" });
    await E.wait(2500);
    UI.dots({ green: false });
    S().flags.forceGreen = false;
    if (!E.skip) {
      SFX.play("steps_inside", { n: 3 });
      await E.wait(2600);
      SFX.play("knock3", { vol: 0.8, spacing: 0.8 });
      await E.wait(3000);
      SFX.play("door_handle", { n: 2, vol: 0.45 });
      await E.wait(2400);
    }
    await dew("Na. Saya tidak marah.");
    await dew(
      "Saya hanya ingin duduk di lantai kamar kamu dan makan kue itu bersama kamu. That's all.",
    );
    await sayU("dew tolong pergi, tolong", { speed: "scared", typo: true });
    await sayU("gua mohon", { speed: "scared", typo: true });
    await dew("Tidak bisa. Hari ini hari ulang tahun kita.");
    // 7.2 Sadewa masih chat, satu pesan tiap 3 detik
    const soft = { typing: 0, pre: 3000 };
    if (!UI.isOn("chat", "id", U) && !E.skip) UI.go("chat", { id: U });
    for (const l of [
      "Kamu belum makan dari siang, kan?",
      "Kopi tadi pagi juga tidak kamu habiskan. Masih di meja kantor.",
      "You always forget to take care of yourself, Na.",
      "That's what I'm for.",
      "Saya bisa dengar napas kamu dari sini. Cepat sekali.",
      "Pelan-pelan.",
      "Saya masuk ya :)",
    ]) {
      await dew(l, soft);
      if (!E.skip) SFX.vibrate(40);
    }
    // 7.3 dobrakan — HP tidak berputar. Hanya suara: dobrak, HP terlempar, membentur keramik.
    if (E.skip) return;
    stopAllLoops();
    SFX.stopAll(0.02);
    SFX.silence(true);
    await E.wait(3000);
    SFX.silence(false);
    SFX.play("door_break", { vol: 1 });
    UI.shake();
    await E.wait(620);
    SFX.play("phone_throw", { vol: 0.9 });
    await E.wait(430);
    SFX.play("phone_hit", { vol: 1 });
    await breakScreen();
    await E.wait(2200);
    await ending();
  }

  /* layar HP rusak: kaca retak seketika dari titik benturan di ujung atas (pola jaring laba-laba),
     LCD remuk di titik benturan, garis piksel mati, berkedip, lalu padam. */
  function drawCrack() {
    const svg = document.getElementById("crack");
    const W = 390,
      H = 844,
      rnd = (a, b) => a + Math.random() * (b - a);
    const ox = rnd(235, 325),
      oy = 3;
    // garis retak utama memancar dari titik benturan
    const spokes = [];
    const n = 17;
    for (let i = 0; i < n; i++) {
      let ang = Math.PI * (0.03 + (0.94 * (i + rnd(0.15, 0.85))) / n);
      let x = ox,
        y = oy;
      const pts = [[x, y, 0]];
      while (x > -20 && x < W + 20 && y < H + 20 && y > -20) {
        const st = rnd(14, 34);
        ang += rnd(-0.13, 0.13);
        x += Math.cos(ang) * st;
        y += Math.sin(ang) * st;
        pts.push([x, y, Math.hypot(x - ox, y - oy)]);
        if (pts.length > 80) break;
      }
      // sebagian retakan berhenti di tengah layar
      const maxR = Math.random() < 0.35 ? rnd(150, 420) : 9999;
      spokes.push(pts.filter((p) => p[2] <= maxR));
    }
    const at = (sp, r) => {
      for (let k = 1; k < sp.length; k++)
        if (sp[k][2] >= r) {
          const a0 = sp[k - 1],
            a1 = sp[k],
            t = (r - a0[2]) / (a1[2] - a0[2] || 1);
          return [a0[0] + (a1[0] - a0[0]) * t, a0[1] + (a1[1] - a0[1]) * t];
        }
      return null;
    };
    const P = (pts) =>
      "M" + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L");
    const radial = spokes.map((sp) => P(sp));
    // lingkaran retak yang menghubungkan garis utama (makin jauh makin jarang)
    const R = [6, 12, 20, 31, 46, 66, 92, 126, 170, 228, 300];
    const rings = [],
      shards = [];
    const cell = {};
    R.forEach((r, k) => {
      const prob = k < 3 ? 0.9 : k < 5 ? 0.55 : k < 7 ? 0.3 : 0.12;
      for (let i = 0; i < n - 1; i++) {
        if (Math.random() > prob) continue;
        const a = at(spokes[i], r * rnd(0.9, 1.1)),
          b = at(spokes[i + 1], r * rnd(0.9, 1.1));
        if (!a || !b) continue;
        const mx = (a[0] + b[0]) / 2,
          my = (a[1] + b[1]) / 2,
          dx = mx - ox,
          dy = my - oy,
          dd = Math.hypot(dx, dy) || 1,
          bow = rnd(-0.12, 0.05) * r;
        const m = [mx + (dx / dd) * bow, my + (dy / dd) * bow];
        rings.push(
          `M${a[0].toFixed(1)} ${a[1].toFixed(1)} Q${m[0].toFixed(1)} ${m[1].toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`,
        );
        cell[k + ":" + i] = [a, b];
      }
    });
    // pecahan kaca: memantulkan cahaya sedikit berbeda
    Object.keys(cell).forEach((key) => {
      const [k, i] = key.split(":").map(Number);
      const nx = cell[k + 1 + ":" + i];
      if (!nx || Math.random() < 0.35) return;
      const [a, b] = cell[key],
        [c, d] = nx;
      const light = Math.random() < 0.6;
      shards.push(
        `<path class="sh" d="M${a[0].toFixed(1)} ${a[1].toFixed(1)} L${b[0].toFixed(1)} ${b[1].toFixed(1)} L${d[0].toFixed(1)} ${d[1].toFixed(1)} L${c[0].toFixed(1)} ${c[1].toFixed(1)}Z" fill="${light ? "rgba(255,255,255," + rnd(0.08, 0.3).toFixed(2) + ")" : "rgba(0,0,0," + rnd(0.05, 0.18).toFixed(2) + ")"}"/>`,
      );
    });
    // serpihan halus di pusat benturan
    let dust = "";
    for (let i = 0; i < 46; i++) {
      const a = rnd(0, Math.PI),
        r0 = rnd(0, 16),
        r1 = r0 + rnd(3, 11);
      dust += `M${(ox + Math.cos(a) * r0).toFixed(1)} ${(oy + Math.sin(a) * r0).toFixed(1)} L${(ox + Math.cos(a + rnd(-0.4, 0.4)) * r1).toFixed(1)} ${(oy + Math.sin(a + rnd(-0.4, 0.4)) * r1).toFixed(1)} `;
    }
    const lines =
      radial.map((d) => `<path class="cr sp" d="${d}"/>`).join("") +
      rings.map((d) => `<path class="cr rg" d="${d}"/>`).join("") +
      `<path class="cr du" d="${dust}"/>`;
    svg.innerHTML = `<defs><radialGradient id="crcore" cx="${(ox / W).toFixed(3)}" cy="0" r=".09"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".5" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
      <g class="shards">${shards.join("")}</g><rect width="${W}" height="${H}" fill="url(#crcore)"/>
      <g class="cr-dark">${lines}</g><g class="cr-hi" transform="translate(.7 .8)">${lines}</g>`;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    return { ox };
  }
  async function breakScreen() {
    const scr = document.getElementById("screen"),
      view = document.getElementById("view");
    const crack = document.getElementById("crack"),
      gl = document.getElementById("glitch");
    const { ox } = drawCrack();
    crack.classList.remove("on");
    crack.removeAttribute("hidden");
    void crack.getBoundingClientRect();
    crack.classList.add("on");
    UI.shake();
    // LCD remuk di titik benturan + beberapa kolom piksel mati di sekitarnya
    const px = (ox / 390) * 100;
    const lines = Array.from(
      { length: 7 },
      (_, i) =>
        `<i style="left:${(px + (Math.random() - 0.5) * 22).toFixed(1)}%;width:${(1 + Math.random() * 2).toFixed(1)}px;background:${["#00ff6a", "#ff00e1", "#fff", "#00e5ff", "#000"][i % 5]};animation-delay:${(0.5 + i * 0.22).toFixed(2)}s"></i>`,
    ).join("");
    gl.innerHTML = `<div class="bk-blot" style="left:${px.toFixed(1)}%"></div><div class="bk-lines">${lines}</div>`;
    gl.className = "glitch broken2";
    gl.hidden = false;
    await E.wait(1400);
    gl.classList.add("worse");
    await E.wait(1100);
    // berkedip mati-nyala
    for (const t of [80, 160, 60, 240, 50, 120]) {
      scr.classList.toggle("blink");
      await E.wait(t);
    }
    scr.classList.remove("blink");
    await E.wait(400);
    // padam: lampu latar mati, retakan masih samar terlihat di kaca hitam
    scr.classList.add("dying");
    SFX.play("power_off", { vol: 0.5 });
    await E.wait(900);
    scr.classList.add("dead");
    gl.hidden = true;
    view.classList.remove("broken", "worse");
  }

  /* =========================================================
     7.4 Pesan di layar hitam
     ========================================================= */
  const FINAL = [
    "finally.",
    "it's so quiet now. kamu akhirnya berhenti lari.",
    "kamu tahu berapa lama saya menunggu ini? tiga ratus enam puluh lima hari. saya hitung semuanya, Na.",
    "besok pagi kamu tidak perlu ke kantor. tidak perlu balas pesan siapa pun.",
    "teman-teman kamu akan terus menunggu. itu tidak apa-apa. they'll get used to it.",
    "kamu juga akan terbiasa. semua orang terbiasa.",
    "now i got you.",
    "happy birthday to us.",
  ];
    async function ending() {
    try {
      localStorage.removeItem("tm_babak");
    } catch (e) {}
    // HP tetap terlihat: layar mati & retak. Pesan terakhir muncul di layar itu,
    // dari atas ke bawah, rata kanan, diketik dengan suara mesin ketik.
    const scr = document.getElementById("screen");
    let box = document.getElementById("endtype");
    if (!box) {
      box = document.createElement("div");
      box.id = "endtype";
      box.className = "endtype";
      scr.appendChild(box);
    }
    box.innerHTML = "";
    await E.wait(1500);
    const song = SFX.play("song_tonight", {
      vol: SFX.has("song_tonight") ? 0.35 : 0.2,
      fade: 3,
    });
    const songStart = Date.now();
    await E.wait(3500);
    for (let i = 0; i < FINAL.length; i++) {
      const p = document.createElement("p");
      box.appendChild(p);
      let s = "";
      for (const ch of Array.from(FINAL[i])) {
        s += ch;
        p.innerHTML = UI.esc(s) + '<span class="cur"></span>';
        if (ch !== " ")
          SFX.play("typewriter", { vol: 0.5, rate: 0.94 + Math.random() * 0.12 });
        box.scrollTop = box.scrollHeight;
        await E.wait(75 + Math.random() * 60 + (/[.,?!]/.test(ch) ? 200 : 0));
      }
      p.innerHTML = UI.esc(s);
      if (i < FINAL.length - 1) {
        // ganti baris: "kriiik... ting!"
        SFX.play("typewriter_return", { vol: 0.5 });
        await E.wait(1600);
      }
    }
    // kursor berkedip di baris terakhir sampai lagu selesai
    box.lastChild.innerHTML += '<span class="cur"></span>';
    const dur = SFX.has("song_tonight")
      ? SFX.duration("song_tonight") * 1000
      : 26000;
    const left = dur - (Date.now() - songStart);
    if (left > 0) await E.wait(left);
    song.stop(1.5);
    await E.wait(2500);
    box.classList.add("fade");
    await E.wait(2500);
    // selesai: ketuk layar HP untuk main lagi dari awal.
    scr.style.cursor = "pointer";
    scr.addEventListener(
      "click",
      () => {
        location.href = location.pathname;
      },
      { once: true },
    );
  }

  /* =========================================================
     PENJALAN CERITA
     ========================================================= */
  const ACTS = [babak1, babak2, babak3, babak4, babak5, babak6, babak7];
  window.STORY = {
    async run(from) {
      E.skipTo = from || 1;
      E.skip = E.skipTo > 1;
      if (E.skip) S().flags.noBanners = true;
      for (const act of ACTS) {
        await act();
      }
    },
    ending,
    FINAL,
    drawCrack,
    breakScreen,
  };
})();
