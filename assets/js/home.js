// Home: an immersive turning ring of project cards around a glowing Dev Sensei core.
// Same idea as the Reel Brain Lab ring. Drag to spin, tap a card to open its slide.
(function () {
  const S = window.SITE, H = window.HOME;
  const canvas = document.getElementById('ring'), stage = document.getElementById('ringStage'), fb = document.getElementById('ringFallback');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const L = o => (o && typeof o === 'object' && !Array.isArray(o)) ? (o[H.lang()] ?? o.fr) : o;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // plain links: shown when WebGL is missing, and always there for screen readers and keyboards
  function fallback() {
    fb.innerHTML = S.projects.map(p => { const m = S.map[p.id]; return `<a href="#${p.id}" style="--c:${p.color}"><span class="ic">${H.svgI(m.icon)}</span><b>${esc(H.lang() === 'en' && m.en_v ? m.en_v : m.v)}</b><small>${esc(m[H.lang()])}</small><em>${esc(p.name)}</em></a>`; }).join('');
  }

  let ok = typeof THREE !== 'undefined';
  let renderer;
  if (ok) { try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false }); } catch (e) { ok = false; } }
  if (!ok) { stage.classList.add('flat'); window.buildHome = fallback; fallback(); return; }

  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#05070d');
  scene.fog = new THREE.Fog('#05070d', 15, 34);
  const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 100);
  scene.add(new THREE.HemisphereLight('#9fb6ff', '#05070d', 0.6));
  const key = new THREE.DirectionalLight('#ffffff', 0.8); key.position.set(4, 8, 6); scene.add(key);

  const floor = new THREE.Mesh(new THREE.CircleGeometry(30, 64), new THREE.MeshStandardMaterial({ color: '#0a0f1d', metalness: 0.85, roughness: 0.35 }));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);
  const grid = new THREE.PolarGridHelper(12, 24, 10, 64, '#24195a', '#121a36'); grid.position.y = 0.01; scene.add(grid);

  // the core: Dev Sensei headquarters as a glowing crystal tower
  const core = new THREE.Group(); core.position.y = 2.1; scene.add(core);
  const coreMat = new THREE.MeshStandardMaterial({ color: '#1a1040', emissive: '#a78bfa', emissiveIntensity: 1.1, metalness: 0.3, roughness: 0.2 });
  const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), coreMat); orb.scale.y = 1.5; core.add(orb);
  const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.45, 1), new THREE.MeshBasicMaterial({ color: '#a78bfa', wireframe: true, transparent: true, opacity: 0.3 })); core.add(shell);
  const torus = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.02, 8, 120), new THREE.MeshBasicMaterial({ color: '#38bdf8', transparent: true, opacity: 0.6 })); torus.rotation.x = Math.PI / 2.4; core.add(torus);
  const coreLight = new THREE.PointLight('#a78bfa', 30, 14, 2); core.add(coreLight);
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, 0.5, 48), new THREE.MeshStandardMaterial({ color: '#111a2e', metalness: 0.9, roughness: 0.3 })); ped.position.y = 0.25; scene.add(ped);

  // drifting light dust
  const pN = 900, pPos = new Float32Array(pN * 3), pSeed = [];
  for (let i = 0; i < pN; i++) pSeed.push([2 + Math.random() * 9, Math.random() * Math.PI * 2, Math.random() * 6, 0.02 + Math.random() * 0.08]);
  const pGeo = new THREE.BufferGeometry(); pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  scene.add(new THREE.Points(pGeo, new THREE.PointsMaterial({ color: '#b9a7ff', size: 0.04, transparent: true, opacity: 0.7 })));

  const ring = new THREE.Group(); scene.add(ring);
  // soft round glow behind each card (no hard rectangle)
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const r = g.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, '#ffffffff'); r.addColorStop(.45, '#ffffff66'); r.addColorStop(1, '#ffffff00'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); return t; })();
  let cards = [];

  const img = src => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  const iconImg = (k, color) => img('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(H.svgI(k).replace('stroke="currentColor"', `stroke="${color}"`).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" ')));

  async function cardTexture(p) {
    const W = 480, Hh = 820, c = document.createElement('canvas'); c.width = W; c.height = Hh;
    const g = c.getContext('2d'), col = p.color, m = S.map[p.id], en = H.lang() === 'en';
    const rr = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
    rr(0, 0, W, Hh, 40); g.fillStyle = '#0b1222'; g.fill();
    g.save(); rr(0, 0, W, Hh, 40); g.clip();
    const shot = S.shots[p.id] && S.shots[p.id][0];
    const pic = shot ? await img(`assets/shots/${shot.f}.jpg`) : null;
    if (pic) { // a real screenshot of the project fills the top of the card
      const h = 300, sw = pic.width, sh = Math.min(pic.height, sw * h / W);
      g.globalAlpha = 0.9; g.drawImage(pic, 0, 0, sw, sh, 0, 0, W, h); g.globalAlpha = 1;
      const fade = g.createLinearGradient(0, 120, 0, 310); fade.addColorStop(0, '#0b122200'); fade.addColorStop(1, '#0b1222'); g.fillStyle = fade; g.fillRect(0, 120, W, 200);
    } else {
      const gr = g.createRadialGradient(W / 2, 150, 10, W / 2, 150, 300); gr.addColorStop(0, col + 'aa'); gr.addColorStop(1, '#0b122200'); g.fillStyle = gr; g.fillRect(0, 0, W, 360);
    }
    const top = g.createLinearGradient(0, 0, 0, 90); top.addColorStop(0, '#0b1222dd'); top.addColorStop(1, '#0b122200'); g.fillStyle = top; g.fillRect(0, 0, W, 90);
    g.restore();
    g.lineWidth = 5; g.strokeStyle = col; rr(3, 3, W - 6, Hh - 6, 38); g.stroke();
    // icon badge
    g.beginPath(); g.arc(78, pic ? 300 : 190, 50, 0, Math.PI * 2); g.fillStyle = '#0b1222'; g.fill(); g.lineWidth = 4; g.strokeStyle = col; g.stroke();
    const ic = await iconImg(m.icon, col); if (ic) g.drawImage(ic, 46, (pic ? 300 : 190) - 32, 64, 64);
    g.fillStyle = col; g.font = '600 22px Inter, sans-serif'; g.fillText(L(p.eyebrow).toUpperCase().slice(0, 30), 30, 50);
    // name
    g.fillStyle = '#ffffff'; g.font = '700 50px Sora, Inter, sans-serif';
    const words = p.name.split(' '); let line = '', y = pic ? 420 : 330, n = 0;
    for (const w of words) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > W - 60 && line) { g.fillText(line, 30, y); y += 56; line = w; n++; } else line = t; }
    g.fillText(line, 30, y);
    // the big real number
    g.fillStyle = col; g.font = '800 92px Sora, Inter, sans-serif'; g.fillText(en && m.en_v ? m.en_v : m.v, 30, y + 130);
    g.fillStyle = '#b7c2dc'; g.font = '500 26px Inter, sans-serif'; g.fillText(m[H.lang()], 30, y + 172);
    // footer: open
    g.fillStyle = '#ffffff14'; rr(30, Hh - 92, W - 60, 60, 30); g.fill();
    g.fillStyle = '#eef2fb'; g.font = '600 24px Inter, sans-serif'; g.fillText(en ? 'Open the project  →' : 'Voir le projet  →', 58, Hh - 53);
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; return tex;
  }

  let R = 6.2;
  async function build() {
    fallback();
    for (const c of cards) { ring.remove(c); c.traverse(o => { o.geometry && o.geometry.dispose(); if (o.material) { o.material.map && o.material.map.dispose(); o.material.dispose(); } }); }
    cards = [];
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const list = S.projects, n = list.length;
    for (let i = 0; i < n; i++) {
      const p = list[i], a = (i / n) * Math.PI * 2 + Math.PI / 2, col = new THREE.Color(p.color);
      const gr = new THREE.Group();
      const face = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.73), new THREE.MeshBasicMaterial({ map: await cardTexture(p), transparent: true, side: THREE.DoubleSide }));
      const glow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.4), new THREE.MeshBasicMaterial({ color: col, map: glowTex, transparent: true, opacity: 0.18, blending: THREE.AdditiveBlending, depthWrite: false }));
      glow.position.z = -0.05; gr.add(glow, face);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.5, 6), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.7 })); beam.position.y = -2.1; gr.add(beam);
      const halo = new THREE.Mesh(new THREE.RingGeometry(0.32, 0.4, 40), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.8, side: THREE.DoubleSide })); halo.rotation.x = -Math.PI / 2; halo.position.y = -2.85; gr.add(halo);
      gr.userData = { p, a, face, glow, halo, phase: i * 0.8 };
      ring.add(gr); cards.push(gr);
    }
    place();
  }
  function place() { cards.forEach(c => { const a = c.userData.a; c.position.set(Math.cos(a) * R, 2.9, Math.sin(a) * R); }); }

  // interaction: drag to spin, tap a card to open it
  let spin = 0, vel = reduce ? 0 : 0.0022, drag = null, hover = null;
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2();
  function pick(e) {
    const b = canvas.getBoundingClientRect(); ptr.set(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1);
    ray.setFromCamera(ptr, camera); const hit = ray.intersectObjects(cards.map(c => c.userData.face))[0];
    return hit ? cards.find(c => c.userData.face === hit.object) : null;
  }
  canvas.addEventListener('pointerdown', e => { drag = { x: e.clientX, s: spin, moved: false, last: e.clientX, v: 0 }; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (drag) { const dx = e.clientX - drag.x; if (Math.abs(dx) > 6) drag.moved = true; drag.v = (e.clientX - drag.last) * 0.006; drag.last = e.clientX; spin = drag.s + dx * 0.006; vel = 0; canvas.style.cursor = 'grabbing'; return; }
    const c = pick(e); hover = c; canvas.style.cursor = c ? 'pointer' : 'grab';
  });
  canvas.addEventListener('pointerup', e => {
    if (!drag) return; const d = drag; drag = null; canvas.style.cursor = 'grab';
    if (!d.moved) { const c = pick(e); if (c) { H.go(H.idx(c.userData.p.id)); return; } }
    vel = reduce ? 0 : Math.max(-0.05, Math.min(0.05, d.v)) || 0.0022;
  });
  canvas.addEventListener('pointerleave', () => { hover = null; });

  function resize() {
    const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    const narrow = w / h < 0.9;
    R = narrow ? 3.7 : 6.2; place(); core.scale.setScalar(narrow ? 0.62 : 1); ped.scale.setScalar(narrow ? 0.7 : 1);
    camera.position.set(0, narrow ? 3.7 : 3.4, narrow ? 14.5 : 13); camera.lookAt(0, narrow ? 2.7 : 2.1, 0);
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(stage);

  const clock = new THREE.Clock(), tmp = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), big = new THREE.Vector3(1.12, 1.12, 1.12);
  function tick() {
    requestAnimationFrame(tick);
    if (document.body.classList.contains('intro-on') || (!H.active() && clock.elapsedTime > 2)) { clock.getDelta(); return; } // pause while the intro video plays or another slide is shown
    const t = clock.getElapsedTime();
    if (!drag) { spin += vel; if (Math.abs(vel) > 0.0022) vel *= 0.97; else if (!reduce) vel = vel < 0 ? -0.0022 : 0.0022; }
    ring.rotation.y = spin;
    orb.rotation.y = t * 0.4; orb.position.y = Math.sin(t * 1.2) * 0.08;
    shell.rotation.y = t * 0.3; shell.rotation.x = t * 0.15; torus.rotation.z = t * 0.5;
    coreMat.emissiveIntensity = 0.9 + Math.sin(t * 2) * 0.3; coreLight.intensity = 26 + Math.sin(t * 2) * 8;
    for (const c of cards) {
      const u = c.userData;
      c.position.y = 2.9 + (reduce ? 0 : Math.sin(t * 0.9 + u.phase) * 0.12);
      c.getWorldPosition(tmp); c.lookAt(camera.position.x, tmp.y, camera.position.z);
      c.scale.lerp(hover === c ? big : one, 0.15);
      u.glow.material.opacity = (hover === c ? 0.5 : 0.22) + Math.sin(t * 3 + u.phase) * 0.06;
      u.halo.scale.setScalar(1 + (Math.sin(t * 3 + u.phase) + 1) * 0.35);
    }
    const p = pGeo.attributes.position.array;
    for (let i = 0; i < pN; i++) { const s = pSeed[i], a = s[1] + t * s[3] * (reduce ? 0 : 1); p[i * 3] = Math.cos(a) * s[0]; p[i * 3 + 1] = (s[2] + t * 0.15 * s[3] * 10) % 6; p[i * 3 + 2] = Math.sin(a) * s[0]; }
    pGeo.attributes.position.needsUpdate = true;
    renderer.render(scene, camera);
  }

  window.buildHome = build;
  resize(); build(); tick();
})();
