/* =========================================================
   UI — "sistem operasi" HP: navigasi, status bar, notifikasi,
   pop-up, telepon, keyboard, efek layar.
   ========================================================= */
(function () {
  const $ = (s, r) => (r || document).querySelector(s);
  // Emoji digambar sebagai gambar (assets/emoji/<kode>.png) supaya tampil sama di semua HP, seperti WhatsApp Web.
  const EMOJI_RE = /(?:\p{Regional_Indicator}{2})|(?:(?:\p{Emoji_Presentation}|\p{Extended_Pictographic}️)(?:\p{Emoji_Modifier}|️|⃣|‍(?:\p{Emoji_Presentation}|\p{Extended_Pictographic})️?)*)/gu;
  const emojiCode = (e) => Array.from(e).map(c => c.codePointAt(0).toString(16)).join('-');
  function emojify(html) {
    if (!html || !/[←-㊙\uD83C-\uDBFF]/.test(html)) return html;
    return html.replace(EMOJI_RE, (e) => {
      const code = emojiCode(e), alt = emojiCode(e.replace(/️/g, ''));
      return `<img class="emo" src="assets/emoji/${code}.png" alt="${e}" draggable="false" onerror="if(!this.dataset.t){this.dataset.t=1;this.src='assets/emoji/${alt}.png'}else{this.replaceWith(this.alt)}">`;
    });
  }
  const esc = (s) => emojify(ART.esc(s == null ? '' : s));
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  const UI = {
    S: null, stack: [], screens: {}, acts: {}, listeners: {},
    speed: 1, pending: null, typer: null,
    $, esc, sleep
  };

  /* ---------- event bus ---------- */
  UI.on = (e, fn) => { (UI.listeners[e] = UI.listeners[e] || []).push(fn); return () => UI.off(e, fn); };
  UI.off = (e, fn) => { UI.listeners[e] = (UI.listeners[e] || []).filter(f => f !== fn); };
  UI.emit = (e, d) => { (UI.listeners[e] || []).slice().forEach(f => { try { f(d); } catch (err) { console.error(err); } }); };

  /* ---------- skala HP ---------- */
  UI.fit = function () {
    const dev = $('#device'), ph = $('#phone');
    const vw = window.innerWidth, vh = window.innerHeight;
    const full = vw <= 520;
    dev.classList.toggle('full', full);
    let s;
    if (full) {
      // layar HP: isi seluruh layar, rasio 390 x tinggi layar
      s = vw / 390;
      ph.style.height = Math.max(640, vh / s) + 'px';
    } else {
      ph.style.height = '844px';
      s = Math.min((vh - 40) / 844, (vw - 40) / 390, 1.05);
    }
    ph.style.setProperty('--scale', `scale(${s})`);
    ph.style.transform = `scale(${s})`;
  };

  /* ---------- waktu & baterai ---------- */
  const pad = (n) => String(n).padStart(2, '0');
  UI.timeStr = (t) => { t = t || UI.S.time; return pad(t.h) + '.' + pad(t.m); };
  UI.setTime = function (h, m, dayLabel) {
    UI.S.time = { h, m };
    if (dayLabel) UI.S.dayLabel = dayLabel;
    UI.status();
    if (UI.cur && (UI.cur.name === 'lock')) UI.render(true);
  };
  UI.capTime = (h, m) => { UI.S.cap = h == null ? null : { h, m }; };
  UI.tickClock = function () {
    const t = UI.S.time, c = UI.S.cap;
    const mins = t.h * 60 + t.m, cm = c ? (c.h * 60 + c.m) : null;
    const norm = (x) => (x < 12 * 60 ? x + 24 * 60 : x); // lewat tengah malam
    if (cm != null && norm(mins) >= norm(cm)) return;
    let nm = mins + 1; if (nm >= 24 * 60) nm = 0;
    UI.S.time = { h: Math.floor(nm / 60), m: nm % 60 };
    UI.status();
  };
  UI.setBattery = function (pct, charging) {
    UI.S.battery = pct; if (charging != null) UI.S.charging = charging; UI.status();
  };
  UI.status = function () {
    const S = UI.S; if (!S) return;
    $('#sb-time').textContent = UI.timeStr();
    const b = $('#sb-batt');
    b.querySelector('.sb-batt-pct').textContent = S.battery;
    b.querySelector('.sb-batt-fill').style.width = Math.max(4, S.battery) + '%';
    b.classList.toggle('low', S.battery <= 10 && !S.charging);
    b.classList.toggle('chg', !!S.charging);
    const lt = document.querySelector('.lock-time'); if (lt) lt.textContent = UI.timeStr();
  };
  UI.dots = function (o) {
    const d = $('#sb-dots');
    if (o.green != null) d.classList.toggle('g', !!o.green);
    if (o.orange != null) d.classList.toggle('o', !!o.orange);
  };

  /* ---------- navigasi ---------- */
  // jenis transisi: push (masuk lebih dalam), pop (kembali), app (buka aplikasi dari layar utama),
  // home (kembali ke layar utama), fade (lockscreen), none
  UI.go = function (name, params, opt) {
    opt = opt || {};
    if (!UI.S.unlocked && name !== 'lock' && name !== 'pass' && name !== 'camera') {
      UI.afterUnlock = { name, params }; name = 'pass';
    }
    const fromName = UI.cur ? UI.cur.name : null;
    if (opt.root) UI.stack = [{ name: 'home' }];
    if (opt.replace) UI.stack.pop();
    UI.stack.push({ name, params: params || {} });
    let kind = opt.anim || 'push';
    if (opt.noanim) kind = 'none';
    else if (fromName === 'home' || fromName === 'lock') kind = name === 'pass' ? 'fade' : 'app';
    else if (opt.root) kind = 'app';
    UI.render(false, kind);
  };
  UI.back = function () {
    if (UI.stack.length > 1) UI.stack.pop();
    const top = UI.stack[UI.stack.length - 1];
    UI.render(false, top && top.name === 'home' ? 'home' : 'pop');
  };
  UI.home = function () {
    if (!UI.S.unlocked) return;
    if (UI.cur && UI.cur.name === 'home') return;
    UI.stack = [{ name: 'home' }]; UI.render(false, 'home');
  };
  // render(keepScroll, anim): anim = true/'none' tanpa animasi, atau nama transisi
  UI.render = function (keepScroll, anim) {
    const top = UI.stack[UI.stack.length - 1];
    const scr = UI.screens[top.name];
    if (!scr) return;
    const view = $('#view');
    view.querySelectorAll('.scr.leaving').forEach(n => n.remove());
    const old = view.firstElementChild;
    const oldBody = old && old.querySelector('.scr-body');
    const st = keepScroll && oldBody ? oldBody.scrollTop : 0;
    const prev = UI.cur;
    if (prev && prev.name !== top.name && UI.screens[prev.name] && UI.screens[prev.name].leave) UI.screens[prev.name].leave(prev.params);
    UI.cur = top;
    let kind = keepScroll ? 'none' : (anim === true || anim == null ? (anim == null ? 'fade0' : 'none') : anim);
    if (UI.reduced && kind !== 'none') kind = 'fade';
    const tmp = document.createElement('div');
    tmp.innerHTML = scr.render(top.params || {});
    const el = tmp.firstElementChild;
    if (old && kind !== 'none' && kind !== 'fade0') {
      old.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
      if (old.id) old.removeAttribute('id');
      old.classList.add('leaving', 'lv-' + kind);
      old.style.pointerEvents = 'none';
      if (kind === 'pop' || kind === 'home') view.insertBefore(el, old); else view.appendChild(el);
      el.classList.add('en-' + kind);
      const kill = () => { if (old.parentNode) old.remove(); el.classList.remove('en-' + kind); };
      setTimeout(kill, 460);
    } else {
      view.innerHTML = ''; view.appendChild(el);
      if (kind === 'none' || keepScroll) el.classList.add('noanim'); else el.classList.add('en-fade');
    }
    UI.statusTheme();
    if (scr.mount) scr.mount(el, top.params || {});
    if (keepScroll) { const nb = el.querySelector('.scr-body'); if (nb) nb.scrollTop = st; }
    UI.emit('screen', top);
    UI.emit('screen:' + top.name, top.params || {});
  };
  // status bar: teks putih di layar gelap, hitam di layar terang (mode terang)
  const DARK_SCR = { lock: 1, pass: 1, home: 1, camera: 1, pdf: 1 };
  UI.statusTheme = function () {
    const scr = $('#screen'); if (!scr || !UI.cur) return;
    const callOn = !$('#call').hidden;
    const imm = UI.cur.name === 'photo' && UI.S && UI.S.flags.pvImm;
    scr.classList.toggle('sb-light', !callOn && !DARK_SCR[UI.cur.name] && !imm);
  };
  // geser dari tepi kiri untuk kembali (layar sebelumnya terlihat di bawahnya, seperti iOS)
  UI.gestures = function () {
    const view = $('#view');
    let sx = null, sy = null, dragEl = null, peek = null, dx = 0, scale = 1, started = false;
    const W = () => view.offsetWidth || 390;
    const sc = () => { const r = $('#phone').getBoundingClientRect(); return r.width / ($('#phone').offsetWidth || 390); };
    view.addEventListener('pointerdown', (e) => {
      if (UI.callOpen || UI.stack.length < 2 || !UI.cur || ['home', 'lock', 'pass'].indexOf(UI.cur.name) >= 0) return;
      if (!$('#overlay').hidden) return;
      scale = sc();
      const r = view.getBoundingClientRect();
      if ((e.clientX - r.left) / scale > 24) return;
      sx = e.clientX; sy = e.clientY; dx = 0; started = false; dragEl = view.querySelector('.scr:not(.leaving)');
    });
    const startPeek = () => {
      const prevItem = UI.stack[UI.stack.length - 2]; const scr = prevItem && UI.screens[prevItem.name];
      if (!scr) return;
      const tmp = document.createElement('div'); tmp.innerHTML = scr.render(prevItem.params || {});
      peek = tmp.firstElementChild; peek.classList.add('noanim', 'peek');
      peek.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
      peek.style.pointerEvents = 'none'; peek.style.zIndex = 0;
      view.insertBefore(peek, dragEl);
      dragEl.style.zIndex = 2;
    };
    window.addEventListener('pointermove', (e) => {
      if (sx == null || !dragEl) return;
      dx = Math.max(0, (e.clientX - sx) / scale);
      if (!started) {
        if (Math.abs((e.clientY - sy) / scale) > 30 && dx < 12) { sx = null; return; }
        if (dx < 6) return;
        started = true; startPeek();
      }
      const w = W(), f = Math.min(1, dx / w);
      dragEl.style.transition = 'none';
      dragEl.style.transform = `translateX(${dx}px)`;
      dragEl.style.boxShadow = '-10px 0 30px rgba(0,0,0,.55)';
      if (peek) { peek.style.transition = 'none'; peek.style.transform = `translateX(${(-30 + 30 * f).toFixed(2)}%)`; peek.style.filter = `brightness(${(0.55 + 0.45 * f).toFixed(3)})`; }
    });
    window.addEventListener('pointerup', () => {
      if (sx == null || !dragEl) { sx = null; return; }
      const el = dragEl, pk = peek; sx = null; dragEl = null; peek = null;
      if (!started) return;
      const ease = 'cubic-bezier(.32,.72,0,1)';
      if (dx > W() * 0.33) {
        el.style.transition = `transform .3s ${ease}`; el.style.transform = 'translateX(100%)';
        if (pk) { pk.style.transition = `transform .3s ${ease}, filter .3s ${ease}`; pk.style.transform = 'none'; pk.style.filter = 'none'; }
        setTimeout(() => { UI.stack.pop(); UI.render(false, 'none'); }, 300);
      } else {
        el.style.transition = `transform .26s ${ease}`; el.style.transform = '';
        if (pk) { pk.style.transition = `transform .26s ${ease}, filter .26s`; pk.style.transform = 'translateX(-30%)'; pk.style.filter = 'brightness(.55)'; }
        setTimeout(() => { el.style.transition = ''; el.style.boxShadow = ''; el.style.zIndex = ''; if (pk && pk.parentNode) pk.remove(); }, 270);
      }
    });
    // garis bawah: geser ke atas
    const bar = $('#home-bar'); let by = null;
    bar.addEventListener('pointerdown', (e) => { by = e.clientY; e.stopPropagation(); });
    window.addEventListener('pointerup', (e) => {
      if (by == null) return; const d = by - e.clientY; by = null;
      if (d > 20 && !UI.callOpen && $('#overlay').hidden) {
        UI._skipBarClick = true; setTimeout(() => { UI._skipBarClick = false; }, 400);
        if (!UI.S.unlocked) { if (UI.cur && UI.cur.name !== 'pass') UI.go('pass'); } else UI.home();
      }
    });
  };
  UI.refresh = function (names) {
    if (!UI.cur) return;
    if (names && names.indexOf(UI.cur.name) < 0) return;
    if (UI.cur.name === 'chat' && UI.screens.chat.refresh) { UI.screens.chat.refresh(); return; }
    UI.render(true);
  };
  UI.isOn = (name, key, val) => UI.cur && UI.cur.name === name && (!key || (UI.cur.params || {})[key] === val);

  /* ---------- badges ---------- */
  UI.badge = function (app) {
    const S = UI.S; let n = 0;
    if (app === 'wa') n = Object.values(S.chats).reduce((a, c) => a + (c.unread || 0), 0);
    if (app === 'phone') n = S.recentsBadge;
    if (app === 'sms') n = S.smsBadge;
    if (app === 'mail') n = S.mailBadge;
    if (app === 'calendar') n = S.calBadge;
    if (app === 'x') n = S.x.badge;
    n += (S.badges[app] || 0);
    return n;
  };

  /* ---------- banner notifikasi ---------- */
  let bannerQ = [], bannerBusy = false;
  UI.banner = function (o) {
    // o: {app, title, body, time, onTap, sound, caps, vibe}
    if (UI.S.flags.noBanners) return;
    // HP terkunci: notifikasi langsung masuk tumpukan di lock screen (tanpa banner), seperti iOS
    if (!UI.S.unlocked) { UI.lockNotif(o); return; }
    bannerQ.push(o);
    if (bannerQ.length > 3) bannerQ = bannerQ.slice(-3);
    if (!bannerBusy) nextBanner();
  };
  function nextBanner() {
    const o = bannerQ.shift();
    if (!o) { bannerBusy = false; return; }
    bannerBusy = true;
    const wrap = $('#banner-wrap');
    const el = document.createElement('button');
    el.className = 'banner' + (o.caps ? ' caps' : '');
    el.innerHTML = `<span class="ic ${APPS.icClass(o.app)}">${APPS.icSvg(o.app, 'banner')}</span><span class="m"><span class="t"><span>${esc(o.title)}</span><small>${esc(o.time || 'sekarang')}</small></span><span class="b">${esc(o.body)}</span></span>`;
    el.onclick = (e) => { e.stopPropagation(); hide(); if (o.onTap) o.onTap(); };
    wrap.innerHTML = ''; wrap.appendChild(el);
    let gone = false;
    function hide() { if (gone) return; gone = true; el.classList.add('out'); setTimeout(() => { el.remove(); nextBanner(); }, 280); }
    setTimeout(hide, bannerQ.length ? 1700 : 3400);
  }
  UI.lockNotif = function (o) {
    UI.S.lockNotifs = UI.S.lockNotifs || [];
    UI.S.lockNotifs.unshift({ app: o.app, title: o.title, body: o.body, time: o.time || 'sekarang', go: o.go, isNew: true });
    UI._lkScroll = null;
    if (UI.cur && UI.cur.name === 'lock') UI.render(true);
  };

  /* ---------- hint (petunjuk aksi) ---------- */
  let hintTimer = null;
  UI.hint = function (text, onTap, ms) {
    const h = $('#hint');
    h.textContent = text; h.hidden = false;
    h.classList.toggle('up', !!(UI.cur && UI.cur.name === 'home'));
    h.onclick = (e) => { e.stopPropagation(); UI.hideHint(); if (onTap) onTap(); };
    clearTimeout(hintTimer);
    if (ms !== 0) hintTimer = setTimeout(UI.hideHint, ms || 6000);
  };
  UI.hideHint = () => { $('#hint').hidden = true; };
  let thoughtTimer = null;
  UI.thought = function (text, ms) {
    const t = $('#thought'); t.textContent = text; t.hidden = false;
    clearTimeout(thoughtTimer); thoughtTimer = setTimeout(() => { t.hidden = true; }, ms || 4200);
  };

  /* ---------- alert (pop-up gaya iOS) ---------- */
  UI.alert = function (o) {
    return new Promise((resolve) => {
      const ov = $('#overlay');
      ov.innerHTML = `<div class="alert"><div class="alert-t">${esc(o.title)}</div>${o.body ? `<div class="alert-b">${esc(o.body)}</div>` : ''}<div class="alert-btns">${o.buttons.map((b, i) => `<button data-i="${i}" class="${b.style || ''}">${esc(b.label)}</button>`).join('')}</div></div>`;
      ov.hidden = false;
      ov.querySelectorAll('button').forEach(btn => btn.onclick = (e) => {
        e.stopPropagation();
        ov.hidden = true; ov.innerHTML = '';
        resolve(o.buttons[+btn.dataset.i].value);
      });
      UI._alertResolve = (v) => { ov.hidden = true; ov.innerHTML = ''; resolve(v); };
    });
  };

  /* ---------- efek ---------- */
  UI.flash = function () { const f = $('#flash'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); };
  UI.shake = function () { const p = $('#phone'); p.classList.remove('shake'); void p.offsetWidth; p.classList.add('shake'); setTimeout(() => p.classList.remove('shake'), 800); };
  UI.dark = function (on) { $('#dim').style.opacity = on ? '.72' : '0'; $('#room').classList.toggle('off', !!on); };
  UI.flicker = async function (pattern) {
    // pattern: array ms bergantian [mati, nyala, mati, ...]
    let off = true;
    for (const ms of pattern) { UI.dark(off); off = !off; await sleep(ms); }
    UI.dark(false);
  };

  /* ---------- tombol screenshot ---------- */
  UI.shotButton = function (show, label) {
    const b = $('#shot-btn'); b.hidden = !show;
    b.onclick = (e) => {
      e.stopPropagation(); b.hidden = true; UI.flash(); SFX.play('shutter');
      UI.S.photos.recent.push({ id: 'ss' + Date.now(), art: 'chatShot', cap: 'Sabtu, 12 Des · ' + UI.timeStr() + ' · Tangkapan layar' + (label ? ' (' + label + ')' : '') });
      UI.emit('screenshot');
    };
  };

  /* ---------- telepon ---------- */
  const PHONE_SVG = '<svg viewBox="0 0 24 24" fill="#fff"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>';
  const CI = {
    mute: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M4 4l16 16"/></svg>',
    pad: '<svg viewBox="0 0 24 24" fill="#fff">' + [6, 12, 18].map(y => [6, 12, 18].map(x => `<circle cx="${x}" cy="${y}" r="1.9"/>`).join('')).join('') + '</svg>',
    spk: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
    add: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    cam: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"><rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path d="m15.5 10.5 6-3.5v10l-6-3.5z"/></svg>',
    ppl: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/></svg>'
  };
  UI.callScreen = {
    el: () => $('#call'),
    incoming(o) {
      // o: {name, sub, avatar, ring(ms), noDecline}
      return new Promise((resolve) => {
        const c = $('#call');
        const dec = o.noDecline ? '' : `<div class="cb-wrap"><button class="cb red" data-v="decline" aria-label="Tolak"><span class="down">${PHONE_SVG}</span></button>Tolak</div>`;
        c.className = 'call incoming';
        c.innerHTML = `<div class="call-top"><div class="call-st small">${esc(o.sub || 'Panggilan suara WhatsApp')}</div><div class="call-nm">${esc(o.name)}</div></div>
          <div class="call-mid"><div class="av big">${o.avatar || ART.unknownAvatar()}</div></div>
          <div class="call-btns ${o.noDecline ? 'one' : ''}">${dec}<div class="cb-wrap"><button class="cb green" data-v="accept" aria-label="Terima">${PHONE_SVG}</button>Terima</div></div>`;
        c.hidden = false;
        const ring = SFX.play('ringtone'); SFX.vibrate([400, 300, 400, 300, 400]);
        const vib = setInterval(() => SFX.play('vibrate', { dur: 0.6, vol: 0.25 }), 1400);
        let done = false;
        const fin = (v) => { if (done) return; done = true; clearInterval(vib); ring.stop(0.05); clearTimeout(to); if (v !== 'accept') { c.hidden = true; c.className = 'call'; } resolve(v); };
        c.querySelectorAll('button').forEach(b => b.onclick = (e) => { e.stopPropagation(); fin(b.dataset.v); });
        const to = setTimeout(() => fin('timeout'), (o.ring || 12000) / UI.speed);
        UI._callResolve = fin;
      });
    },
    active(o) {
      // o: {name, avatar, group:[{id,name,avatar}], canHang}
      const c = $('#call');
      c.className = 'call active' + (o.group ? ' grp' : '');
      const top = o.group
        ? `<div class="call-top"><div class="call-nm mid">${esc(o.name)}</div><div class="call-st" id="call-timer">00.00</div></div><div class="call-group">${o.group.map(g => `<div class="gp" data-g="${esc(g.id)}"><div class="av">${g.avatar}</div><span>${esc(g.name)}</span></div>`).join('')}</div>`
        : `<div class="call-top"><div class="av small">${o.avatar || ART.unknownAvatar()}</div><div class="call-nm mid">${esc(o.name)}</div><div class="call-st" id="call-timer">00.00</div></div>`;
      const grid = o.group ? '' : `<div class="call-grid">${[['mute', 'bisukan'], ['pad', 'papan'], ['spk', 'speaker'], ['add', 'tambah'], ['cam', 'FaceTime'], ['ppl', 'kontak']].map(x => `<div><span>${CI[x[0]]}</span>${x[1]}</div>`).join('')}</div>`;
      c.innerHTML = top + `<div class="call-mid"><div class="call-sub" id="call-sub"></div></div>` + grid +
        `<div class="call-btns one"><div class="cb-wrap"><button class="cb red" id="call-hang" aria-label="Akhiri"><span class="down">${PHONE_SVG}</span></button>Akhiri</div></div>`;
      c.hidden = false;
      let s = 0; const tm = setInterval(() => { s++; const t = $('#call-timer'); if (t) t.textContent = pad(Math.floor(s / 60)) + '.' + pad(s % 60); }, 1000);
      UI._callTimer = tm;
      return new Promise((resolve) => {
        $('#call-hang').onclick = (e) => { e.stopPropagation(); if (o.canHang === false) { UI.thought('(tangannya gemetar. ga bisa.)', 1800); return; } resolve('hang'); };
        UI._activeResolve = resolve;
      });
    },
    sub(text, note) { const s = $('#call-sub'); if (!s) return; s.classList.toggle('on', !!(text || note)); s.innerHTML = (text ? `<p>${esc(text)}</p>` : '') + (note ? `<em>${esc(note)}</em>` : ''); },
    talk(id) { document.querySelectorAll('.call-group .gp').forEach(g => g.classList.toggle('talk', g.dataset.g === id)); },
    setStatus(t) { const s = $('#call-timer'); if (s) { clearInterval(UI._callTimer); s.textContent = t; } },
    end() { clearInterval(UI._callTimer); const c = $('#call'); c.hidden = true; c.innerHTML = ''; c.className = 'call'; SFX.play('call_end'); UI._activeResolve = null; }
  };

  /* ---------- subtitle suara (di luar HP) ---------- */
  let subT = null;
  UI.subtitle = function (text, ms) {
    const s = $('#subtitle');
    if (!text) { s.hidden = true; return; }
    s.innerHTML = text; s.hidden = false; clearTimeout(subT);
    subT = setTimeout(() => { s.hidden = true; }, ms || 3500);
  };

  /* ---------- kartu adegan (benda di kamar, kartu tulisan tangan) ---------- */
  UI.scene = function (o) {
    // o: {svg, text, hand, button}
    return new Promise((resolve) => {
      const ov = $('#overlay');
      ov.innerHTML = `<div class="scene">${o.svg ? `<div class="scene-img">${o.svg}</div>` : ''}${o.text ? `<div class="scene-t ${o.hand ? 'hand' : ''}">${esc(o.text)}</div>` : ''}<button class="scene-b">${esc(o.button || 'Lanjut')}</button></div>`;
      ov.hidden = false;
      ov.querySelector('.scene-b').onclick = (e) => { e.stopPropagation(); ov.hidden = true; ov.innerHTML = ''; resolve(); };
      UI._sceneResolve = () => { ov.hidden = true; ov.innerHTML = ''; resolve(); };
    });
  };

  /* ---------- foto / video pengganti (lihat assets/media.js) ---------- */
  UI.media = (key) => { const m = window.MEDIA || {}; const v = m[key]; return v && typeof v === 'string' ? v : null; };
  UI.isVideo = (src) => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(src || '');
  // o.view = pemutar foto (pakai kontrol video + suara), o.thumb = kisi kecil
  UI.photo = function (key, fallback, o) {
    o = o || {};
    const src = UI.media(key);
    if (!src) return fallback || '';
    if (UI.isVideo(src)) {
      if (o.live) return `<video class="mfile" src="${esc(src)}" autoplay muted loop playsinline preload="auto"></video>`;
      if (o.view) return `<video class="mfile vid" src="${esc(src)}" controls autoplay playsinline preload="auto"></video>`;
      return `<span class="mwrap"><video class="mfile" src="${esc(src)}#t=0.5" muted playsinline preload="metadata"></video><span class="playic">▶</span></span>`;
    }
    return `<img class="mfile" src="${esc(src)}" alt="" draggable="false">`;
  };
  UI.photoURL = (key, fallbackURI) => { const src = UI.media(key); return src && !UI.isVideo(src) ? src : fallbackURI; };

  UI.emojify = emojify;
  window.UI = UI;
})();
