/* =========================================================
   MAIN — menyalakan HP dan memulai cerita.
   Tanpa layar judul: game langsung terbuka di lock screen.
   Suara aktif setelah sentuhan pertama (aturan browser).
   Parameter URL (untuk uji coba):
     ?babak=4      langsung mulai dari Babak 4
     ?speed=3      percepat semua jeda
     ?auto=1       main otomatis (untuk tes)
   ========================================================= */
(function () {
  const q = new URLSearchParams(location.search);
  const S = DATA.makeState();
  UI.S = S;
  ENGINE.speed = Math.max(0.2, parseFloat(q.get('speed') || '1'));
  UI.speed = ENGINE.speed;
  ENGINE.auto = q.get('auto') === '1';

  APPS.bindClicks();
  UI.gestures();
  new MutationObserver(() => UI.statusTheme()).observe(document.getElementById('call'), { attributes: true, attributeFilter: ['hidden'] });
  try { UI.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  window.addEventListener('resize', UI.fit);
  document.getElementById('home-bar').addEventListener('click', (e) => {
    e.stopPropagation(); if (UI._skipBarClick) return;
    if (UI.callOpen || !document.getElementById('overlay').hidden) return;
    if (!UI.S.unlocked) { if (UI.cur && UI.cur.name !== 'pass') UI.go('pass'); } else UI.home();
  });

  // browser hanya mengizinkan suara setelah ada sentuhan: aktifkan audio di sentuhan pertama
  const wake = () => { SFX.init(); };
  ['pointerdown', 'touchstart', 'keydown'].forEach(ev => window.addEventListener(ev, wake, { passive: true }));

  async function start(from) {
    document.getElementById('device').hidden = false;
    UI.fit();
    UI.stack = [{ name: 'lock' }];
    UI.render();
    UI.status();
    SFX.init();
    await Promise.race([SFX.preload(), new Promise(r => setTimeout(r, 4000))]);
    setInterval(UI.tickClock, 15000 / ENGINE.speed);
    try { await STORY.run(from); } catch (e) { console.error(e); }
  }
  start(parseInt(q.get('babak') || '1', 10));
  window.__TM = { S, start };
})();
