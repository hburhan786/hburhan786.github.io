// Rain on the window. Drops are simulated here, drawn into a small normal map,
// then the final pass bends the sharp scene through them. Nothing is blurred.
window.NOISE = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
`;
window.Water = function (renderer) {
  const MAX = 900, A = new Float32Array(MAX * 4), B = new Float32Array(MAX * 4);
  const quad = new THREE.PlaneGeometry(2, 2), geo = new THREE.InstancedBufferGeometry();
  geo.index = quad.index; geo.setAttribute('position', quad.attributes.position);
  const aA = new THREE.InstancedBufferAttribute(A, 4).setUsage(THREE.DynamicDrawUsage), aB = new THREE.InstancedBufferAttribute(B, 4).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('iA', aA); geo.setAttribute('iB', aB);
  const size = new THREE.Vector2(1, 1);
  const dropMat = new THREE.ShaderMaterial({
    uniforms: { size: { value: size } }, depthTest: false, depthWrite: false, transparent: true,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    vertexShader: `attribute vec4 iA,iB;uniform vec2 size;varying vec2 p;varying vec4 b;
      void main(){p=position.xy;b=iB;vec2 c=iA.xy+position.xy*iA.zw;gl_Position=vec4(c/size*2.-1.,0.,1.);}`,
    fragmentShader: `varying vec2 p;varying vec4 b; // b: kind, strength, seed, lens
      void main(){vec2 n;float a,h;
        if(b.x<.5){ // bead: a little heavier at the bottom, never a perfect circle
          vec2 q=p;q.x*=1.+.22*p.y+.12*sin(b.z*40.+p.y*3.);q.y+=.1*sin(b.z*70.+p.x*2.5);
          float d=length(q);if(d>1.)discard;h=sqrt(1.-d*d);n=q*(.35+.65*d);a=smoothstep(1.,.82,d)*b.y;
        }else if(b.x<1.5){ // splash ring
          float d=length(p),k=(d-.8)/.17;if(abs(k)>1.)discard;float w=1.-k*k;
          float br=.55+.45*sin(atan(p.y,p.x)*7.+b.z*30.);n=normalize(p)*k*1.3;h=w*.7;a=w*b.y*br;
        }else{ // wet path behind a sliding drop
          float w=1.-p.x*p.x,f=smoothstep(1.,-.6,p.y);n=vec2(p.x*.55,0.);h=w*.35;a=w*f*b.y*.6;}
        gl_FragColor=vec4(n*b.w,h,1.)*a;}`
  });
  const mesh = new THREE.Mesh(geo, dropMat); mesh.frustumCulled = false;
  const scene = new THREE.Scene(); scene.add(mesh);
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false });

  const outMat = new THREE.ShaderMaterial({
    uniforms: { tS: { value: null }, tD: { value: rt.texture }, size: { value: size }, t: { value: 0 }, flow: { value: 1 } }, depthTest: false, depthWrite: false,
    vertexShader: `varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: NOISE + `varying vec2 u;uniform sampler2D tS,tD;uniform vec2 size;uniform float t,flow;
      float film(vec2 p){ // thin sheet of water always running down a tilted window
        p.x+=9.*sin(p.y*.011+t*.35);
        return vn(vec2(p.x/46.,p.y/300.+t*.8))*1.1+vn(vec2(p.x/19.+7.,p.y/120.+t*1.7))*.45+vn(vec2(p.x/70.+3.,p.y/34.+t*3.4))*.3;}
      void main(){vec2 px=u*size;vec4 d=texture2D(tD,u);
        float f0=film(px);vec2 g=vec2(film(px+vec2(2.,0.))-f0,film(px+vec2(0.,2.))-f0)*flow;
        vec2 off=g*42.*(1.-d.a)-d.xy;
        float txt=max(texture2D(tS,u).a,texture2D(tS,clamp(u+off/size,.001,.999)).a);txt=smoothstep(0.,.3,txt);off*=1.-txt;d*=1.-.8*txt; // lettering stays sharp
        vec3 c=texture2D(tS,clamp(u+off/size,.001,.999)).rgb;
        // light running along the film
        float gl=dot(g,vec2(-.75,.66));c+=(vec3(.62,.78,.88)*smoothstep(.03,.12,gl)*(.035+c*.55)-smoothstep(.03,.13,-gl)*c*.34)*(1.-d.a);
        // drops: dark upper rim, bright lower lip, small highlight
        if(d.a>.01){vec2 n=d.xy/d.a;float l=length(n),h=d.z/d.a;vec2 e=n/max(l,.001);
          float rim=1.-h;
          c*=1.-d.a*rim*(.30+.42*e.y);
          c+=d.a*rim*max(-e.y,0.)*(vec3(.10,.14,.16)+c*1.1)*.9;
          vec2 s=e*sqrt(max(1.-h*h,0.))-vec2(-.38,.5);
          c+=d.a*exp(-dot(s,s)*26.)*vec3(.75,.88,.95)*.6;}
        vec2 v=u-.5;c*=1.-dot(v,v)*.55;
        c+=(h21(px+fract(t)*91.)-.5)*.022;
        gl_FragColor=vec4(c,1.);}`
  });
  const outScene = new THREE.Scene(), outMesh = new THREE.Mesh(quad, outMat); outMesh.frustumCulled = false; outScene.add(outMesh);

  // Every impact lives less than half a second: hit, ring, a few droplets, then the flow takes it. Nothing stays on the glass.
  let W = 1, H = 1, hits = [], fly = [], amount = 1, acc = 0;
  const R = Math.random, FLOW = 150; // px per second, downwards
  function splash(x, y, r) {
    hits.push({ x, y, r, t: 0, life: .30 + r * .018, s: R() });
    if (r < 4) return;
    for (let i = 0, n = 4 + (R() * 5 | 0); i < n; i++) { const a = R() * 6.283, v = (60 + R() * 130) * (r / 7); fly.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v + 30, r: r * (.12 + R() * .16), t: 0, life: .16 + R() * .18, s: R() }); }
  }
  function step(dt) {
    acc += dt * 38 * amount * Math.min(1.8, Math.max(.8, W * H / 420000));
    while (acc > 1) { acc--; splash(R() * W, R() * H, 2.4 + Math.pow(R(), 2.2) * 9); }
    for (const h of hits) h.t += dt / h.life;
    for (const f of fly) { f.t += dt / f.life; f.x += f.vx * dt; f.y += f.vy * dt; f.vy -= 520 * dt; }
    hits = hits.filter(h => h.t < 1); fly = fly.filter(f => f.t < 1);
  }
  function put(i, x, y, rx, ry, k, s, seed, lens) { A.set([x, y, rx, ry], i * 4); B.set([k, s, seed, lens], i * 4); }
  function draw(target) {
    let i = 0;
    for (const h of hits) if (i < MAX - 3) {
      const e = 1 - Math.pow(1 - h.t, 2.4), y = h.y - h.t * h.life * FLOW, out = 1 - h.t, q = h.r * (1 + 2.3 * e);
      put(i++, h.x, y + h.r * 2 * e, h.r * .7, h.r * (1 + 4 * e), 2, out * .8, h.s, h.r * .7);     // short wet streak
      put(i++, h.x, y, q, q * (1 + .22 * e), 1, out * .75, h.s, 2 + h.r * .5);                      // ring, stretched by the flow
      if (h.t < .45) put(i++, h.x, h.y, h.r * (.8 + h.t), h.r * (.8 + h.t), 0, 1 - h.t / .45, h.s, h.r * 1.8); // the hit itself
    }
    for (const f of fly) if (i < MAX) put(i++, f.x, f.y, f.r, f.r * 1.4, 0, 1 - f.t, f.s, f.r * 2.4);
    geo.instanceCount = i; aA.needsUpdate = aB.needsUpdate = true;
    renderer.setRenderTarget(rt); renderer.setClearColor(0, 0); renderer.clear(); renderer.render(scene, cam);
    renderer.setRenderTarget(target || null); renderer.render(outScene, cam);
  }
  return {
    step, draw, splash, uniforms: outMat.uniforms,
    set amount(v) { amount = v; outMat.uniforms.flow.value = .45 + .55 * v; },
    resize(w, h, k) { W = w; H = h; size.set(w, h); rt.setSize(Math.round(w * k), Math.round(h * k)); }
  };
};
