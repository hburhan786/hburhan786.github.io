// A real-size street at night: fog, wet asphalt with true reflections, street lamps that light the walls.
window.ATMOS = NOISE + `
#define NL 7
uniform vec3 lp[NL];uniform vec3 lc[NL];uniform float t;
const vec3 FOG=vec3(.052,.098,.128);
vec3 skyc(vec3 d){float y=max(d.y,0.);float ahead=pow(max(-d.z,0.),5.);
 return mix(vec3(.050,.112,.146),vec3(.006,.013,.021),smoothstep(0.,.5,y))*(.22+1.0*ahead);}
vec3 lamps(vec3 p,vec3 n){vec3 s=vec3(0);for(int i=0;i<NL;i++){vec3 l=lp[i]-p;float d2=dot(l,l);s+=lc[i]*(max(dot(n,l)/sqrt(d2),0.)*.9+.1)/(1.+d2*.16);}return s;}
// light scattered by the mist between the eye and the wall (exact integral per lamp)
vec3 air(vec3 c,vec3 p,vec3 e){vec3 v=p-e;float D=length(v);vec3 d=v/D;
 float f=1.-exp(-D*D*.00042-D*.006);c=mix(c,skyc(vec3(d.x*.4,abs(d.y),d.z)),f);
 for(int i=0;i<NL;i++){vec3 q=e-lp[i];float b=dot(d,q),r=sqrt(max(dot(q,q)-b*b,.012));
  c+=lc[i]*(atan((D+b)/r)-atan(b/r))/r*.0052*exp(-length(q)*.018);}
 return c;}
vec3 tone(vec3 c){c=c*1.12;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
`;
window.City = function (scene) {
  let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const lp = [], lc = [];
  const amber = [1.75, .92, .36];
  const LAMPS = [[-6.1, 5.6, 1], [6.1, 5.6, -9], [-6.1, 5.6, -21], [6.1, 5.6, -34], [-6.1, 5.6, -50], [6.1, 5.6, -68]];
  LAMPS.forEach(l => { lp.push(new THREE.Vector3(...l)); lc.push(new THREE.Vector3(...amber)); });
  lp.push(new THREE.Vector3(0, 4, -2)); lc.push(new THREE.Vector3(1, .5, .15)); // the magic rings light the street too
  const U = { lp: { value: lp }, lc: { value: lc }, t: { value: 0 } };

  const M = [], K = [], o = new THREE.Object3D();
  function box(x, y, z, w, h, d, kind, seed, ry, rz) { o.position.set(x, y, z); o.scale.set(w, h, d); o.rotation.set(0, ry || 0, rz || 0); o.updateMatrix(); M.push(o.matrix.clone()); K.push(kind, seed === undefined ? rnd() : seed, 0); }
  for (const s of [-1, 1]) {
    let z = 16;
    while (z > -150) {
      const w = 9 + rnd() * 9, near = z > -26, h = near ? 17 + rnd() * 20 : 34 + rnd() * 62, d = 16, set = rnd() * 1.1, face = s * (8.3 + set), zc = z - w / 2, seed = rnd();
      box(face + s * d / 2, h / 2, zc, d, h, w - .15, 0, seed);
      box(face + s * (d / 2 - .25), h + .3, zc, d, .7, w + .15, 1);                    // cornice
      box(face + s * (d / 2 - .16), 4.15, zc, d, .35, w, 1);                            // shop ledge
      if (rnd() > .45) box(face + s * 7, h + 9, zc, 9, 18 + rnd() * 22, w * .55, 0, rnd()); // set-back tower on top
      for (let i = 0; i < 2; i++) box(face - s * .1, h / 2, z - .5 - rnd() * (w - 1), .16, h, .16, 1); // pipes
      if (near || z > -80) {
        const floors = Math.floor(h / 3.3), bays = Math.floor(w / 2.6);
        for (let f = 2; f < Math.min(floors, 11); f++) for (let b = 0; b < bays; b++) {
          const bz = z - (b + .5) * (w / bays), by = f * 3.3;
          if (rnd() < .24) { box(face - s * .34, by + .5, bz, .62, .62, .95, 1); box(face - s * .3, by + .12, bz, .6, .06, 1, 1); } // air units
          else if (rnd() < .12) { box(face - s * .5, by + .1, bz, 1, .1, 2, 1); for (let k = 0; k < 6; k++) box(face - s * .98, by + .6, bz - .95 + k * .38, .04, 1, .04, 1); box(face - s * .98, by + 1.1, bz, .06, .06, 2, 1); }
        }
        if (rnd() > .4) { // fire escape
          const fz = z - w * (.25 + rnd() * .5);
          for (let f = 2; f < Math.min(floors, 9); f++) { box(face - s * .65, f * 3.3 + .05, fz, 1.25, .07, 3, 1); box(face - s * 1.25, f * 3.3 + 1, fz, .05, .05, 3, 1); box(face - s * 1.25, f * 3.3 + .55, fz, .04, .04, 3, 1); for (const e of [-1.5, 0, 1.5]) box(face - s * 1.25, f * 3.3 + .5, fz + e, .05, 1, .05, 1);
            o.position.set(face - s * .8, f * 3.3 + 1.65, fz); o.scale.set(.5, .06, 4.1); o.rotation.set(f % 2 ? .92 : -.92, 0, 0); o.updateMatrix(); M.push(o.matrix.clone()); K.push(1, rnd(), 0); }
        }
        if (rnd() > .5) box(face - s * .75, 6.6 + rnd() * 3, z - 1.6, 1.2, 3 + rnd() * 2, .16, 1); // blade sign, switched off
      }
      z -= w + (rnd() < .16 ? 3 : 0);
    }
  }
  for (const l of LAMPS) { const s = Math.sign(l[0]), px = l[0] + s * .9; box(px, 3, l[2], .13, 6, .13, 1); box(px, .35, l[2], .34, .7, .34, 1); box(px - s * .45, 6, l[2], .95, .07, .07, 1); box(l[0], 5.93, l[2], .5, .1, .5, 1); box(l[0], 5.62, l[2], .3, .5, .3, 2); box(l[0], 5.32, l[2], .4, .06, .4, 1); }
  for (let i = 0; i < 9; i++) { const z = -4 - i * 11 - rnd() * 5, y = 9 + rnd() * 7, n = 14, sag = 1 + rnd(); let px = -9, py = y; for (let k = 1; k <= n; k++) { const x = -9 + 18 * k / n, q = x / 9, yy = y - sag * (1 - q * q); const L = Math.hypot(x - px, yy - py); box((x + px) / 2, (yy + py) / 2, z, L, .035, .035, 1, .1, 0, Math.atan2(yy - py, x - px)); px = x; py = yy; } }

  const g = new THREE.InstancedBufferGeometry(), b = new THREE.BoxGeometry(1, 1, 1); g.index = b.index; g.attributes.position = b.attributes.position; g.attributes.normal = b.attributes.normal;
  g.setAttribute('k', new THREE.InstancedBufferAttribute(new Float32Array(K), 3));
  const mat = new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: `attribute vec3 k;varying vec3 w,n;flat varying vec3 kk;void main(){vec4 p=instanceMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(instanceMatrix)*(normal/vec3(dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz),dot(instanceMatrix[1].xyz,instanceMatrix[1].xyz),dot(instanceMatrix[2].xyz,instanceMatrix[2].xyz))));kk=k;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader: ATMOS + `varying vec3 w,n;flat varying vec3 kk;
      void main(){vec3 N=normalize(n),c;
        if(kk.x>1.5){c=vec3(3.2,1.9,.8);}
        else{
          float up=.5+.5*N.y;vec3 amb=vec3(.016,.034,.046)*(.35+.65*smoothstep(-2.,26.,w.y))+vec3(.012,.025,.033)*up;
          vec3 alb=vec3(.16,.17,.175),em=vec3(0);float wet=0.;
          if(kk.x<.5&&abs(N.y)<.5){
            vec2 q=vec2(abs(N.x)>.5?w.z:w.x,w.y);float dist=length(w-cameraPosition),fine=exp(-dist*.03);
            alb=mix(vec3(.165,.145,.135),vec3(.15,.17,.18),step(.35,kk.y))*(.7+.6*kk.y);
            float st=vn(vec2(q.x*2.3+kk.y*50.,q.y*.13)),gr=vn(q*vec2(5.,5.));
            alb*=(.55+.75*st)*(.82+.36*gr);
            vec2 br=vec2(q.x/.42+.5*mod(floor(q.y/.14),2.),q.y/.14);vec2 bf=abs(fract(br)-.5);
            alb*=1.-.4*fine*fine*max(smoothstep(.42,.5,bf.x),smoothstep(.36,.5,bf.y));wet=.25+.5*st;
            if(q.y>4.3){ // windows
              vec2 cell=vec2(q.x/2.6,(q.y-4.3)/3.3);vec2 id=floor(cell),f=fract(cell);float r=h21(id+floor(kk.y*97.));
              vec2 e=vec2(abs(f.x-.5)-.24,abs(f.y-.47)-.27);float in_=max(e.x,e.y);
              if(in_<.0){float mull=min(abs(f.x-.5),abs(f.y-.52)*1.3);
                alb=vec3(.02);wet=1.6;float lit=step(.88,r);
                float warm=h21(id*3.1+kk.y);vec3 wc=mix(vec3(1.,.55,.2),vec3(.42,.62,.7),step(.72,warm));
                em=wc*lit*(.12+.5*h21(id+9.))*(.45+.55*vn(vec2(f.x*7.+r*40.,f.y*2.)))*smoothstep(.0,-.06,in_);
                float sh=smoothstep(.03,.0,-in_);em*=1.-sh;
                if(mull<.018){alb=vec3(.07);em*=.1;wet=.1;}
                alb*=.4+.6*smoothstep(.75,.3,f.y);
              }else if(in_<.035){alb*=f.y<.25?1.7:.5;}
            }else{ // shutters and doors at street level
              float bay=floor(q.x/3.4),bf2=fract(q.x/3.4),r=h21(vec2(bay,kk.y*31.));
              if(bf2>.1&&bf2<.9&&q.y<3.5){alb=vec3(.10,.115,.12)*(.75+.5*r);alb*=.85+.2*sin(q.y*38.)*fine*fine;wet=.5;if(r>.8){alb=vec3(.02);em=vec3(.9,.45,.16)*.22*smoothstep(3.4,.6,q.y);}}
              alb*=.55+.45*smoothstep(0.,1.2,q.y);
            }
          }else if(kk.x>.5){alb=vec3(.085,.092,.096)*(.6+.8*kk.y);wet=.5;}
          vec3 L=lamps(w,N);c=alb*(amb*3.2+L)+em;
          vec3 V=normalize(cameraPosition-w);float fr=pow(1.-max(dot(V,N),0.),4.);
          c+=wet*fr*(vec3(.02,.038,.048)+L*.10);
        }
        gl_FragColor=vec4(tone(air(c,w,cameraPosition)),1.);}`
  });
  const city = new THREE.InstancedMesh(g, mat, M.length); M.forEach((m, i) => city.setMatrixAt(i, m)); city.frustumCulled = false; scene.add(city);

  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 24, 16), new THREE.ShaderMaterial({ uniforms: U, side: THREE.BackSide, depthWrite: false,
    vertexShader: `varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
    fragmentShader: ATMOS + `varying vec3 w;void main(){vec3 d=normalize(w-cameraPosition);vec3 c=skyc(d);
      float cl=vn(d.xy*vec2(5.,9.)+vec2(t*.02,0.))*.6+vn(d.xy*vec2(13.,22.)-vec2(t*.03,0.))*.4;c*=.62+.8*cl;
      gl_FragColor=vec4(tone(air(c,cameraPosition+d*160.,cameraPosition)*.5+c*.5),1.);}` })); sky.renderOrder = -1; scene.add(sky);

  // street: mirror image rendered from below the ground, broken up by asphalt and rain rings
  const refl = new THREE.WebGLRenderTarget(4, 4), vcam = new THREE.PerspectiveCamera(), tm = new THREE.Matrix4();
  const street = new THREE.Mesh(new THREE.PlaneGeometry(60, 190), new THREE.ShaderMaterial({ uniforms: { ...U, tR: { value: refl.texture }, tm: { value: tm } },
    vertexShader: `varying vec3 w;varying vec4 r;uniform mat4 tm;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;r=tm*p;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader: ATMOS + `varying vec3 w;varying vec4 r;uniform sampler2D tR;
      vec2 drop(vec2 p,float s){vec2 c=floor(p*s),f=fract(p*s)-.5;float h=h21(c);float ph=fract(t*1.1+h*9.);f-=(vec2(h21(c+3.),h21(c+8.))-.5)*.5;float d=length(f);float k=(d-ph*.42)*22.;return f/max(d,.01)*sin(k*2.)*exp(-k*k)*(1.-ph);}
      void main(){float D=length(w-cameraPosition),fine=exp(-D*.05);
        float side=smoothstep(6.0,6.06,abs(w.x));
        float gr=vn(w.xz*24.),big=vn(w.xz*vec2(.55,.28))*.65+vn(w.xz*vec2(1.7,.9))*.35;
        float pud=smoothstep(.42,.62,big);
        vec2 nn=(vec2(vn(w.xz*19.),vn(w.xz*19.+40.))-.5)*mix(1.,.10,pud)*fine;
        nn+=(drop(w.xz,1.6)+drop(w.xz+.37,2.3))*fine*.9;
        vec2 ru=r.xy/r.w;float sp=mix(.052,.014,pud);vec3 R=vec3(0);
        for(int i=0;i<5;i++){float k=float(i)-2.;R+=texture2D(tR,ru+nn*vec2(.02,.05)+vec2(0.,k*sp*.5+(gr-.5)*sp)).rgb;}R/=5.;R=pow(R,vec3(2.2));
        vec3 alb=vec3(.055,.06,.064)*(.55+.9*gr*fine+.25*big);
        if(side>.5){vec2 q=abs(fract(w.xz/vec2(.9,.9))-.5);alb=vec3(.10,.105,.11)*(.7+.5*gr*fine)*(1.-.5*fine*smoothstep(.47,.5,max(q.x,q.y)));}
        float line=smoothstep(.11,.08,abs(w.x))*step(.5,fract(w.z/5.))*smoothstep(.25,.7,vn(w.xz*7.)+.25);alb=mix(alb,vec3(.30,.31,.3),line*.55);
        alb*=1.-.6*smoothstep(.16,.0,abs(abs(w.x)-5.95));
        vec3 V=normalize(cameraPosition-w);float fr=.045+.80*pow(1.-V.y,3.6);
        vec3 c=alb*(vec3(.010,.02,.027)*2.6+lamps(w,vec3(0,1,0))*.8)+R*fr*mix(.75,1.25,pud);
        gl_FragColor=vec4(tone(air(c,w,cameraPosition)),1.);}` }));
  street.rotation.x = -Math.PI / 2; street.position.z = -75; scene.add(street);

  // falling rain, animated on the graphics chip
  const N = 1500, P = new Float32Array(N * 6), E = new Float32Array(N * 2);
  for (let i = 0; i < N; i++) { const x = (rnd() - .5) * 22, y = rnd(), z = 9 - rnd() * 42; P.set([x, y, z, x, y, z], i * 6); E[i * 2 + 1] = 1; }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(P, 3)); rg.setAttribute('e', new THREE.BufferAttribute(E, 1));
  const rain = new THREE.LineSegments(rg, new THREE.ShaderMaterial({ uniforms: { ...U, amt: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float e;uniform float t;varying float a;varying vec3 w;void main(){vec3 p=position;float y=fract(p.y-t*(.85+.3*fract(p.x*7.)));p.y=y*19.+e*.62;p.x+=e*.05+(y-.5)*.8;p.z+=cameraPosition.z-12.;w=p;vec4 v=viewMatrix*vec4(p,1.);a=(1.-e*.8)*smoothstep(1.,5.,-v.z)*smoothstep(48.,12.,-v.z);gl_Position=projectionMatrix*v;}`,
    fragmentShader: ATMOS + `uniform float amt;varying float a;varying vec3 w;void main(){vec3 l=vec3(.085,.12,.14)+lamps(w,vec3(0,1,0))*.75;gl_FragColor=vec4(l*a*.55*amt,1.);}` })); rain.frustumCulled = false; rain.renderOrder = 5; scene.add(rain);

  return {
    U, rain: rain.material.uniforms.amt, ringLight: lc[NL_RING], ringPos: lp[NL_RING],
    resize(w, h) { refl.setSize(Math.max(64, Math.round(w)), Math.max(64, Math.round(h))); },
    reflect(renderer, cam) {
      vcam.projectionMatrix.copy(cam.projectionMatrix); vcam.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
      const d = new THREE.Vector3(); cam.getWorldDirection(d); vcam.position.copy(cam.position); vcam.position.y *= -1; d.y *= -1; vcam.up.set(0, 1, 0); vcam.lookAt(d.add(vcam.position)); vcam.updateMatrixWorld();
      tm.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(vcam.projectionMatrix).multiply(vcam.matrixWorldInverse);
      street.visible = rain.visible = false; renderer.setRenderTarget(refl); renderer.clear(); renderer.render(scene, vcam); street.visible = rain.visible = true;
    }
  };
};
const NL_RING = 6;
