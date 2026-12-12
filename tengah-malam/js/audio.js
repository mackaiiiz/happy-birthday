/* =========================================================
   AUDIO
   Setiap suara punya nama. Kalau file assets/audio/<nama>.mp3
   ada, file itu yang diputar. Kalau tidak ada, dipakai suara
   sintetis (Web Audio) sebagai pengganti otomatis.
   Daftar lengkap nama file ada di assets/audio/README.md
   ========================================================= */
(function () {
  const FILES = [
    // HP & chat
    'notif', 'notif_unknown', 'msg_in', 'vibrate', 'key', 'key_space', 'key_delete', 'send', 'sent_tick',
    'ringtone', 'ringback', 'call_end', 'unlock', 'lock_error', 'shutter', 'power_off',
    // jalan
    'ambient_street', 'crickets', 'motor_pass', 'footsteps', 'footsteps_double', 'run_double',
    // kos: pagar, tangga, pintu, gerendel
    'gate', 'gate_open', 'gate_close', 'gate_lock', 'stairs', 'key_turn', 'door_open', 'door_close', 'bolt', 'door_lock',
    'room_tone', 'hum', 'mcb_click', 'light_buzz',
    // teror
    'knock', 'knock3', 'knock_hard', 'door_handle', 'key_insert', 'door_rattle', 'screw', 'screw_drop', 'bolt_outside',
    'steps_inside', 'steps_hall', 'bathroom_lock', 'drip', 'breath', 'heartbeat', 'sting',
    // ending
    'door_break', 'phone_throw', 'phone_hit', 'glitch', 'song_tonight',
    // telepon
    'groupcall_birthday', 'crowd', 'hum_fifth', 'phone_breath', 'typewriter', 'typewriter_return', 'sadewa_napas1', 'sadewa_napas2', 'sadewa_napas3', 'sadewa_napas4',
    'sadewa_call1', 'sadewa_call2', 'sadewa_call3', 'sadewa_call4',
    // rekaman telepon grup per baris (opsional): gc01.mp3 … gc30.mp3
    'gc01', 'gc02', 'gc03', 'gc04', 'gc05', 'gc06', 'gc07', 'gc08', 'gc09', 'gc10', 'gc11', 'gc12', 'gc13', 'gc14', 'gc15', 'gc16', 'gc17', 'gc18', 'gc19', 'gc20', 'gc21', 'gc22', 'gc23', 'gc24', 'gc25', 'gc26', 'gc27', 'gc28', 'gc29', 'gc30'
  ];

  /* Takaran volume file mp3: [vol acuan, kekerasan]. Kalau cerita memutar suara dengan vol = vol acuan,
     file terdengar sekeras "kekerasan" (0–1). Tanpa vol, dipakai kekerasan apa adanya.
     Nama yang tidak ada di sini (mis. rekaman suaramu sendiri) memakai rumus lama: vol × 2,5. */
  const MIXF = {
    typewriter: [0.5, 0.55], typewriter_return: [0.5, 0.6],
    breath: [0.16, 0.62], phone_breath: [0.12, 0.5], vibrate: [0.3, 0.5],
    sadewa_napas1: [0.12, 0.5], sadewa_napas2: [0.12, 0.5], sadewa_napas3: [0.12, 0.55], sadewa_napas4: [0.12, 0.55], heartbeat: [0.35, 0.8],
    footsteps_double: [0.45, 0.5], run_double: [0.5, 0.62], stairs: [0.5, 0.5], steps_hall: [0.35, 0.62], steps_inside: [0.5, 0.72],
    knock: [0.8, 0.8], knock3: [0.9, 0.88], knock_hard: [0.5, 1.0], door_handle: [0.5, 0.7], door_rattle: [0.5, 0.85],
    door_open: [0.07, 0.55], door_close: [0.5, 0.75], door_break: [1, 1.0], key_insert: [0.5, 0.6], key_turn: [0.5, 0.6],
    bolt: [0.5, 0.65], bolt_outside: [0.5, 0.7], bathroom_lock: [0.5, 0.65], screw: [0.3, 0.55], screw_drop: [0.5, 0.65],
    gate_open: [0.35, 0.6], gate_close: [0.5, 0.75], gate_lock: [0.5, 0.55],
    phone_throw: [0.9, 0.6], phone_hit: [1, 0.95], drip: [0.16, 0.5], hum: [0.05, 0.16], room_tone: [0.05, 0.22],
    light_buzz: [0.2, 0.35], mcb_click: [0.5, 0.65], shutter: [0.5, 0.45], motor_pass: [0.5, 0.35],
    ambient_street: [0.14, 0.42], crowd: [0.08, 0.34], hum_fifth: [0.08, 0.32], song_tonight: [0.35, 0.8]
  };
  const LOOPS = new Set(['phone_breath', 'sadewa_napas1', 'sadewa_napas2', 'sadewa_napas3', 'sadewa_napas4', 'crowd', 'ambient_street', 'crickets', 'footsteps', 'footsteps_double', 'run_double', 'heartbeat', 'room_tone', 'hum', 'screw', 'drip', 'breath', 'ringtone', 'ringback']);
  let ctx = null, master = null, noiseBuf = null;
  const buffers = {};
  const active = new Set();
  let muted = false;

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.9;
    // limiter: suara keras (dobrakan, gedoran) tidak pecah walau banyak suara berbunyi bersamaan
    const lim = ctx.createDynamicsCompressor();
    lim.threshold.value = -8; lim.knee.value = 6; lim.ratio.value = 14; lim.attack.value = 0.002; lim.release.value = 0.22;
    master.connect(lim); lim.connect(ctx.destination);
    const len = ctx.sampleRate * 2;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return ctx;
  }

  async function preload() {
    if (!ensure()) return;
    await Promise.all(FILES.map(async (n) => {
      try {
        const r = await fetch('assets/audio/' + n + '.mp3', { cache: 'force-cache' });
        if (!r.ok) return;
        const ab = await r.arrayBuffer();
        buffers[n] = await new Promise((res, rej) => ctx.decodeAudioData(ab, res, rej));
      } catch (e) { /* tidak ada file: pakai sintetis */ }
    }));
  }

  /* ---------- helper sintetis ---------- */
  const T = () => ctx.currentTime;
  function gainNode(v, dest) { const g = ctx.createGain(); g.gain.value = v; g.connect(dest || master); return g; }
  function osc(type, f, dest) { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.connect(dest); return o; }
  function noise(dest, loop) { const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = !!loop; s.connect(dest); return s; }
  function filt(type, f, q, dest) { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; if (q) b.Q.value = q; b.connect(dest); return b; }
  function env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  function blip(f, t, dur, vol, type, dest) {
    const g = gainNode(0, dest); const o = osc(type || 'sine', f, g);
    env(g, t, 0.005, vol, dur); o.start(t); o.stop(t + dur + 0.05);
  }
  function thud(t, f, vol, dur, dest) {
    const g = gainNode(0, dest); const o = osc('sine', f, g);
    o.frequency.setValueAtTime(f * 1.8, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.05);
    env(g, t, 0.004, vol, dur); o.start(t); o.stop(t + dur + 0.1);
    const g2 = gainNode(0, dest); const lp = filt('lowpass', 900, 0.7, g2); const n = noise(lp);
    env(g2, t, 0.002, vol * 0.5, 0.08); n.start(t); n.stop(t + 0.2);
  }
  function click(t, vol, f, dest) {
    const g = gainNode(0, dest); const hp = filt('bandpass', f || 3000, 2, g); const n = noise(hp);
    env(g, t, 0.001, vol, 0.03); n.start(t); n.stop(t + 0.06);
  }
  function step(t, vol, dest) {
    const g = gainNode(0, dest); const lp = filt('lowpass', 500 + Math.random() * 300, 1, g); const n = noise(lp);
    env(g, t, 0.003, vol, 0.12); n.start(t); n.stop(t + 0.2);
    const g2 = gainNode(0, dest); const bp = filt('bandpass', 2400, 3, g2); const n2 = noise(bp);
    env(g2, t + 0.01, 0.002, vol * 0.25, 0.05); n2.start(t); n2.stop(t + 0.1);
  }
  function loopHandle(fn, every, dest) {
    let stopped = false;
    const tick = () => { if (!stopped) fn(T()); };
    tick();
    const id = setInterval(tick, every);
    return { stop() { stopped = true; clearInterval(id); try { dest.gain.setTargetAtTime(0, T(), 0.2); } catch (e) {} } };
  }

  /* ---------- daftar suara sintetis ---------- */
  const SYN = {
    // ---- keyboard ala iPhone: "tik" kayu pendek ----
    key(o) { const t = T(), v = o.vol || 0.12, g = gainNode(0); const bp = filt('bandpass', 1750, 3.5, g); const n = noise(bp); env(g, t, 0.0008, v * 1.6, 0.022); n.start(t); n.stop(t + 0.05); const g2 = gainNode(0); const ob = osc('sine', 2100, g2); ob.frequency.setValueAtTime(2300, t); ob.frequency.exponentialRampToValueAtTime(900, t + 0.012); env(g2, t, 0.0005, v * 0.5, 0.012); ob.start(t); ob.stop(t + 0.03); return null; },
    key_space(o) { const t = T(), v = o.vol || 0.12, g = gainNode(0); const bp = filt('bandpass', 1100, 2.5, g); const n = noise(bp); env(g, t, 0.0008, v * 1.8, 0.03); n.start(t); n.stop(t + 0.06); return null; },
    key_delete(o) { const t = T(), v = o.vol || 0.1, g = gainNode(0); const bp = filt('bandpass', 1300, 3, g); const n = noise(bp); env(g, t, 0.0008, v * 1.7, 0.026); n.start(t); n.stop(t + 0.05); return null; },
    // ---- chat: pesan masuk saat chat terbuka (pop lembut) ----
    msg_in(o) { const t = T(), g = gainNode(0); const ob = osc('sine', 700, g); ob.frequency.setValueAtTime(620, t); ob.frequency.exponentialRampToValueAtTime(1350, t + 0.045); env(g, t, 0.004, o.vol || 0.28, 0.09); ob.start(t); ob.stop(t + 0.14); return null; },
    // ---- notifikasi banner: dua nada marimba pendek ----
    notif(o) { const t = T(), g = gainNode(o.vol || 0.34); [[1244.5, 0], [1661.2, 0.12]].forEach(([f, d]) => { const gg = gainNode(0, g); const a = osc('triangle', f, gg); env(gg, t + d, 0.003, 0.7, 0.22); a.start(t + d); a.stop(t + d + 0.3); const g2 = gainNode(0, g); const b = osc('sine', f * 3.98, g2); env(g2, t + d, 0.002, 0.14, 0.05); b.start(t + d); b.stop(t + d + 0.08); }); return null; },
    // ---- kirim pesan: "swup" naik pendek ----
    send(o) { const t = T(), g = gainNode(0); const ob = osc('sine', 500, g); ob.frequency.setValueAtTime(380, t); ob.frequency.exponentialRampToValueAtTime(1500, t + 0.07); env(g, t, 0.004, o.vol || 0.22, 0.08); ob.start(t); ob.stop(t + 0.12); const g2 = gainNode(0); const bp = filt('bandpass', 2400, 1.2, g2); const n = noise(bp); env(g2, t, 0.002, (o.vol || 0.22) * 0.25, 0.06); n.start(t); n.stop(t + 0.1); return null; },
    // ---- pagar besi kos ----
    gate_open(o) { const t = T(), g = gainNode(o.vol || 0.4); click(t, 0.8, 1400, g); const gg = gainNode(0, g); const a = osc('sawtooth', 320, filt('bandpass', 1300, 9, gg)); a.frequency.setValueAtTime(300, t + 0.15); a.frequency.linearRampToValueAtTime(520, t + 1.1); a.frequency.linearRampToValueAtTime(410, t + 1.5); env(gg, t + 0.15, 0.2, 0.25, 1.2); a.start(t + 0.15); a.stop(t + 1.7); return null; },
    gate_close(o) { const t = T(), g = gainNode(o.vol || 0.45); for (let i = 0; i < 3; i++) { const gg = gainNode(0, g); const bp = filt('bandpass', 900 + i * 700, 14, gg); const n = noise(bp); env(gg, t, 0.002, 0.9, 0.9 - i * 0.2); n.start(t); n.stop(t + 1); } thud(t, 95, 0.8, 0.35, g); return null; },
    gate_lock(o) { const t = T(), g = gainNode(o.vol || 0.4); for (let i = 0; i < 6; i++) click(t + i * 0.06 + Math.random() * 0.03, 0.4, 3500 + Math.random() * 2000, g); click(t + 0.6, 0.9, 2200, g); thud(t + 0.6, 400, 0.2, 0.04, g); return null; },
    // ---- pintu kamar ----
    key_turn(o) { const t = T(), g = gainNode(o.vol || 0.45); click(t, 0.5, 3200, g); click(t + 0.08, 0.4, 3600, g); click(t + 0.32, 0.9, 1600, g); thud(t + 0.32, 300, 0.25, 0.05, g); return null; },
    door_close(o) { const t = T(), g = gainNode(o.vol || 0.6); thud(t, 75, 0.9, 0.35, g); click(t + 0.01, 0.5, 1200, g); return null; },
    bolt(o) { const t = T(), g = gainNode(o.vol || 0.5); const gg = gainNode(0, g); const bp = filt('bandpass', 2600, 6, gg); const n = noise(bp); bp.frequency.setValueAtTime(1800, t); bp.frequency.linearRampToValueAtTime(3200, t + 0.28); gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(0.5, t + 0.04); gg.gain.setValueAtTime(0.5, t + 0.26); gg.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); n.start(t); n.stop(t + 0.32); click(t + 0.3, 1, 1500, g); thud(t + 0.3, 260, 0.3, 0.05, g); return null; },
    bolt_outside(o) { const t = T(), g = gainNode(o.vol || 0.45); const gg = gainNode(0, g); const bp = filt('bandpass', 1500, 5, gg); const n = noise(bp); bp.frequency.setValueAtTime(2600, t); bp.frequency.linearRampToValueAtTime(1300, t + 0.9); gg.gain.setValueAtTime(0.0001, t); gg.gain.exponentialRampToValueAtTime(0.4, t + 0.1); gg.gain.setValueAtTime(0.4, t + 0.85); gg.gain.exponentialRampToValueAtTime(0.0001, t + 0.95); n.start(t); n.stop(t + 1); click(t + 0.95, 0.8, 1300, g); return null; },
    // ---- ketukan ----
    knock(o) { const t = T(), g = gainNode(o.vol || 0.8); thud(t, 90, 0.9, 0.2, g); click(t, 0.3, 800, g); return null; },
    knock_hard(o) { const t = T(), g = gainNode(o.vol || 1); const sp = o.spacing || 0.32; for (let i = 0; i < (o.n || 4); i++) { thud(t + i * sp, 60, 1, 0.35, g); const gg = gainNode(0, g); const lp = filt('lowpass', 1800, 0.7, gg); const n = noise(lp); env(gg, t + i * sp, 0.002, 0.6, 0.18); n.start(t + i * sp); n.stop(t + i * sp + 0.25); } return null; },
    door_handle(o) { const t = T(), g = gainNode(o.vol || 0.55); for (let i = 0; i < (o.n || 3); i++) { const d = i * 0.55; click(t + d, 0.8, 2000, g); click(t + d + 0.12, 0.6, 2600, g); thud(t + d + 0.14, 200, 0.35, 0.06, g); click(t + d + 0.3, 0.7, 1800, g); } return null; },
    steps_hall(o) { const g = gainNode(o.vol || 0.4); for (let i = 0; i < (o.n || 6); i++) step(T() + i * 0.7, 0.45 + i * 0.05, g); return null; },
    // ---- HP dilempar ----
    phone_throw(o) { const t = T(), g = gainNode(0); const bp = filt('bandpass', 900, 0.9, g); const n = noise(bp); bp.frequency.setValueAtTime(500, t); bp.frequency.exponentialRampToValueAtTime(2600, t + 0.25); bp.frequency.exponentialRampToValueAtTime(700, t + 0.45); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(o.vol || 0.6, t + 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45); n.start(t); n.stop(t + 0.5); return null; },
    power_off(o) { const t = T(), g = gainNode(0); const a = osc('sine', 2200, g); a.frequency.setValueAtTime(2400, t); a.frequency.exponentialRampToValueAtTime(60, t + 0.5); env(g, t, 0.005, o.vol || 0.3, 0.5); a.start(t); a.stop(t + 0.6); click(t, 0.6, 1200, gainNode(o.vol || 0.3)); return null; },
    crowd(o) { return SYN.groupcall_birthday(o); },
    notif_unknown(o) { const t = T(), g = gainNode(o.vol || 0.4); blip(740, t, 0.25, 0.5, 'triangle', g); blip(698, t + 0.16, 0.45, 0.45, 'triangle', g); return null; },
    vibrate(o) {
      const t = T(), dur = o.dur || 0.45, g = gainNode(0); const ob = osc('sawtooth', 150, filt('lowpass', 260, 1, g));
      const lfo = osc('square', 26, ctx.createGain()); const lg = ctx.createGain(); lg.gain.value = 0.12; lfo.disconnect(); lfo.connect(lg); lg.connect(g.gain);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime((o.vol || 0.3), t + 0.02); g.gain.setValueAtTime((o.vol || 0.3), t + dur); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.05);
      ob.start(t); lfo.start(t); ob.stop(t + dur + 0.1); lfo.stop(t + dur + 0.1); return null;
    },
    sent_tick(o) { blip(2000, T(), 0.05, o.vol || 0.08); return null; },
    ringtone(o) {
      const g = gainNode(o.vol || 0.32);
      const pat = [659, 880, 784, 988, 880, 659];
      return loopHandle((t) => { pat.forEach((f, i) => { blip(f, t + i * 0.16, 0.22, 0.55, 'triangle', g); blip(f * 2, t + i * 0.16, 0.12, 0.12, 'sine', g); }); }, 2600, g);
    },
    ringback(o) { const g = gainNode(o.vol || 0.18); return loopHandle((t) => { const gg = gainNode(0, g); const ob = osc('sine', 425, gg); gg.gain.setValueAtTime(0, t); gg.gain.linearRampToValueAtTime(0.6, t + 0.02); gg.gain.setValueAtTime(0.6, t + 1); gg.gain.linearRampToValueAtTime(0, t + 1.03); ob.start(t); ob.stop(t + 1.1); }, 4000, g); },
    call_end(o) { const t = T(), g = gainNode(o.vol || 0.25); blip(480, t, 0.15, 0.5, 'sine', g); blip(380, t + 0.18, 0.2, 0.5, 'sine', g); return null; },
    unlock(o) { const t = T(); click(t, o.vol || 0.25, 1800); click(t + 0.05, (o.vol || 0.25) * 0.7, 3000); return null; },
    lock_error(o) { const t = T(), g = gainNode(o.vol || 0.2); blip(220, t, 0.12, 0.5, 'square', g); blip(196, t + 0.13, 0.15, 0.5, 'square', g); return null; },
    ambient_street(o) {
      const g = gainNode(0); g.gain.setTargetAtTime(o.vol || 0.12, T(), 1.5);
      const lp = filt('lowpass', 420, 0.5, g); const n = noise(lp, true); n.start();
      const lfo = osc('sine', 0.09, ctx.createGain()); lfo.disconnect(); const lg = ctx.createGain(); lg.gain.value = 180; lfo.connect(lg); lg.connect(lp.frequency); lfo.start();
      const cr = SYN.crickets({ vol: (o.vol || 0.12) * 0.5, inner: true });
      return { stop() { g.gain.setTargetAtTime(0, T(), 0.6); setTimeout(() => { try { n.stop(); lfo.stop(); } catch (e) {} }, 2500); cr.stop(); } };
    },
    crickets(o) {
      const g = gainNode(o.vol || 0.06);
      return loopHandle((t) => { const base = 4200 + Math.random() * 600; for (let k = 0; k < 3; k++) { for (let i = 0; i < 4; i++) blip(base, t + k * 0.42 + i * 0.045, 0.03, 0.4, 'sine', g); } }, 1700 + Math.random() * 400, g);
    },
    motor_pass(o) { const t = T(), g = gainNode(0); const ob = osc('sawtooth', 70, filt('lowpass', 600, 1, g)); ob.frequency.setValueAtTime(60, t); ob.frequency.linearRampToValueAtTime(95, t + 2); ob.frequency.linearRampToValueAtTime(55, t + 4.5); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(o.vol || 0.12, t + 2); g.gain.exponentialRampToValueAtTime(0.0001, t + 4.5); ob.start(t); ob.stop(t + 4.6); return null; },
    footsteps(o) { const g = gainNode(o.vol || 0.45); let i = 0; return loopHandle((t) => { step(t, 0.6 + (i++ % 2) * 0.1, g); }, o.every || 560, g); },
    footsteps_double(o) { const g = gainNode(o.vol || 0.45); let i = 0; return loopHandle((t) => { step(t, 0.6, g); if (Math.random() < (o.p || 0.5)) step(t + 0.14 + Math.random() * 0.05, 0.35, g); i++; }, 560, g); },
    run_double(o) { const g = gainNode(o.vol || 0.5); return loopHandle((t) => { step(t, 0.8, g); step(t + 0.09, 0.55, g); }, 300, g); },
    gate(o) { const t = T(), g = gainNode(o.vol || 0.35); [0, 0.08, 0.5].forEach((d, i) => { const gg = gainNode(0, g); const bp = filt('bandpass', 1200 + i * 500, 8, gg); const n = noise(bp); env(gg, t + d, 0.002, 0.8, 0.5); n.start(t + d); n.stop(t + d + 0.6); }); thud(t + 0.5, 90, 0.6, 0.3, g); return null; },
    stairs(o) { const g = gainNode(o.vol || 0.4); for (let i = 0; i < 10; i++) step(T() + i * 0.32, 0.5, g); return null; },
    door_lock(o) { const t = T(), g = gainNode(o.vol || 0.4); thud(t, 110, 0.6, 0.25, g); click(t + 0.5, 0.6, 2500, g); click(t + 0.6, 0.5, 1800, g); click(t + 1.2, 0.7, 1200, g); click(t + 1.3, 0.4, 900, g); return null; },
    room_tone(o) { const g = gainNode(0); g.gain.setTargetAtTime(o.vol || 0.05, T(), 1); const lp = filt('lowpass', 250, 0.5, g); const n = noise(lp, true); n.start(); return { stop() { g.gain.setTargetAtTime(0, T(), 0.3); setTimeout(() => { try { n.stop(); } catch (e) {} }, 1500); } }; },
    hum(o) { const g = gainNode(0); g.gain.setTargetAtTime(o.vol || 0.06, T(), 0.3); const a = osc('sawtooth', 50, filt('lowpass', 400, 2, g)); const b = osc('sine', 100, g); a.start(); b.start(); return { stop() { g.gain.setTargetAtTime(0, T(), 0.2); setTimeout(() => { try { a.stop(); b.stop(); } catch (e) {} }, 1200); } }; },
    light_buzz(o) { const t = T(), g = gainNode(0); const a = osc('square', 100, filt('bandpass', 1500, 1, g)); env(g, t, 0.01, o.vol || 0.15, 0.5); a.start(t); a.stop(t + 0.6); return null; },
    mcb_click(o) { const t = T(), g = gainNode(o.vol || 0.6); click(t, 0.9, 1500, g); thud(t, 180, 0.3, 0.08, g); return null; },
    knock3(o) { const t = T(), g = gainNode(o.vol || 0.8); const sp = o.spacing || 0.55; for (let i = 0; i < 3; i++) thud(t + i * sp, 85, 0.9, 0.22, g); return null; },
    key_insert(o) { const t = T(), g = gainNode(o.vol || 0.45); for (let i = 0; i < 5; i++) click(t + i * 0.07, 0.5, 3000 + i * 300, g); click(t + 0.9, 0.8, 1500, g); return null; },
    door_rattle(o) { const t = T(), g = gainNode(o.vol || 0.6); for (let i = 0; i < 7; i++) { thud(t + i * 0.11, 120, 0.5, 0.08, g); click(t + i * 0.11, 0.4, 2000, g); } return null; },
    screw(o) { const g = gainNode(o.vol || 0.3); return loopHandle((t) => { for (let i = 0; i < 6; i++) { const gg = gainNode(0, g); const bp = filt('bandpass', 2600 + Math.random() * 800, 12, gg); const n = noise(bp); env(gg, t + i * 0.13, 0.01, 0.7, 0.09); n.start(t + i * 0.13); n.stop(t + i * 0.13 + 0.12); } }, 1300, g); },
    screw_drop(o) { const t = T(), g = gainNode(o.vol || 0.4); [0, 0.18, 0.31, 0.4, 0.46].forEach((d, i) => blip(3200 - i * 150, t + d, 0.08, 0.6 - i * 0.1, 'triangle', g)); return null; },
    door_open(o) { const t = T(), g = gainNode(0); const ob = osc('sawtooth', 180, filt('bandpass', 700, 6, g)); ob.frequency.setValueAtTime(160, t); ob.frequency.linearRampToValueAtTime(260, t + 1.6); env(g, t, 0.3, o.vol || 0.08, 1.4); ob.start(t); ob.stop(t + 1.9); return null; },
    steps_inside(o) { const g = gainNode(o.vol || 0.5); for (let i = 0; i < (o.n || 6); i++) step(T() + i * 0.85, 0.55, g); return null; },
    bathroom_lock(o) { const t = T(), g = gainNode(o.vol || 0.5); thud(t, 120, 0.8, 0.2, g); click(t + 0.25, 0.8, 2200, g); return null; },
    drip(o) { const g = gainNode(o.vol || 0.18); return loopHandle((t) => { const gg = gainNode(0, g); const ob = osc('sine', 1400, gg); ob.frequency.setValueAtTime(1600, t); ob.frequency.exponentialRampToValueAtTime(500, t + 0.07); env(gg, t, 0.002, 0.7, 0.09); ob.start(t); ob.stop(t + 0.12); }, 1900, g); },
    breath(o) { const g = gainNode(o.vol || 0.18); return loopHandle((t) => { [0, 0.75].forEach((d, i) => { const gg = gainNode(0, g); const bp = filt('bandpass', i ? 600 : 900, 0.8, gg); const n = noise(bp); gg.gain.setValueAtTime(0.0001, t + d); gg.gain.exponentialRampToValueAtTime(0.5, t + d + 0.3); gg.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.65); n.start(t + d); n.stop(t + d + 0.7); }); }, o.every || 1500, g); },
    heartbeat(o) { const g = gainNode(o.vol || 0.6); return loopHandle((t) => { thud(t, 55, 0.9, 0.15, g); thud(t + 0.24, 50, 0.6, 0.15, g); }, o.every || 820, g); },
    door_break(o) {
      const t = T(), g = gainNode(o.vol || 1);
      thud(t, 45, 1, 0.9, g); thud(t + 0.02, 70, 0.9, 0.5, g);
      const gg = gainNode(0, g); const lp = filt('lowpass', 3000, 0.5, gg); const n = noise(lp); env(gg, t, 0.003, 1, 1.2); n.start(t); n.stop(t + 1.4);
      for (let i = 0; i < 14; i++) click(t + 0.05 + Math.random() * 0.5, 0.7, 1500 + Math.random() * 3000, g);
      return null;
    },
    phone_hit(o) { const t = T(), g = gainNode(o.vol || 0.9); thud(t, 300, 0.8, 0.1, g); for (let i = 0; i < 6; i++) blip(4000 + Math.random() * 3000, t + 0.01 + i * 0.015, 0.08, 0.3, 'square', g); thud(t + 0.28, 260, 0.5, 0.08, g); thud(t + 0.42, 240, 0.3, 0.06, g); return null; },
    glitch(o) {
      const t = T(), g = gainNode(o.vol || 0.5); const dur = o.dur || 1.6;
      for (let i = 0; i < dur * 22; i++) { const s = t + i / 22; const gg = gainNode(0, g); const ob = osc('square', 80 + Math.random() * 2400, gg); env(gg, s, 0.001, 0.5, 0.035); ob.start(s); ob.stop(s + 0.05); }
      const gn = gainNode(0, g); const n = noise(gn); gn.gain.setValueAtTime(0.4, t); gn.gain.setValueAtTime(0, t + dur); n.start(t); n.stop(t + dur);
      return null;
    },
    shutter(o) { const t = T(), g = gainNode(o.vol || 0.5); click(t, 0.9, 2500, g); click(t + 0.08, 0.7, 1800, g); return null; },
    sting(o) { const t = T(), g = gainNode(0); const a = osc('sawtooth', 55, filt('lowpass', 900, 2, g)); const b = osc('sawtooth', 58.3, g); env(g, t, 0.05, o.vol || 0.18, 2.5); a.start(t); b.start(t); a.stop(t + 2.8); b.stop(t + 2.8); return null; },
    groupcall_birthday(o) {
      // pengganti: keramaian rumah (suara orang samar) — rekaman nyanyian asli bisa diisi lewat file
      const g = gainNode(0); g.gain.setTargetAtTime(o.vol || 0.14, T(), 0.4);
      const bp = filt('bandpass', 700, 0.6, g); const n = noise(bp, true); n.start();
      const lfo = osc('sine', 3.3, ctx.createGain()); lfo.disconnect(); const lg = ctx.createGain(); lg.gain.value = 300; lfo.connect(lg); lg.connect(bp.frequency); lfo.start();
      return { stop() { g.gain.setTargetAtTime(0, T(), 0.3); setTimeout(() => { try { n.stop(); lfo.stop(); } catch (e) {} }, 1500); } };
    },
    hum_fifth(o) {
      // dengungan pelan peserta kelima: nada rendah yang bergerak lambat
      const g = gainNode(0); g.gain.setTargetAtTime(o.vol || 0.05, T(), 1.5);
      const notes = [146.8, 164.8, 146.8, 196, 185, 146.8, 164.8, 146.8, 220, 196];
      const ob = osc('triangle', notes[0], filt('lowpass', 500, 1, g)); const t = T();
      notes.forEach((f, i) => ob.frequency.setTargetAtTime(f, t + i * 0.9, 0.12)); ob.start(t);
      return { stop() { g.gain.setTargetAtTime(0, T(), 0.4); setTimeout(() => { try { ob.stop(); } catch (e) {} }, 1500); } };
    },
    song_tonight(o) {
      // pengganti sementara: kotak musik (melodi orisinal, bukan lagu aslinya) + derak piringan hitam
      const g = gainNode(0); g.gain.setTargetAtTime(o.vol || 0.22, T(), 2.5);
      const lp = filt('lowpass', 2600, 0.7, g);
      const cr = gainNode(0.035, g); const hp = filt('highpass', 3000, 0.5, cr); const n = noise(hp, true); n.start();
      const prog = [[220, 261.6, 329.6], [174.6, 220, 261.6], [196, 246.9, 293.7], [164.8, 207.7, 246.9]];
      const mel = [659.3, 587.3, 523.3, 493.9, 523.3, 440, 493.9, 392, 440, 523.3, 493.9, 440, 415.3, 440, 493.9, 329.6];
      let bar = 0;
      const h = loopHandle((t) => {
        const ch = prog[bar % 4];
        for (let i = 0; i < 3; i++) blip(ch[i], t + i * 0.55, 1.3, 0.18, 'sine', lp);
        for (let i = 0; i < 4; i++) { const f = mel[(bar * 4 + i) % mel.length]; blip(f, t + i * 0.42, 0.9, 0.22, 'sine', lp); blip(f * 2, t + i * 0.42, 0.4, 0.05, 'sine', lp); }
        bar++;
      }, 1680, g);
      return { stop() { h.stop(); setTimeout(() => { try { n.stop(); } catch (e) {} }, 2000); } };
    },
    sadewa_call1() { return null; }, sadewa_call2() { return null; }, sadewa_call3() { return null; }, sadewa_call4() { return null; }
  };

  function playBuffer(name, o) {
    const src = ctx.createBufferSource(); src.buffer = buffers[name]; src.loop = o.loop != null ? !!o.loop : LOOPS.has(name);
    if (o.rate) src.playbackRate.value = o.rate;
    const mf = MIXF[name];
    const vol = mf ? (o.vol == null ? mf[1] : (o.vol / mf[0]) * mf[1]) : (o.vol == null ? 1 : o.vol * (o.fileBoost || 2.5));
    const g = gainNode(0); g.gain.setTargetAtTime(vol, T(), o.fade || 0.01);
    src.connect(g); src.start();
    const h = { name, stop(f) { try { g.gain.setTargetAtTime(0, T(), f || 0.08); setTimeout(() => { try { src.stop(); } catch (e) {} }, 800); } catch (e) {} }, duration: buffers[name].duration, ended: new Promise(r => src.onended = r) };
    return h;
  }

  const A = {
    init() { ensure(); if (ctx && ctx.state === 'suspended') ctx.resume(); },
    preload,
    has(name) { return !!buffers[name]; },
    duration(name) { return buffers[name] ? buffers[name].duration : 0; },
    play(name, o) {
      o = o || {};
      if (!ensure() || muted) return { stop() {} };
      if (ctx.state === 'suspended') ctx.resume();
      let h;
      if (buffers[name]) h = playBuffer(name, o);
      else if (SYN[name]) { try { h = SYN[name](o); } catch (e) { h = null; } }
      if (!h) return { stop() {} };
      h.name = name; active.add(h);
      const s = h.stop.bind(h); h.stop = (f) => { active.delete(h); s(f); };
      return h;
    },
    stopAll(f) { active.forEach(h => { try { h.stop(f); } catch (e) {} }); active.clear(); },
    silence(on) { if (!master) return; master.gain.setTargetAtTime(on ? 0 : 0.9, T(), on ? 0.02 : 0.3); },
    vibrate(ms) { try { if (navigator.vibrate) navigator.vibrate(ms || 200); } catch (e) {} },
    speak(text, o) {
      // suara Sadewa saat telepon: pakai file kalau ada, kalau tidak pakai text-to-speech browser
      return new Promise((resolve) => {
        try {
          if (!('speechSynthesis' in window)) return resolve();
          const u = new SpeechSynthesisUtterance(text);
          const vs = speechSynthesis.getVoices();
          const v = vs.find(v => /id(-|_)ID/i.test(v.lang) && /male|pria|ardi/i.test(v.name)) || vs.find(v => /id(-|_)ID/i.test(v.lang));
          if (v) u.voice = v; u.lang = (v && v.lang) || 'id-ID';
          u.rate = (o && o.rate) || 0.82; u.pitch = (o && o.pitch) || 0.55; u.volume = 0.9;
          u.onend = resolve; u.onerror = resolve;
          speechSynthesis.cancel(); speechSynthesis.speak(u);
          setTimeout(resolve, 20000);
        } catch (e) { resolve(); }
      });
    },
    stopSpeak() { try { speechSynthesis.cancel(); } catch (e) {} },
    get ctx() { return ctx; },
    FILES
  };
  window.SFX = A;
})();
