/* =========================================================
   ENGINE — alat bantu untuk menulis cerita:
   pesan masuk, balasan Nakula yang terskrip, menunggu aksi
   pemain, telepon, efek, dan lompat babak.
   ========================================================= */
(function () {
  const S = () => UI.S;
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* Petunjuk (gelembung arahan + ikon aplikasi berdenyut) hanya muncul kalau pemain diam/nyangkut
     selama waktu ini. Biar pemain eksplorasi sendiri. Isi Infinity untuk mematikan petunjuk sama sekali. */
  const PETUNJUK_SETELAH = 60000;

  const E = {
    skip: false, skipTo: 0, auto: false, speed: 1, chapterNow: 0, aborted: false
  };

  E.wait = async (ms) => { if (E.skip) return; await sleep(ms / E.speed); };
  E.now = () => UI.timeStr();

  E.chapter = function (n, label) {
    E.chapterNow = n;
    if (E.skip && n >= E.skipTo) {
      E.skip = false; S().flags.noBanners = false;
      UI.stack = [{ name: 'home' }]; S().unlocked = true; UI.render();
    }
    try { localStorage.setItem('tm_babak', String(n)); } catch (e) {}
    console.log('[TENGAH MALAM] Babak', n, label || '');
  };

  /* ---------- pesan ---------- */
  let actCounter = 1;
  // ganti hari (00.00): penanda "HARI INI" lama jadi "KEMARIN"; pesan berikutnya di tiap chat diberi penanda "HARI INI" baru
  E.newDay = function () {
    const s = S();
    Object.values(s.chats).forEach(c => c.messages.forEach(m => {
      if (m.type !== 'day') return;
      if (m.text === 'KEMARIN') m.text = 'KAMIS'; else if (m.text === 'HARI INI') m.text = 'KEMARIN';
    }));
    s.newDayFor = {}; Object.keys(s.chats).forEach(id => { s.newDayFor[id] = true; });
  };
  E.push = function (chatId, msg) {
    const c = S().chats[chatId];
    const nd = S().newDayFor;
    if (nd && nd[chatId] && msg.type !== 'day') { delete nd[chatId]; c.messages.push({ type: 'day', text: 'HARI INI' }); }
    c.messages.push(msg); c.act = ++actCounter;
    if (c.hidden) c.hidden = false;
    return msg;
  };
  E.refreshAll = function () {
    if (!UI.cur) return;
    const n = UI.cur.name;
    if (n === 'chat' || n === 'wa' || n === 'home' || n === 'lock') UI.refresh();
  };
  E.ensureChat = function (id, o) {
    if (!S().chats[id]) {
      S().chats[id] = Object.assign({ id, kind: 'dm', messages: [{ type: 'day', text: 'HARI INI' }], unread: 0 }, o);
      S().order.splice(1, 0, id);
    }
    return S().chats[id];
  };
  E.sys = function (chatId, text) { E.push(chatId, { type: 'sys', text }); E.refreshAll(); };
  E.day = function (chatId, text) { E.push(chatId, { type: 'day', text }); };

  const isCreep = (from) => from === 'unknown' || from === 'sadewa';
  function personName(from) { return from.indexOf('x:') === 0 ? from.slice(2) : ((DATA.PEOPLE[from] || {}).name || from); }

  E.recv = async function (chatId, from, text, o) {
    o = o || {};
    const c = S().chats[chatId];
    if (E.skip) { E.push(chatId, { from, text, time: E.now(), type: o.type || 'text', caps: o.caps }); return; }
    await E.wait(o.pre != null ? o.pre : 300);
    const tt = o.typing != null ? o.typing : clamp(450 + text.length * 34, 650, 3600);
    if (tt > 0) {
      S().typing[chatId] = c.kind === 'group' ? personName(from) : true;
      E.refreshAll();
      await E.wait(tt);
      delete S().typing[chatId];
    }
    E.push(chatId, { from, text, time: E.now(), type: o.type || 'text', isNew: true, caps: o.caps, unread: true });
    const open = UI.isOn('chat', 'id', chatId);
    if (open) {
      SFX.play('msg_in', { vol: 0.26 });
      if (isCreep(from)) { SFX.play('vibrate', { vol: 0.18, dur: 0.16 }); SFX.vibrate(60); }
    } else {
      c.unread = (c.unread || 0) + 1;
      if (!o.silent) {
        SFX.play(isCreep(from) ? 'notif_unknown' : 'notif');
        SFX.play('vibrate', { dur: 0.3 }); SFX.vibrate(150);
        UI.banner({
          app: 'wa', title: c.name, body: (c.kind === 'group' ? personName(from) + ': ' : '') + text, caps: o.caps,
          onTap: () => UI.go('chat', { id: chatId })
        });
      }
    }
    E.refreshAll();
  };
  // beberapa pesan beruntun
  E.burst = async function (chatId, from, lines, o) {
    o = o || {};
    for (const l of lines) await E.recv(chatId, from, l, Object.assign({}, o, { typing: o.typing != null ? o.typing : undefined }));
  };

  /* ---------- balasan Nakula (terskrip) ---------- */
  E.say = function (chatId, text, o) {
    o = o || {};
    if (E.skip) { E.push(chatId, { from: 'me', text, time: E.now(), ticks: o.ticks != null ? o.ticks : 3, caps: o.caps, type: o.photo ? 'photo' : 'text', photo: o.photo }); if (o.deleteAfter) E.deleteLast(chatId); return Promise.resolve(); }
    return new Promise((resolve) => {
      UI.pending = { chat: chatId, text, o, state: 'wait', resolve };
      E.refreshAll();
      if (UI.isOn('chat', 'id', chatId) && UI.screens.chat.refresh) UI.screens.chat.refresh();
      if (E.auto || o.auto) { setTimeout(() => E.autoType(), 300 / E.speed); return; }
      // petunjuk kalau pemain diam / ada di layar lain
      let n = 0; const t0 = Date.now();
      const nudge = setInterval(() => {
        if (UI.pending == null || UI.pending.resolve !== resolve) { clearInterval(nudge); return; }
        if (Date.now() - t0 < PETUNJUK_SETELAH / E.speed) return;
        n++;
        const c = S().chats[chatId];
        if (UI.callOpen) return;
        if (!UI.isOn('chat', 'id', chatId)) {
          UI.hint('Balas di ' + c.name + ' ›', () => UI.go('chat', { id: chatId }), 5000);
        } else if (UI.pending.state === 'wait') {
          UI.hint('Ketuk kolom ketik untuk membalas', null, 4000);
        } else if (UI.pending.state === 'typed') {
          UI.hint('Tekan kirim ➤', null, 3000);
        }
      }, (o.nudge || 9000) / Math.max(1, E.speed / 4));
      UI.pending.nudge = nudge;
    });
  };
  E.autoType = async function () {
    const pd = UI.pending; if (!pd) return;
    if (!UI.isOn('chat', 'id', pd.chat)) UI.go('chat', { id: pd.chat });
    await sleep(120);
    E.startTyping();
  };

  const NEAR = { a: 's', s: 'a', d: 'f', e: 'r', r: 'e', i: 'o', o: 'i', u: 'y', n: 'm', m: 'n', k: 'l', l: 'k', g: 'h', h: 'g', t: 'r', b: 'v' };
  E.startTyping = async function () {
    const pd = UI.pending; if (!pd || pd.state !== 'wait') return;
    pd.state = 'typing'; pd.abort = false;
    UI.hideHint();
    const o = pd.o;
    APPS.keyboard(true);
    const base = o.speed === 'fast' ? 26 : o.speed === 'slow' ? 95 : o.speed === 'scared' ? 80 : 48;
    const fast = E.auto ? 4 : 1;
    let shown = '';
    const set = () => APPS.setBox(shown, true);
    const typeStr = async (str, spd) => {
      for (const ch of Array.from(str)) {
        if (pd.abort || !UI.isOn('chat', 'id', pd.chat)) throw new Error('abort');
        shown += ch; set(); APPS.keyHit(ch); SFX.play(ch === ' ' ? 'key_space' : 'key', { vol: 0.07 });
        let d = spd + Math.random() * spd * 0.8;
        if (ch === ' ') d += spd * 0.4;
        if (/[.,?!]/.test(ch)) d += spd * 2;
        await sleep(d / fast / E.speed);
      }
    };
    const backspace = async (n, spd) => {
      for (let i = 0; i < n; i++) {
        if (pd.abort || !UI.isOn('chat', 'id', pd.chat)) throw new Error('abort');
        shown = Array.from(shown).slice(0, -1).join(''); set(); APPS.keyHit('\b'); SFX.play('key_delete', { vol: 0.06 });
        await sleep((spd * 0.7) / fast / E.speed);
      }
    };
    try {
      if (o.redo) { await typeStr(o.redo, base); await sleep(500 / fast); await backspace(Array.from(o.redo).length, base); await sleep(400 / fast); }
      if (o.pauseFirst) await sleep(o.pauseFirst / fast);
      const chars = Array.from(pd.text);
      const typoAt = o.typo ? new Set([Math.floor(chars.length * 0.35), Math.floor(chars.length * 0.7)].filter(i => /[a-z]/i.test(chars[i] || ''))) : new Set();
      for (let i = 0; i < chars.length; i++) {
        if (typoAt.has(i)) { const w = NEAR[chars[i].toLowerCase()] || 'x'; await typeStr(w, base); await sleep(180 / fast); await backspace(1, base); }
        await typeStr(chars[i], base);
        if (o.hesitate && i === Math.floor(chars.length / 2)) await sleep(900 / fast);
      }
    } catch (e) {
      // pemain keluar dari chat saat mengetik
      console.warn('[ketik dibatalkan]', e && e.message, UI.cur && UI.cur.name);
      pd.state = 'wait'; pd.abort = false; APPS.keyboard(false);
      if (UI.pending === pd && UI.isOn('chat', 'id', pd.chat) && UI.screens.chat.refresh) UI.screens.chat.refresh();
      if (E.auto && UI.pending === pd) setTimeout(() => E.autoType(), 300);
      return;
    }
    pd.state = 'typed';
    APPS.setBox(pd.text, false); APPS.setSend(true);
    if (E.auto || o.autoSend) { await sleep(o.autoSend ? 500 : 150 / E.speed); E.commit(); }
  };
  E.commit = function () {
    const pd = UI.pending; if (!pd || pd.state !== 'typed') return;
    clearInterval(pd.nudge); UI.hideHint();
    UI.pending = null;
    APPS.keyboard(false);
    const o = pd.o;
    const msg = E.push(pd.chat, { from: 'me', text: pd.text, time: E.now(), ticks: 1, isNew: true, caps: o.caps, type: o.photo ? 'photo' : 'text', photo: o.photo });
    SFX.play('send');
    E.refreshAll();
    const finalTicks = o.ticks != null ? o.ticks : 3;
    if (finalTicks >= 2) setTimeout(() => { msg.ticks = 2; E.refreshAll(); }, 500);
    if (finalTicks >= 3) setTimeout(() => { msg.ticks = 3; E.refreshAll(); }, o.readAfter || 1300);
    if (o.deleteAfter) setTimeout(() => { E.deleteMsg(msg); }, o.deleteAfter);
    setTimeout(() => pd.resolve(msg), 250);
  };
  E.deleteMsg = function (msg) { msg.type = 'deleted'; msg.text = ''; E.refreshAll(); };
  E.deleteLast = function (chatId) { const c = S().chats[chatId]; for (let i = c.messages.length - 1; i >= 0; i--) if (c.messages[i].from === 'me') { E.deleteMsg(c.messages[i]); return; } };

  // HP mengetik sendiri (dikendalikan Sadewa)
  E.possess = async function (chatId, text, o) {
    const flick = o && o.flick != null ? o.flick : 3;
    if (E.skip) { E.push(chatId, { from: 'me', text, time: E.now(), ticks: 3 }); return; }
    S().flags.inputLocked = true;
    if (!UI.isOn('chat', 'id', chatId)) { UI.go('chat', { id: chatId }); await E.wait(700); }
    for (let i = 0; i < flick; i++) { APPS.keyboard(true); await E.wait(450); APPS.keyboard(false); await E.wait(380); }
    APPS.keyboard(true);
    await E.wait(400);
    let shown = '';
    for (const ch of Array.from(text)) {
      if (!UI.isOn('chat', 'id', chatId)) { UI.go('chat', { id: chatId }); await E.wait(200); APPS.keyboard(true); }
      shown += ch; APPS.setBox(shown, true); APPS.keyHit(ch); SFX.play(ch === ' ' ? 'key_space' : 'key', { vol: 0.07 });
      await E.wait(55 + Math.random() * 40);
    }
    APPS.setSend(true); await E.wait(500);
    APPS.keyboard(false);
    const msg = E.push(chatId, { from: 'me', text, time: E.now(), ticks: 1, isNew: true });
    SFX.play('send'); E.refreshAll();
    setTimeout(() => { msg.ticks = 3; E.refreshAll(); }, 900);
    S().flags.inputLocked = false;
  };

  /* ---------- menunggu aksi pemain ---------- */
  E.waitFor = function (evt, o) {
    o = o || {};
    if (E.skip) { if (o.skipDo) o.skipDo(); return Promise.resolve(); }
    if (o.already && o.already()) return Promise.resolve();
    return new Promise((resolve) => {
      let done = false, nudge, to; const t0 = Date.now();
      const off = UI.on(evt, (d) => {
        if (done) return;
        if (o.test && !o.test(d)) return;
        done = true; off(); clearInterval(nudge); clearTimeout(to);
        if (o.app && S().appPulse === o.app) S().appPulse = null;
        if (o.app) S().badges[o.app] = 0;
        UI.hideHint();
        resolve(d);
      });
      const doNudge = () => {
        if (done || UI.callOpen) return;
        if (Date.now() - t0 < PETUNJUK_SETELAH / E.speed) return;
        if (o.app) { S().appPulse = o.app; S().badges[o.app] = Math.max(1, S().badges[o.app] || 0); if (UI.cur && UI.cur.name === 'home') UI.render(true); }
        if (o.hint) UI.hint(o.hint, o.go ? () => { if (typeof o.go === 'function') o.go(); else UI.go(o.go.name, o.go.p || {}); } : null, 5500);
        if (o.onNudge) o.onNudge();
      };

      nudge = setInterval(doNudge, (o.every || 10000) / Math.max(1, E.speed / 4));
      if (o.timeout) to = setTimeout(() => { if (done) return; done = true; off(); clearInterval(nudge); UI.hideHint(); resolve('timeout'); }, o.timeout / E.speed);
      if (E.auto && o.auto) setTimeout(() => { if (!done) o.auto(); }, 400 / E.speed);
    });
  };

  /* ---------- telepon ---------- */
  E.log = function (r) { S().recents.unshift(r); };
  E.incomingCall = async function (o) {
    if (E.skip) return o.skipResult || 'timeout';
    UI.callOpen = true; UI.hideHint();
    if (E.auto) setTimeout(() => UI._callResolve && UI._callResolve(o.autoChoice || 'timeout'), 600);
    const r = await UI.callScreen.incoming(o);
    if (r !== 'accept') UI.callOpen = false;
    return r;
  };
  // panggilan keluar dari aplikasi Telepon
  E.callOut = async function (name, failText) {
    if (UI.callOpen) return;
    UI.callOpen = true;
    const c = document.getElementById('call');
    const ph = '<svg viewBox="0 0 24 24" fill="#fff"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>';
    c.className = 'call active';
    c.innerHTML = `<div class="call-top"><div class="av small">${UI.photo('avatar-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), ART.avatar(name.replace(/[^A-Za-z ]/g, ''), '#8e8e93'))}</div><div class="call-nm mid">${UI.esc(name)}</div><div class="call-st" id="co-st">memanggil…</div></div><div class="call-mid"></div><div class="call-btns one"><div class="cb-wrap"><button class="cb red" id="co-end"><span class="down">${ph}</span></button>Akhiri</div></div>`;
    c.hidden = false;
    const rb = SFX.play('ringback');
    let ended = false;
    const end = (txt) => { if (ended) return; ended = true; rb.stop(); const st = document.getElementById('co-st'); if (st && txt) st.textContent = txt; setTimeout(() => { c.hidden = true; c.innerHTML = ''; c.className = 'call'; UI.callOpen = false; SFX.play('call_end'); }, txt ? 1400 : 100); E.log({ name, kind: 'out', time: E.now(), n: 1 }); UI.emit('callout', name); };
    document.getElementById('co-end').onclick = (e) => { e.stopPropagation(); end(); };
    setTimeout(() => { const st = document.getElementById('co-st'); if (st && !ended) st.textContent = 'berdering…'; }, 1500);
    const creep = /Sadewa|1212/.test(name);
    if (failText) { setTimeout(() => end(failText), 3500); return; }
    setTimeout(() => end(creep ? 'nomor tidak dapat dihubungi' : 'tidak menjawab'), creep ? 4000 : 14000);
  };

  /* ---------- efek gabungan ---------- */
  E.time = (h, m, day) => { UI.setTime(h, m, day); };
  E.battery = (p, chg) => UI.setBattery(p, chg);
  E.sfx = (n, o) => (E.skip ? { stop() {} } : SFX.play(n, o));
  E.caption = (t, ms) => { if (!E.skip) UI.subtitle(t, ms); };
  E.thought = (t, ms) => { if (!E.skip) UI.thought(t, ms); };

  window.ENGINE = E;
})();
