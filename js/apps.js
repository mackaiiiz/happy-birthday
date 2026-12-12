/* =========================================================
   APPS — semua layar aplikasi di HP Nakula.
   ========================================================= */
(function () {
  const esc = UI.esc;
  const S = () => UI.S;

  /* ---------- ikon generik ---------- */
  const IC = {
    wa: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3zm4.6 12.4c-.2.6-1.2 1.1-1.7 1.2-.4 0-.9.1-2.9-.7-2.4-1-4-3.5-4.1-3.6-.1-.2-1-1.3-1-2.5s.6-1.8.9-2.1c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.1.1.3 0 .5l-.3.4-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.8.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>',
    sms: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.6 3.4 6.1L4.6 21l4.3-2.3c1 .2 2 .3 3.1.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm2 .4V7l7 5 7-5v-.6z"/></svg>',
    photos: '<svg viewBox="0 0 24 24"><g transform="translate(12 12)">' + ['#ff9f0a', '#ffd60a', '#30d158', '#64d2ff', '#0a84ff', '#bf5af2', '#ff375f', '#ff453a'].map((c, i) => `<ellipse rx="3.2" ry="6" cy="-5" fill="${c}" opacity=".85" transform="rotate(${i * 45})"/>`).join('') + '</g></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="#333"><path d="M9 4h6l1.5 2H20a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3.5z"/><circle cx="12" cy="12.5" r="4" fill="#d8d8dc"/><circle cx="12" cy="12.5" r="2.6" fill="#333"/></svg>',
    notes: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="5" fill="#ffcc00"/><g stroke="#c7c7cc" stroke-width="1"><path d="M5 12h14M5 15.5h14M5 19h10"/></g></svg>',
    maps: '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7z" fill="#ff375f"/><circle cx="12" cy="9" r="2.6" fill="#fff"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="#e5e5ea"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm8.4 5.1-1.6-.9a7 7 0 0 0 0-1.4l1.6-.9a.6.6 0 0 0 .2-.8l-1.5-2.6a.6.6 0 0 0-.8-.2l-1.6.9a7 7 0 0 0-1.2-.7V5.2a.6.6 0 0 0-.6-.6h-3a.6.6 0 0 0-.6.6V7a7 7 0 0 0-1.2.7l-1.6-.9a.6.6 0 0 0-.8.2L4.6 9.6a.6.6 0 0 0 .2.8l1.6.9a7 7 0 0 0 0 1.4l-1.6.9a.6.6 0 0 0-.2.8l1.5 2.6c.2.3.5.4.8.2l1.6-.9c.4.3.8.5 1.2.7v1.8c0 .3.3.6.6.6h3c.3 0 .6-.3.6-.6V17c.4-.2.8-.4 1.2-.7l1.6.9c.3.2.6.1.8-.2l1.5-2.6a.6.6 0 0 0-.2-.8z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/></svg>',
    gojek: '<svg viewBox="0 0 24 24" fill="#fff"><circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M9 7h4l3 6h-3l-1 3H8l2-4-2-2z"/><circle cx="12" cy="4.5" r="1.8"/></svg>',
    calendar: ''
  };
  const APP_META = {
    wa: { name: 'WhatsApp', cls: 'ic-wa', go: 'wa' },
    phone: { name: 'Telepon', cls: 'ic-phone', go: 'phone' },
    sms: { name: 'Pesan', cls: 'ic-sms', go: 'sms' },
    mail: { name: 'Mail', cls: 'ic-mail', go: 'mail' },
    photos: { name: 'Foto', cls: 'ic-photos', go: 'photos' },
    camera: { name: 'Kamera', cls: 'ic-camera', go: 'camera' },
    notes: { name: 'Catatan', cls: 'ic-notes', go: 'notes' },
    calendar: { name: 'Kalender', cls: 'ic-cal', go: 'calendar' },
    maps: { name: 'Peta', cls: 'ic-maps', go: 'maps' },
    settings: { name: 'Pengaturan', cls: 'ic-settings', go: 'settings' },
    x: { name: 'X', cls: 'ic-x', go: 'x' },
    gojek: { name: 'Gojek', cls: 'ic-gojek', go: 'gojek' }
  };
  function calIcon() {
    const mid = S().flags.midnight;
    return `<b>${mid ? 'SABTU' : 'JUMAT'}</b><span>${mid ? 12 : 11}</span>`;
  }
  /* ikon aplikasi gaya iOS (dari template lens-phone › icons.js): [latar, SVG] */
  const TPL = (() => {
    const g = (s, full) => `<svg viewBox="${full ? '0 0 24 24' : '-3 -3 30 30'}" width="100%" height="100%" fill="#fff" aria-hidden="true">${s}</svg>`;
    const grad = (a, b) => `linear-gradient(180deg,${a},${b})`;
    const phone = 'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z';
    const petals = ['#ff9f0a', '#ffd60a', '#30d158', '#64d2ff', '#0a84ff', '#bf5af2', '#ff375f', '#ff453a'].map((c, i) => `<ellipse cx="12" cy="7" rx="3" ry="4.6" fill="${c}" style="mix-blend-mode:multiply" transform="rotate(${i * 45} 12 12)"/>`).join('');
    return {
      phone: [grad('#67e07b', '#1fb83a'), g(`<path d="${phone}"/>`)],
      sms: [grad('#67e07b', '#1fb83a'), g('<ellipse cx="12" cy="11" rx="10" ry="8"/><path d="M5 16l-2.5 5 6-3z"/>')],
      mail: [grad('#5ac8fa', '#0a6cf0'), g('<path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>')],
      wa: [grad('#5be584', '#0aa150'), g(`<path d="M12 2.5a9.5 9.5 0 0 0-8.1 14.4L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5z" fill="none" stroke="#fff" stroke-width="1.8"/><g transform="translate(7 6.8) scale(.42)"><path d="${phone}"/></g>`)],
      photos: ['#fff', g(petals, true)],
      notes: ['#fff', g('<rect width="24" height="7" fill="#ffd60a"/><path d="M3 11.5h18M3 15.5h18M3 19.5h18" fill="none" stroke="#d1d1d6" stroke-width=".5"/>', true)],
      camera: [grad('#a1a1a6', '#5e5e63'), g('<path d="M8 6.5L9.5 4h5L16 6.5z"/><rect x="2" y="6" width="20" height="14" rx="3"/><circle cx="12" cy="13" r="4.5" fill="#5e5e63"/><circle cx="12" cy="13" r="3" fill="#fff"/><circle cx="12" cy="13" r="1.6" fill="#3a3a3c"/>', true)],
      maps: ['#e9f5e1', g('<path d="M-2 18L26 8" stroke="#ffd86b" stroke-width="3.5"/><path d="M9 26L15-2" stroke="#fff" stroke-width="2.5"/><path d="M-2 6l10 4" stroke="#7ec8ff" stroke-width="3"/><circle cx="15" cy="10.5" r="3.8" fill="#ff3b30"/><circle cx="15" cy="10.5" r="1.4"/>', true)],
      settings: [grad('#a7a7ad', '#6b6b72'), g('<circle cx="12" cy="12" r="8.8" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3.5 2.4"/><circle cx="12" cy="12" r="7.2"/><circle cx="12" cy="12" r="3.2" fill="#76767c"/>')],
      gojek: [grad('#1fcf3b', '#00a51e'), g('<circle cx="12" cy="12" r="7.6" fill="none" stroke="#fff" stroke-width="2.6"/><circle cx="12" cy="12" r="2.6"/>')],
      calendar: () => { const mid = S().flags.midnight; return ['#fff', g(`<text x="12" y="6.6" font-size="4" fill="#ff3b30" text-anchor="middle" font-family="-apple-system,sans-serif">${mid ? 'SAB' : 'JUM'}</text><text x="12" y="19.8" font-size="13.5" font-weight="300" fill="#111" text-anchor="middle" font-family="-apple-system,sans-serif">${mid ? 12 : 11}</text>`, true)]; }
    };
  })();
  function tplIcon(a) {
    if (a === 'x') return '<img class="ic-img" src="assets/img/ikon-x.png" alt="" draggable="false">';
    let t = TPL[a]; if (typeof t === 'function') t = t();
    if (!t) return IC[a] || IC.wa;
    return `<span class="ici" style="background:${t[0]}">${t[1]}</span>`;
  }
  const APPS = {
    icClass: (a) => (APP_META[a] || APP_META.wa).cls,
    icSvg: (a) => tplIcon(a),
    meta: APP_META
  };
  window.APPS = APPS;

  /* ---------- helper ---------- */
  const nav = (title, opt) => {
    opt = opt || {};
    return `<div class="nav"><div class="nav-row">${opt.back === false ? '<span></span>' : `<button class="nav-back" data-act="back">${esc(opt.backLabel || 'Kembali')}</button>`}<span class="nav-title">${opt.big ? '' : esc(title)}</span>${opt.right ? opt.right : '<span class="nav-act"></span>'}</div>${opt.big ? `<div class="nav-big">${esc(title)}</div>` : ''}${opt.extra || ''}</div>`;
  };
  const row = (o) => `<button class="row ${o.cls || ''}" ${o.go ? `data-go="${o.go}" data-p='${JSON.stringify(o.p || {})}'` : ''} ${o.act ? `data-act="${o.act}" data-arg="${esc(o.arg || '')}"` : ''}>${o.ic ? `<span class="row-ic" style="background:${o.icbg || '#3a3a3c'}">${o.ic}</span>` : ''}<span class="row-main"><div class="row-t">${esc(o.t)}</div>${o.s ? `<div class="row-s">${esc(o.s)}</div>` : ''}</span>${o.v != null ? `<span class="row-v">${esc(o.v)}</span>` : ''}${o.toggle != null ? `<span class="toggle ${o.toggle ? 'on' : ''} ${o.locked ? 'locked' : ''}"></span>` : ''}${o.badge ? `<span class="badge">${o.badge}</span>` : ''}</button>`;
  const artSvg = (name, arg) => (ART[name] ? ART[name](arg) : '');
  // setiap foto punya kunci; isi kuncinya di assets/media.js untuk mengganti gambarnya
  const photoKey = (p) => p.key || ('foto-' + (p.id || p.art));
    // p.img = hasil jepretan kamera (gambar dari video + siluet), dipakai lebih dulu daripada media.js
  const photoSvg = (p, o) => p.img ? `<img class="mfile" src="${p.img}" alt="" draggable="false">` : UI.photo(photoKey(p), p.svg || artSvg(p.art, p.arg), o);
  APPS.photoKey = photoKey;

  function avatarFor(chat) {
    if (!chat) return ART.unknownAvatar();
    const key = chat.unknownAv ? 'avatar-unknown' : 'avatar-' + (chat.id === 'unknown' ? 'sadewa' : chat.id);
    return UI.photo(key, avatarSvg(chat));
  }
  function avatarSvg(chat) {
    if (chat.kind === 'group' && chat.id === 'grup') return ART.groupAvatar();
    if (chat.kind === 'group') return ART.avatar('TM', '#7c3aed', '📣');
    if (chat.unknownAv) return ART.unknownAvatar();
    const p = DATA.PEOPLE[chat.id];
    return ART.avatar(chat.name.replace(/[^A-Za-z ]/g, '').trim() || '?', p ? p.color : '#3b4a54');
  }
  APPS.avatarFor = avatarFor;
  function personName(from) {
    if (from.indexOf('x:') === 0) return from.slice(2);
    return (DATA.PEOPLE[from] || {}).name || from;
  }
  function personColor(from) {
    const p = DATA.PEOPLE[from];
    if (p && p.nameColor) return p.nameColor;
    const cols = ['#ffd279', '#a5b337', '#e26ab6', '#53bdeb', '#ff7b8a'];
    let h = 0; for (const c of from) h = (h + c.charCodeAt(0)) % cols.length; return cols[h];
  }

  /* =========================================================
     LOCKSCREEN & PASSCODE
     ========================================================= */
  /* ---------- LOCK SCREEN gaya iOS 17 ----------
     Notifikasi menumpuk di bawah (tumpukan). Ketuk tumpukan → daftar terbuka dan bisa digulir.
     Notifikasi dari aplikasi yang sama dikelompokkan; ketuk kelompok untuk membukanya. */
  const LK = {
    lock: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M7 10V7.5a5 5 0 0 1 10 0V10h.5A1.5 1.5 0 0 1 19 11.5v8a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5v-8A1.5 1.5 0 0 1 6.5 10zm2 0h6V7.5a3 3 0 0 0-6 0z"/></svg>',
    torch: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 2h8a1 1 0 0 1 1 1v3.2c0 .5-.2 1-.5 1.4L15 9.6V21a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V9.6L7.5 7.6C7.2 7.2 7 6.7 7 6.2V3a1 1 0 0 1 1-1zm1 2v1h6V4zm3 8a1 1 0 0 0-1 1v2a1 1 0 0 0 2 0v-2a1 1 0 0 0-1-1z"/></svg>',
    cam: '<svg viewBox="0 0 24 24" width="23" height="23" fill="currentColor"><path d="M9.2 4h5.6c.6 0 1.1.3 1.4.8L17.3 6.5H19a3 3 0 0 1 3 3V17a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V9.5a3 3 0 0 1 3-3h1.7l1.1-1.7c.3-.5.8-.8 1.4-.8zM12 9a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4z"/></svg>'
  };
  const lockDay = (d) => String(d || '').replace(',', '');
  function lkCard(o, extra) {
    return `<div class="lk-card${o.isNew ? ' new' : ''}"><span class="ic ${APPS.icClass(o.app)}">${APPS.icSvg(o.app)}</span><span class="lk-m"><span class="lk-t"><span class="lk-ti">${esc(o.title)}</span><small>${esc(o.time)}</small></span><span class="lk-b">${esc(o.body)}</span>${extra || ''}</span></div>`;
  }
  // tumpukan: kartu paling baru di depan, maksimal dua lapisan di belakangnya
  function lkStack(list, act, arg, more) {
    const layers = Math.min(2, list.length - 1);
    const moreTxt = more && list.length > 1 ? `<span class="lk-more">${list.length - 1} notifikasi lainnya</span>` : '';
    return `<button class="lk-stack l${layers}" data-act="${act}" data-arg="${esc(arg || '')}">${lkCard(list[0], moreTxt)}${layers > 0 ? '<i class="lk-layer a"></i>' : ''}${layers > 1 ? '<i class="lk-layer b"></i>' : ''}</button>`;
  }
  function lkGroups(ns) {
    const g = [], idx = {};
    ns.forEach(n => { if (idx[n.app] == null) { idx[n.app] = g.length; g.push({ app: n.app, items: [] }); } g[idx[n.app]].items.push(n); });
    return g;
  }
  UI.screens.lock = {
    render() {
      const s = S(); const ns = s.lockNotifs || [];
      const mode = s.lockView || 'stack';
      let list = '';
      if (ns.length === 1) list = `<button class="lk-one" data-act="lockOpen">${lkCard(ns[0])}</button>`;
      else if (ns.length && mode === 'stack') list = lkStack(ns, 'lkExpand', '', false);
      else if (ns.length) {
        list = lkGroups(ns).map(gr => {
          if (gr.items.length === 1) return `<button class="lk-one" data-act="lockOpen">${lkCard(gr.items[0])}</button>`;
          if (s.lockOpenApp === gr.app) {
            const nm = (APPS.meta[gr.app] || {}).name || '';
            return `<div class="lk-grp open"><div class="lk-gh"><span>${esc(nm)}</span><span class="lk-ghb"><button class="lk-pill" data-act="lkCollapse">Tampilkan Lebih Sedikit</button><button class="lk-pill x" data-act="lkCollapse" aria-label="Tutup">✕</button></span></div>${gr.items.map(n => `<button class="lk-one" data-act="lockOpen">${lkCard(n)}</button>`).join('')}</div>`;
          }
          return lkStack(gr.items, 'lkGroup', gr.app, true);
        }).join('') + `<button class="lk-less" data-act="lkStackAll">Tampilkan lebih sedikit</button>`;
      }
      return `<div class="scr lock"><div class="lock-wall" style="background-image:url('${UI.photoURL('wallpaper', ART.toURI(ART.wallpaper()))}')"></div>
        <div class="lk-top"><span class="lk-lock">${LK.lock}</span><div class="lock-date">${esc(lockDay(s.dayLabel))}</div><div class="lock-time">${UI.timeStr()}</div></div>
        <div class="lk-area m-${mode}" id="lk-area"><div class="lk-list">${list}</div></div>
        <div class="lk-bottom"><button class="lk-round ${s.flags.torch ? 'on' : ''}" data-act="lkTorch" aria-label="Senter">${LK.torch}</button><span class="lk-swipe">Geser ke atas untuk membuka</span><button class="lk-round" data-act="lkCam" aria-label="Kamera">${LK.cam}</button></div></div>`;
    },
    mount(el) {
      const area = el.querySelector('#lk-area');
      if (area) {
        area.scrollTop = UI._lkScroll == null ? area.scrollHeight : UI._lkScroll;
        area.addEventListener('scroll', () => { UI._lkScroll = area.scrollTop; });
      }
      (S().lockNotifs || []).forEach(n => { n.isNew = false; });
      // geser ke atas (di luar daftar notifikasi) untuk membuka
      let y0 = null;
      el.addEventListener('pointerdown', e => { y0 = e.target.closest('#lk-area') ? null : e.clientY; });
      el.addEventListener('pointerup', e => { if (y0 != null && y0 - e.clientY > 60) UI.go('pass', {}, { replace: false }); y0 = null; });
    }
  };
  UI.acts.lkExpand = () => { S().lockView = 'list'; S().lockOpenApp = null; UI._lkScroll = null; UI.render(true); };
  UI.acts.lkStackAll = () => { S().lockView = 'stack'; S().lockOpenApp = null; UI._lkScroll = null; UI.render(true); };
  UI.acts.lkGroup = (d) => { S().lockOpenApp = d.arg; UI.render(true); };
  UI.acts.lkCollapse = () => { S().lockOpenApp = null; UI.render(true); };
  UI.acts.lkTorch = () => { S().flags.torch = !S().flags.torch; SFX.play('key', { vol: 0.1 }); UI.render(true); };
  UI.acts.lkCam = () => UI.go('camera', { front: false });
  UI.acts.toPass = () => UI.go('pass');
  UI.acts.lockOpen = () => UI.go('pass');

  let passBuf = '';
  UI.screens.pass = {
    render() {
      const hint = S().failPass >= 3 ? 'Petunjuk: tanggal dan bulan ulang tahunmu (DDMM).' : '';
      return `<div class="scr pass"><div class="lock-wall" style="background-image:url('${UI.photoURL('wallpaper', ART.toURI(ART.wallpaper()))}');filter:blur(18px) brightness(.35)"></div><div class="pass-wrap"><div class="pass-title">Masukkan Kode Sandi</div><div class="pass-dots" id="pdots">${[0, 1, 2, 3].map(i => `<i class="${i < passBuf.length ? 'on' : ''}"></i>`).join('')}</div>
        <div class="pad">${[['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ']].map(k => `<button data-act="passKey" data-arg="${k[0]}">${k[0]}<small>${k[1]}</small></button>`).join('')}<span class="blank"></span><button data-act="passKey" data-arg="0">0</button><span class="blank"></span></div>
        <div class="pass-hint">${esc(hint)}</div></div><button class="pass-cancel" data-act="passCancel">${passBuf.length ? 'Hapus' : 'Batal'}</button></div>`;
    },
    mount() { passBuf = ''; }
  };
  UI.acts.passKey = (d) => {
    if (passBuf.length >= 4) return;
    passBuf += d.arg; SFX.play('key', { vol: 0.08 });
    const dots = document.querySelectorAll('#pdots i'); dots.forEach((i, k) => i.classList.toggle('on', k < passBuf.length));
    const c = document.querySelector('.pass-cancel'); if (c) c.textContent = 'Hapus';
    if (passBuf.length === 4) {
      setTimeout(() => {
        if (passBuf === '1212') {
          SFX.play('unlock'); S().unlocked = true; S().lockNotifs = [];
          const nxt = UI.afterUnlock; UI.afterUnlock = null;
          UI.stack = [{ name: 'home' }];
          if (nxt && nxt.name !== 'pass') UI.stack.push(nxt);
          UI.render(false, 'unlock'); UI.emit('unlocked');
        } else {
          SFX.play('lock_error'); S().failPass++;
          const pd = document.getElementById('pdots'); pd.classList.add('err');
          setTimeout(() => { passBuf = ''; UI.render(true); }, 450);
        }
      }, 120);
    }
  };
  UI.acts.passCancel = () => { if (passBuf.length) { passBuf = passBuf.slice(0, -1); UI.screens.pass._keep = true; const dots = document.querySelectorAll('#pdots i'); dots.forEach((i, k) => i.classList.toggle('on', k < passBuf.length)); if (!passBuf.length) document.querySelector('.pass-cancel').textContent = 'Batal'; } else { UI.stack = [{ name: 'lock' }]; UI.render(false, 'fade'); } };

  /* =========================================================
     HOME
     ========================================================= */
  const GRID = ['wa', 'calendar', 'photos', 'notes', 'maps', 'x', 'gojek', 'settings'];
  const DOCK = ['phone', 'sms', 'mail', 'camera'];
  function appIcon(a, dock) {
    const m = APP_META[a]; const b = UI.badge(a);
    const pulse = S().appPulse === a ? 'pulse' : '';
    return `<button class="app ${pulse}" data-act="openApp" data-arg="${a}">${b ? `<span class="badge">${b}</span>` : ''}<span class="app-ic ${m.cls}">${APPS.icSvg(a)}</span><span class="app-n">${esc(m.name)}</span></button>`;
  }
  UI.screens.home = {
    render() {
      return `<div class="scr home" style="background-image:url('${UI.photoURL('wallpaper', ART.toURI(ART.wallpaper()))}')"><div class="home-grid">${GRID.map(a => appIcon(a)).join('')}</div><div class="dock">${DOCK.filter(a => a !== 'camera' || true).map(a => appIcon(a, true)).join('')}</div></div>`;
    }
  };
  UI.acts.openApp = (d) => {
    const a = d.arg; const m = APP_META[a];
    if (S().appPulse === a) S().appPulse = null;
    S().badges[a] = 0;
    UI.go(m.go);
    UI.emit('app:' + a);
  };

  /* =========================================================
     WHATSAPP
     ========================================================= */
  function lastMsg(c) { for (let i = c.messages.length - 1; i >= 0; i--) { const x = c.messages[i]; if (x.type !== 'day') return x; } return null; }
  function preview(c) {
    if (S().typing && S().typing[c.id]) return { t: c.kind === 'group' ? S().typing[c.id] + ' sedang mengetik…' : 'mengetik…', typing: true };
    const l = lastMsg(c); if (!l) return { t: '' };
    let t = l.type === 'call' ? '📞 ' + l.text : l.type === 'photo' ? '📷 Foto' : l.type === 'loc' ? '📍 Lokasi' : l.type === 'deleted' ? '🚫 Pesan ini telah dihapus' : l.type === 'sys' ? l.text : l.text;
    if (c.kind === 'group' && l.from && l.from !== 'me' && l.type !== 'sys') t = personName(l.from) + ': ' + t;
    if (l.from === 'me' && l.type === 'text') t = '✓✓ ' + t;
    return { t, time: l.time };
  }
  UI.screens.wa = {
    render() {
      const s = S();
      const ids = s.order.filter(id => s.chats[id] && !s.chats[id].hidden);
      const pinned = ids.filter(id => s.chats[id].pinned);
      const rest = ids.filter(id => !s.chats[id].pinned).sort((a, b) => (s.chats[b].act || 0) - (s.chats[a].act || 0));
      const list = pinned.concat(rest).map(id => {
        const c = s.chats[id], p = preview(c);
        return `<button class="chatrow" data-go="chat" data-p='{"id":"${id}"}'><span class="av">${avatarFor(c)}</span><span class="main"><span class="top"><span class="nm">${esc(c.name)}</span><span class="tm ${c.unread ? 'unread' : ''}">${esc(p.time || '')}</span></span><span class="bot"><span class="pv ${p.typing ? 'typing' : ''}">${esc(p.t)}</span>${c.unread ? `<span class="badge ub">${c.unread}</span>` : (c.pinned ? '<span class="pin">📌</span>' : '')}</span></span></button>`;
      }).join('');
      return `<div class="scr wa">${nav('Chat', { back: false, big: true, right: `<button class="nav-act" data-go="wa-settings" data-p="{}" style="color:#008069">⚙︎</button>`, extra: '<div class="wa-search">🔍  Tanya Meta AI atau Cari</div><div class="wa-tabs"><span class="on">Semua</span><span>Belum dibaca</span><span>Favorit</span><span>Grup</span></div>' })}
        <div class="scr-body"><button class="wa-arch" data-go="wa-blocked" data-p="{}">🗄️ <span style="flex:1;text-align:left">Diarsipkan · Kontak diblokir</span><span style="color:#25d366;font-size:13px"></span></button>${list}</div></div>`;
    }
  };

  const TICK1 = '<svg viewBox="0 0 16 11" width="15" height="11"><path d="M11.1 1.3 5.2 7.9 2.7 5.4 1.6 6.5l3.7 3.6 7-7.7z" fill="currentColor"/></svg>';
  const TICK2 = '<svg viewBox="0 0 18 11" width="17" height="11"><path d="M12.6 1.3 6.7 7.9 4.2 5.4 3.1 6.5l3.7 3.6 7-7.7zM16.1 1.3l-5.9 6.6-.7-.7-1.1 1.2 1.9 1.7 7-7.7z" fill="currentColor"/></svg>';
  function ticks(m) {
    if (m.from !== 'me' || m.type === 'deleted' || m.type === 'sys') return '';
    const t = m.ticks == null ? 3 : m.ticks;
    if (t <= 0) return '<span class="ticks">🕓</span>';
    return `<span class="ticks ${t >= 3 ? 'read' : ''}">${t === 1 ? TICK1 : TICK2}</span>`;
  }
  function memberAvatar(from) {
    const p = DATA.PEOPLE[from] || {};
    return UI.photo('avatar-' + from, ART.avatar(personName(from), p.color || '#8696a0'));
  }
  function bubbles(chat, msgs, opt) {
    opt = opt || {};
    const group = chat.kind === 'group';
    let html = '', prevFrom = null;
    const brk = (x) => !x || x.type === 'day' || x.type === 'sys';
    msgs.forEach((m, i) => {
      if (m.type === 'day') { html += `<div class="day"><span>${esc(m.text)}</span></div>`; prevFrom = null; return; }
      if (m.type === 'sys') { html += `<div class="sysmsg"><span>${esc(m.text)}</span></div>`; prevFrom = null; return; }
      const out = m.from === 'me';
      const first = prevFrom !== m.from;
      const nx = msgs[i + 1];
      const last = brk(nx) || nx.from !== m.from;
      const showName = group && !out && first;
      const cls = ['b', out ? 'out' : 'in', first ? 'tail' : '', m.type === 'deleted' ? 'del' : '', m.caps ? 'caps' : '', m.type === 'photo' ? 'ph' : '', m.type === 'loc' ? 'loc' + (m.state === 'fail' ? ' fail' : '') : ''].join(' ');
      let inner;
      if (m.type === 'deleted') inner = '<span class="delic">⊘</span> ' + (out ? 'Kamu menghapus pesan ini' : 'Pesan ini telah dihapus');
      else if (m.type === 'photo') inner = `<div class="phimg">${UI.photo('chat-' + m.photo, artSvg(ART[m.photo] ? m.photo : ({ car: 'carDeparture', rest: 'restArea' }[m.photo] || 'restArea')))}</div>${m.text ? `<div class="phcap">${esc(m.text)}</div>` : ''}`;
      else if (m.type === 'call') inner = `<span class="callb"><span class="callic"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg></span><span class="callm"><span class="ct">${esc(m.text)}</span><span class="cs">${esc(m.dur || '')}</span></span></span>`;
      else if (m.type === 'loc') inner = `<div class="map">${m.state === 'pending' ? '<span class="spin"></span>' : ''}</div><div class="lt">${m.state === 'fail' ? '⚠️ Gagal membagikan lokasi' : '📍 Lokasi Terkini · memuat…'}</div>`;
      else inner = esc(m.text);
      const name = showName ? `<div class="from" style="color:${personColor(m.from)}">${esc(personName(m.from))}</div>` : '';
      const av = group && !out ? `<span class="mav">${first ? memberAvatar(m.from) : ''}</span>` : '';
      html += `<div class="mrow ${out ? 'out' : 'in'} ${first ? 'first' : ''} ${last ? 'last' : ''} ${m.isNew ? 'new' : ''}">${av}<div class="${cls}">${name}<span class="btxt">${inner}</span><span class="meta">${esc(m.time || '')}${ticks(m)}</span></div></div>`;
      m.isNew = false;
      prevFrom = m.from;
    });
    const typer = S().typing && S().typing[chat.id];
    if (typer && !opt.ro) html += `<div class="mrow in first ${group ? '' : ''}">${group ? '<span class="mav"></span>' : ''}<div class="typing-b"><i></i><i></i><i></i></div></div>`;
    return html;
  }
  APPS.bubbles = bubbles;

  function chatStatus(c) {
    const s = S();
    if (s.typing && s.typing[c.id]) return { t: c.kind === 'group' ? s.typing[c.id] + ' sedang mengetik…' : 'sedang mengetik…', typing: true };
    return { t: c.status || '' };
  }
  UI.screens.chat = {
    render(p) {
      const s = S();
      if (p.blocked) {
        const b = s.blockedHist.find(x => x.id === p.blocked);
        const c = { id: b.id, kind: 'dm', name: b.name, unknownAv: true };
        return `<div class="scr chat"><div class="chat-head"><button class="back" data-act="back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4 7 12l8 8"/></svg></button><span class="av">${ART.unknownAvatar()}</span><span class="who"><div class="nm">${esc(b.name)}</div><div class="st">Diblokir</div></span></div><div class="msgs" id="msgs">${bubbles(c, b.messages, { ro: true })}</div><div class="chat-ro">Kamu memblokir kontak ini.</div></div>`;
      }
      const c = s.chats[p.id]; if (!c) return '<div class="scr"></div>';
      const st = chatStatus(c);
      return `<div class="scr chat"><div class="chat-head"><button class="back" data-act="back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4 7 12l8 8"/></svg></button><span class="av">${avatarFor(c)}</span><button class="who" data-go="cinfo" data-p='{"id":"${c.id}"}'><div class="nm">${esc(c.name)}</div><div class="st ${st.typing ? 'typing' : ''}" id="chat-st">${esc(st.t)}</div></button><span class="icons"><span class="hic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path d="m15.5 10.5 6-3.5v10l-6-3.5z"/></svg></span><span class="hic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg></span></span></div>
        <div class="msgs" id="msgs">${bubbles(c, c.messages)}</div>
        <div id="composer-wrap">${composerHtml(c)}</div></div>`;
    },
    mount(el, p) {
      const s = S();
      if (!p.blocked && s.chats[p.id]) { s.chats[p.id].unread = 0; s.chats[p.id].messages.forEach(m => { if (m.unread) m.unread = false; }); }
      const ms = el.querySelector('#msgs'); ms.style.scrollBehavior = 'auto'; ms.scrollTop = ms.scrollHeight; ms.style.scrollBehavior = '';
      ms.addEventListener('scroll', () => { if (ms.scrollTop < 80) UI.emit('chat:top', p); });
      UI.emit('chat:open', p);
    },
    refresh() {
      const p = UI.cur.params; const s = S();
      if (p.blocked) return;
      const c = s.chats[p.id]; if (!c) return;
      c.unread = 0;
      const ms = document.getElementById('msgs'); if (!ms) return;
      const prevTop = ms.scrollTop;
      ms.style.scrollBehavior = 'auto';
      ms.innerHTML = bubbles(c, c.messages);
      ms.scrollTop = prevTop;
      ms.style.scrollBehavior = '';
      requestAnimationFrame(() => ms.scrollTo({ top: ms.scrollHeight, behavior: 'smooth' }));
      const st = document.getElementById('chat-st'); if (st) { const x = chatStatus(c); st.textContent = x.t; st.classList.toggle('typing', !!x.typing); }
      const nm = document.querySelector('.chat-head .nm'); if (nm) nm.innerHTML = esc(c.name);
      const cw = document.getElementById('composer-wrap');
      if (cw && !(UI.pending && UI.pending.state === 'typing')) cw.innerHTML = composerHtml(c);
    },
    leave(p) { if (UI.pending && UI.pending.state === 'typing' && UI.pending.chat === p.id) UI.pending.abort = true; }
  };
  const ICO = {
    emo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c.9 1.3 2.1 2 3.5 2s2.6-.7 3.5-2"/><circle cx="9" cy="10" r=".9" fill="currentColor"/><circle cx="15" cy="10" r=".9" fill="currentColor"/></svg>',
    clip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M16.5 7.5 9 15a2.1 2.1 0 0 1-3-3l7.8-7.8a3.6 3.6 0 0 1 5.1 5.1l-8.4 8.4a5.1 5.1 0 0 1-7.2-7.2L11 3"/></svg>',
    cam: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 8h3l1.6-2.2h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.4"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="#fff"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M12 17v3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="#fff"><path d="M4 20.5v-6.3l9-2.2-9-2.2V3.5l17 8.5z"/></svg>'
  };
  APPS.ICO = ICO;
  function composerHtml(c) {
    const pd = UI.pending && UI.pending.chat === c.id ? UI.pending : null;
    if (c.readonly) return `<div class="chat-ro">${esc(c.readonly)}</div>`;
    let box;
    if (pd && pd.state === 'typed') box = `<button class="cbox" id="cbox">${esc(pd.text)}</button>`;
    else if (pd) box = `<button class="cbox ready" id="cbox" data-act="compose"><span class="ph">Ketuk untuk membalas</span></button>`;
    else box = `<button class="cbox ${S().flags.inputLocked ? 'locked' : ''}" id="cbox" data-act="composeIdle"><span class="ph">Pesan</span></button>`;
    return `<div class="composer" id="composer"><div class="cpill ${pd ? 'act' : ''}"><span class="ci">${ICO.emo}</span>${box}<span class="ci">${ICO.clip}</span><span class="ci">${ICO.cam}</span></div><button class="sendb ${pd && pd.state === 'typed' ? 'on' : ''}" id="sendb" data-act="send"><span class="i-mic">${ICO.mic}</span><span class="i-send">${ICO.send}</span></button></div>`;
  }
  APPS.composerHtml = composerHtml;
  UI.acts.compose = () => { if (UI.pending && UI.pending.state === 'wait') ENGINE.startTyping(); };
  UI.acts.composeIdle = () => { if (!UI.pending) UI.thought(S().flags.idleThought || '(belum ada yang perlu dibalas)', 2200); };
  UI.acts.send = () => { if (UI.pending && UI.pending.state === 'typed') ENGINE.commit(); };

  /* keyboard palsu */
  APPS.keyboard = function (show) {
    const comp = document.getElementById('composer'); if (!comp) return;
    let kb = document.getElementById('kbd');
    if (show) {
      if (kb) return;
      const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
      kb = document.createElement('div'); kb.className = 'kbd'; kb.id = 'kbd';
      kb.innerHTML = rows.map((r, i) => `<div class="kr">${i === 2 ? '<span class="kk w">⇧</span>' : ''}${r.split('').map(ch => `<span class="kk" data-k="${ch}">${ch}</span>`).join('')}${i === 2 ? '<span class="kk w">⌫</span>' : ''}</div>`).join('') + `<div class="kr"><span class="kk w">123</span><span class="kk w">🙂</span><span class="kk sp" data-k=" ">spasi</span><span class="kk w send-k" data-act="send">kirim</span></div>`;
      comp.after(kb); comp.classList.add('kb');
      const ms = document.getElementById('msgs'); if (ms) ms.scrollTop = ms.scrollHeight;
    } else if (kb) { kb.classList.add('out'); comp.classList.remove('kb'); setTimeout(() => kb.remove(), 200); }
  };
  APPS.keyHit = function (ch) {
    const kb = document.getElementById('kbd'); if (!kb) return;
    const c = (ch || '').toLowerCase();
    const k = ch === '\b' ? kb.querySelector('.kr:nth-child(3) .kk:last-child') : Array.from(kb.querySelectorAll('[data-k]')).find(x => x.dataset.k === c);
    if (!k) return; k.classList.add('hit'); setTimeout(() => k.classList.remove('hit'), 90);
  };
  APPS.setBox = function (text, caret) {
    const b = document.getElementById('cbox'); if (!b) return;
    b.classList.remove('ready');
    b.innerHTML = esc(text) + (caret ? '<span class="caret"></span>' : '');
    b.scrollTop = b.scrollHeight;
  };
  APPS.setSend = function (on) { const b = document.getElementById('sendb'); if (b) b.classList.toggle('on', !!on); };

  /* info kontak (dari header chat) */
  UI.screens.cinfo = {
    render(p) {
      const c = S().chats[p.id];
      if (!c) return '<div class="scr"></div>';
      if (c.kind === 'group') {
        return `<div class="scr cinfo">${nav('Info grup')}<div class="scr-body"><div class="big"><div class="av">${avatarFor(c)}</div><div class="nm">${esc(c.name)}</div><div class="nb">Grup · 4 anggota</div></div><div class="list">${['Kamu', 'Bima', 'Juna', 'Yudis (admin)'].map(n => row({ t: n, cls: 'noicon' })).join('')}</div><div class="list-f">Dibuat oleh Yudis, 14 Februari 2021.</div></div></div>`;
      }
      const blocked = c.blocked;
      return `<div class="scr cinfo">${nav('Info kontak')}<div class="scr-body"><div class="big"><div class="av">${avatarFor(c)}</div><div class="nm">${esc(c.name)}</div><div class="nb">${esc(c.number || '')}</div></div>
        <div class="list">${row({ t: 'Pesan berbintang', v: 'Tidak ada', cls: 'noicon chev' })}${row({ t: 'Notifikasi', cls: 'noicon chev' })}${row({ t: 'Enkripsi', s: 'Pesan dan panggilan terenkripsi secara end-to-end.', cls: 'noicon' })}</div>
        <div class="list">${row({ t: blocked ? 'Buka Blokir ' + c.name : 'Blokir ' + c.name, cls: 'noicon red', act: 'blockChat', arg: c.id })}${row({ t: 'Laporkan ' + c.name, cls: 'noicon red' })}</div></div></div>`;
    }
  };
  UI.acts.blockChat = async (d) => {
    const v = await UI.alert({ title: 'Blokir kontak ini?', body: 'Kontak ini tidak akan bisa mengirim pesan atau menelepon kamu.', buttons: [{ label: 'Tidak', value: false }, { label: 'Ya', value: true, style: 'danger' }] });
    if (v) UI.emit('block', d.arg);
  };

  UI.screens['wa-settings'] = {
    render() {
      return `<div class="scr wa">${nav('Pengaturan')}<div class="scr-body"><div class="list">${row({ t: 'Nakula', s: 'Available', ic: 'N', icbg: '#5e5ce6' })}</div>
      <div class="list">${row({ t: 'Akun', ic: '🔑', icbg: '#636366', cls: 'chev' })}${row({ t: 'Privasi', ic: '🔒', icbg: '#0a84ff', cls: 'chev', go: 'wa-privacy' })}${row({ t: 'Perangkat tertaut', ic: '💻', icbg: '#00a884', cls: 'chev', go: 'wa-linked' })}${row({ t: 'Chat', ic: '💬', icbg: '#30d158', cls: 'chev' })}${row({ t: 'Notifikasi', ic: '🔔', icbg: '#ff453a', cls: 'chev' })}</div></div></div>`;
    }
  };
  UI.screens['wa-privacy'] = {
    render() {
      return `<div class="scr wa">${nav('Privasi')}<div class="scr-body"><div class="list">${row({ t: 'Terakhir dilihat & online', v: 'Semua orang', cls: 'noicon chev' })}${row({ t: 'Foto profil', v: 'Kontak saya', cls: 'noicon chev' })}${row({ t: 'Info', v: 'Semua orang', cls: 'noicon chev' })}${row({ t: 'Laporan dibaca', toggle: true, cls: 'noicon' })}</div>
      <div class="list">${row({ t: 'Lokasi terkini', v: 'Tidak ada', cls: 'noicon chev' })}${row({ t: 'Kontak diblokir', v: String(S().blockedList.length), cls: 'noicon chev', go: 'wa-blocked' })}</div></div></div>`;
    }
  };
  UI.screens['wa-blocked'] = {
    render() {
      const s = S();
      const items = s.blockedList.map(id => {
        const b = s.blockedHist.find(x => x.id === id);
        if (b) return row({ t: b.name, s: 'Ketuk untuk melihat riwayat chat', cls: 'noicon chev', go: 'chat', p: { blocked: id } });
        const c = s.chats[id]; return c ? row({ t: c.name, s: 'Diblokir', cls: 'noicon' }) : '';
      }).join('');
      return `<div class="scr wa">${nav('Diblokir')}<div class="scr-body"><div class="list">${items || '<div class="empty">Tidak ada</div>'}</div><div class="list-f">Kontak yang diblokir tidak akan bisa menelepon atau mengirim pesan ke kamu.</div></div></div>`;
    },
    mount() { UI.emit('wa:blocked'); }
  };
  UI.screens['wa-linked'] = {
    render() {
      const s = S();
      return `<div class="scr wa">${nav('Perangkat tertaut')}<div class="scr-body"><div style="text-align:center;padding:20px 30px;color:#667781;font-size:14px">💻<br>Gunakan WhatsApp di web, desktop, dan perangkat lain.</div>
        <div class="list-h">Status perangkat</div><div class="list">${s.linked.length ? s.linked.map((d, i) => `<div class="row noicon"><span class="row-main"><div class="row-t">${esc(d.name)}</div><div class="row-s">${esc(d.seen)} · ${esc(d.since)}</div></span><button class="pill" style="color:#ff453a" data-act="unlink" data-arg="${i}">Keluar</button></div>`).join('') : '<div class="empty" style="padding:24px">Tidak ada perangkat tertaut.</div>'}</div>
        <div class="list-f">Ketuk perangkat untuk keluar.</div></div></div>`;
    },
    mount() { UI.emit('wa:linked'); }
  };
  UI.acts.unlink = async (d) => {
    const v = await UI.alert({ title: 'Keluar dari perangkat ini?', buttons: [{ label: 'Batal', value: false }, { label: 'Keluar', value: true, style: 'danger' }] });
    if (!v) return;
    S().linked.splice(+d.arg, 1); UI.render(true); UI.emit('wa:unlinked');
  };

  /* =========================================================
     TELEPON & KONTAK
     ========================================================= */
  UI.screens.phone = {
    render(p) {
      const s = S(); const tab = p.tab || 'recents';
      let body = '';
      if (tab === 'recents') {
        body = `<div class="list">${s.recents.map(r => `<button class="row noicon" data-act="callOut" data-arg="${esc(r.name)}"><span class="row-main"><div class="row-t" style="${r.kind === 'missed' ? 'color:#ff453a' : ''}">${esc(r.name)}${r.n > 1 ? ' (' + r.n + ')' : ''}</div><div class="row-s">${r.kind === 'missed' ? 'tak terjawab' : r.kind === 'in' ? 'panggilan masuk' : r.kind === 'group' ? 'Panggilan grup, ' + r.who : 'panggilan keluar'}</div></span><span class="row-v">${esc(r.time)}</span></button>`).join('')}</div>`;
      } else if (tab === 'contacts') {
        let last = '';
        body = `<div class="contact-list">${s.contacts.slice().sort((a, b) => a.name.localeCompare(b.name)).map(c => { const L = c.name[0].toUpperCase(); const h = L !== last ? `<div class="list-h" style="margin:14px 16px 4px">${L}</div>` : ''; last = L; return h + `<div class="list" style="margin:0 16px">${row({ t: c.name, cls: 'noicon', go: 'contact', p: { id: c.id } })}</div>`; }).join('')}</div>`;
      } else if (tab === 'fav') {
        body = `<div class="list">${s.contacts.filter(c => c.fav).map(c => row({ t: c.name, s: 'seluler', cls: 'noicon', act: 'callOut', arg: c.name })).join('')}</div>`;
      } else {
        body = `<div style="text-align:center;padding-top:40px"><div style="font-size:30px;min-height:40px" id="dial"></div><div class="pad" style="margin:20px auto;justify-content:center">${'123456789*0#'.split('').map(k => `<button data-act="dialKey" data-arg="${k}">${k}</button>`).join('')}</div><button class="dial-call" data-act="dialCall" aria-label="Panggil"><svg viewBox="0 0 24 24" fill="#fff"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg></button></div>`;
      }
      const tabs = [['fav', '★ Favorit'], ['recents', '🕘 Terbaru'], ['contacts', '👤 Kontak'], ['pad', '⌨︎ Papan']];
      return `<div class="scr">${nav(tab === 'recents' ? 'Terbaru' : tab === 'contacts' ? 'Kontak' : tab === 'fav' ? 'Favorit' : 'Papan Tombol', { back: false, big: true })}<div class="scr-body">${body}</div>
        <div style="display:flex;justify-content:space-around;padding:8px 0 30px;border-top:.5px solid var(--sep);background:rgba(249,249,249,.94);flex:none">${tabs.map(t => `<button data-go="phone" data-p='{"tab":"${t[0]}"}' data-replace="1" style="font-size:12px;color:${t[0] === tab ? '#007aff' : '#8e8e93'}">${t[1]}${t[0] === 'recents' && s.recentsBadge ? ` <span class="badge">${s.recentsBadge}</span>` : ''}</button>`).join('')}</div></div>`;
    },
    mount(el, p) { if ((p.tab || 'recents') === 'recents') S().recentsBadge = 0; if (p.tab === 'contacts') UI.emit('phone:contacts'); }
  };
  UI.acts.dialCall = () => {
    const e = document.getElementById('dial'); const n = e ? e.textContent.trim() : '';
    if (!n) return;
    const sos = /^(110|112|119|113)$/.test(n);
    ENGINE.callOut(sos ? n + ' (darurat)' : n, sos ? 'Panggilan darurat gagal · tidak ada layanan' : null);
    if (sos) UI.emit('sos', n);
  };
  UI.acts.dialKey = (d) => { const e = document.getElementById('dial'); if (e && e.textContent.length < 14) e.textContent += d.arg; SFX.play('key', { vol: 0.06 }); };
  UI.screens.contact = {
    render(p) {
      const c = S().contacts.find(x => x.id === p.id);
      return `<div class="scr cinfo">${nav('Kontak', { backLabel: 'Kontak' })}<div class="scr-body"><div class="big"><div class="av">${UI.photo('avatar-' + c.id, ART.avatar(c.name.replace(/[^A-Za-z ]/g, ''), (DATA.PEOPLE[c.id] || {}).color || '#48484a'))}</div><div class="nm">${esc(c.name)}</div></div>
        <div style="display:flex;gap:8px;margin:0 16px">${[['💬', 'pesan', 'msgContact'], ['✆', 'telepon', 'callOut'], ['📹', 'video', ''], ['✉︎', 'mail', '']].map(b => `<button data-act="${b[2]}" data-arg="${esc(b[2] === 'callOut' ? c.name : c.id)}" style="flex:1;background:var(--cell);border-radius:10px;padding:10px 0;color:#0a84ff;font-size:12px"><div style="font-size:20px">${b[0]}</div>${b[1]}</button>`).join('')}</div>
        <div class="list">${row({ t: 'seluler', s: c.num, cls: 'noicon' })}</div>${c.note ? `<div class="list">${row({ t: 'Catatan', s: c.note, cls: 'noicon' })}</div>` : ''}${c.id === 'sadewa' ? `<div class="list">${row({ t: 'Chat terakhir', s: '12 Des 2025 · "Terima kasih untuk malam ini, Nakula. I won\'t forget it."', cls: 'noicon chev', act: 'msgContact', arg: 'sadewa' })}</div>` : ''}</div></div>`;
    },
    mount(el, p) { UI.emit('contact:' + p.id); }
  };
  UI.acts.msgContact = (d) => {
    const c = S().contacts.find(x => x.id === d.arg);
    const chatId = c && c.chat ? c.chat : null;
    if (chatId && S().chats[chatId]) { S().chats[chatId].hidden = false; UI.go('chat', { id: chatId }); }
    else UI.thought('(belum pernah chat sama dia)', 2000);
  };
  UI.acts.callOut = (d) => ENGINE.callOut(d.arg);

  /* =========================================================
     PESAN (SMS)
     ========================================================= */
  UI.screens.sms = {
    render() {
      return `<div class="scr">${nav('Pesan', { back: false, big: true })}<div class="scr-body">${S().sms.map(t => `<button class="mail-row ${t.unread ? 'unread' : ''}" data-go="sms-thread" data-p='{"id":"${t.id}"}'><div class="top"><span class="fr">${esc(t.name)}</span><span class="tm">${esc(t.time)} ›</span></div><div class="pv">${esc(t.msgs[t.msgs.length - 1].text)}</div></button>`).join('')}</div></div>`;
    },
    mount() { S().smsBadge = 0; }
  };
  UI.screens['sms-thread'] = {
    render(p) {
      const t = S().sms.find(x => x.id === p.id);
      return `<div class="scr sms-th">${nav(t.name)}<div class="msgs imsgs">${t.msgs.map(m => `<div class="day ios"><span>${esc(m.time)}</span></div><div class="mrow in first last"><div class="b in imsg tail"><span class="btxt">${esc(m.text)}</span></div></div>`).join('')}</div><div class="chat-ro">Tidak dapat membalas pesan ini.</div></div>`;
    },
    mount(el, p) { const t = S().sms.find(x => x.id === p.id); t.unread = false; const ms = el.querySelector('.msgs'); ms.scrollTop = ms.scrollHeight; UI.emit('sms:open', p.id); }
  };

  /* =========================================================
     MAIL + LAMPIRAN + PDF
     ========================================================= */
  UI.screens.mail = {
    render() {
      return `<div class="scr">${nav('Kotak Masuk', { back: false, big: true })}<div class="scr-body">${S().mails.map(m => `<button class="mail-row ${m.unread ? 'unread' : ''}" data-go="mail-view" data-p='{"id":"${m.id}"}'><div class="top"><span class="fr">${esc(m.from)}</span><span class="tm">${esc(m.time)} ›</span></div><div class="sj">${m.attach ? '📎 ' : ''}${esc(m.subject)}</div><div class="pv">${esc(m.body.slice(0, 120))}</div></button>`).join('')}</div></div>`;
    }
  };
  UI.screens['mail-view'] = {
    render(p) {
      const m = S().mails.find(x => x.id === p.id);
      const att = m.attach ? `<div style="margin-top:20px">
        <button class="attach" data-go="mail-photos" data-p='{"id":"${m.id}"}'><span class="ai ph">${[1, 2, 3, 5].map(n => `<span style="display:block;overflow:hidden">${UI.photo('lampiran-' + n, artSvg('sleeping'), { thumb: true })}</span>`).join('')}</span><span><div class="an">214 foto dan tangkapan layar</div><div class="as">Ketuk untuk melihat · 1,2 GB</div></span></button>
        <button class="attach" data-go="pdf" data-p='{"id":"${m.id}"}'><span class="ai">PDF</span><span><div class="an">Laporan_Internal_Nakula_RAHASIA.pdf</div><div class="as">9 halaman · 4,8 MB · PDF</div></span></button></div>` : '';
      return `<div class="scr">${nav('', { backLabel: 'Kotak Masuk' })}<div class="scr-body"><div class="mail-view"><div class="mail-from"><span class="av">${UI.photo(m.attach ? 'avatar-sadewa' : 'avatar-mail-' + m.id, ART.avatar(m.from, m.attach ? '#475569' : '#0a84ff'))}</span><span><div class="f1">${esc(m.from)}</div><div class="f2">${esc(m.addr)} · ${esc(m.time)}</div></span></div><h2>${esc(m.subject)}</h2><div class="mail-body">${esc(m.body)}</div>${att}</div></div></div>`;
    },
    mount(el, p) {
      const m = S().mails.find(x => x.id === p.id);
      if (m.unread) { m.unread = false; S().mailBadge = Math.max(0, S().mailBadge - 1); }
      UI.emit('mail:open', p.id);
      const body = el.querySelector('.scr-body');
      body.addEventListener('scroll', () => { if (body.scrollTop + body.clientHeight > body.scrollHeight - 80) UI.emit('mail:end', p.id); });
    }
  };
  // 214 lampiran: contoh yang bisa dibuka + sisanya tertumpuk
  function evidence() {
    // lampiran email Sadewa. Gambar diatur di assets/media.js › lampiran-1 … lampiran-16. priv = selalu diburamkan.
    const list = [
      { art: 'faceFront', arg: 'smile', cap: 'Jumat, 12 Des 2025 · 21.02 · kamera depan' },
      { art: 'desk', cap: 'Rabu, 14 Jan 2026 · 13.10 · meja kerja' },
      { art: 'sleeping', cap: 'Sabtu, 20 Des 2025 · 00.44 · kamera depan' },
      { art: 'privateBlur', arg: 0, cap: 'Sabtu, 17 Okt 2026 · 23.58 · kamar mandi', priv: true },
      { art: 'sleeping', cap: 'Sabtu, 14 Feb 2026 · 01.31 · kamera depan' },
      { art: 'desk', cap: 'Senin, 22 Jun 2026 · 23.05 · karaoke kantor' },
      { art: 'privateBlur', arg: 1, cap: 'Selasa, 12 Mei 2026 · 02.14 · kamar Nakula, lampu mati', priv: true },
      { art: 'hallwayWindow', cap: 'Jumat, 11 Des 2026 · 23.59 · dari lorong' },
      { art: 'sleeping', cap: 'Rabu, 5 Agu 2026 · 02.00 · kamera depan' },
      { art: 'privateBlur', arg: 2, cap: 'Rabu, 4 Nov 2026 · 03.14 · kamar Nakula', priv: true },
      { art: 'faceFront', arg: 'dark', cap: 'Kamis, 19 Mar 2026 · 22.41 · kamar mandi kantor' },
      { art: 'sleeping', cap: 'Minggu, 22 Feb 2026 · 01.12 · kamera depan' },
      { art: 'sleeping', cap: 'Jumat, 3 Apr 2026 · 23.20 · kamera depan' },
      { art: 'sleeping', cap: 'Minggu, 22 Nov 2026 · 04.40 · kamera depan' },
      { art: 'desk', cap: 'Jumat, 4 Des 2026 · 13.20 · kamar Nakula (kosong)' },
      { art: 'desk', cap: 'Sabtu, 28 Nov 2026 · 19.40 · dari seberang jalan' }
    ];
    return list.map((e, i) => Object.assign({ key: 'lampiran-' + (i + 1) }, e));
  }
  // kisi foto: foto PRIBADI dan foto yang sudah muncul sebelumnya diburamkan (tanpa tulisan)
  function gridCells(arr, src) {
    const seen = new Set();
    return arr.map((ph, i) => {
      const m = UI.media(photoKey(ph)); const dup = m && seen.has(m); if (m) seen.add(m);
      return `<button class="${ph.priv || dup ? 'blur' : ''}" data-go="photo" data-p='{"src":"${src}","i":${i}}'>${photoSvg(ph, { thumb: true })}</button>`;
    }).join('');
  }
  // kotak pengisi (tidak bisa dibuka) + kotak "+N": selalu foto yang diburamkan
  function fillerCells(prefix, n, more) {
    let h = '';
    for (let i = 1; i <= n; i++) h += `<button class="blur" data-act="evMore">${UI.photo(prefix + i, artSvg(['sleeping', 'desk', 'faceFront', 'travel'][i % 4], 'dark'), { thumb: true })}</button>`;
    return h + `<button class="more blur" data-act="evMore">${UI.photo(prefix + n, '', { thumb: true })}<span>+${more}</span></button>`;
  }
  APPS.evidence = evidence;
  UI.screens['mail-photos'] = {
    render(p) {
      const ev = evidence();
      return `<div class="scr">${nav('214 lampiran')}<div class="scr-body"><div class="pgrid">${gridCells(ev, 'ev')}${fillerCells('lampiran-isi-', 11, 187)}</div><div class="list-f" style="margin:12px 16px">Diambil dari kamera depan, perangkat tertaut, dan iCloud. Desember 2025 sampai hari ini.</div></div></div>`;
    },
    mount() { UI.emit('mail:photos'); }
  };
  UI.acts.evMore = () => UI.thought('(ada ratusan lagi. semuanya aku.)', 2600);

  /* Laporan PDF (lampiran email Sadewa). Format laporan kasus biasa: Times New Roman, rata kiri-kanan,
     judul bagian bernomor, nomor halaman di bawah. Setiap P(html) = satu halaman. */
  function pdfPages() {
    const pages = [];
    const P = (h) => pages.push(h);
    const id = (rows) => `<table class="lp-id">${rows.map(r => `<tr><td>${r[0]}</td><td>:</td><td>${r[1]}</td></tr>`).join('')}</table>`;
    // 1 — sampul
    P(`<div class="lp-kop"><div class="n">PT ARUNIKA KREASI NUSANTARA</div><div class="a">Gedung XXX Lt. 3–5, Jl. XXXXXX XXXXX No. 88, Bandung 40111<br>Telp. (022) 420-12XX · www.arunika.co.id</div></div>
      <div class="lp-cover"><div class="t">LAPORAN HASIL PEMERIKSAAN INTERNAL</div>
      <div class="s">Dugaan Penyalahgunaan Dana Kampanye<br>"Akhir Tahun Bersama"</div>
      <div class="no">Nomor: 017/PI-MKT/XII/2026</div>
      <div class="by">Disusun oleh:<br>Tim Pemeriksa Internal</div>
      <div class="dt">Bandung, Desember 2026</div>
      <div class="cl">Dokumen ini bersifat rahasia dan hanya diperuntukkan bagi pihak yang tercantum.</div></div>`);
    // 2 — jenis kasus, identitas, dasar
    P(`<h4>1. Jenis Kasus</h4>
      <p>Dugaan penggelembungan nilai tagihan (<i>mark-up</i>) vendor dan penerimaan imbalan pribadi dalam pelaksanaan kampanye "Akhir Tahun Bersama" periode Juli sampai Oktober 2026.</p>
      <h4>2. Identitas Terlapor</h4>
      ${id([['Nama', 'Nakula Nalendra'], ['Jabatan', 'Senior Marketing Executive'], ['Divisi', 'Marketing'], ['Atasan langsung', 'Tara Bisma Dwipangga (Marketing Lead)'], ['Masa kerja', '4 tahun 2 bulan']])}
      <h4>3. Dasar Pemeriksaan</h4>
      <ol><li>Temuan selisih anggaran oleh Divisi Finance dalam rekonsiliasi tanggal 13 Oktober 2026.</li>
      <li>Laporan tertulis yang diterima Divisi HR pada tanggal yang sama.</li>
      <li>Surat klarifikasi Divisi Finance kepada Terlapor tanggal 9 November 2026 yang belum dijawab secara memadai.</li></ol>
      <h4>4. Ruang Lingkup</h4>
      <p>Pemeriksaan mencakup dokumen anggaran, kontrak dan tagihan vendor, surel kantor, catatan akses sistem, riwayat perubahan berkas pada penyimpanan bersama, mutasi rekening, serta keterangan dari lingkungan kerja Terlapor.</p>`);
    // 3–4 — kronologi
    P(`<h4>5. Kronologi</h4>
      <p>Pada tanggal 6 Juli 2026 Direksi menyetujui pelaksanaan kampanye "Akhir Tahun Bersama" dengan pagu anggaran sebesar Rp300.000.000 (tiga ratus juta rupiah). Terlapor ditunjuk sebagai penanggung jawab tunggal kampanye berdasarkan Memo Direksi No. 044/DIR/VII/2026. Pada tanggal 23 Juli 2026 perusahaan menandatangani kontrak dengan PT Pixelmatra Kreatif selaku vendor produksi, dengan pembayaran dibagi dalam tiga termin.</p>
      <p>Pada akhir Agustus 2026 Terlapor diketahui berkomunikasi dengan perwakilan vendor di luar saluran resmi perusahaan. Isi komunikasi tersebut berkaitan dengan penyesuaian nilai tagihan termin pertama (Lampiran C). Pada malam tanggal 27 Agustus 2026, nilai termin pertama pada berkas anggaran diubah dari Rp100.000.000 menjadi Rp128.000.000 melalui akun Terlapor. Beberapa menit kemudian, surel persetujuan tagihan termin pertama terkirim dari akun yang sama kepada Divisi Finance.</p>
      <p>Pada tanggal 3 September 2026, dua hari setelah perusahaan membayar termin pertama kepada vendor, rekening tabungan atas nama Terlapor menerima transfer dari PT Pixelmatra Kreatif sebesar Rp28.000.000. Nilai tersebut sama dengan selisih tagihan termin pertama.</p>`);
    P(`<p>Pola yang sama berulang pada termin kedua. Pada tanggal 29 September 2026 nilai termin kedua diubah melalui akun Terlapor dan disetujui pada malam yang sama. Pada tanggal 1 Oktober 2026 rekening Terlapor kembali menerima transfer dari vendor sebesar Rp29.000.000.</p>
      <p>Pada tanggal 13 Oktober 2026 Divisi Finance menemukan selisih antara nilai tagihan vendor dan realisasi pekerjaan. Pada hari yang sama Divisi HR menerima laporan tertulis mengenai dugaan adanya kesepakatan tidak resmi antara penanggung jawab kampanye dan vendor. Meskipun selisih telah ditemukan, pada tanggal 27 Oktober 2026 nilai termin ketiga tetap diubah dan disetujui melalui akun Terlapor. Transfer ketiga sebesar Rp29.000.000 diterima pada tanggal 29 Oktober 2026.</p>
      <p>Pada tanggal 9 November 2026 Divisi Finance meminta klarifikasi tertulis kepada Terlapor. Terlapor hanya menjawab bahwa ia akan memeriksa ulang bersama vendor. Sampai laporan ini disusun, tidak ada klarifikasi lanjutan maupun dokumen pendukung yang diserahkan oleh Terlapor.</p>`);
    // 5 — temuan: selisih & aliran dana
    P(`<h4>6. Hasil Pemeriksaan</h4>
      <p class="sub">6.1 Selisih nilai tagihan</p>
      <table class="lp-t"><tr><th>Termin</th><th>Nilai disetujui</th><th>Nilai pekerjaan</th><th>Selisih</th></tr>
      <tr><td>I (Agustus)</td><td>Rp128.000.000</td><td>Rp100.000.000</td><td>Rp28.000.000</td></tr>
      <tr><td>II (September)</td><td>Rp131.000.000</td><td>Rp102.000.000</td><td>Rp29.000.000</td></tr>
      <tr><td>III (Oktober)</td><td>Rp129.000.000</td><td>Rp100.000.000</td><td>Rp29.000.000</td></tr>
      <tr><td colspan="3">Jumlah</td><td>Rp86.000.000</td></tr></table>
      <p>Seluruh persetujuan tagihan berasal dari akun Terlapor dan dikirim di luar jam kerja.</p>
      <p class="sub">6.2 Aliran dana</p>
      <p>Berdasarkan salinan mutasi rekening tabungan atas nama Terlapor (Lampiran B), terdapat tiga transfer masuk dari PT Pixelmatra Kreatif dengan nilai yang sama persis dengan selisih pada masing-masing termin, masing-masing diterima dua hari setelah perusahaan membayar termin terkait kepada vendor.</p>`);
    // 6 — jejak sistem & komunikasi
    P(`<p class="sub">6.3 Jejak sistem</p>
      <p>Catatan akses menunjukkan bahwa setiap perubahan angka pada berkas anggaran dan setiap surel persetujuan dilakukan dari perangkat yang terdaftar atas nama Terlapor, melalui jaringan internet di tempat tinggal Terlapor, dalam rentang waktu empat sampai enam menit sebelum surel persetujuan terkirim (Lampiran D).</p>
      <table class="lp-t"><tr><th>Tanggal</th><th>Perangkat</th><th>Jaringan</th></tr>
      <tr><td>27-08-2026</td><td>DESKTOP-NAKULA</td><td>Jaringan rumah</td></tr>
      <tr><td>29-09-2026</td><td>DESKTOP-NAKULA</td><td>Jaringan rumah</td></tr>
      <tr><td>27-10-2026</td><td>DESKTOP-NAKULA</td><td>Jaringan rumah</td></tr></table>
      <p class="sub">6.4 Komunikasi dengan vendor</p>
      <p>Ditemukan tangkapan layar percakapan antara akun WhatsApp Terlapor dan perwakilan vendor yang membahas penyesuaian nilai tagihan serta pengiriman dana ke rekening pribadi. Salinan lengkap terlampir.</p>
      <div class="lp-shot"><i></i><i></i><i></i><i></i><i></i><span>Lampiran C · tangkapan layar percakapan</span></div>`);
    // 7 — lingkungan kerja
    P(`<h4>7. Keterangan Lingkungan Kerja</h4>
      <p>Sejak pertengahan Oktober 2026 dugaan ini telah menjadi pembicaraan di antara rekan kerja di Lantai 3. Sebagian rekan kerja menyatakan tidak percaya Terlapor terlibat, sementara sebagian lainnya menilai sikap Terlapor yang tidak memberikan penjelasan justru menimbulkan kecurigaan.</p>
      <p>Beberapa rekan kerja juga menyampaikan bahwa sejak pertengahan Oktober Terlapor tampak menghindari pembicaraan mengenai kampanye, lebih sering pulang larut, dan pada tanggal 10 November 2026 terlihat keluar dari toilet Lantai 3 dalam keadaan menangis setelah menerima surel klarifikasi dari Divisi Finance.</p>
      <p>Atasan langsung Terlapor menyatakan belum pernah menerima laporan atau keluhan apa pun dari Terlapor terkait vendor maupun anggaran kampanye.</p>`);
    // 8 — analisis & kesimpulan
    P(`<h4>8. Analisis</h4>
      <p>Berdasarkan hasil pemeriksaan pada butir 6.1 sampai 6.4, terdapat kesesuaian waktu yang konsisten antara perubahan angka anggaran, persetujuan tagihan, dan masuknya dana ke rekening pribadi Terlapor, dengan nilai yang identik pada setiap termin. Seluruh tindakan dilakukan dari akun, perangkat, dan jaringan milik Terlapor.</p>
      <p>Tidak ditemukan bukti bahwa pihak lain memiliki akses ke akun maupun perangkat Terlapor pada waktu-waktu tersebut.</p>
      <h4>9. Kesimpulan</h4>
      <p>Tim Pemeriksa Internal berkesimpulan terdapat indikasi kuat bahwa Terlapor secara sadar menggelembungkan nilai tagihan vendor dan menerima selisihnya sebagai imbalan pribadi, dengan total kerugian perusahaan sebesar Rp86.000.000 (delapan puluh enam juta rupiah).</p>`);
    // 9 — rekomendasi, tanda tangan, lampiran
    P(`<h4>10. Rekomendasi</h4>
      <ol><li>Pemberhentian sementara Terlapor dari seluruh tugas dan akses sistem.</li>
      <li>Pemeriksaan lanjutan oleh auditor eksternal.</li>
      <li>Peninjauan kembali kerja sama dengan PT Pixelmatra Kreatif.</li>
      <li>Pelaporan kepada pihak berwajib apabila hasil pemeriksaan lanjutan menguatkan temuan ini.</li></ol>
      <div class="lp-ttd">Bandung, 11 Desember 2026<br>Tim Pemeriksa Internal<div class="sig">ttd.</div></div>
      <p class="sub">Daftar Lampiran</p>
      <ol class="lp-lamp" type="A"><li>Memo Direksi dan kontrak vendor</li><li>Salinan mutasi rekening Terlapor</li><li>Tangkapan layar percakapan dengan vendor</li><li>Catatan akses sistem dan riwayat berkas</li><li>Dokumentasi pendukung</li></ol>`);
    const total = pages.length;
    return pages.map((h, i) => `<div class="pdfp lp${i === 0 ? ' lp-first' : ''}">${h}<span class="lp-pn">${i + 1}</span></div>`);
  }
  UI.screens.pdf = {
    render() {
      return `<div class="scr pdf"><div class="nav" style="background:#323639"><div class="nav-row pdf-top"><button class="nav-back" data-act="back">Kembali</button><span class="pdf-name">Laporan_Internal_Nakula_RAHASIA.pdf</span><span class="nav-act">⤴︎</span></div></div><div class="scr-body">${pdfPages().join('')}</div></div>`;
    },
    mount(el) {
      UI.emit('pdf:open');
      const b = el.querySelector('.scr-body'); let fired = false;
      b.addEventListener('scroll', () => { if (!fired && b.scrollTop + b.clientHeight > b.scrollHeight - 200) { fired = true; UI.emit('pdf:end'); } });
      
    }
  };

  /* =========================================================
     FOTO
     ========================================================= */
  UI.screens.photos = {
    render() {
      const s = S();
      const cov = (arr) => arr.length ? photoSvg(arr[arr.length - 1]) : '🖼';
      return `<div class="scr">${nav('Album', { back: false, big: true })}<div class="scr-body"><div class="albums">
        <button class="album" data-go="album" data-p='{"a":"recent"}'><div class="cov">${cov(s.photos.recent)}</div><div class="an">Terbaru</div><div class="ac">${s.photos.recent.length}</div></button>
        <button class="album" data-act="noFav"><div class="cov">♡</div><div class="an">Favorit</div><div class="ac">0</div></button></div>
        <div class="list-h">Utilitas</div><div class="list">${row({ t: 'Tangkapan Layar', v: String(s.photos.recent.filter(p => /Tangkapan/.test(p.cap)).length), cls: 'noicon chev', go: 'album', p: { a: 'recent' } })}${s.hiddenAlbum ? row({ t: 'Tersembunyi', v: '214', cls: 'noicon chev', go: 'album', p: { a: 'hidden' }, ic: '👁', icbg: '#ff9f0a' }) : ''}${row({ t: 'Baru Dihapus', v: '0', cls: 'noicon chev' })}</div></div></div>`;
    }
  };
  UI.acts.noFav = () => UI.thought('(kosong)', 1500);
  UI.screens.album = {
    render(p) {
      const s = S();
      const arr = p.a === 'hidden' ? s.photos.hidden : s.photos.recent;
      const extra = p.a === 'hidden' ? fillerCells('tersembunyi-isi-', 14, 184) : '';
      return `<div class="scr">${nav(p.a === 'hidden' ? 'Tersembunyi' : 'Terbaru', { backLabel: 'Album' })}<div class="scr-body"><div class="pgrid">${gridCells(arr, p.a)}${extra}</div><div class="list-f" style="margin:12px 16px;text-align:center">${p.a === 'hidden' ? '214 Foto · album dibuat 12 Des 2025' : arr.length + ' Foto'}</div></div></div>`;
    },
    mount(el, p) { const b = el.querySelector('.scr-body'); if (b) b.scrollTop = b.scrollHeight; UI.emit('album:' + p.a); }
  };
  /* ---------- penampil foto gaya iOS 17 (aplikasi Foto) ----------
     Ketuk sekali: sembunyikan bar (latar hitam). Ketuk dua kali: zoom ke titik yang diketuk.
     Cubit dua jari: zoom bebas. Geser kiri/kanan: foto lain. Geser ke bawah: tutup. */
  // posisi sosok di foto jalan (0–1 dari lebar/tinggi foto). Ubah kalau foto-jalan diganti.
    // x, y = posisi (0–1) titik yang harus di-zoom; h = tinggi siluet (0–1 dari tinggi foto).
  const ZOOM_SPOT = { x: 0.78, y: 0.36, h: 0.13 };
  const PI = {
    back: '<svg viewBox="0 0 12 20" width="12" height="20"><path d="M10 2 2 10l8 8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M8 10H6.5A1.5 1.5 0 0 0 5 11.5v8A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5v-8a1.5 1.5 0 0 0-1.5-1.5H16"/></svg>',
    heart: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/></svg>',
    info: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 11v6" stroke-linecap="round"/><circle cx="12" cy="7.6" r="1.1" fill="currentColor" stroke="none"/></svg>',
    trash: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5h16M9.5 6.5V4.8c0-.5.4-.8.8-.8h3.4c.5 0 .8.4.8.8v1.7M6.5 6.5l.9 12.6c.1.8.7 1.4 1.5 1.4h6.2c.8 0 1.4-.6 1.5-1.4l.9-12.6M10 10.5v6M14 10.5v6"/></svg>'
  };
  function capParts(cap) {
    const parts = String(cap || '').split(' · ');
    return { day: parts[0] || '', time: parts[1] || '', rest: parts.slice(2).join(' · ') };
  }
  function photoList(src) { const s = S(); return src === 'ev' ? evidence() : src === 'hidden' ? s.photos.hidden : s.photos.recent; }
  UI.screens.photo = {
    render(p) {
      const s = S();
      const arr = photoList(p.src);
      const i = Math.max(0, Math.min(arr.length - 1, p.i || 0));
      const ph = arr[i] || arr[0];
      const cp = capParts(ph.cap);
      const spot = (ph.street || /^street/.test(ph.id || '')) && s.flags.zoomHint
        ? `<span class="dt-hint" style="left:${(ph.spot || ZOOM_SPOT).x * 100}%;top:${(ph.spot || ZOOM_SPOT).y * 100}%"><i></i><b>ketuk 2×</b></span>` : '';
      const strip = arr.length > 1 ? `<div class="pv-strip">${arr.map((x, k) => `<button class="${k === i ? 'on' : ''} ${x.priv ? 'blur' : ''}" data-go="photo" data-replace="1" data-p='{"src":"${p.src}","i":${k}}'>${photoSvg(x, { thumb: true })}</button>`).join('')}</div>` : '';
      return `<div class="scr viewer pv${s.flags.pvImm ? ' imm' : ''}">
        <div class="pv-top"><button class="pv-back" data-act="back">${PI.back}</button><div class="pv-ttl"><div>${esc(cp.day)}</div><small>${esc(cp.time)}</small></div><button class="pv-edit">Edit</button></div>
        <div class="vbox" id="vbox"><div class="vimg${ph.priv ? ' blur' : ''}" id="vimg">${photoSvg(ph, { view: true })}${spot}</div></div>
        <div class="pv-info" id="pv-info"><div class="pv-ih">${esc(cp.day)}${cp.time ? ' · ' + esc(cp.time) : ''}</div><div class="pv-ib">${esc(cp.rest || 'iPhone · Kamera')}</div></div>
        <div class="pv-bottom">${strip}<div class="pv-tools"><button data-act="pvShare">${PI.share}</button><button class="pv-heart" data-act="pvFav">${PI.heart}</button><button data-act="pvInfo">${PI.info}</button><button data-act="pvTrash">${PI.trash}</button></div></div></div>`;
    },
    mount(el, p) {
      const s = S();
      const arr = photoList(p.src);
      const idx = Math.max(0, Math.min(arr.length - 1, p.i || 0));
      const ph = arr[idx] || arr[0];
      const img = el.querySelector('#vimg'), box = el.querySelector('#vbox');
      const on = el.querySelector('.pv-strip .on'); if (on) on.parentNode.scrollLeft = on.offsetLeft - on.parentNode.clientWidth / 2 + on.offsetWidth / 2;
      const K = () => { const pe = document.getElementById('phone'); return pe.getBoundingClientRect().width / (pe.offsetWidth || 390); };
      let z = 1, tx = 0, ty = 0;
      const MAXZ = 5, DTZ = 2.6;
      const apply = (anim) => { img.style.transition = anim ? 'transform .34s cubic-bezier(.25,.8,.25,1)' : 'none'; img.style.transform = `translate(${tx}px,${ty}px) scale(${z})`; };
      const clamp = () => {
        const W = img.offsetWidth, H = img.offsetHeight, BW = box.clientWidth, BH = box.clientHeight, ox = img.offsetLeft, oy = img.offsetTop;
        if (W * z <= BW) tx = (BW - W * z) / 2 - ox; else tx = Math.min(-ox, Math.max(BW - ox - W * z, tx));
        if (H * z <= BH) ty = (BH - H * z) / 2 - oy; else ty = Math.min(-oy, Math.max(BH - oy - H * z, ty));
      };
      // zoom ke titik layar (cx, cy) dengan tingkat Z; titik itu tetap di bawah jari
      const zoomTo = (cx, cy, Z, anim) => {
        const r = img.getBoundingClientRect(), k = K();
        const qx = (cx - r.left) / k / z, qy = (cy - r.top) / k / z;
        tx = (cx - r.left) / k + tx - qx * Z; ty = (cy - r.top) / k + ty - qy * Z;
        z = Z; clamp(); apply(anim);
        return { x: qx / img.offsetWidth, y: qy / img.offsetHeight };
      };
      const setImm = (v) => {
        s.flags.pvImm = v; el.classList.toggle('imm', v);
        document.getElementById('screen').classList.toggle('sb-light', !v);
      };
      setImm(!!s.flags.pvImm);
      const pts = new Map();
      let lastTap = 0, lastX = 0, lastY = 0, tapTimer = null, drag = null, pinch = null, moved = false;
      box.addEventListener('pointerdown', (e) => {
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        moved = false;
        if (pts.size === 2) {
          const [a, b] = Array.from(pts.values());
          const r = img.getBoundingClientRect(), k = K();
          const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
          pinch = { d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, z0: z, ox: r.left - tx * k, oy: r.top - ty * k, qx: (mx - r.left) / k / z, qy: (my - r.top) / k / z };
          drag = null; clearTimeout(tapTimer); return;
        }
        drag = { x: e.clientX, y: e.clientY, tx, ty };
      });
      box.addEventListener('pointermove', (e) => {
        if (!pts.has(e.pointerId)) return;
        pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
        const k = K();
        if (pinch && pts.size >= 2) {
          const [a, b] = Array.from(pts.values());
          const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
          z = Math.max(0.8, Math.min(MAXZ, pinch.z0 * d / pinch.d0));
          tx = (mx - pinch.ox) / k - pinch.qx * z; ty = (my - pinch.oy) / k - pinch.qy * z;
          moved = true; apply(false); return;
        }
        if (!drag) return;
        const dx = (e.clientX - drag.x) / k, dy = (e.clientY - drag.y) / k;
        if (Math.hypot(dx, dy) > 8) moved = true;
        if (!moved) return;
        if (z > 1.01) { tx = drag.tx + dx; ty = drag.ty + dy; apply(false); if (ph.id && /^street/.test(ph.id)) UI.emit('photo:pan', { id: ph.id }); }
        else {
          const down = Math.abs(dy) > Math.abs(dx) && dy > 0;
          img.style.transition = 'none';
          img.style.transform = down ? `translate(${tx + dx * 0.4}px,${ty + dy}px) scale(${1 - Math.min(0.3, dy / 1000)})` : `translate(${tx + dx}px,${ty}px)`;
          el.style.setProperty('--pv-fade', down ? String(Math.max(0.15, 1 - dy / 380)) : '1');
        }
      });
      const up = (e) => {
        if (!pts.has(e.pointerId)) return;
        pts.delete(e.pointerId);
        const k = K();
        if (pinch) { if (pts.size < 2) { pinch = null; if (z < 1) z = 1; clamp(); apply(true); if (z > 1.3) UI.emit('photo:zoom', { id: ph.id }); drag = null; } return; }
        if (!drag) return;
        const dx = (e.clientX - drag.x) / k, dy = (e.clientY - drag.y) / k; drag = null;
        if (moved) {
          el.style.setProperty('--pv-fade', '1');
          if (z <= 1.01) {
            if (Math.abs(dy) > Math.abs(dx) && dy > 110) { UI.back(); return; }
            if (Math.abs(dx) > 70) { const ni = idx + (dx < 0 ? 1 : -1); if (ni >= 0 && ni < arr.length) { UI.go('photo', { src: p.src, i: ni }, { replace: true, noanim: true }); return; } }
          }
          clamp(); apply(true);
          return;
        }
        // ketukan: dua kali = zoom, sekali = sembunyikan/tampilkan bar
        const now = Date.now();
        if (now - lastTap < 320 && Math.hypot(e.clientX - lastX, e.clientY - lastY) < 40) {
          clearTimeout(tapTimer); lastTap = 0;
          if (z > 1.01) { z = 1; clamp(); apply(true); }
          else {
            const at = zoomTo(e.clientX, e.clientY, DTZ, true);
            const h = img.querySelector('.dt-hint'); if (h) h.remove();
            UI.emit('photo:zoom', { id: ph.id, x: at.x, y: at.y });
          }
          return;
        }
        lastTap = now; lastX = e.clientX; lastY = e.clientY;
        clearTimeout(tapTimer); tapTimer = setTimeout(() => setImm(!s.flags.pvImm), 330);
      };
      box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
      requestAnimationFrame(() => { clamp(); apply(false); });
      UI.emit('photo:open', { id: ph.id, src: p.src, i: idx });
    },
    leave() { S().flags.pvImm = false; }
  };
  UI.acts.pvInfo = () => { const i = document.getElementById('pv-info'); if (i) i.classList.toggle('on'); };
  UI.acts.pvFav = (d, el) => { el.classList.toggle('on'); };
  UI.acts.pvShare = () => UI.thought('(kirim ke siapa? mereka semua udah tidur.)', 2200);
  UI.acts.pvTrash = () => UI.alert({ title: 'Foto Tidak Dapat Dihapus', body: 'Foto ini sedang digunakan oleh "Layanan Sistem".', buttons: [{ label: 'OK', value: 1 }] });

  /* =========================================================
     KAMERA (gaya iOS 17). Selalu terbuka di kamera belakang.
     ========================================================= */
  const CAMI = {
    flash: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10.2"/><path d="M13 5.5 8.2 13h3.6l-1 5.5L15.8 11h-3.6z" fill="currentColor" stroke="none"/><path d="M5.2 5.2l13.6 13.6"/></svg>',
    chev: '<svg viewBox="0 0 24 14" width="20" height="12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/></svg>',
    live: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="2.8"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="9.6" stroke-dasharray="1.1 2.1"/><path d="M4.5 4.5l15 15" stroke-width="1.5"/></svg>',
    flip: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 9.5A7.6 7.6 0 0 0 5.4 8"/><path d="M5 4.2V8h3.8"/><path d="M4.5 14.5A7.6 7.6 0 0 0 18.6 16"/><path d="M19 19.8V16h-3.8"/></svg>'
  };
  UI.screens.camera = {
    render(p) {
      const s = S(); const front = !!p.front;
      const busy = front && s.flags.camBusy;
      const last = s.photos.recent[s.photos.recent.length - 1];
      const feed = busy ? '<div class="cam-busy"><b>Kamera sedang digunakan</b>oleh "Layanan Sistem".<br>Tutup aplikasi lain lalu coba lagi.</div>'
        : (front ? UI.photo('kamera-depan', ART.faceFront('dark'), { live: true }) : (s.flags.camScene === 'room' ? UI.photo('kamera-kamar', ART.floorKnees(), { live: true }) : UI.photo('kamera-jalan', ART.street(true), { live: true })));
      const modes = ['SELANG WAKTU', 'SLO-MO', 'SINEMATIK', 'VIDEO', 'FOTO', 'POTRET', 'PANO'];
      return `<div class="scr camera ios-cam ${front ? 'front' : ''}">
        <div class="ic-top"><span class="ic-b">${CAMI.flash}</span><span class="ic-b chev">${CAMI.chev}</span><span class="ic-b">${CAMI.live}</span></div>
        <div class="cam-view" id="cam-view">${feed}<div class="cam-noise"></div><div class="ic-focus" id="ic-focus"></div>${front ? '' : '<div class="ic-zoom"><span>.5</span><span class="on">1×</span><span>2</span></div>'}</div>
        <div class="ic-modes"><div class="ic-mtrack">${modes.map(m => `<span class="${m === 'FOTO' ? 'on' : ''}">${m}</span>`).join('')}</div></div>
        <div class="ic-bot"><button class="ic-thumb" data-go="album" data-p='{"a":"recent"}'>${last ? photoSvg(last, { thumb: true }) : ''}</button><button class="shutter ic-shutter" data-act="shutter" aria-label="Ambil foto"><span></span></button><button class="ic-flip" data-act="camFlip" aria-label="Balik kamera">${CAMI.flip}</button></div></div>`;
    },
    mount(el, p) {
      UI.dots({ green: true });
      const v = el.querySelector('#cam-view'), f = el.querySelector('#ic-focus');
      // ketuk layar untuk fokus (kotak kuning seperti iOS)
      // pita mode: FOTO selalu di tengah
      const tr = el.querySelector('.ic-mtrack'), on = tr && tr.querySelector('.on');
      if (on) tr.style.transform = `translateX(${-(on.offsetLeft + on.offsetWidth / 2)}px)`;
      v.addEventListener('click', (e) => {
        const r = v.getBoundingClientRect(), k = r.width / v.offsetWidth;
        f.style.left = ((e.clientX - r.left) / k) + 'px'; f.style.top = ((e.clientY - r.top) / k) + 'px';
        f.classList.remove('go'); void f.offsetWidth; f.classList.add('go');
      });
      UI.emit('camera:open', p);
    },
    leave() { if (!S().flags.forceGreen) UI.dots({ green: false }); }
  };
  /* Jepretan kamera belakang: ambil gambar dari 'kamera-jalan' (video/foto), potong 3:4,
     lalu tempelkan sosok buram (assets/img/sosok-1…3.png) di tempat yang paling masuk akal:
     area gelap tapi tidak hitam pekat, rata (bukan lampu/tekstur ramai), ukurannya mengikuti perspektif. */
  const SOSOK = [1, 2, 3].map(n => { const im = new Image(); im.src = 'assets/img/sosok-' + n + '.png'; return im; });
  function findSpot(g) {
    const gw = 48, gh = 64, sc = document.createElement('canvas'); sc.width = gw; sc.height = gh;
    const sg = sc.getContext('2d'); sg.drawImage(g.canvas, 0, 0, gw, gh);
    const px = sg.getImageData(0, 0, gw, gh).data, L = new Float32Array(gw * gh);
    for (let i = 0; i < gw * gh; i++) L[i] = (px[i * 4] * 0.3 + px[i * 4 + 1] * 0.59 + px[i * 4 + 2] * 0.11) / 255;
    let best = null;
    for (let fy = 0.5; fy <= 0.86; fy += 0.04) {
      const fh = 0.1 + 0.24 * (fy - 0.45) / 0.41;              // perspektif: makin bawah makin tinggi
      for (let cx = 0.12; cx <= 0.88; cx += 0.03) {
        const x0 = Math.max(0, Math.floor((cx - fh * 0.18) * gw)), x1 = Math.min(gw - 1, Math.ceil((cx + fh * 0.18) * gw));
        const y0 = Math.max(0, Math.floor((fy - fh) * gh)), y1 = Math.min(gh - 1, Math.ceil(fy * gh));
        let sum = 0, sq = 0, mx = 0, n = 0;
        for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const v = L[y * gw + x]; sum += v; sq += v * v; mx = Math.max(mx, v); n++; }
        if (!n) continue;
        const m = sum / n, sd = Math.sqrt(Math.max(0, sq / n - m * m));
        const score = -Math.abs(m - 0.2) * 3 - sd * 2.2 - (mx > 0.7 ? 1.2 : 0) - (m < 0.05 ? 0.8 : 0) + Math.random() * 0.25;
        if (!best || score > best.s) best = { s: score, x: cx, feet: fy, h: fh };
      }
    }
    return best ? { x: best.x, y: best.feet - best.h / 2, h: best.h, feet: best.feet } : { x: 0.75, y: 0.4, h: 0.16, feet: 0.48 };
  }
  function ghostShot() {
    const src = document.querySelector('#cam-view .mfile');
    if (!src) return null;
    const vw = src.videoWidth || src.naturalWidth, vh = src.videoHeight || src.naturalHeight;
    if (!vw || !vh) return null;
    let sw = vw, sh = vw * 4 / 3; if (sh > vh) { sh = vh; sw = vh * 3 / 4; }
    const sx = (vw - sw) / 2, sy = (vh - sh) / 2;
    const W = Math.round(Math.min(1080, sw)), H = Math.round(W * 4 / 3);
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d');
    try { g.drawImage(src, sx, sy, sw, sh, 0, 0, W, H); g.getImageData(0, 0, 1, 1); } catch (e) { return null; }
    const spot = findSpot(g);
    const fig = SOSOK[Math.floor(Math.random() * SOSOK.length)];
    const fh = spot.h * H, fw = fig.naturalWidth ? fh * fig.naturalWidth / fig.naturalHeight : fh * 0.3;
    const fx = spot.x * W - fw / 2, fy = spot.feet * H - fh;
    if (fig.complete && fig.naturalWidth) {
      g.save();
      g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.92; g.drawImage(fig, fx, fy, fw, fh);
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 0.35; g.drawImage(fig, fx, fy, fw, fh);
      g.restore();
    }
    // butiran (noise) di seluruh foto supaya sosok menyatu
    const im = g.getImageData(0, 0, W, H), d = im.data;
    for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - 0.5) * 12; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
    g.putImageData(im, 0, 0);
    return { img: c.toDataURL('image/jpeg', 0.9), spot: { x: spot.x, y: spot.y } };
  }
  UI.acts.shutter = () => {
    const s = S(); const front = !!(UI.cur.params || {}).front;
    if (front && s.flags.camBusy) { SFX.play('lock_error'); return; }
    SFX.play('shutter');
    const v = document.getElementById('cam-view'); if (v) { v.classList.remove('snap'); void v.offsetWidth; v.classList.add('snap'); }
    const t = UI.timeStr();
    const id = (front ? 'selfie' : 'street') + Date.now();
    s.photos.recent.push(front
      ? { id, key: 'foto-selfie', art: 'faceFront', arg: 'dark', cap: s.dayLabel + ' · ' + t + ' · kamera depan' }
      : Object.assign({ id, key: 'foto-jalan', svg: ART.street(true), cap: s.dayLabel + ' · ' + t + ' · kamera belakang', street: true }, ghostShot() || {}));
    const th = document.querySelector('.ic-thumb');
    if (th) { th.innerHTML = photoSvg(s.photos.recent[s.photos.recent.length - 1], { thumb: true }); th.classList.remove('pop'); void th.offsetWidth; th.classList.add('pop'); }
    UI.emit('camera:shot', { front });
  };
  UI.acts.camFlip = () => {
    const v = document.getElementById('cam-view'); if (v) v.classList.add('flipping');
    setTimeout(() => UI.go('camera', { front: !(UI.cur.params || {}).front }, { replace: true, noanim: true }), 260);
  };

  /* =========================================================
     CATATAN
     ========================================================= */
  UI.screens.notes = {
    render() {
      const s = S();
      return `<div class="scr notes">${nav('Folder', { back: false, big: true })}<div class="scr-body"><div class="list-h">iCloud</div><div class="list">
        ${row({ t: 'Semua di iCloud', v: String(s.notes.mine.length + (s.notes.unlocked ? s.notes.na.filter(n => !n.late || s.notes.late).length : 0)), ic: '📁', icbg: '#2c2c2e', cls: 'chev', go: 'notes-list', p: { f: 'mine' } })}
        ${row({ t: 'Catatan', v: String(s.notes.mine.length), ic: '📁', icbg: '#2c2c2e', cls: 'chev', go: 'notes-list', p: { f: 'mine' } })}
        ${row({ t: 'na', v: s.notes.unlocked ? String(s.notes.na.filter(n => !n.late || s.notes.late).length) : '🔒', ic: '📁', icbg: '#2c2c2e', cls: 'chev', act: 'openNa' })}
      </div><div class="list-f">Folder "na" dibuat 20 Des 2025 · tersinkron dari MacBook Pro</div></div></div>`;
    }
  };
  UI.acts.openNa = () => { if (S().notes.unlocked) UI.go('notes-list', { f: 'na' }); else UI.go('notes-lock'); };
  let pw = '';
  UI.screens['notes-lock'] = {
    render() {
      return `<div class="scr notes">${nav('', { backLabel: 'Folder' })}<div class="scr-body"><div class="folder-lock"><div class="lk">🔒</div><div class="tt">Folder Ini Terkunci</div><div class="st">Masukkan kata sandi untuk folder "na".</div><div class="pwbox" id="pwbox">${[0, 1, 2, 3].map(i => `<i>${i < pw.length ? '•' : ''}</i>`).join('')}</div><div class="minipad">${'123456789'.split('').map(k => `<button data-act="pwKey" data-arg="${k}">${k}</button>`).join('')}<span></span><button data-act="pwKey" data-arg="0">0</button><button data-act="pwDel">⌫</button></div><div class="st" style="margin-top:16px">Petunjuk sandi: hari kita</div></div></div></div>`;
    },
    mount() { pw = ''; }
  };
  UI.acts.pwKey = (d) => {
    if (pw.length >= 4) return; pw += d.arg; SFX.play('key', { vol: 0.06 });
    document.querySelectorAll('#pwbox i').forEach((i, k) => i.textContent = k < pw.length ? '•' : '');
    if (pw.length === 4) setTimeout(() => {
      if (pw === '1212') { SFX.play('unlock'); S().notes.unlocked = true; UI.go('notes-list', { f: 'na' }, { replace: true }); UI.emit('notes:unlocked'); }
      else { SFX.play('lock_error'); document.getElementById('pwbox').classList.add('err'); setTimeout(() => { pw = ''; UI.render(true); }, 420); }
    }, 150);
  };
  UI.acts.pwDel = () => { pw = pw.slice(0, -1); document.querySelectorAll('#pwbox i').forEach((i, k) => i.textContent = k < pw.length ? '•' : ''); };
  UI.screens['notes-list'] = {
    render(p) {
      const s = S();
      const list = p.f === 'na' ? s.notes.na.filter(n => !n.late || s.notes.late) : s.notes.mine;
      return `<div class="scr notes">${nav(p.f === 'na' ? 'na' : 'Catatan', { backLabel: 'Folder', big: true })}<div class="scr-body"><div class="list note-list">${list.map((n, i) => `<button class="row noicon" data-go="note" data-p='{"f":"${p.f}","i":${i}}'><span class="row-main"><div class="row-t">${p.f === 'na' ? esc(n.n + '. ' + n.title) : esc(n.title)}${p.f === 'na' && !s.notes.read[n.n] ? ' <span style="color:#e5b52e">•</span>' : ''}</div><div class="row-s">${esc(n.date.split(' · ')[0])}</div></span></button>`).join('')}</div><div class="list-f" style="text-align:center">${list.length} Catatan</div></div></div>`;
    },
    mount(el, p) { UI.emit('notes:list', p.f); }
  };
  UI.screens.note = {
    render(p) {
      const s = S();
      const list = p.f === 'na' ? s.notes.na.filter(n => !n.late || s.notes.late) : s.notes.mine;
      const n = list[p.i];
      return `<div class="scr notes">${nav('', { backLabel: p.f === 'na' ? 'na' : 'Catatan', right: '<span class="nav-act">⋯</span>' })}<div class="scr-body"><div class="note-view"><div class="nd">${esc(n.date)}</div>${p.f === 'na' ? `<h2>${esc(n.title)}</h2>` : ''}${esc(p.f === 'na' ? n.body : n.body)}</div></div></div>`;
    },
    mount(el, p) {
      const s = S();
      if (p.f === 'na') { const list = s.notes.na.filter(n => !n.late || s.notes.late); const n = list[p.i]; s.notes.read[n.n] = true; UI.emit('note:open', n.n); }
    },
    leave(p) { if (p && p.f === 'na') UI.emit('note:close'); }
  };

  /* =========================================================
     KALENDER
     ========================================================= */
  UI.screens.calendar = {
    render(p) {
      const s = S();
      const sel = p.d || (s.flags.midnight ? 12 : 11);
      const first = 2; // 1 Des 2026 = Selasa (Minggu = 0)
      const days = [];
      for (let i = 0; i < first; i++) days.push('<span></span>');
      for (let d = 1; d <= 31; d++) {
        const has = s.calendar.some(e => e.day === d);
        const today = d === (s.flags.midnight ? 12 : 11);
        days.push(`<button class="${today ? 'today' : ''} ${d === sel && !today ? 'sel' : ''} ${has ? 'has' : ''}" data-go="calendar" data-replace="1" data-p='{"d":${d}}'><span>${d}</span></button>`);
      }
      const evs = s.calendar.filter(e => e.day === sel).map(e => `<div class="ev ${e.creep ? 'red new' : ''}"><span class="bar"></span><span><div class="et">${esc(e.title)}</div><div class="es">${esc(e.time)}${e.note ? ' · ' + esc(e.note) : ''}${e.by ? ' · dibuat oleh ' + esc(e.by) : ''}</div></span></div>`).join('') || '<div class="empty" style="padding:20px">Tidak ada acara</div>';
      return `<div class="scr">${nav('Desember 2026', { back: false, big: true })}<div class="scr-body"><div class="cal-month"><div class="cal-dow">${['M', 'S', 'S', 'R', 'K', 'J', 'S'].map(x => `<span>${x}</span>`).join('')}</div><div class="cal-days">${days.join('')}</div></div><div style="margin-top:14px">${evs}</div></div></div>`;
    },
    mount() { S().calBadge = 0; UI.emit('calendar:open'); }
  };

  /* =========================================================
     PETA
     ========================================================= */
  UI.screens.maps = {
    render(p) {
      const s = S(); const r = p.route;
      const IC = {
        walk: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><circle cx="13" cy="4" r="2"/><path d="M9.8 8.9 7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3A7.3 7.3 0 0 0 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6A2 2 0 0 0 12 6c-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7"/></svg>',
        dir: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M21.7 11.3 12.7 2.3a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4zM14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5z"/></svg>',
        nav: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2 4.5 20.3l.7.7L12 18l6.8 3 .7-.7z"/></svg>',
        save: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
        share: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/></svg>',
        pin: '<svg viewBox="0 0 24 24" width="22" height="22" fill="#5f6368"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>',
        layers: '<svg viewBox="0 0 24 24" width="22" height="22" fill="#5f6368"><path d="m12 16.5-7.4-5.7L3 12l9 7 9-7-1.6-1.2zM12 14l7.4-5.7L21 7l-9-7-9 7 1.6 1.3z"/></svg>',
        me: '<svg viewBox="0 0 24 24" width="22" height="22" fill="#1a73e8"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm9 3h-2.1A7 7 0 0 0 13 5.1V3h-2v2.1A7 7 0 0 0 5.1 11H3v2h2.1a7 7 0 0 0 5.9 5.9V21h2v-2.1a7 7 0 0 0 5.9-5.9H21z"/></svg>'
      };
      const sheet = r
        ? `<div class="gm-sheet"><div class="grab"></div><div class="gm-t">Kos Bu Ratmi</div><div class="gm-s">Kos-kosan · Jl. Mawar No. 12</div><div class="gm-eta">${IC.walk}<b>29 mnt</b><span>(2,3 km)</span></div><div class="gm-s">Rute tercepat · lewat Jl. Raya Utama</div><div class="gm-btns"><button class="gm-b fill" data-act="mapGo">${IC.nav}Mulai</button><button class="gm-b">${IC.save}Simpan</button><button class="gm-b">${IC.share}Bagikan</button></div><div class="gm-warn">Berbagi lokasi: <span>mati</span></div></div>`
        : `<div class="gm-sheet"><div class="grab"></div><div class="gm-t sm">Tersimpan</div><button class="gm-place" data-go="maps" data-replace="1" data-p='{"route":1}'><span class="gm-pi" style="background:#ea4335">🏠</span><span class="gm-pm"><span class="gm-pn">Kos Bu Ratmi</span><span class="gm-ps">Rumah · 2,3 km</span></span><span class="gm-go">${IC.dir}</span></button><button class="gm-place" data-act="mapHere"><span class="gm-pi" style="background:#7e57c2">🏢</span><span class="gm-pm"><span class="gm-pn">Kantor</span><span class="gm-ps">Kantor · lokasimu sekarang</span></span><span class="gm-go">${IC.dir}</span></button><div class="gm-warn">Berbagi lokasi: <span>mati</span></div></div>`;
      return `<div class="scr maps"><div class="map-canvas">${ART.map({ route: r, left: p.left, dot: s.flags.mapDot })}</div>
        <div class="gm-top"><div class="gm-search">${IC.pin}<span>Telusuri di sini</span><span class="gm-av">${UI.photo('avatar-nakula', ART.avatar('NK', '#5e5ce6'))}</span></div>
        <div class="gm-chips"><span>🍴 Restoran</span><span>☕ Kafe</span><span>⛽ SPBU</span><span>🛒 Belanja</span><span>🏨 Hotel</span></div></div>
        <div class="gm-fab" style="top:${r ? 470 : 560}px">${IC.layers}</div><div class="gm-fab me" style="top:${r ? 524 : 614}px">${IC.me}</div>
        ${sheet}</div>`;
    },
    mount(el, p) { UI.emit('maps:open', p); if (p.route) UI.emit('maps:route'); }
  };
  UI.acts.mapGo = () => { UI.thought('(29 menit. jalan kaki. jam segini.)', 2600); UI.emit('maps:go'); };
  UI.acts.mapHere = () => UI.thought('(masih di depan kantor…)', 2000);

  /* =========================================================
     PENGATURAN
     ========================================================= */
  const lockedAlert = () => UI.alert({ title: 'Tidak Dapat Diubah', body: 'Pengaturan ini dikelola oleh profil "Layanan Sistem".', buttons: [{ label: 'OK', value: 1, style: 'bold' }] });
  const SETTINGS_CFG = {
    profil: {
      nama: "Nakula",
      ket: "Apple ID, iCloud+, Media & Pembelian",
      foto: "",
      go: "set-account"
    },
    grup: [
      [
        { ikon: "✈️", warna: "#ff9f0a", judul: "Mode Pesawat", toggle: false, act: "setLocked" },
        {
          ikon: '<svg viewBox="0 0 24 24" width="18" height="18"><path fill="none" stroke="#000" stroke-width="2.2" stroke-linecap="round" d="M3 9a13 13 0 0 1 18 0M6 12.5a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0"/><circle cx="12" cy="19.5" r="1.5"/></svg>',
          warna: "#0a84ff",
          judul: "Wi-Fi",
          nilai: "Rumah",
          anak: { judul: "Wi-Fi", toggle: true, kepala: "Jaringan Saya", daftar: ["Rumah", "Kampus", "Kafe Biru"], pilih: "Rumah" }
        },
        {
          ikon: "🎧",
          warna: "#0a84ff",
          judul: "Bluetooth",
          nilai: "Aktif",
          anak: { judul: "Bluetooth", toggle: true, kepala: "Perangkat Saya", daftar: ["AirPods Nakula", "Speaker Kamar"], pilih: "" }
        },
        { ikon: "📡", warna: "#30d158", judul: "Seluler" },
        { ikon: "🔗", warna: "#30d158", judul: "Hotspot Pribadi", nilai: "Mati" }
      ],
      [
        { ikon: "🔔", warna: "#ff3b30", judul: "Notifikasi" },
        { ikon: "🔊", warna: "#ff2d55", judul: "Suara & Haptik" },
        { ikon: "🌙", warna: "#5e5ce6", judul: "Fokus" },
        { ikon: "⏳", warna: "#5e5ce6", judul: "Durasi Layar" }
      ],
      [
        { ikon: "⚙️", warna: "#8e8e93", judul: "Umum", go: "set-general" },
        {
          ikon: '<svg viewBox="0 0 24 24" width="18" height="18"><rect x="3" y="5" width="18" height="5" rx="2.5" fill="none" stroke="#000" stroke-width="2"/><circle cx="16" cy="7.5" r="1.8"/><rect x="3" y="14" width="18" height="5" rx="2.5" fill="none" stroke="#000" stroke-width="2"/><circle cx="8" cy="16.5" r="1.8"/></svg>',
          warna: "#8e8e93",
          judul: "Pusat Kontrol"
        },
        {
          ikon: '<svg viewBox="0 0 24 24" width="18" height="18"><circle cx="12" cy="12" r="4.5"/><path stroke="#000" stroke-width="2" stroke-linecap="round" d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></svg>',
          warna: "#0a84ff",
          judul: "Layar & Kecerahan"
        },
        { ikon: "🖼️", warna: "#32ade6", judul: "Wallpaper" },
        { ikon: "🔒", warna: "#30d158", judul: "Face ID & Kode Sandi" },
        { ikon: "🔋", warna: "#30d158", judul: "Baterai", go: "set-battery" },
        { ikon: "✋", warna: "#0a84ff", judul: "Privasi & Keamanan", go: "set-privacy" }
      ],
      [
        { ikon: "✉️", warna: "#0a84ff", judul: "Mail" },
        { ikon: "👤", warna: "#8e8e93", judul: "Kontak" },
        { ikon: "🗓️", warna: "#ff3b30", judul: "Kalender" },
        { ikon: "📝", warna: "#ffb800", judul: "Catatan" },
        { ikon: "📞", warna: "#30d158", judul: "Telepon" },
        { ikon: "💭", warna: "#30d158", judul: "Pesan" }
      ]
    ]
  };

  function renderSettingsRow(item, key) {
    const hasSub = !!item.anak;
    const cls = (item.go || hasSub) ? "chev" : "";
    return row({
      t: item.judul,
      s: item.sub,
      v: item.nilai,
      ic: item.ikon,
      icbg: item.warna,
      toggle: item.toggle,
      cls,
      go: item.go,
      act: hasSub ? `openSettingsSub:${key}` : item.act
    });
  }

  UI.screens.settings = {
    render() {
      const { profil, grup } = SETTINGS_CFG;
      const searchBox = `<div class="search-wrap"><div class="search-bar">🔍 Cari</div></div>`;
      const profCard = `<div class="list">${row({
        t: profil.nama,
        s: profil.ket,
        ic: profil.foto || "N",
        icbg: "#a2a2a7",
        cls: "chev",
        go: profil.go || "set-account"
      })}</div>`;
      const groupsHtml = grup
        .map((sec, gIdx) =>
          `<div class="list">${sec.map((item, iIdx) => renderSettingsRow(item, `${gIdx}-${iIdx}`)).join("")}</div>`
        )
        .join("");

      return `<div class="scr">${nav("Setelan", { back: false, big: true })}<div class="scr-body">${searchBox}${profCard}${groupsHtml}</div></div>`;
    },
    mount() {
      UI.emit("settings:open");
    }
  };

  UI.acts.openSettingsSub = (key) => {
    const [g, i] = String(key || "").split("-").map(Number);
    const item = SETTINGS_CFG.grup[g]?.[i];
    if (!item?.anak) return;
    UI.S.activeSubKey = `${g}-${i}`;
    UI.go("set-sub", {});
  };

  UI.acts.pickSettingsSub = (nama) => {
    const [g, i] = String(UI.S.activeSubKey || "").split("-").map(Number);
    const item = SETTINGS_CFG.grup[g]?.[i];
    if (!item?.anak) return;
    item.anak.pilih = nama;
    item.nilai = nama;
    UI.render(true);
  };

  UI.screens["set-sub"] = {
    render() {
      const [g, i] = String(UI.S.activeSubKey || "").split("-").map(Number);
      const item = SETTINGS_CFG.grup[g]?.[i];
      const a = item?.anak || { judul: "Detail", daftar: [] };
      const rowsHtml = (a.daftar || [])
        .map((nama) => row({
          t: nama,
          v: a.pilih === nama ? "✓" : "",
          cls: "noicon",
          act: `pickSettingsSub:${nama}`
        }))
        .join("");

      return `<div class="scr">${nav(a.judul, { backLabel: "Setelan" })}<div class="scr-body">
        ${a.toggle != null ? `<div class="list">${row({ t: a.judul, toggle: a.toggle, cls: "noicon" })}</div>` : ""}
        ${a.kepala ? `<div class="list-h">${a.kepala}</div>` : ""}
        <div class="list">${rowsHtml}</div>
      </div></div>`;
    }
  };
  UI.acts.setLocked = () => lockedAlert();
  UI.screens['set-account'] = {
    render() {
      return `<div class="scr">${nav('Akun', { backLabel: 'Pengaturan' })}<div class="scr-body"><div class="cinfo"><div class="big"><div class="av">${UI.photo('avatar-nakula', ART.avatar('NK', '#5e5ce6'))}</div><div class="nm">Nakula</div><div class="nb">nakula@icloud.com</div></div></div>
        <div class="list">${row({ t: 'Info Pribadi', cls: 'noicon chev' })}${row({ t: 'Masuk & Keamanan', cls: 'noicon chev' })}${row({ t: 'iCloud', v: '48 GB', cls: 'noicon chev' })}${row({ t: 'Lacak', cls: 'noicon chev' })}</div>
        <div class="list-h">Perangkat</div><div class="list">${row({ t: 'iPhone Nakula', s: 'iPhone ini', ic: '📱', icbg: '#2c2c2e' })}${row({ t: 'MacBook Pro', s: 'Masuk 12 Des 2025 · 20.16 · aktif sekarang', ic: '💻', icbg: '#2c2c2e', cls: 'chev', act: 'macInfo' })}</div><div class="list-f">Kamu tidak punya MacBook.</div></div></div>`;
    },
    mount() { UI.emit('settings:devices'); }
  };
  UI.acts.macInfo = () => UI.alert({ title: 'MacBook Pro', body: 'Masuk: Jumat, 12 Des 2025, 20.16\nLokasi terakhir: dekat lokasimu\nTerakhir aktif: sekarang\n\nHapus dari akun tidak tersedia saat perangkat sedang aktif.', buttons: [{ label: 'OK', value: 1, style: 'bold' }] });
  UI.screens['set-general'] = {
    render() {
      return `<div class="scr">${nav('Umum', { backLabel: 'Pengaturan' })}<div class="scr-body"><div class="list">${row({ t: 'Mengenai', cls: 'noicon chev' })}${row({ t: 'Pembaruan Perangkat Lunak', cls: 'noicon chev' })}</div><div class="list">${row({ t: 'Penyimpanan iPhone', cls: 'noicon chev' })}${row({ t: 'Refresh Aplikasi Latar', cls: 'noicon chev' })}</div><div class="list">${row({ t: 'Manajemen VPN & Perangkat', v: '1 profil', cls: 'noicon chev', go: 'set-profile' })}</div></div></div>`;
    }
  };
  UI.screens['set-profile'] = {
    render() {
      return `<div class="scr">${nav('Manajemen Perangkat', { backLabel: 'Umum' })}<div class="scr-body"><div class="list-h">Profil Konfigurasi</div><div class="list">${row({ t: 'Layanan Sistem', s: 'Tidak Terverifikasi', ic: '⚙︎', icbg: '#636366' })}</div>
        <div class="list">${row({ t: 'Ditandatangani oleh', v: 'Tidak Terverifikasi', cls: 'noicon' })}${row({ t: 'Dipasang', v: '12 Des 2025, 20.15', cls: 'noicon' })}${row({ t: 'Berisi', s: 'Layanan Lokasi · Kamera · Mikrofon · Rekam Layar · Kendali Jarak Jauh · Sertifikat', cls: 'noicon' })}</div>
        <div class="list">${row({ t: 'Hapus Profil', cls: 'noicon red', act: 'rmProfile' })}</div></div></div>`;
    },
    mount() { UI.emit('settings:profile'); }
  };
  UI.acts.rmProfile = () => UI.alert({ title: 'Profil Tidak Dapat Dihapus', body: 'Profil ini dikunci oleh administrator.', buttons: [{ label: 'OK', value: 1, style: 'bold' }] });
  UI.screens['set-privacy'] = {
    render() {
      return `<div class="scr">${nav('Privasi & Keamanan', { backLabel: 'Pengaturan' })}<div class="scr-body"><div class="list">${row({ t: 'Layanan Lokasi', v: 'Nyala', ic: '➤', icbg: '#0a84ff', cls: 'chev', go: 'set-location' })}${row({ t: 'Pelacakan', ic: '🧭', icbg: '#ff9f0a', cls: 'chev' })}</div><div class="list">${row({ t: 'Kamera', v: '3 app', ic: '📷', icbg: '#30d158', cls: 'chev' })}${row({ t: 'Mikrofon', v: '3 app', ic: '🎙', icbg: '#ff9f0a', cls: 'chev' })}</div></div></div>`;
    }
  };
  UI.screens['set-location'] = {
    render() {
      const apps = [['Gojek', 'Saat Digunakan'], ['Kamera', 'Saat Digunakan'], ['Peta', 'Saat Digunakan'], ['WhatsApp', 'Tidak Pernah'], ['X', 'Tidak Pernah']];
      return `<div class="scr">${nav('Layanan Lokasi', { backLabel: 'Privasi' })}<div class="scr-body"><div class="list">${row({ t: 'Layanan Lokasi', toggle: true, cls: 'noicon', act: 'setLocked' })}${row({ t: 'Bagikan Lokasi Saya', v: 'Mati', cls: 'noicon chev' })}</div>
        <div class="list">${apps.map(a => row({ t: a[0], v: a[1], cls: 'noicon chev' })).join('')}${row({ t: 'Layanan Sistem', v: 'Selalu ➤', cls: 'noicon', act: 'setLocked' })}</div>
        <div class="list-f">➤ Ikon panah ungu: item baru saja menggunakan lokasimu. "Layanan Sistem" menggunakan lokasimu <b>sekarang</b>.</div></div></div>`;
    },
    mount() { UI.emit('settings:location'); }
  };
  UI.screens['set-battery'] = {
    render() {
      return `<div class="scr">${nav('Baterai', { backLabel: 'Pengaturan' })}<div class="scr-body"><div class="list">${row({ t: 'Persentase Baterai', toggle: true, cls: 'noicon' })}${row({ t: 'Mode Daya Rendah', toggle: false, cls: 'noicon', act: 'setLocked' })}</div><div class="list-h">Penggunaan Baterai per App · 24 jam terakhir</div><div class="list">${[['Layanan Sistem', '41%', 'Latar · Kamera, Lokasi, Mikrofon'], ['WhatsApp', '18%', ''], ['Layar Utama', '9%', ''], ['Peta', '6%', ''], ['Kamera', '4%', '']].map(a => row({ t: a[0], s: a[2], v: a[1], cls: 'noicon' })).join('')}</div></div></div>`;
    },
    mount() { UI.emit('settings:battery'); }
  };

  /* =========================================================
     X
     ========================================================= */
  /* ---------- X (gaya aplikasi X di iPhone, mode terang) ----------
     Bio, tanggal bergabung, dan postingan diatur di sini dan di js/data.js › X_POSTS. */
  const XP = {
    bio: 'tempat ngerant. ga usah dibaca. emang ga ada yang baca juga sih',
    joined: 'Bergabung Februari 2021',
    lock: '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M7 10V7.5a5 5 0 0 1 10 0V10h.5c.8 0 1.5.7 1.5 1.5v8c0 .8-.7 1.5-1.5 1.5h-11C5.7 21 5 20.3 5 19.5v-8c0-.8.7-1.5 1.5-1.5zm2 0h6V7.5a3 3 0 0 0-6 0z"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 5l-7 7 7 7"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/></svg>',
    more: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg>',
    cal: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3v4M16 3v4" stroke-linecap="round"/></svg>',
    reply: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M4 11.5C4 7.4 7.4 4.5 11.6 4.5h1C16.7 4.5 20 7.6 20 11.5s-3 6.6-6.9 6.6H12l-5 3v-3.6A6.6 6.6 0 0 1 4 11.5z"/></svg>',
    rt: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 9V7.5A2.5 2.5 0 0 1 7 5h10l-3-3M19.5 15v1.5A2.5 2.5 0 0 1 17 19H7l3 3"/></svg>',
    like: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/></svg>',
    views: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 20V13M10 20V5M15 20v-9M20 20v-5"/></svg>',
    mark: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M6.5 3.5h11v17L12 16.5l-5.5 4z"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3.5M7.5 8 12 3.5 16.5 8M4.5 13v6a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-6"/></svg>',
    home: '<svg viewBox="0 0 24 24" width="25" height="25" fill="currentColor"><path d="M12 3.2 2.8 10.1l1.2 1.6 1.5-1.1V20c0 .6.4 1 1 1h4.5v-6h2v6H17.5c.6 0 1-.4 1-1v-9.4l1.5 1.1 1.2-1.6z"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    person: '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 20c1-4.2 4.2-6.3 8-6.3s7 2.1 8 6.3z"/></svg>'
  };
  UI.screens.x = {
    render(p) {
      const s = S(); const tab = p.tab || 'posts';
      const av = UI.photo('avatar-nakula', ART.avatar('NK', '#5e5ce6'));
      const nav = `<div class="xp-nav"><button class="${tab === 'posts' ? 'on' : ''}" data-go="x" data-replace="1" data-p='{"tab":"posts"}'>${XP.home}</button><button data-act="xSearch">${XP.search.replace(/20/g, '25')}</button><button class="${tab === 'notif' ? 'on' : ''}" data-go="x" data-replace="1" data-p='{"tab":"notif"}'>${XP.bell}${s.x.badge ? `<i class="xp-dot">${s.x.badge}</i>` : ''}</button><button data-act="xDm">${XP.mail}</button></div>`;
      if (tab === 'notif') {
        const list = s.x.notifs.length
          ? s.x.notifs.map(n => `<div class="xp-n ${n.new ? 'new' : ''}"><span class="xp-nic">${XP.person}</span><span class="xp-nm"><span class="xp-navs"><span class="xp-nav0">${ART.unknownAvatar()}</span></span><span class="xp-nt"><b>${esc(n.who)}</b> ${esc(n.t)}</span><span class="xp-ns">${esc(n.time)}</span></span></div>`).join('')
          : `<div class="xp-empty"><div class="t">Belum ada notifikasi</div><div class="s">Akunmu diproteksi. Cuma kamu yang bisa lihat postinganmu.</div></div>`;
        return `<div class="scr x xp"><div class="xp-bar"><span class="xp-bav">${av}</span><span class="xp-bt">Notifikasi</span><span class="xp-bi">⚙︎</span></div><div class="xp-subtabs"><span class="on">Semua</span><span>Terverifikasi</span><span>Sebutan</span></div><div class="scr-body xp-body">${list}</div>${nav}</div>`;
      }
      const posts = s.x.posts.map((t, i) => {
        const views = i < 17 ? 2 : 1; // akun privat tanpa pengikut… tapi dilihat 2 kali
        return `<div class="xp-tw"><span class="xp-tav">${av}</span><div class="xp-tm"><div class="xp-th"><span class="xp-tn">Nakula</span><span class="xp-tl">${XP.lock}</span><span class="xp-tu">@nakulaaa_ · ${esc(t.time)}</span><span class="xp-tmore">${XP.more}</span></div><div class="xp-tt">${esc(t.t)}</div>
          <div class="xp-ta"><span>${XP.reply}</span><span class="off">${XP.rt}</span><button class="xp-like" data-act="xLike">${XP.like}<i></i></button><span>${XP.views}<i>${views}</i></span><span class="xp-tar"><span>${XP.mark}</span><span>${XP.share}</span></span></div></div></div>`;
      }).join('');
      return `<div class="scr x xp"><div class="xp-top"><button class="xp-tb" data-act="back">${XP.back}</button><div class="xp-tti"><div>Nakula <span class="xp-lock">${XP.lock}</span></div><small>${s.x.posts.length} postingan</small></div><span></span></div><div class="scr-body xp-body">
        <div class="xp-banner">${UI.photo('x-banner', '')}</div>
        <div class="xp-float"><button class="xp-circ" data-act="back">${XP.back}</button><span class="xp-fr"><span class="xp-circ">${XP.search}</span><span class="xp-circ">${XP.more}</span></span></div>
        <div class="xp-head"><div class="xp-av">${av}</div><button class="xp-edit">Edit profil</button>
          <div class="xp-name">na <span class="xp-lock">${XP.lock}</span></div><div class="xp-handle">@naqulqul_</div>
          <div class="xp-bio">${esc(XP.bio)}</div>
          <div class="xp-meta">${XP.cal}<span>${esc(XP.joined)}</span></div>
          <div class="xp-ff"><span><b>${s.x.following}</b> Mengikuti</span><span class="${s.x.followers ? 'bump' : ''}"><b>${s.x.followers}</b> Pengikut</span></div></div>
        <div class="xp-tabs"><span class="on">Postingan</span><span>Balasan</span><span>Sorotan</span><span>Artikel</span><span>Media</span><span>Suka</span></div>
        ${posts}<div class="xp-end"></div></div>
        <button class="xp-fab" data-act="xCompose">${XP.plus}</button>${nav}</div>`;
    },
    mount(el, p) {
      if (p.tab === 'notif') { S().x.badge = 0; S().x.notifs.forEach(n => n.new = false); }
      const b = el.querySelector('.xp-body');
      if (b && p.tab !== 'notif') b.addEventListener('scroll', () => el.classList.toggle('xp-scrolled', b.scrollTop > 110));
      UI.emit('x:open', p);
    }
  };
  UI.acts.xLike = (d, el) => { el.classList.toggle('on'); const i = el.querySelector('i'); i.textContent = el.classList.contains('on') ? '1' : ''; };
  UI.acts.xCompose = () => UI.thought('(mau nulis apa… "tolong"?)', 2400);
  UI.acts.xSearch = () => UI.thought('(ga ada yang mau dicari.)', 1800);
  UI.acts.xDm = () => UI.thought('(pesan kosong. ga ada yang follow juga.)', 2000);

  /* =========================================================
     GOJEK
     ========================================================= */
  UI.screens.gojek = {
    render(p) {
      const s = S();
      return `<div class="scr gj">${nav('Gojek', { back: false, big: true })}<div class="scr-body"><div class="gj-hero"><h3>Mau ke mana?</h3><div>Kos Bu Ratmi · 2,3 km</div><button data-act="gjOrder">${p.searching ? 'Mencari driver…' : 'Pesan GoRide'}</button>${p.none ? '<div style="margin-top:10px;font-weight:600">Maaf, belum ada driver di sekitarmu. Coba lagi nanti.</div>' : ''}</div><div class="list-h" style="color:#666">Riwayat</div>${s.gojek.orders.map(o => `<div class="gj-ord"><div class="s">${esc(o.s)}</div><div class="t">${esc(o.t)}</div><div class="d">${esc(o.d)}</div></div>`).join('')}</div></div>`;
    }
  };
  UI.acts.gjOrder = () => {
    UI.go('gojek', { searching: 1 }, { replace: true, noanim: true });
    setTimeout(() => { if (UI.cur && UI.cur.name === 'gojek') UI.go('gojek', { none: 1 }, { replace: true, noanim: true }); }, 3200);
  };

  /* =========================================================
     klik terdelegasi
     ========================================================= */
  UI.acts.back = () => UI.back();
  APPS.bindClicks = function () {
    document.getElementById('view').addEventListener('click', (e) => {
      const a = e.target.closest('[data-act]');
      if (a && a.dataset.act) { e.stopPropagation(); const fn = UI.acts[a.dataset.act]; if (fn) fn(a.dataset, a); return; }
      const g = e.target.closest('[data-go]');
      if (g) { e.stopPropagation(); let p = {}; try { p = JSON.parse(g.dataset.p || '{}'); } catch (err) {} UI.go(g.dataset.go, p, { replace: !!g.dataset.replace, noanim: !!g.dataset.replace }); }
    });
  };
})();
