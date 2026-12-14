/* Intro: the promo video plays first on the home page, then fades into the ring.
   The whole file is downloaded before it starts, so it never stops to buffer, and
   nothing else on the page is painted while it plays (smooth on laptops). */
(() => {
  const box = document.getElementById('intro'), v = document.getElementById('introVideo');
  if (!box || !v) return;
  const body = document.body, bar = document.getElementById('introBar'), snd = document.getElementById('introSound'), lbar = document.getElementById('introLoadBar');
  const fr = () => (localStorage.getItem('lang') || 'fr') === 'fr';
  const label = () => { snd.querySelector('span').textContent = v.muted ? (fr() ? 'Activer le son' : 'Sound on') : (fr() ? 'Couper le son' : 'Sound off'); snd.setAttribute('aria-pressed', String(!v.muted)); };
  let loading = null;
  function load() {            // fetch the whole file once, with a progress bar
    if (loading) return loading;
    loading = (async () => {
      const r = await fetch(v.dataset.src); if (!r.ok || !r.body) throw new Error('video');
      const total = +r.headers.get('content-length') || 0, rd = r.body.getReader(), parts = []; let got = 0;
      for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; if (total) lbar.style.width = (100 * got / total) + '%'; }
      v.src = URL.createObjectURL(new Blob(parts, { type: 'video/mp4' }));
      await new Promise((ok, ko) => { v.oncanplaythrough = ok; v.onerror = ko; v.load(); });
    })();
    return loading;
  }
  let open_ = false;
  async function open() {
    open_ = true; box.classList.remove('out', 'ready'); body.classList.add('intro-on'); label();
    document.getElementById('introSkip').focus({ preventScroll: true });
    try { await load(); } catch (e) { close(); return; }
    if (!open_) return;
    box.classList.add('ready'); v.currentTime = 0;
    const p = v.play(); if (p && p.catch) p.catch(() => close());   // autoplay refused: go straight to the site
  }
  function close() {
    open_ = false; if (!body.classList.contains('intro-on')) return;
    box.classList.add('out'); v.pause();
    setTimeout(() => { body.classList.remove('intro-on'); box.classList.remove('out'); }, 800);
  }
  v.addEventListener('timeupdate', () => { if (v.duration) bar.style.width = (100 * v.currentTime / v.duration) + '%'; });
  v.addEventListener('ended', close);
  document.getElementById('introSkip').onclick = close;
  snd.onclick = () => { v.muted = !v.muted; label(); };
  addEventListener('keydown', e => { if (body.classList.contains('intro-on') && (e.key === 'Escape' || e.key === 'Enter')) { e.preventDefault(); close(); } }, true);
  document.getElementById('replay').onclick = open;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const h0 = new URL((performance.getEntriesByType('navigation')[0] || {}).name || location.href).hash;
  const home = !h0 || h0 === '#top';
  if (home && !reduce) open();
})();
