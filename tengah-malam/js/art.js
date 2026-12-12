/* =========================================================
   ART — semua gambar dibuat sebagai SVG di sini, jadi game
   bisa jalan tanpa file gambar. Ganti dengan foto asli lewat
   assets/img/<nama>.jpg kalau mau (lihat README).
   ========================================================= */
(function () {
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let uid = 0;
  const id = (p) => p + (++uid);

  function avatar(label, color, emoji) {
    const t = emoji || esc(label).slice(0, 2).toUpperCase();
    return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="${color || '#8696a0'}"/><text x="50" y="50" dy=".35em" text-anchor="middle" font-family="-apple-system,Segoe UI,Roboto,sans-serif" font-size="${emoji ? 46 : 38}" font-weight="700" fill="#fff">${t}</text></svg>`;
  }
  function groupAvatar() {
    return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#dfe5e7"/><circle cx="36" cy="40" r="13" fill="#b4c0c6"/><circle cx="64" cy="40" r="13" fill="#fff"/><path d="M14 84c3-17 14-24 22-24s19 7 22 24z" fill="#b4c0c6"/><path d="M42 84c3-17 14-24 22-24s19 7 22 24z" fill="#fff"/></svg>`;
  }
  function unknownAvatar() {
    return `<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#dfe5e7"/><circle cx="50" cy="38" r="17" fill="#fff"/><path d="M18 90c4-22 18-31 32-31s28 9 32 31z" fill="#fff"/></svg>`;
  }

  /* wallpaper: empat sahabat di pantai saat senja (siluet) */
  function wallpaper() {
    const g = id('w');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2d5c"/><stop offset=".45" stop-color="#d9735a"/><stop offset=".62" stop-color="#f3b27a"/><stop offset=".63" stop-color="#3d5a7a"/><stop offset="1" stop-color="#1d2b3d"/></linearGradient></defs><rect width="390" height="844" fill="url(#${g})"/><circle cx="270" cy="500" r="48" fill="#ffd8a8" opacity=".85"/><g fill="#141824">${[70, 140, 215, 285].map((x, i) => `<circle cx="${x}" cy="${560 - (i % 2) * 8}" r="16"/><path d="M${x - 24} 680 q4-80 24-92 q20 12 24 92z"/><path d="M${x - 22} ${600} l-${18 + i * 2} -${26 + i * 3} M${x + 22} 600 l${18} -${30}" stroke="#141824" stroke-width="9" stroke-linecap="round"/>`).join('')}</g><rect y="676" width="390" height="168" fill="#e2c6a0" opacity=".25"/></svg>`;
  }
  const toURI = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);

  /* jalan malam; figure=true menambahkan sosok samar dekat tiang */
  function street(figure) {
    const g = id('s'), f = id('f');
    return `<svg viewBox="0 0 300 400" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="${g}" cx=".5" cy=".18" r=".6"><stop offset="0" stop-color="#e8c47a" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><filter id="${f}"><feGaussianBlur stdDeviation=".6"/></filter></defs>
    <rect width="300" height="400" fill="#07080b"/><rect width="300" height="400" fill="url(#${g})"/>
    <path d="M0 400 L120 170 L180 170 L300 400Z" fill="#14161b"/><path d="M148 175 L152 175 L160 400 L140 400Z" fill="#2a2a26" opacity=".6"/>
    <rect x="200" y="40" width="5" height="190" fill="#1d1f24"/><path d="M203 44 q-24 -6 -34 6" stroke="#1d1f24" stroke-width="4" fill="none"/><ellipse cx="168" cy="54" rx="9" ry="4" fill="#ffe2a3"/>
    <rect x="0" y="140" width="110" height="120" fill="#0d0f13"/><g fill="#191b20">${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${4 + i * 15}" y="210" width="3" height="50"/>`).join('')}<rect x="0" y="208" width="110" height="4"/></g>
    <rect x="232" y="120" width="68" height="140" fill="#0b0c10"/>
    <rect x="252" y="166" width="3" height="70" fill="#15171b"/>
    ${figure ? `<g filter="url(#${f})" opacity=".78"><circle cx="246" cy="181" r="3.1" fill="#16171b"/><path d="M242 185 h8 l1 20 h-10z" fill="#14151a"/><rect x="242.5" y="204" width="2.4" height="13" fill="#121317"/><rect x="246.5" y="204" width="2.4" height="13" fill="#121317"/><rect x="241" y="186" width="1.8" height="13" fill="#2a2c33"/><rect x="249.3" y="186" width="1.8" height="13" fill="#2a2c33"/></g>` : ''}
    <rect width="300" height="400" fill="#000" opacity=".12"/></svg>`;
  }
  function restArea() {
    return `<svg viewBox="0 0 300 300"><rect width="300" height="300" fill="#9fc2dd"/><rect y="170" width="300" height="130" fill="#7c7c7c"/><rect x="30" y="100" width="150" height="90" fill="#e9e3d0"/><rect x="30" y="92" width="150" height="14" fill="#c1392b"/><text x="105" y="140" font-size="16" font-family="sans-serif" text-anchor="middle" fill="#333" font-weight="700">REST AREA KM 72</text><rect x="200" y="140" width="80" height="50" rx="8" fill="#3d6a9e"/><circle cx="215" cy="192" r="9" fill="#222"/><circle cx="265" cy="192" r="9" fill="#222"/><rect x="60" y="210" width="70" height="60" rx="6" fill="#f2d16b"/><text x="95" y="246" font-size="12" text-anchor="middle" font-family="sans-serif">bakso + es teh</text></svg>`;
  }
  function screenshotReport() {
    return `<svg viewBox="0 0 300 300"><rect width="300" height="300" fill="#f4f4f4"/><rect width="300" height="32" fill="#1e6f43"/><text x="12" y="21" font-size="12" fill="#fff" font-family="sans-serif">Laporan_Akhir_Tahun_v3.xlsx</text>${Array.from({ length: 9 }, (_, i) => `<rect x="10" y="${44 + i * 20}" width="280" height="16" fill="${i % 2 ? '#fff' : '#eaeaea'}"/>`).join('')}<rect x="40" y="120" width="220" height="70" rx="6" fill="#fff" stroke="#c00" stroke-width="2"/><text x="150" y="150" text-anchor="middle" font-size="12" font-family="sans-serif" fill="#c00" font-weight="700">File tidak dapat dibuka</text><text x="150" y="170" text-anchor="middle" font-size="10" font-family="sans-serif" fill="#444">Format atau ekstensi tidak valid</text></svg>`;
  }
  function lunch() {
    return `<svg viewBox="0 0 300 300"><rect width="300" height="300" fill="#6b4b33"/><circle cx="150" cy="150" r="110" fill="#f4f1ea"/><circle cx="150" cy="150" r="90" fill="#fff"/><ellipse cx="130" cy="140" rx="45" ry="35" fill="#f7f3e8"/><path d="M160 120 q40 -10 50 30 q-20 25 -55 10z" fill="#c4682f"/><circle cx="185" cy="185" r="16" fill="#3c8d3a"/><circle cx="120" cy="190" r="10" fill="#d9a53a"/></svg>`;
  }
  function carDeparture() {
    return `<svg viewBox="0 0 300 300"><rect width="300" height="300" fill="#bcd3e6"/><rect y="190" width="300" height="110" fill="#555"/><rect x="60" y="120" width="190" height="80" rx="16" fill="#e0e0e0"/><rect x="80" y="130" width="70" height="35" rx="6" fill="#7aa6c9"/><rect x="160" y="130" width="70" height="35" rx="6" fill="#7aa6c9"/><circle cx="100" cy="200" r="20" fill="#222"/><circle cx="215" cy="200" r="20" fill="#222"/><text x="150" y="270" font-size="14" text-anchor="middle" font-family="sans-serif" fill="#fff" font-weight="700">BANDUNG OTW 🚗</text></svg>`;
  }
  function cake(open) {
    return `<svg viewBox="0 0 300 300"><rect width="300" height="300" fill="#1a1410"/><ellipse cx="150" cy="210" rx="110" ry="30" fill="#2a2018"/>${open ? '' : '<rect x="60" y="80" width="180" height="130" fill="#efe6d4" stroke="#c8b998"/>'}<ellipse cx="150" cy="190" rx="85" ry="22" fill="#3b2216"/><rect x="65" y="140" width="170" height="50" fill="#4a2a1a"/><ellipse cx="150" cy="140" rx="85" ry="22" fill="#5a3320"/><text x="150" y="146" text-anchor="middle" font-family="cursive,serif" font-size="22" fill="#fff8ec">12.12</text><rect x="122" y="100" width="6" height="30" fill="#f6d7e0"/><rect x="172" y="100" width="6" height="30" fill="#d9ecf6"/><path d="M125 100 q-5 -10 0 -16 q5 6 0 16" fill="#222"/><path d="M175 100 q-5 -10 0 -16 q5 6 0 16" fill="#222"/><path d="M120 128 q3 6 0 10" stroke="#f6d7e0" stroke-width="3" fill="none"/><path d="M170 128 q3 6 0 10" stroke="#d9ecf6" stroke-width="3" fill="none"/></svg>`;
  }
  function faceFront(mood) {
    // wajah Nakula dari kamera depan (siluet hangat, tanpa detail)
    const bg = mood === 'dark' ? '#0a0a0c' : '#2a2320';
    return `<svg viewBox="0 0 300 400"><rect width="300" height="400" fill="${bg}"/><radialGradient id="ff1" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#f0c9a4" stop-opacity="${mood === 'dark' ? .25 : .55}"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><rect width="300" height="400" fill="url(#ff1)"/><ellipse cx="150" cy="170" rx="70" ry="88" fill="${mood === 'dark' ? '#2a211c' : '#c99b78'}"/><path d="M80 140 q10 -80 70 -84 q60 4 70 84 q-20 -40 -70 -40 q-50 0 -70 40z" fill="#1b1512"/><path d="M60 400 q10 -110 90 -120 q80 10 90 120z" fill="${mood === 'dark' ? '#14110f' : '#3e4a5c'}"/>${mood === 'smile' ? '<path d="M125 205 q25 18 50 0" stroke="#7a4b3a" stroke-width="4" fill="none" stroke-linecap="round"/>' : ''}<circle cx="125" cy="165" r="4" fill="#2b1d16"/><circle cx="175" cy="165" r="4" fill="#2b1d16"/></svg>`;
  }
  function sleeping() {
    return `<svg viewBox="0 0 300 400"><rect width="300" height="400" fill="#06070a"/><rect x="0" y="0" width="300" height="400" fill="#16243a" opacity=".25"/><rect x="230" y="0" width="70" height="400" fill="#0c0d10"/><path d="M0 300 q150 -40 300 0 v100 h-300z" fill="#1d2230"/><ellipse cx="120" cy="250" rx="46" ry="34" fill="#2a2f3d"/><path d="M80 240 q40 -30 90 0" stroke="#11131a" stroke-width="16" fill="none"/><path d="M60 290 q120 -50 220 0" fill="#262c3a"/><text x="10" y="390" fill="#5c6270" font-size="11" font-family="monospace">00:4${Math.floor(Math.random() * 9)} · kamera depan</text></svg>`;
  }
  function desk() {
    return `<svg viewBox="0 0 300 400"><rect width="300" height="400" fill="#3a3f47"/><rect y="250" width="300" height="150" fill="#b89c7a"/><rect x="40" y="150" width="150" height="100" rx="6" fill="#1c1f24"/><rect x="48" y="158" width="134" height="80" fill="#4b7bb5"/><path d="M190 120 q40 -30 60 20 q-10 60 -60 70z" fill="#2b2420"/><ellipse cx="215" cy="160" rx="34" ry="42" fill="#c99b78"/><rect x="235" y="250" width="30" height="40" rx="4" fill="#efe9de"/><ellipse cx="250" cy="250" rx="15" ry="4" fill="#5b3b25"/><text x="10" y="390" fill="#ddd" font-size="11" font-family="monospace">Sel 10.12 · 14.02</text></svg>`;
  }
  function travel() {
    return `<svg viewBox="0 0 300 400"><rect width="300" height="400" fill="#202630"/><rect x="0" y="40" width="300" height="140" fill="#7f9db8"/><path d="M0 160 q80 -40 160 0 t140 -10 v40 h-300z" fill="#4c6b3b"/><rect x="0" y="180" width="300" height="220" fill="#1b1f27"/><ellipse cx="150" cy="260" rx="55" ry="68" fill="#b88a68"/><path d="M95 240 q10 -70 55 -72 q50 4 58 70 q-18 -32 -58 -32 q-40 0 -55 34z" fill="#1b1512"/><text x="10" y="390" fill="#ddd" font-size="11" font-family="monospace">travel · Jumat 18.40</text></svg>`;
  }
  function hallwayWindow() {
    return `<svg viewBox="0 0 300 400"><rect width="300" height="400" fill="#050506"/><rect x="0" y="0" width="300" height="400" fill="#1a1a14" opacity=".4"/><rect x="70" y="90" width="160" height="150" fill="#2b2a20"/><rect x="78" y="98" width="144" height="134" fill="#e8d6a0" opacity=".75"/><path d="M150 98 v134 M78 165 h144" stroke="#2b2a20" stroke-width="6"/><ellipse cx="120" cy="190" rx="16" ry="20" fill="#2b2216" opacity=".7"/><rect x="0" y="300" width="300" height="100" fill="#0e0e0c"/><text x="10" y="390" fill="#888" font-size="11" font-family="monospace">Jum 11.12 · 23.59 · lorong lt.2</text></svg>`;
  }
  function floorKnees() {
    return `<svg viewBox="0 0 300 400"><rect width="300" height="400" fill="#0b0b0e"/><radialGradient id="fk" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#e8d6a0" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><rect width="300" height="400" fill="url(#fk)"/><rect x="190" y="40" width="110" height="190" fill="#24283a"/><ellipse cx="130" cy="150" rx="38" ry="46" fill="#a87f60"/><path d="M92 130 q8 -48 38 -50 q34 2 40 48 q-14 -22 -40 -22 q-26 0 -38 24z" fill="#1b1512"/><path d="M70 330 q20 -120 60 -130 q40 10 60 130z" fill="#2f3546"/><ellipse cx="100" cy="245" rx="28" ry="22" fill="#3b4256"/><ellipse cx="160" cy="245" rx="28" ry="22" fill="#3b4256"/><path d="M110 260 q20 10 40 0 q-10 20 -40 0" stroke="#ddd" stroke-width="2" fill="none"/><text x="10" y="390" fill="#999" font-size="11" font-family="monospace">Sab 12.12 · 00.5x · kamera depan</text></svg>`;
  }
  function chatShot() {
    return `<svg viewBox="0 0 300 400"><rect width="300" height="400" fill="#efeae2"/><rect width="300" height="40" fill="#fff"/><text x="12" y="26" fill="#111b21" font-size="13" font-family="sans-serif" font-weight="700">Pria Pria Pemberani</text>${[['l', 'KULA. bales.'], ['r', 'maaf jun 🙏'], ['l', 'mas Kula udh pulang blm 🥺'], ['r', 'udah jalan. lewat indomaret'], ['l', 'beliin gua es krim']].map((m, i) => `<rect x="${m[0] === 'l' ? 10 : 110}" y="${56 + i * 54}" width="180" height="36" rx="8" fill="${m[0] === 'l' ? '#ffffff' : '#d9fdd3'}"/><text x="${m[0] === 'l' ? 20 : 120}" y="${79 + i * 54}" fill="#111b21" font-size="12" font-family="sans-serif">${esc(m[1])}</text>`).join('')}<rect x="0" y="360" width="300" height="40" fill="#b3261e" opacity=".85"/><text x="150" y="385" fill="#fff" font-size="12" text-anchor="middle" font-family="sans-serif" font-weight="700">Chrome (Windows) · tertaut</text></svg>`;
  }
  function privateBlur(n) {
    const hue = [12, 20, 28, 8][n % 4];
    return `<svg viewBox="0 0 300 400"><defs><filter id="pb${n}"><feGaussianBlur stdDeviation="26"/></filter></defs><rect width="300" height="400" fill="#0c0b0d"/><g filter="url(#pb${n})"><ellipse cx="${130 + n * 9}" cy="${190 + n * 7}" rx="90" ry="120" fill="hsl(${hue},30%,32%)"/><rect x="180" y="40" width="120" height="200" fill="#20253a"/></g></svg>`;
  }
  function genericSleep(n) { return sleeping(); }

  /* peta (gaya Google Maps) */
  function map(o) {
    o = o || {};
    const dot = o.dot || [120, 640];
    const R = 'M120 640 L120 520 L200 520 L200 360 L260 300 L260 196';
    const route = o.route ? `<path d="${R}" stroke="#1967d2" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".25"/><path d="${R}" stroke="#1a73e8" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="0 13"/>` : '';
    const left = o.left ? `<path d="M120 640 L120 560 L60 560" stroke="#1a73e8" stroke-width="8" fill="none" stroke-linecap="round" stroke-dasharray="0 13"/><g transform="translate(46 524)"><rect width="104" height="26" rx="13" fill="#fff" stroke="#dadce0"/><text x="52" y="17" fill="#1a73e8" font-size="12" text-anchor="middle" font-family="Roboto,Arial,sans-serif">← belok kiri</text></g>` : '';
    const blocks = [];
    const xs = [0, 60, 120, 200, 260, 330, 390], ys = [0, 120, 190, 300, 360, 520, 560, 640, 700, 844];
    let k = 0;
    for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) {
      const x0 = xs[i] + 9, y0 = ys[j] + 9, w = xs[i + 1] - xs[i] - 18, h = ys[j + 1] - ys[j] - 18;
      if (w < 14 || h < 14) continue;
      k++;
      if ((i === 4 && j === 1) || (i === 0 && j === 2)) continue; // taman
      const n = 1 + (k % 3);
      for (let q = 0; q < n; q++) { const bw = w / n - 4; blocks.push(`<rect x="${(x0 + q * (w / n) + 2).toFixed(1)}" y="${y0 + 2}" width="${bw.toFixed(1)}" height="${(h - 4).toFixed(1)}" rx="2"/>`); }
    }
    const minor = ['M0 120 H390', 'M0 190 H390', 'M0 300 H390', 'M0 360 H200', 'M0 560 H120', 'M0 700 H390', 'M60 0 V844', 'M120 0 V844', 'M330 0 V844', 'M200 360 V844'];
    const label = (x, y, t, rot) => `<text x="${x}" y="${y}" fill="#5f6368" font-size="10.5" font-family="Roboto,Arial,sans-serif" text-anchor="middle" ${rot ? `transform="rotate(${rot} ${x} ${y})"` : ''} stroke="#fff" stroke-width="3" paint-order="stroke">${t}</text>`;
    const pin = (x, y, c, glyph) => `<g transform="translate(${x} ${y})"><path d="M0 0c-9-11-14-17-14-24a14 14 0 0 1 28 0c0 7-5 13-14 24z" fill="${c}" stroke="#fff" stroke-width="1.5"/><circle cy="-24" r="5" fill="#fff" opacity=".95"/><text y="-20.5" font-size="9" text-anchor="middle">${glyph}</text></g>`;
    const poi = (x, y, c, glyph, name) => `<g><circle cx="${x}" cy="${y}" r="8" fill="${c}"/><text x="${x}" y="${y + 3.5}" font-size="9" text-anchor="middle" fill="#fff">${glyph}</text><text x="${x + 12}" y="${y + 4}" fill="${c}" font-size="10" font-family="Roboto,Arial,sans-serif" stroke="#fff" stroke-width="3" paint-order="stroke">${name}</text></g>`;
    return `<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="hd" cx="0" cy="1" r="1"><stop offset="0" stop-color="#1a73e8" stop-opacity=".45"/><stop offset="1" stop-color="#1a73e8" stop-opacity="0"/></radialGradient></defs>
      <rect width="390" height="844" fill="#f5f3f0"/>
      <path d="M-10 40 C80 70 140 20 230 50 S360 90 400 70 L400 105 C350 120 300 95 230 85 S90 105 -10 78z" fill="#aadaff"/>
      ${label(300, 82, 'Sungai Cikapundung', -6)}
      <rect x="273" y="133" width="44" height="44" rx="4" fill="#c5e8c5"/><rect x="13" y="203" width="34" height="84" rx="4" fill="#c5e8c5"/>
      <g fill="#e8e6e1">${blocks.join('')}</g>
      <g fill="none" stroke-linecap="round"><g stroke="#e3e1dc" stroke-width="13">${minor.map(d => `<path d="${d}"/>`).join('')}</g><g stroke="#ffffff" stroke-width="10">${minor.map(d => `<path d="${d}"/>`).join('')}</g>
        <path d="M0 520 H390" stroke="#e3e1dc" stroke-width="15"/><path d="M0 520 H390" stroke="#fff" stroke-width="12"/>
        <path d="M200 360 L260 300 L260 0 M260 300 L260 844" stroke="#f2b33d" stroke-width="18" stroke-linejoin="round"/><path d="M200 360 L260 300 L260 0 M260 300 L260 844" stroke="#fde293" stroke-width="14" stroke-linejoin="round"/></g>
      ${label(160, 515, 'Jl. Mawar')}${label(253, 250, 'Jl. Raya Utama', -90)}${label(92, 696, 'Jl. Melati')}${label(60, 296, 'Jl. Kenanga')}${label(116, 420, 'Gg. Sempit', -90)}${label(300, 185, 'Taman Kota')}
      ${poi(150, 590, '#f29900', '🛒', 'Indomaret')}${poi(300, 460, '#e8710a', '🍜', 'Warung Bu Ijah')}${poi(70, 420, '#1a73e8', '⛽', 'SPBU')}${poi(300, 760, '#c5221f', '🏥', 'Klinik 24 Jam')}
      ${route}${left}
      ${pin(120, 676, '#7e57c2', '🏢')}${label(150, 662, 'Kantor')}
      ${pin(260, 196, '#ea4335', '🏠')}${label(304, 178, 'Kos Bu Ratmi')}
      <g transform="translate(${dot[0]} ${dot[1]})"><circle r="30" fill="#1a73e8" opacity=".14"><animate attributeName="r" values="22;34;22" dur="2.4s" repeatCount="indefinite"/></circle><path d="M0 0 L-22 -46 A50 50 0 0 1 22 -46 Z" fill="url(#hd)"/><circle r="9.5" fill="#fff"/><circle r="7" fill="#1a73e8"/></g>
    </svg>`;
  }
  /* foto kartu ucapan "— S" di atas meja */
  function letterCard() {
    return `<svg viewBox="0 0 300 300"><defs><filter id="lcb"><feGaussianBlur stdDeviation="6"/></filter><radialGradient id="lcl" cx=".45" cy=".4" r=".8"><stop offset="0" stop-color="#5a4632"/><stop offset="1" stop-color="#1e1610"/></radialGradient></defs>
      <rect width="300" height="300" fill="url(#lcl)"/>
      <g opacity=".25" stroke="#000" stroke-width="2">${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${30 + i * 32} C80 ${20 + i * 32} 200 ${44 + i * 32} 300 ${28 + i * 32}" fill="none"/>`).join('')}</g>
      <rect x="58" y="62" width="196" height="150" rx="3" fill="#000" opacity=".45" filter="url(#lcb)" transform="rotate(-6 150 140)"/>
      <g transform="rotate(-6 150 140)"><rect x="50" y="52" width="196" height="150" rx="3" fill="#f3ead8"/><rect x="50" y="52" width="196" height="150" rx="3" fill="none" stroke="#d8ccb3"/>
      <g fill="#2a2018" font-family="'Segoe Script','Bradley Hand','Snell Roundhand',cursive" font-size="12.5"><text x="66" y="86">Saya sudah buat permohonan</text><text x="66" y="106">untuk kita berdua.</text><text x="66" y="136" font-size="15">Happy birthday to us.</text><text x="196" y="178" font-size="18">— S</text></g></g>
      <ellipse cx="236" cy="252" rx="40" ry="10" fill="#000" opacity=".35"/><path d="M200 230 q36 -20 74 0 v20 q-36 14 -74 0z" fill="#4a2c1a"/><path d="M200 230 q36 -20 74 0 q-36 16 -74 0z" fill="#6b3e22"/>
      <rect width="300" height="300" fill="#ffd9a0" opacity=".06"/></svg>`;
  }

  /* gambar kotak poster ending (merah-hitam) */
  function posterRoom() {
    return `<svg viewBox="0 0 220 150" preserveAspectRatio="xMidYMid slice"><defs><filter id="prn"><feTurbulence baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 0"/></filter></defs>
      <rect width="220" height="150" fill="#ff2a1f"/><rect x="0" y="0" width="220" height="150" fill="#000" opacity=".15"/>
      <path d="M70 150V24h70v126z" fill="#120404"/><path d="M140 24 l30 8 v118 l-30 0z" fill="#2a0806"/><path d="M78 40h54v40H78z" fill="#ff2a1f" opacity=".25"/>
      <path d="M150 60c6-6 14-6 18 2 4 8 2 22-2 32l-4 56h-14l-2-48c-6-10-4-34 4-42z" fill="#000"/><circle cx="160" cy="50" r="9" fill="#000"/>
      <path d="M20 150 L60 112 L64 116 L30 150z M180 20 l12 -8 4 6 -10 10z" fill="#000" opacity=".8"/>
      <rect width="220" height="150" filter="url(#prn)"/></svg>`;
  }
  function posterFriends() {
    const fig = (x, h) => `<g transform="translate(${x} 0)"><circle cx="0" cy="${150 - h}" r="${h * 0.09}"/><path d="M${-h * 0.12} ${150 - h * 0.86} h${h * 0.24} l${h * 0.06} ${h * 0.5} h${-h * 0.08} l-${h * 0.04} ${h * 0.36} h-${h * 0.08} l-${h * 0.04} -${h * 0.36} h-${h * 0.08}z"/><path d="M${-h * 0.12} ${150 - h * 0.8} l-${h * 0.18} ${h * 0.3}" stroke="#000" stroke-width="${h * 0.05}"/><path d="M${h * 0.12} ${150 - h * 0.8} l${h * 0.18} ${h * 0.3}" stroke="#000" stroke-width="${h * 0.05}"/></g>`;
    return `<svg viewBox="0 0 220 150" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="pfg" cx=".5" cy=".85" r=".7"><stop offset="0" stop-color="#ffd2c8"/><stop offset=".35" stop-color="#ff3b2a"/><stop offset="1" stop-color="#3a0503"/></radialGradient><filter id="pfn"><feTurbulence baseFrequency=".85" numOctaves="2" seed="9"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .5 0"/></filter></defs>
      <rect width="220" height="150" fill="url(#pfg)"/><g fill="#000">${fig(58, 92)}${fig(92, 100)}${fig(128, 96)}${fig(162, 88)}</g><rect y="138" width="220" height="12" fill="#000"/><rect width="220" height="150" filter="url(#pfn)"/></svg>`;
  }

  window.ART = { letterCard, posterRoom, posterFriends, cakeOpen: () => cake(true), streetFig: () => street(true), esc, avatar, groupAvatar, unknownAvatar, wallpaper, toURI, street, restArea, screenshotReport, lunch, carDeparture, cake, faceFront, sleeping, desk, travel, hallwayWindow, floorKnees, chatShot, privateBlur, genericSleep, map };
})();
