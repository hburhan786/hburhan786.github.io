// Particle portrait: the official photo, drawn as thousands of points, morphs into the event photo and back.
// Plain WebGL (no library). Falls back to the still photo when WebGL is missing or motion is reduced.
(function () {
  const box = document.getElementById('portrait');
  if (!box) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canvas = document.createElement('canvas');
  const gl = !reduce && (canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: false }));
  if (!gl) { box.classList.add('still'); return; }

  const load = src => new Promise((ok, ko) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ko; i.src = src; });
  const small = matchMedia('(max-width: 760px)').matches;
  const COLS = small ? 96 : 140, ROWS = Math.round(COLS * 4 / 3);

  function pixels(img) {
    const c = document.createElement('canvas'); c.width = COLS; c.height = ROWS;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, COLS, ROWS);
    return x.getImageData(0, 0, COLS, ROWS).data;
  }
  function mask(u, v) { // soft ellipse around head and shoulders
    const dx = (u - 0.5) / 0.52, dy = (v - 0.47) / 0.62; const d = Math.sqrt(dx * dx + dy * dy);
    return Math.max(0, Math.min(1, (1 - d) / 0.18));
  }

  Promise.all([load('assets/img/me-a-small.jpg'), load('assets/img/me-b-small.jpg')]).then(([a, b]) => {
    const pa = pixels(a), pb = pixels(b);
    const pos = [], ca = [], cb = [], rnd = [];
    for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
      const i = (y * COLS + x) * 4, u = x / (COLS - 1), v = y / (ROWS - 1), m = mask(u, v);
      const ra = pa[i] / 255, ga = pa[i + 1] / 255, ba = pa[i + 2] / 255;
      const lum = 0.3 * ra + 0.59 * ga + 0.11 * ba, sat = Math.max(ra, ga, ba) - Math.min(ra, ga, ba);
      const bgA = lum > 0.8 && sat < 0.12 ? 0 : 1; // the official photo's plain wall disappears
      const alA = m * bgA, alB = m;
      if (alA < 0.02 && alB < 0.02) continue;
      pos.push((u - 0.5) * 0.75, (0.5 - v), lum);
      ca.push(ra, ga, ba, alA);
      cb.push(pb[i] / 255, pb[i + 1] / 255, pb[i + 2] / 255, alB);
      rnd.push(Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random());
    }
    const N = pos.length / 3;

    const vs = `
      attribute vec3 aPos; attribute vec4 aA; attribute vec4 aB; attribute vec3 aR;
      uniform float uMix, uIntro, uTime, uSize, uAspect; uniform vec2 uMouse; uniform float uHover;
      varying vec4 vC;
      void main(){
        float sweep = clamp(uMix * 1.7 - (0.5 - aPos.y) * 0.55 - aR.z * 0.15, 0.0, 1.0);
        float m = smoothstep(0.0, 1.0, sweep);
        vC = mix(aA, aB, m);
        vec3 p = vec3(aPos.xy, aPos.z * 0.12);
        float burst = sin(m * 3.14159) * 0.09;
        p.xy += aR.xy * burst;
        p.xy += aR.xy * (1.0 - uIntro) * 1.4;
        p.x += sin(uTime * 0.9 + aPos.y * 9.0) * 0.0025;
        vec2 d = p.xy - uMouse; float dist = length(d);
        p.xy += normalize(d + 0.0001) * uHover * 0.07 * smoothstep(0.16, 0.0, dist);
        float s = 1.06 + p.z * 0.6;
        gl_Position = vec4(p.x * s * 2.0 / uAspect * 1.25, p.y * s * 2.0 * 0.94, 0.0, 1.0);
        gl_PointSize = uSize * (0.9 + aPos.z * 0.5);
      }`;
    const fs = `
      precision mediump float; varying vec4 vC;
      void main(){ vec2 c = gl_PointCoord - 0.5; float r = dot(c, c); if (r > 0.25) discard;
        gl_FragColor = vec4(vC.rgb * 1.08, vC.a * smoothstep(0.25, 0.12, r)); }`;
    const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { box.classList.add('still'); return; }
    gl.useProgram(pr);
    const buf = (data, name, size) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
      const l = gl.getAttribLocation(pr, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); };
    buf(pos, 'aPos', 3); buf(ca, 'aA', 4); buf(cb, 'aB', 4); buf(rnd, 'aR', 3);
    const U = n => gl.getUniformLocation(pr, n);
    const uMix = U('uMix'), uIntro = U('uIntro'), uTime = U('uTime'), uSize = U('uSize'), uAspect = U('uAspect'), uMouse = U('uMouse'), uHover = U('uHover');
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    box.appendChild(canvas); box.classList.add('live');

    let W = 1, H = 1, dpr = 1;
    function size() { dpr = Math.min(2, devicePixelRatio || 1); W = box.clientWidth; H = box.clientHeight; canvas.width = W * dpr; canvas.height = H * dpr; gl.viewport(0, 0, canvas.width, canvas.height); }
    new ResizeObserver(size).observe(box); size();

    let mix = 0, target = 0, intro = 0, hover = 0, hoverT = 0, mouse = [9, 9], last = performance.now(), nextFlip = last + 4200, visible = true;
    const flip = () => { target = target ? 0 : 1; nextFlip = performance.now() + 5200; };
    box.addEventListener('pointermove', e => { const r = box.getBoundingClientRect(); mouse = [((e.clientX - r.left) / r.width - 0.5) * 0.94, (0.5 - (e.clientY - r.top) / r.height) * 1.06]; hoverT = 1; });
    box.addEventListener('pointerleave', () => { hoverT = 0; });
    box.addEventListener('click', flip);
    new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) { last = performance.now(); requestAnimationFrame(frame); } }).observe(box);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) { last = performance.now(); requestAnimationFrame(frame); } });

    function frame(now) {
      if (!visible || document.hidden) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (now > nextFlip) flip();
      intro += (1 - intro) * Math.min(1, dt * 1.6);
      mix += (target - mix) * Math.min(1, dt * 1.5);
      hover += (hoverT - hover) * Math.min(1, dt * 6);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uMix, mix); gl.uniform1f(uIntro, intro); gl.uniform1f(uTime, now / 1000);
      gl.uniform1f(uSize, (W / COLS) * dpr * 1.25); gl.uniform1f(uAspect, (W / H) / 0.75); gl.uniform2f(uMouse, mouse[0], mouse[1]); gl.uniform1f(uHover, hover);
      gl.drawArrays(gl.POINTS, 0, N);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }).catch(() => box.classList.add('still'));
})();
