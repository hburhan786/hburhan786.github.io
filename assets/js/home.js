// The scene behind the whole site: a rainy street at night seen through clear glass.
// Home: gold rings and nine glass project cards. Project pages: the camera walks down the street, light rain.
(function () {
  const S = window.SITE, H = window.HOME, $ = i => document.getElementById(i);
  const canvas = $('ring'), stage = $('ringStage'), fb = $('ringFallback'), deck = $('deck'), pick = $('pick'), body = document.body;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = o => (o && typeof o === 'object' && !Array.isArray(o)) ? (o[H.lang()] ?? o.fr) : o;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const value = p => { const m = S.map[p.id]; return H.lang() === 'en' && m.en_v ? m.en_v : m.v; };

  // plain links: shown when 3D is missing, and always there for screen readers and keyboards
  function links() { fb.innerHTML = S.projects.map(p => `<a href="#${p.id}"><span class="ic">${H.svgI(S.map[p.id].icon)}</span><b>${esc(value(p))}</b><small>${esc(S.map[p.id][H.lang()])}</small><em>${esc(p.name)}</em></a>`).join(''); }

  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); if (!renderer.capabilities.isWebGL2) throw 0; }
  catch (e) { body.classList.add('no3d'); stage.classList.add('flat'); window.buildHome = links; links(); return; }
  renderer.autoClear = false; renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .1, 400);
  const city = new City(scene), rings = new Rings(scene, S, () => H.lang()), water = new Water(renderer);

  // two steps: the street and rings first, then the front glass cards that bend that picture
  const target = new THREE.WebGLRenderTarget(4, 4, { samples: 4 }), full = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false });
  const copy = new THREE.Scene(), quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { m: { value: target.texture } }, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;uniform sampler2D m;void main(){gl_FragColor=vec4(texture2D(m,u).rgb,0.);}' }));
  quad.frustumCulled = false; copy.add(quad);
  rings.setBackground(target.texture); water.uniforms.tS.value = full.texture;

  // quality follows the device: resolution drops before smoothness does
  let W, Hh, narrow, q = 1;
  function size() {
    W = innerWidth; Hh = innerHeight; narrow = W / Hh < .9;
    const dpr = Math.min(devicePixelRatio || 1, 2), s = Math.max(.7, Math.min(dpr, 1.6) * q), w = Math.round(W * s), h = Math.round(Hh * s);
    renderer.setPixelRatio(Math.max(1, dpr * (.6 + .4 * q))); renderer.setSize(W, Hh, false); target.setSize(w, h); full.setSize(w, h); rings.res.set(w, h);
    city.resize(W * .5 * Math.max(q, .6), Hh * .5 * Math.max(q, .6)); water.resize(W, Hh, Math.min(dpr, 1.5) * (q < .6 ? .7 : 1));
    rings.px.value = Hh * s / 100; rings.layout(narrow);
    cam.aspect = W / Hh; cam.fov = narrow ? 62 : 46; cam.updateProjectionMatrix();
  }

  let spin = 0, vel = 0, t = 40, mx = 0, my = 0, amount = 1, walk = 0, drag = null, odd = 0;
  const page = () => deck.clientWidth ? deck.scrollLeft / deck.clientWidth : 0;
  function update(dt, ease) {
    t += dt; if (!drag) { spin += (rings.selected ? 0 : dt * .09) + vel * dt; vel *= Math.exp(-dt * 1.8); }
    walk += (page() - walk) * ease; const away = Math.min(1, Math.max(0, walk));
    cam.position.set(mx * .5 + Math.sin(t * .13) * .22, 2.35 + my * .2 + Math.sin(t * .17) * .08, (narrow ? 11 : 12) - away * 8 - Math.max(0, walk - 1) * 4.2);
    cam.lookAt(mx * .2, narrow ? 4.4 : 4, cam.position.z - 18); cam.updateMatrixWorld();
    city.U.t.value = t; rings.update(t, spin, cam, city, narrow, ease, away);
    amount += ((rings.selected || away > .5 ? .3 : 1) - amount) * Math.min(1, dt * 2 + (ease === 1 ? 1 : 0)); water.amount = amount; city.rain.value = .35 + .65 * amount;
    water.uniforms.t.value = t; water.step(dt);
  }
  function render() {
    odd ^= 1; if ((q > .8 && H.active()) || odd || reduce) city.reflect(renderer, cam);
    renderer.setRenderTarget(target); renderer.setClearColor(0, 1); renderer.clear(); cam.layers.set(0); renderer.render(scene, cam);
    renderer.setRenderTarget(full); renderer.render(copy, cam); cam.layers.set(1); renderer.render(scene, cam);
    water.draw(null);
  }

  let last = 0, sum = 0, n = 0, calm = 0, raf = 0, skip = 0;
  const chip = window.SHOW_FPS || /[?&]fps/.test(location.search) ? body.appendChild(Object.assign(document.createElement('div'), { className: 'fps', textContent: 'fps' })) : null;
  function meter(d) {
    sum += d; n++; if (sum < 1) return;
    const fps = n / sum; sum = n = 0; if (chip) chip.textContent = Math.round(fps) + ' fps · ' + Math.round(q * 100) + ' %';
    if (calm++ >= 2 && fps < 48 && q > .4) { q = Math.max(.4, q - (fps < 32 ? .25 : .12)); calm = 0; size(); }
  }
  // nothing is drawn while something else covers the scene (video, screenshot viewer, the 3D city)
  const covered = () => body.classList.contains('intro-on') || document.querySelector('.lb,.slide.on .city-embed.live');
  function loop(now) {
    raf = requestAnimationFrame(loop); const d = (now - last) / 1000; last = now;
    if (d > .5 || covered()) { sum = n = 0; return; }
    meter(d); skip += d; const calmPage = !H.active() && Math.abs(page() - walk) < .01;
    if (calmPage && skip < .03) return;               // reading pages: half the frames, to save battery
    const dt = Math.min(skip, .06); skip = 0; update(dt, 1 - Math.exp(-dt * 5)); render();
  }
  const still = () => { update(0, 1); render(); };
  function start() { cancelAnimationFrame(raf); last = performance.now(); sum = n = calm = 0; if (reduce) still(); else if (!document.hidden) raf = requestAnimationFrame(loop); }
  document.addEventListener('visibilitychange', () => document.hidden ? cancelAnimationFrame(raf) : start());
  if (reduce) deck.addEventListener('scroll', () => requestAnimationFrame(still), { passive: true });

  // touch: drag to turn, tap a card to pick it, tap the glass for a splash
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); ray.layers.enableAll();
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / W * 2 - 1; my = 1 - e.clientY / Hh * 2; } }, { passive: true });
  stage.addEventListener('pointerdown', e => { if (e.target.closest('a')) return; drag = { x: e.clientX, s: spin, l: e.clientX, lt: e.timeStamp, v: 0, m: 0 }; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener('pointermove', e => {
    if (!drag) return; const d = e.clientX - drag.x; if (Math.abs(d) > 7) drag.m = 1;
    if (drag.m && !rings.selected) { const g = narrow ? .0085 : .005; spin = drag.s + d * g; drag.v = (e.clientX - drag.l) * g * 1000 / Math.max(1, e.timeStamp - drag.lt); drag.l = e.clientX; drag.lt = e.timeStamp; if (reduce) still(); }
  });
  stage.addEventListener('pointerup', e => {
    const d = drag; drag = null; if (!d) return; if (d.m) { vel = reduce ? 0 : Math.max(-4, Math.min(4, d.v)); return; }
    if (!reduce) water.splash(e.clientX, Hh - e.clientY, 10);
    v2.set(e.clientX / W * 2 - 1, 1 - e.clientY / Hh * 2); ray.setFromCamera(v2, cam);
    const hit = ray.intersectObjects(rings.cards)[0]; choose(hit && hit.object !== rings.selected ? hit.object : null);
  });
  stage.addEventListener('pointercancel', () => { drag = null; });

  function choose(c) {
    rings.selected = c; pick.hidden = !c; body.classList.toggle('picked', !!c);
    if (c) { const p = c.userData.p, u = S.ui[H.lang()]; $('pickName').textContent = p.name; $('pickTag').textContent = L(p.tagline); $('pickVal').textContent = value(p); $('pickLab').textContent = S.map[p.id][H.lang()]; $('pickOpen').textContent = u.openProject; $('pickOpen').href = '#' + p.id; $('pickClose').setAttribute('aria-label', u.close); }
    if (reduce) still();
  }
  $('pickClose').onclick = () => choose(null); $('pickOpen').addEventListener('click', () => setTimeout(() => choose(null), 500));
  addEventListener('keydown', e => { if (e.key === 'Escape') choose(null); });

  window.buildHome = () => { links(); rings.label(); if (rings.selected) choose(rings.selected); if (reduce) still(); };
  addEventListener('resize', () => { size(); if (reduce) still(); });
  size();
  Promise.all([document.fonts.load('600 40px Sora'), document.fonts.load('500 30px Inter')]).finally(() => {
    window.buildHome(); walk = page(); for (let i = 0; i < 20; i++) water.step(.03); update(0, 1);
    window.SCENE = { update, render, choose, rings, stop: () => cancelAnimationFrame(raf) }; if (!window.HOLD) start();
  });
})();
