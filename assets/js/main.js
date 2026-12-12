(function () {
  const S = window.SITE, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let lang = new URLSearchParams(location.search).get('lang') || localStorage.getItem('lang') || 'fr';
  if (!S.ui[lang]) lang = 'fr';
  document.documentElement.classList.add('js');
  const T = k => S.ui[lang][k];
  const L = o => (o && typeof o === 'object' && !Array.isArray(o)) ? (o[lang] ?? o.fr) : o;
  const num = (v, l) => { const a = Math.abs(v); const s = l === 'fr' ? a.toLocaleString('fr-FR') : a.toLocaleString('en-GB'); return (v < 0 ? '−' : '') + s; };

  /* ---------- visuals (demo data only, no real offers, contacts or figures beyond the approved ones) ---------- */
  const V = {
    findtravail: p => `
      <div class="orbit" aria-hidden="true">${['Gambit', 'Beacon', 'Radar', 'Scout', 'Sieve', 'Gauge', 'Hunter', 'Quill', 'Mentor', 'Ledger', 'Courier'].map((n, i) => `<span style="--a:${i * 360 / 11}deg"><em>${n}</em></span>`).join('')}</div>
      <div class="vf"><div class="phone"><div class="screen">
        <div class="scr-t">${lang === 'fr' ? "Aujourd'hui" : 'Today'} <small>23 ${lang === 'fr' ? 'offres' : 'offers'}</small></div>
        ${[['Ingénieur·e agents IA', 'Entreprise A · Paris', 92], ['Forward Deployed Engineer', 'Startup B · Paris', 88], ['Data Scientist finance', 'Banque C · La Défense', 81], ['Consultant·e IA', 'Cabinet D · Paris', 77], ['Product Owner IA', 'Scale-up E · Lyon', 72]].map(r => `<div class="row-o"><div class="dial" style="--s:${r[2]}"><span>${r[2]}</span></div><div><b>${r[0]}</b><small>${r[1]}</small></div></div>`).join('')}
      </div></div>
      <div class="night">${[['22:07', lang === 'fr' ? 'collecte' : 'collect'], ['07:13', lang === 'fr' ? 'notation + rédaction' : 'scoring + drafts'], ['13:07', lang === 'fr' ? 'collecte' : 'collect'], ['14:47', lang === 'fr' ? 'complément' : 'top-up']].map(n => `<div><b>${n[0]}</b> ${n[1]}</div>`).join('')}</div></div>
      <span class="badge-demo">${T('demo')}</span>`,
    antigaspi: p => `<div class="ag">
      <div class="bars" aria-label="${esc(L(p.specs[0]))}">
        <div class="bar" style="--h:100;--bc:#64748b"><b>100</b><small>${lang === 'fr' ? 'Avant (réel)' : 'Before (real)'}</small></div>
        <div class="bar" style="--h:27;--bc:#fb923c"><b>27</b><small>${lang === 'fr' ? 'Avec le modèle (backtest)' : 'With the model (backtest)'}</small></div>
      </div>
      <div class="wa"><div class="hd"><i></i>${lang === 'fr' ? 'Fournisseur · Zone Est' : 'Supplier · East zone'}</div>
        <div class="msg">${lang === 'fr' ? 'Bonjour, commande de demain :<br>• Branche 1 : 64 poulets<br>• Branche 2 : 58 poulets<br>• Branche 3 : 71 poulets<br>Merci !' : 'Hello, order for tomorrow:<br>• Branch 1: 64 chickens<br>• Branch 2: 58 chickens<br>• Branch 3: 71 chickens<br>Thanks!'}</div>
        <div class="msg" style="background:#1f2c34;margin:8px 30px 0 0;border-radius:12px 12px 12px 2px">${lang === 'fr' ? 'Coût du gaspillage, branche pilote : −73 % (backtest)' : 'Waste cost, pilot branch: −73% (backtest)'}</div>
      </div></div><span class="badge-demo">${lang === 'fr' ? 'Indice 100 = coût réel ; commande : démo' : 'Index 100 = real cost; order: demo'}</span>`,
    devsensei: p => `<div class="tower-wrap">
      <div class="tower-img"><img src="assets/img/city.jpg" alt="${lang === 'fr' ? 'Dev Sensei City : le siège en vue éclatée, un étage par agent' : 'Dev Sensei City: headquarters in exploded view, one floor per agent'}" loading="lazy" width="1280" height="800"></div>
      <div class="stack3d" aria-hidden="true">${S.how.map((h, i) => `<div class="fl" style="--i:${i};--fc:${h.c}">${h.n}</div>`).join('')}<div class="fl" style="--i:6;--fc:#38bdf8">Malik · CEO</div></div>
    </div>`,
    teams: p => `<div class="ba" id="ba">
      <div class="before"><span class="lab">${lang === 'fr' ? 'Avant' : 'Before'}</span><div class="noise">${[92, 70, 84, 55, 96, 63, 78, 88, 50, 74].map(w => `<span style="--w:${w}"></span>`).join('')}</div><div class="big">5 h</div></div>
      <div class="after"><span class="lab" style="float:right">${lang === 'fr' ? 'Après' : 'After'}</span><div class="digest"><b>${lang === 'fr' ? 'Votre résumé du jour' : 'Your daily digest'}</b><ul><li>${lang === 'fr' ? '3 messages vous mentionnent' : '3 messages mention you'}</li><li>${lang === 'fr' ? '1 décision d\'équipe' : '1 team decision'}</li><li>${lang === 'fr' ? '2 demandes client' : '2 client requests'}</li></ul></div><div class="big">2 h</div></div>
      <input type="range" min="0" max="100" value="50" aria-label="${lang === 'fr' ? 'Comparer avant et après' : 'Compare before and after'}"><div class="hd"></div>
    </div><span class="badge-demo">${lang === 'fr' ? 'Temps par semaine : réel ; messages : démo' : 'Hours a week: real; messages: demo'}</span>`,
    mission: p => `<div class="mc">
      ${(lang === 'fr' ? ['Veille actualité', 'Secteurs', 'Risques', 'Calendrier', 'Missions', 'Notes du matin', 'Vérification'] : ['News watch', 'Sectors', 'Risk', 'Calendar', 'Missions', 'Morning briefs', 'Self-check']).map((n, i) => `<div class="card"><b>${n}</b><span class="t">${['06:30', '07:00', '07:15', '07:30', '08:00', '08:30', '18:00'][i]}</span> · ${lang === 'fr' ? 'planifié' : 'scheduled'}</div>`).join('')}
      <div class="card" style="border-style:dashed"><b>${lang === 'fr' ? 'Bientôt' : 'Next'}</b>${lang === 'fr' ? 'Stratégie + backtest' : 'Strategy + backtest'}</div>
      <div class="pred">${Array.from({ length: 26 }, (_, i) => `<i class="${[2, 6, 11, 15, 19, 23, 25].includes(i) ? '' : 'ok'}"></i>`).join('')}<span>${lang === 'fr' ? '19 / 26 justes · petit échantillon' : '19 / 26 right · small sample'}</span></div>
    </div><span class="badge-demo">${lang === 'fr' ? 'Ordre des cases : illustratif' : 'Square order: illustrative'}</span>`,
    reel: p => `<div class="phone"><div class="tg">
      <div class="b me">instagram.com/reel/…</div>
      <div class="b bot">⏳ ${lang === 'fr' ? 'Téléchargement, transcription, 20 images…' : 'Downloading, transcribing, 20 frames…'}</div>
      <div class="b bot"><b>${lang === 'fr' ? 'Résumé' : 'Summary'}</b> · ${lang === 'fr' ? '4 outils pour des sites moins « IA ».' : '4 tools for less "AI-looking" websites.'}<br><span class="verdict">${lang === 'fr' ? 'LÉGITIME' : 'LEGIT'}</span></div>
      <div class="b bot"><b>${lang === 'fr' ? 'Pour toi' : 'For you'}</b> · ${lang === 'fr' ? 'Utile pour ton portfolio. Première étape : …' : 'Useful for your portfolio. First step: …'}</div>
      <div class="b me">/brief</div>
      <div class="b bot"><b>BUILD BRIEF</b> · ${lang === 'fr' ? 'objectif, étapes, outils, risques' : 'goal, steps, tools, risks'}</div>
    </div></div>`,
    leads: p => `<div class="leads">
      <div class="funnel"><div><b data-count="10778">10 778</b><small>${lang === 'fr' ? 'commerces alimentaires (registre public)' : 'food businesses (public register)'}</small></div><div class="arr">→</div><div><b data-count="730">730</b><small>${lang === 'fr' ? 'prospects · 48 villes' : 'leads · 48 towns'}</small></div><div class="arr">→</div><div><b data-count="116">116</b><small>${lang === 'fr' ? 'haute confiance' : 'high confidence'}</small></div></div>
      <div class="prompt"><b>Prompt ›</b> ${lang === 'fr' ? 'Interroge recherche-entreprises.api.gouv.fr pour chaque code postal du 94, garde les commerces alimentaires actifs, filtre par enseigne, ajoute les téléphones publiés, dédoublonne par adresse, note la confiance et exporte en Excel avec une colonne statut.' : 'Query recherche-entreprises.api.gouv.fr for every postcode in the 94, keep active food businesses, filter by trade name, add published phones, de-duplicate by address, score confidence and export to Excel with a status column.'}</div>
      <div class="xl"><div class="tb">X ${lang === 'fr' ? 'prospects.xlsx' : 'leads.xlsx'} <i>· ${lang === 'fr' ? 'démo' : 'demo'}</i></div><div class="xl-wrap"><table>
        <tr><th>${lang === 'fr' ? 'Commerce' : 'Business'}</th><th>${lang === 'fr' ? 'Ville' : 'Town'}</th><th>Type</th><th>${lang === 'fr' ? 'Multi-sites' : 'Multi-site'}</th><th>${lang === 'fr' ? 'Confiance' : 'Confidence'}</th><th>${lang === 'fr' ? 'Statut' : 'Status'}</th></tr>
        ${[['Épicerie A', 'Vitry', 'Épicerie', '4', 'Haute'], ['Restaurant B', 'Ivry', 'Restaurant', '2', 'Haute'], ['Grossiste C', 'Chevilly', 'Grossiste', '1', 'Moyenne+'], ['Supérette D', 'Créteil', 'Supérette', '3', 'Haute']].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td class="${r[4] === 'Haute' ? 'hi' : ''}">${lang === 'fr' ? r[4] : (r[4] === 'Haute' ? 'High' : 'Medium+')}</td><td>${lang === 'fr' ? 'À contacter' : 'To contact'}</td></tr>`).join('')}
      </table></div></div></div>`,
    academy: p => `<div><div class="belts">${[['Blanche', 'White', '#ece8df', 13], ['Verte', 'Green', '#5cc28d', 9], ['Marron', 'Brown', '#b9824f', 8], ['Noire', 'Black', '#8f95ff', 6]].map(b => `<div class="belt"><span>${lang === 'fr' ? 'Ceinture ' + b[0].toLowerCase() : b[1] + ' belt'}</span><div class="track"><b style="--w:100;--bc:${b[2]}"></b></div><em>${b[3]}</em></div>`).join('')}</div>
      <div class="dojo" aria-hidden="true">${Array.from({ length: 36 }, (_, i) => `<i class="${i < 13 ? 'b' : ''}" style="${i < 13 ? '' : ''}"></i>`).join('')}</div></div><span class="badge-demo">${lang === 'fr' ? '36 missions : réel ; progression : démo' : '36 missions: real; progress: demo'}</span>`
  };

  /* ---------- render ---------- */
  function render() {
    document.documentElement.lang = lang;
    $$('[data-i]').forEach(el => { const v = T(el.dataset.i); if (v != null) el.innerHTML = v; });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    document.title = lang === 'fr' ? 'Burhanuddin HOZEFA · Agents IA et automatisation' : 'Burhanuddin HOZEFA · AI agents and automation';
    $('#chooser').innerHTML = S.projects.map(p => `<a href="#${p.id}" style="--c:${p.color}"><i>${esc(p.name[0])}</i>${esc(p.name)}</a>`).join('');
    $('#stats').innerHTML = S.stats.map(s => `<div class="stat rv"><b data-to="${s.v}" data-suf="${s.suf || ''}">${num(s.v, lang)}${s.suf || ''}</b><span>${esc(s[lang])}</span></div>`).join('');
    $('#chain').innerHTML = S.how.map(h => `<li class="rv" style="--c:${h.c}"><div class="dot">${h.n[0]}</div><b>${h.n}</b><span>${esc(h[lang])}</span></li>`).join('');
    $('#projets').innerHTML = S.projects.map(p => {
      const g = p.gains, gl = [['money', g.money], ['time', g.time], ['life', g.life]].filter(x => x[1]);
      return `<section class="product" id="${p.id}" style="--c:${p.color}">
        <header class="p-head"><p class="eyebrow rv">${esc(L(p.eyebrow))}</p><h2 class="p-name rv">${esc(p.name)}</h2><p class="p-tag rv">${esc(L(p.tagline))}</p></header>
        <div class="p-visual rv" data-v="${p.visual}">${V[p.visual](p)}</div>
        <div class="specs">${p.specs.map(s => `<div class="spec rv"><b>${esc(lang === 'en' && s.en_v ? s.en_v : s.v)}</b><span>${esc(s[lang])}</span></div>`).join('')}</div>
        ${p.inside ? `<div class="inside">${p.inside.map(x => `<div class="rv"><b>${esc(x.n)}</b><span>${esc(x[lang])}</span>${x.tour ? `<br><a href="tour/">${lang === 'fr' ? 'Visiter la ville →' : 'Tour the city →'}</a>` : ''}</div>`).join('')}</div>` : ''}
        <div class="p-sheet rv"><button aria-expanded="false"><span>${T('more')}</span><i>+</i></button>
          <div class="p-body"><div><div class="grid2">
            <div class="blk"><h4>${T('problem')}</h4><p>${esc(L(p.problem))}</p></div>
            <div class="blk"><h4>${T('does')}</h4><ul>${L(p.does).map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>
            <div class="blk"><h4>${T('gains')}</h4><div class="gains">${gl.map(([k, v]) => `<div class="gain"><em>${T(k)}</em><span>${esc(L(v))}</span></div>`).join('')}</div></div>
            <div class="blk"><h4>${T('status')}</h4><p>${esc(L(p.status))}</p><h4 style="margin-top:18px">${T('stack')}</h4><div class="chips">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div></div>
            <div class="blk"><h4>${T('repro')}</h4><ol>${L(p.repro).map(d => `<li>${esc(d)}</li>`).join('')}</ol>${p.repo ? `<p style="margin-top:10px"><a href="${p.repo}" rel="noopener" style="color:var(--c)">github.com/hburhan786/EntAI →</a></p>` : ''}</div>
            <div class="blk"><h4>${T('why')}</h4><p class="why">${esc(L(p.why))}</p><a class="permalink" href="#${p.id}">${T('link')} : hburhan786.github.io/#${p.id}</a></div>
          </div></div></div></div>
      </section>`;
    }).join('');
    bind(); animate();
  }

  function bind() {
    $$('.p-sheet>button').forEach(b => b.onclick = () => { const s = b.parentElement, o = !s.classList.contains('open'); s.classList.toggle('open', o); b.setAttribute('aria-expanded', o); b.querySelector('span').textContent = o ? T('less') : T('more'); setTimeout(() => window.ScrollTrigger && ScrollTrigger.refresh(), 600); });
    const ba = $('#ba'); if (ba) ba.querySelector('input').oninput = e => ba.style.setProperty('--x', e.target.value + '%');
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; localStorage.setItem('lang', lang); const y = scrollY; render(); scrollTo(0, y); }));

  /* ---------- motion ---------- */
  let lenis = null, triggers = [];
  function animate() {
    triggers.forEach(t => t.kill()); triggers = [];
    if (reduce || !window.gsap || !window.ScrollTrigger) { $$('.rv').forEach(e => { e.style.opacity = 1; e.style.transform = 'none'; }); finalState(); return; }
    gsap.registerPlugin(ScrollTrigger);
    const T2 = (o) => { const t = ScrollTrigger.create(o); triggers.push(t); return t; };
    ['.stat-row', '.chain', '.specs', '.inside'].forEach(sel => $$(sel).forEach(g => { [...g.children].forEach((k, i) => k.dataset.d = i * 0.08); }));
    $$('.rv').forEach(el => T2({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: .9, ease: 'expo.out', delay: (+el.dataset.d || 0) }) }));
    // count-up
    $$('.stat b[data-to]').forEach(b => T2({ trigger: b, start: 'top 90%', once: true, onEnter: () => { const to = +b.dataset.to, o = { v: 0 }; gsap.to(o, { v: to, duration: 1.6, ease: 'power3.out', onUpdate: () => b.textContent = num(Math.round(o.v), lang) + b.dataset.suf }); } }));
    $$('[data-count]').forEach(b => T2({ trigger: b, start: 'top 90%', once: true, onEnter: () => { const to = +b.dataset.count, o = { v: 0 }; gsap.to(o, { v: to, duration: 1.8, ease: 'power3.out', onUpdate: () => b.textContent = num(Math.round(o.v), lang) }); } }));
    // chain line draws with scroll
    const ch = $('#chain'); T2({ trigger: ch, start: 'top 80%', end: 'bottom 50%', scrub: true, onUpdate: s => ch.style.setProperty('--p', s.progress) });
    // product visuals: parallax lift
    $$('.p-visual').forEach(v => { T2({ trigger: v, start: 'top bottom', end: 'bottom top', scrub: true, onUpdate: s => { v.style.transform = `translateY(${(0.5 - s.progress) * 40}px)`; } }); });
    // anti-gaspi bars grow
    $$('.bar').forEach((b, i) => T2({ trigger: b.closest('.p-visual'), start: 'top 70%', once: true, onEnter: () => gsap.to(b, { '--g': 1, duration: 1.4, ease: 'expo.out', delay: i * .35 }) }));
    // dev sensei: exploded floors on scroll + city zoom
    $$('.stack3d').forEach(st => T2({ trigger: st, start: 'top 85%', end: 'bottom 30%', scrub: true, onUpdate: s => st.style.setProperty('--gap', (14 + s.progress * 30) + 'px') }));
    $$('.tower-img img').forEach(im => T2({ trigger: im, start: 'top bottom', end: 'bottom top', scrub: true, onUpdate: s => im.style.setProperty('--z', 1.14 - s.progress * 0.1) }));
    // teams slider sweeps once to show it moves
    const ba = $('#ba'); if (ba) T2({ trigger: ba, start: 'top 70%', once: true, onEnter: () => { const o = { x: 50 }; gsap.timeline().to(o, { x: 22, duration: .9, ease: 'power2.inOut', onUpdate: () => ba.style.setProperty('--x', o.x + '%') }).to(o, { x: 64, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { ba.style.setProperty('--x', o.x + '%'); ba.querySelector('input').value = o.x; } }); } });
    // reel chat bubbles appear one by one
    $$('.tg').forEach(tg => T2({ trigger: tg, start: 'top 75%', once: true, onEnter: () => gsap.to(tg.querySelectorAll('.b'), { opacity: 1, y: 0, duration: .5, ease: 'power2.out', stagger: .45 }) }));
    // belts fill
    $$('.belt .track b').forEach((b, i) => T2({ trigger: b, start: 'top 90%', once: true, onEnter: () => gsap.to(b, { '--g': 1, duration: 1.2, ease: 'expo.out', delay: i * .15 }) }));
    // mission control predictions light up
    $$('.mc .pred i').forEach((b, i) => { b.style.opacity = .15; });
    $$('.mc').forEach(m => T2({ trigger: m, start: 'top 75%', once: true, onEnter: () => gsap.to(m.querySelectorAll('.pred i'), { opacity: 1, duration: .25, stagger: .05 }) }));
    // hero entrance
    gsap.from('.hero .kicker, .hero .name, .hero .title, .hero .sub, .hero .cta, .hero .targets', { opacity: 0, y: 24, duration: 1, ease: 'expo.out', stagger: .08 });
    ScrollTrigger.refresh();
  }
  function finalState() { $$('.bar').forEach(b => b.style.setProperty('--g', 1)); $$('.belt .track b').forEach(b => b.style.setProperty('--g', 1)); $$('.tg .b').forEach(b => { b.style.opacity = 1; b.style.transform = 'none'; }); }

  function initScroll() {
    if (reduce || !window.Lenis) return;
    lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    if (window.ScrollTrigger) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
    document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a) return; const id = a.getAttribute('href'); const t = id === '#top' ? 0 : document.querySelector(id); if (t == null) return; e.preventDefault(); lenis.scrollTo(t, { offset: -10 }); history.replaceState(null, '', id); });
  }
  const nav = $('#nav'); addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 40), { passive: true });

  render(); initScroll();
  // honour a deep link like /#find-travail once layout has settled
  if (location.hash.length > 1) { const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => { lenis ? lenis.scrollTo(t, { immediate: true, offset: -10 }) : t.scrollIntoView(); }, 120); }
})();
