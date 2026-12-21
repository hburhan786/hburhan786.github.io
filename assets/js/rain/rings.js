// Credits (MIT): the liquid metal flow is adapted from collidingScopes/liquid-logo (c) 2025 Alan Ang,
// the glass edge refraction from dashersw/liquid-glass-js (c) 2025 Armagan Amcalar. See LICENSES.txt.
// Gold rings with burning script, turning on different axes, and the nine glass project cards that ride around them.
window.Rings = function (scene, S, lang) {
  const root = new THREE.Group(); scene.add(root);
  const T = { value: 0 }, heat = { value: 1 };
  // invented flowing script, drawn once
  const gc = document.createElement('canvas'); gc.width = 2048; gc.height = 128; const g = gc.getContext('2d');
  let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  g.strokeStyle = '#fff'; g.lineCap = 'round';
  for (let x = 20; x < 2010;) { const w = 22 + rnd() * 26; g.lineWidth = 5; const q = rnd() * 5 | 0; g.beginPath();
    if (q === 0) { g.moveTo(x, 78); g.bezierCurveTo(x + w * .2, 30, x + w * .9, 34, x + w * .8, 66); g.bezierCurveTo(x + w * .7, 92, x + w * .2, 88, x + w * .3, 62); }
    else if (q === 1) { g.moveTo(x, 44); g.quadraticCurveTo(x + w * .2, 90, x + w * .5, 70); g.quadraticCurveTo(x + w * .7, 52, x + w * .75, 44); g.lineTo(x + w * .82, 84); }
    else if (q === 2) { g.moveTo(x + w * .1, 14); g.lineTo(x + w * .2, 84); g.moveTo(x + w * .2, 56); g.quadraticCurveTo(x + w * .6, 28, x + w * .85, 56); g.lineTo(x + w * .85, 84); }
    else if (q === 3) { g.moveTo(x, 62); g.quadraticCurveTo(x + w * .5, 34, x + w, 60); g.moveTo(x + w * .5, 48); g.lineTo(x + w * .4, 116); }
    else { g.moveTo(x + w * .9, 46); g.bezierCurveTo(x, 40, x, 90, x + w * .9, 80); }
    g.stroke();
    g.lineWidth = 3.5; if (rnd() > .4) { g.beginPath(); g.moveTo(x + w * .8, 66); g.quadraticCurveTo(x + w, 100, x + w * (.3 + rnd()), 118); g.stroke(); } if (rnd() > .5) { g.beginPath(); g.moveTo(x + w * .3, 40); g.quadraticCurveTo(x + w * .5, 4, x + w * 1.1, 14); g.stroke(); } if (rnd() > .5) { g.beginPath(); g.arc(x + w * .6, 16, 2.5, 0, 7); g.stroke(); } x += w + 7; }
  const script = new THREE.CanvasTexture(gc); script.wrapS = THREE.RepeatWrapping; script.anisotropy = 8;

  const ringMat = (rep, dir) => new THREE.ShaderMaterial({ uniforms: { t: T, heat, s: { value: script }, rep: { value: rep }, dir: { value: dir } },
    vertexShader: `varying vec2 u;varying vec3 n,w;void main(){u=uv;n=normalize(mat3(modelMatrix)*normal);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader: NOISE + `varying vec2 u;varying vec3 n,w;uniform float t,heat,rep,dir;uniform sampler2D s;
      void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w),R=reflect(-V,N);
        float e=smoothstep(-.2,.9,R.y)*.35+pow(max(R.y,0.),8.)*.5+pow(max(dot(R,normalize(vec3(-.7,.35,.6))),0.),14.)*1.3+pow(max(dot(R,normalize(vec3(.8,.2,.5))),0.),30.)*1.1;
        // liquid metal running through the gold (liquid-logo pattern, 5 rounds)
        vec2 lv=vec2(u.x*22.,u.y*5.)+R.xy*1.2;float lo=0.;for(int i=1;i<6;i++){float f=float(i);lv+=cos(lv.yx*f+vec2(0.,f)+t*.55)/f+.7;lo+=(sin(lv.x)+1.)*abs(lv.x-lv.y)*.2;}
        float liq=tanh(1.1/max(lo,.05));
        vec3 c=vec3(.62,.36,.12)*(.06+e*(.45+1.0*liq)+liq*liq*.16);c+=pow(1.-max(dot(N,V),0.),3.)*vec3(.5,.62,.68)*.35;
        // script on the outer and inner faces, fire travelling along it
        float v=abs(fract(u.y+.5)-.5)*2.;float o=(fract(u.y+.25)-.25)/.13;float i=(fract(u.y)-.5)/.13;float k=abs(o)<1.?o:i;
        float g=abs(k)<1.?texture2D(s,vec2(u.x*rep+t*.012*dir,k*.5+.5)).r:0.;
        float run=.45+.55*pow(.5+.5*sin(u.x*12.566-t*1.3*dir),2.)+.25*vn(vec2(u.x*60.,t*2.));
        c+=g*vec3(1.9,.86,.24)*run*heat*1.25+exp(-k*k*1.6)*vec3(.42,.15,.03)*run*heat*.55;
        gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./1.7)),1.);}` });
  const band = (R, tube, w, rep, dir) => { const geo = new THREE.TorusGeometry(R, tube, 20, 160); geo.scale(1, 1, w); geo.computeVertexNormals(); const m = new THREE.Mesh(geo, ringMat(rep, dir)); const h = new THREE.Group(); h.add(m); root.add(h); return { h, m }; };
  const r1 = band(2.35, .085, 2.9, 3, 1), r2 = band(1.72, .06, 2.7, 2, -1), r3 = band(1.18, .045, 2.6, 2, 1);

  const bill = (size, frag, order) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.ShaderMaterial({ uniforms: { t: T, heat }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: `varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`, fragmentShader: NOISE + `varying vec2 p;uniform float t,heat;void main(){${frag}}` })); m.renderOrder = order; root.add(m); return m; };
  const rays = bill(13, `float r=length(p),a=atan(p.y,p.x);
    float b=vn(vec2(a*5.+t*.12,t*.18))*vn(vec2(a*11.-t*.2,3.+t*.1));b=pow(b,1.5)*3.2+.05;
    float f=smoothstep(6.4,.3,r);f*=f;float core=.016/(r*r+.012)+.10/(r*r*2.+.35);
    vec3 c=vec3(1.,.55,.19)*b*f*.30*heat+vec3(1.,.72,.38)*core*heat*.5*smoothstep(6.4,2.,r);gl_FragColor=vec4(c,1.);`, 2);

  // sparks that leave the rings
  const N = 170, sp = new Float32Array(N * 3), ss = new Float32Array(N); for (let i = 0; i < N; i++) { sp.set([rnd() * 6.283, rnd(), rnd()], i * 3); ss[i] = rnd(); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('s', new THREE.BufferAttribute(ss, 1));
  const px = { value: 1 };
  const sparks = new THREE.Points(sg, new THREE.ShaderMaterial({ uniforms: { t: T, heat, px }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float s;uniform float t,px;varying float a;void main(){float k=fract(position.y+t*(.09+.1*s));float g=position.x+t*(.25+.3*s)+k*1.5;float r=1.3+position.z*1.2+k*1.9;vec3 p=vec3(cos(g)*r,sin(g*1.3+s*6.)*1.5+k*1.6-.4,sin(g)*r);a=sin(k*3.1416)*(.5+.5*sin(t*9.*s+s*40.));vec4 v=modelViewMatrix*vec4(p,1.);gl_PointSize=px*(16.+22.*s)/-v.z;gl_Position=projectionMatrix*v;}`,
    fragmentShader: `varying float a;uniform float heat;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.,.6,.22)*a*heat*pow(max(1.-d,0.),2.),1.);}` })); sparks.frustumCulled = false; root.add(sparks);

  // glass cards
  const res = new THREE.Vector2(1, 1);
  const img = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
  const L = v => v && typeof v === 'object' ? (v[lang()] ?? v.fr) : v;
  function texture(p) {
    const W = 512, H = 800, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), m = S.map[p.id], en = lang() === 'en';
    g.shadowColor = '#000c'; g.shadowBlur = 14; g.fillStyle = '#fff'; g.font = '600 58px Sora,sans-serif';
    let line = '', y = 108; for (const w of p.name.split(' ')) { const n = line ? line + ' ' + w : w; if (g.measureText(n).width > W - 84 && line) { g.fillText(line, 42, y); y += 64; line = w; } else line = n; } g.fillText(line, 42, y);
    const v = String(en && m.en_v ? m.en_v : m.v); let fs = 132; do { g.font = `700 ${fs}px Sora,sans-serif`; fs -= 6; } while (g.measureText(v).width > W - 80); g.fillStyle = '#ffcf85'; g.fillText(v, 38, 640);
    g.fillStyle = '#e4ebee'; g.font = '500 42px Inter,sans-serif'; let lab = m[lang()], ly = 702; line = ''; for (const w of lab.split(' ')) { const n = line ? line + ' ' + w : w; if (g.measureText(n).width > W - 80 && line) { g.fillText(line, 42, ly); ly += 48; line = w; } else line = n; } g.fillText(line, 42, ly);
    const x = new THREE.CanvasTexture(c); x.anisotropy = 8; x.premultiplyAlpha = true; return x;
  }
  const cards = S.projects.map((p, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.5), new THREE.ShaderMaterial({ uniforms: { t: T, heat, far: { value: 0 }, m: { value: null }, on: { value: 0 }, id: { value: i }, rl: { value: new THREE.Vector3() }, bg: { value: null }, res: { value: res }, lens: { value: 0 }, sz: { value: 100 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      vertexShader: `varying vec2 u;varying vec3 w,n;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}`,
      fragmentShader: NOISE + `varying vec2 u;varying vec3 w,n;uniform sampler2D m;uniform float t,on,id,heat,far;uniform vec3 rl;uniform sampler2D bg;uniform vec2 res;uniform float lens,sz;
        void main(){vec2 p=(u-.5)*vec2(1.6,2.5);vec2 q=abs(p)-vec2(.8,1.25)+.13;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.13;if(d>0.)discard;
          float aa=smoothstep(0.,-.012,d);vec3 V=normalize(cameraPosition-w);float fr=pow(1.-abs(dot(V,normalize(n))),3.);
          float bevel=smoothstep(-.045,-.004,d),line=smoothstep(-.016,-.006,d);
          vec3 ld=normalize(rl-w);float face=.5+.5*dot(normalize(vec3(p/vec2(.8,1.25),.0)+1e-4),normalize(vec3(dot(ld,normalize(cross(vec3(0,1,0),n))),ld.y,.01)));
          float sw=p.x*.8+p.y*.45+dot(V.xz,vec2(1.6,.4))*1.3+id;float sheen=smoothstep(.30,.0,abs(fract(sw*.42)-.5))*.055+smoothstep(.05,.0,abs(fract(sw*.42+.17)-.5))*.045;
          vec3 c=vec3(.55,.72,.80)*(sheen+fr*.35+bevel*.10)+vec3(1.,.62,.26)*bevel*pow(face,3.)*(.55+.5*on)*heat+vec3(.8,.9,.95)*line*.28;
          float a=mix(.36,.20,far)+.2*fr+.22*on;vec4 x=texture2D(m,gl_FrontFacing?u:vec2(1.-u.x,u.y))*mix(1.,.16,far);
          c=c*(1.-x.a*.6)+x.rgb;a=a+(1.-a)*x.a;c+=vec3(.012,.022,.03)*a;
          if(lens>0.){ // real glass: the street behind bends at the edges, stays sharp in the middle
            float nd=-d*sz;vec2 sn=normalize(p/vec2(.8,1.25)+1e-4);
            float in_=exp(-nd*.17)*.026+exp(-nd*.55)*.05+sin(nd*.32)*.004*exp(-nd*.08);
            vec2 b=gl_FragCoord.xy/res;vec2 o=sn*in_*lens*vec2(res.y/res.x,1.);
            vec3 s=vec3(texture2D(bg,b-o*1.10).r,texture2D(bg,b-o).g,texture2D(bg,b-o*.90).b);
            c+=s*(1.-a);
            gl_FragColor=vec4(mix(texture2D(bg,b).rgb,c,aa),x.a);return;} // alpha marks the lettering, so drops leave it readable
          gl_FragColor=vec4(c,a)*aa;}` }));
    m.userData = { p, i, a: i / S.projects.length * Math.PI * 2, ph: i * 2.4 }; root.add(m); return m;
  });
  function label() { cards.forEach(c => { const u = c.material.uniforms.m; u.value && u.value.dispose(); u.value = texture(c.userData.p); }); }

  const eul = new THREE.Vector3(), front = new THREE.Vector3(), q = new THREE.Quaternion(), look = new THREE.Object3D();
  let k = 1, orbit = 3.9, sel = null;
  return {
    root, cards, label, px, res, setBackground(x) { cards.forEach(c => c.material.uniforms.bg.value = x); }, get selected() { return sel; }, set selected(c) { sel = c; },
    layout(narrow) { k = narrow ? .86 : .92; orbit = narrow ? 2.7 : 4.5; r1.h.scale.setScalar(narrow ? .74 : 1); r2.h.scale.setScalar(narrow ? .74 : 1); r3.h.scale.setScalar(narrow ? .74 : 1); },
    update(t, spin, cam, city, narrow, ease, away) {
      root.visible = away < .97;
      T.value = t; heat.value = .92 + .12 * Math.sin(t * 1.7) + .06 * Math.sin(t * 5.3);
      // each ring tumbles on its own axis, at its own changing speed
      r1.h.rotation.set(1.15 + .42 * Math.sin(t * .31), .5 * Math.sin(t * .23 + 1), .35 * Math.sin(t * .41)); r1.m.rotation.z = t * .22 + spin;
      r2.h.rotation.set(t * .37, .8 * Math.sin(t * .29), t * .21); r2.m.rotation.z = -t * .4;
      r3.h.rotation.set(.7 * Math.sin(t * .5), t * .61, .9 + .5 * Math.cos(t * .33)); r3.m.rotation.z = t * .7;
      root.position.y = (narrow ? 4.1 : 3.35) + .10 * Math.sin(t * .6) + away * away * 11;
      rays.quaternion.copy(cam.quaternion);
      for (const c of cards) { const u = c.userData, a = u.a + spin;
        const wave = Math.sin(a * 2 + t * .45) * .34 + Math.sin(t * .8 + u.ph) * .10, R = orbit * (1 + .09 * Math.sin(t * .37 + u.ph) + .05 * Math.sin(a * 3 - t * .3));
        eul.set(Math.sin(a) * R * (narrow ? .95 : 1.08), wave - Math.cos(a) * (narrow ? 1.25 : .95) + Math.sin(a + .6 * Math.sin(t * .2)) * .22, Math.cos(a) * R);
        let s = k, on = 0;
        if (c === sel) { front.set(0, narrow ? .1 : .35, orbit + .6); eul.copy(front); s = k * 1.12; on = 1; }
        c.position.lerp(eul, ease); c.scale.setScalar(c.scale.x + (s - c.scale.x) * ease);
        look.position.copy(c.position).add(root.position); look.lookAt(cam.position); look.rotateY(c === sel ? 0 : -Math.sin(a) * .35 + .14 * Math.sin(t * .5 + u.ph)); look.rotateZ(c === sel ? 0 : .05 * Math.sin(t * .7 + u.ph));
        c.quaternion.slerp(look.quaternion, ease); const U = c.material.uniforms; U.far.value += ((c === sel ? 0 : Math.min(1, Math.max(0, .5 - Math.cos(a) * 1.1))) - U.far.value) * ease; U.on.value += (on - U.on.value) * ease; U.rl.value.copy(root.position);
        const fr = c === sel || Math.cos(a) > .02; c.layers.set(fr ? 1 : 0); c.material.blending = fr ? THREE.NoBlending : THREE.CustomBlending; U.lens.value = c === sel ? 1 : fr ? Math.min(1, Math.cos(a) * 3) : 0; U.sz.value = res.y * .062 * c.scale.x;
        c.renderOrder = c.position.z > 0 ? 4 + c.position.z * .1 : 1 + c.position.z * .1; }
      city.ringPos.copy(root.position); city.ringLight.set(1.9, .88, .27).multiplyScalar(heat.value * (1 - away));
    }
  };
};
