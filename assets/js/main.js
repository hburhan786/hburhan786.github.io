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
      <div class="tower-img city-embed" id="cityEmbed"><img src="assets/img/city.jpg" alt="${lang === 'fr' ? 'Dev Sensei City : le siège en vue éclatée, un étage par agent' : 'Dev Sensei City: headquarters in exploded view, one floor per agent'}" loading="lazy" width="1280" height="800"><button class="enter-city">${svgI('tower')}<span>${lang === 'fr' ? 'Entrer dans la ville en 3D' : 'Enter the 3D city'}</span></button><a class="full-city" href="city/">${lang === 'fr' ? 'Plein écran ↗' : 'Full screen ↗'}</a></div>
      <div class="stack3d" aria-hidden="true">${S.how.map((h, i) => `<div class="fl" style="--i:${i};--fc:${h.c}">${h.n}</div>`).join('')}<div class="fl" style="--i:${S.how.length};--fc:#38bdf8">Malik · CEO</div></div>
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
    optlab: p => `<div><div class="belts">${[['Mémoire', 'Memory', '#7fc4de', 5], ['Tokens', 'Tokens', '#5cc28d', 5], ['Modèles', 'Models', '#cfe6ef', 4], ['Méthode', 'Workflow', '#ffc56e', 6]].map(b => `<div class="belt"><span>${lang === 'fr' ? b[0] : b[1]}</span><div class="track"><b style="--w:${b[3] * 16};--bc:${b[2]}"></b></div><em>${b[3]}</em></div>`).join('')}</div>
      <div class="term"><span>$</span> claude-cheap <i>${lang === 'fr' ? '« tâche simple »' : '"simple job"'}</i><br><small>→ Gemini ${lang === 'fr' ? '(gratuit) · ~6 s' : '(free) · ~6 s'}</small></div>
      <div class="tools">${[['Claude Code Setup', 'k'], ['skill-creator', 'k'], ['Agent Skills', 'k'], ['Graphify', 'p'], ['floorplan', 'p'], ['Ponytail', 'p'], ['claude-mem', 'd'], ['Unslop', 'd'], ['Everything Claude Code', 'd'], ['Codex plugin', 'd'], ['Agent Reach', 'd'], ['Elephant Goldfish', 'd'], ['i-have-adhd', 'd']].map(t => `<span class="tl ${t[1]}">${t[0]}</span>`).join('')}</div><p class="tl-key">${lang === 'fr' ? 'Vert : gardé · jaune : à tester · barré : rejeté' : 'Green: kept · yellow: to test · struck: dropped'}</p></div>
      <span class="badge-demo">${lang === 'fr' ? 'Chiffres réels' : 'Real numbers'}</span>`,
    academy: p => {
      const orbits = [['LLM : théorie', 'How LLMs work', '#7fc4de', 7], ['Prompts, évals', 'Prompts, evals', '#cfe6ef', 6], ['API, outils, RAG', 'API, tools, RAG', '#5cc28d', 8], ['MCP et agents', 'MCP and agents', '#ffc56e', 13], ['Sécurité et droit', 'Safety and law', '#e58a5a', 3], ['Preuves', 'Prove it', '#f1f4f5', 8]];
      return `<div><div class="belts">${orbits.map(b => `<div class="belt"><span>${lang === 'fr' ? b[0] : b[1]}</span><div class="track"><b style="--w:${b[3] / 13 * 100};--bc:${b[2]}"></b></div><em>${b[3]}</em></div>`).join('')}</div>
      <div class="dojo" aria-hidden="true">${orbits.map(b => `<i style="background:${b[2]}"></i>`.repeat(b[3])).join('')}</div></div><span class="badge-demo">${lang === 'fr' ? '45 missions, par thème : réel' : '45 missions, by topic: real'}</span>`;
    }
  };

  /* ---------- icons (simple line icons, drawn here, no external font) ---------- */
  const ICON = {
    brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    leaf: '<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15z"/><path d="M5 19l7-7"/>',
    tower: '<path d="M6 21V5l6-3 6 3v16"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M9 16h2M13 16h2M3 21h18"/>',
    play: '<rect x="3" y="4" width="18" height="16" rx="4"/><path d="M10 9l5 3-5 3z"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    chart: '<path d="M3 20h18"/><path d="M5 16l4-5 4 3 6-8"/><circle cx="19" cy="6" r="1.5"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'
  };
  const svgI = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k] || ''}</svg>`;

  /* ---------- the map: Dev Sensei in the centre, the others around it ---------- */
  const RING = ['find-travail', 'anti-gaspi', 'lead-finder', 'teams-digest', 'mission-control', 'academy', 'reel-brain'];
  const FEED = ['reel-brain', 'academy'];                 // send ideas / skills into Dev Sensei
  const ARCS = [['reel-brain', 'find-travail', 'feed'], ['lead-finder', 'anti-gaspi', 'branch']];
  const P = id => S.projects.find(p => p.id === id);
  const idx = id => S.projects.findIndex(p => p.id === id) + 1;   // slide index

  function mapNodes() {
    const st = $('#map');
    st.querySelectorAll('.node').forEach(n => n.remove());
    const ids = ['dev-sensei', ...RING];
    ids.forEach(id => {
      const p = P(id), m = S.map[id];
      const a = document.createElement('a');
      a.className = 'node' + (id === 'dev-sensei' ? ' hub' : '');
      a.href = '#' + id; a.dataset.id = id; a.style.setProperty('--c', p.color);
      a.innerHTML = `<span class="ic">${svgI(m.icon)}<i class="pulse"></i></span>
        <b class="nv">${esc(lang === 'en' && m.en_v ? m.en_v : m.v)}</b><small class="nu">${esc(m[lang])}</small><em class="nn">${esc(p.name.replace(' Poulet', ''))}</em>`;
      st.appendChild(a);
    });
    layout();
  }

  function layout() {
    const st = $('#map'); if (!st) return;
    const w = st.clientWidth, h = st.clientHeight, cx = w / 2, cy = h / 2;
    const tall = h > w * 1.05;
    const rx = tall ? w * 0.36 : Math.min(w * 0.38, h * 0.78), ry = tall ? h * 0.38 : h * 0.37;
    const pos = { 'dev-sensei': [cx, cy] };
    RING.forEach((id, i) => { const t = (-90 + i * 360 / RING.length) * Math.PI / 180; pos[id] = [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]; });
    st.querySelectorAll('.node').forEach(n => { const [x, y] = pos[n.dataset.id]; n.style.left = x + 'px'; n.style.top = y + 'px'; });
    const svg = $('#mapSvg'); svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const col = id => P(id).color;
    let d = `<defs>${RING.map(id => `<linearGradient id="g-${id}" gradientUnits="userSpaceOnUse" x1="${cx}" y1="${cy}" x2="${pos[id][0]}" y2="${pos[id][1]}"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="${col(id)}"/></linearGradient>`).join('')}</defs>`;
    const rad = id => { const n = st.querySelector(`.node[data-id="${id}"] .ic`); return n ? n.offsetWidth / 2 + 4 : 30; };
    const trim = (ax, ay, bx, by, ra, rb) => { const L = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / L, uy = (by - ay) / L; return [ax + ux * ra, ay + uy * ra, bx - ux * rb, by - uy * rb].map(v => v.toFixed(1)); };
    const R0 = rad('dev-sensei');
    RING.forEach((id, i) => {
      const inward = FEED.includes(id);
      const [ax, ay, bx, by] = trim(cx, cy, pos[id][0], pos[id][1], R0, rad(id));
      const path = inward ? `M${bx},${by} L${ax},${ay}` : `M${ax},${ay} L${bx},${by}`;
      d += `<path class="ln" d="${path}" stroke="url(#g-${id})"/>`;
      d += `<path class="flow" d="${path}" stroke="${inward ? col(id) : '#c4b5fd'}" style="--dl:${(i * .37).toFixed(2)}s"/>`;
      d += `<circle class="dot" r="${inward ? 4 : 3.2}" fill="${inward ? col(id) : '#ddd6fe'}"><animateMotion dur="${inward ? 2.6 : 3.4}s" begin="-${(i * .45).toFixed(2)}s" repeatCount="indefinite" path="${path}"/></circle>`;
    });
    ARCS.forEach(([a, b, kind], k) => {
      let [x1, y1] = pos[a], [x2, y2] = pos[b];
      { const t = trim(x1, y1, x2, y2, rad(a), rad(b)); [x1, y1, x2, y2] = t.map(Number); }
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = mx - cx, dy = my - cy, L = Math.hypot(dx, dy) || 1;
      const qx = mx + dx / L * 60, qy = my + dy / L * 60;
      const path = `M${x1},${y1} Q${qx},${qy} ${x2},${y2}`;
      const c = kind === 'feed' ? col(a) : '#fbbf24';
      d += `<path class="arc ${kind}" d="${path}" stroke="${c}"/>`;
      d += `<circle class="dot" r="3.6" fill="${c}"><animateMotion dur="2.4s" begin="-${k * .8}s" repeatCount="indefinite" path="${path}"/></circle>`;
      if (kind === 'branch') d += `<circle class="dot" r="3.6" fill="${col(b)}"><animateMotion dur="2.4s" begin="-${k * .8 + 1.2}s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear" path="${path}"/></circle>`;
    });
    svg.innerHTML = d;
  }

  function legend() {
    $('#legend').innerHTML = [['build', T('lgBuild')], ['feed', T('lgFeed')], ['branch', T('lgBranch')]]
      .map(([k, t]) => `<li class="lg-${k}"><i></i>${esc(t)}</li>`).join('');
  }

  /* ---------- slides ---------- */
  function projectSlide(p, n) {
    const g = p.gains, gl = [['money', g.money], ['time', g.time], ['life', g.life]].filter(x => x[1]);
    return `<section class="slide product" id="${p.id}" data-slide="${n}" aria-label="${esc(p.name)}">
      <div class="p-wrap">
        <div class="p-info">
          <p class="eyebrow rv">${svgI(S.map[p.id].icon)}${esc(L(p.eyebrow))}</p>
          <h2 class="p-name rv">${esc(p.name)}</h2>
          <p class="p-tag rv">${esc(L(p.tagline))}</p>
          <div class="specs">${p.specs.map((s, i) => `<div class="spec rv" style="--d:${.15 + i * .08}"><b>${esc(lang === 'en' && s.en_v ? s.en_v : s.v)}</b><span>${esc(s[lang])}</span></div>`).join('')}</div>
        </div>
        <div class="p-visual rv" data-v="${p.visual}" style="--d:.1">${V[p.visual](p)}</div>
      </div>
      ${S.shots[p.id] ? `<div class="gallery rv" style="--d:.28"><div class="g-head"><h3>${T('shots')}</h3><small>${T('shotsHint')}</small></div><div class="g-row">${S.shots[p.id].map((g, i) => `<button class="shot" data-g="${p.id}" data-i="${i}"><span class="chrome"><i></i><i></i><i></i></span><picture><source srcset="assets/shots/${g.f}.webp" type="image/webp"><img src="assets/shots/${g.f}.jpg" alt="${esc(L(g))}" width="${g.w}" height="${g.h}" loading="lazy"></picture><span class="cap">${esc(L(g))}</span></button>`).join('')}</div></div>` : ''}
      ${p.inside ? `<div class="inside">${p.inside.map((x, i) => `<div class="rv" style="--d:${.3 + i * .06}"><b>${esc(L(x.n))}</b><span>${esc(x[lang])}</span>${x.tour ? `<br><a href="city/">${lang === 'fr' ? 'Visiter la ville →' : 'Tour the city →'}</a>` : ''}${x.href ? `<br><a href="${lang === 'en' && x.hrefEn ? x.hrefEn : x.href}">${esc(L(x.go))}</a>` : ''}</div>`).join('')}</div>` : ''}
      <div class="p-sheet rv" style="--d:.35"><button aria-expanded="false"><span>${T('more')}</span><i>+</i></button>
        <div class="p-body"><div><div class="grid2">
          <div class="blk"><h4>${T('problem')}</h4><p>${esc(L(p.problem))}</p></div>
          <div class="blk"><h4>${T('does')}</h4><ul>${L(p.does).map(d => `<li>${esc(d)}</li>`).join('')}</ul></div>
          <div class="blk"><h4>${T('gains')}</h4><div class="gains">${gl.map(([k, v]) => `<div class="gain"><em>${T(k)}</em><span>${esc(L(v))}</span></div>`).join('')}</div></div>
          <div class="blk"><h4>${T('status')}</h4><p>${esc(L(p.status))}</p><h4 style="margin-top:18px">${T('stack')}</h4><div class="chips">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div></div>
          <div class="blk"><h4>${T('repro')}</h4><ol>${L(p.repro).map(d => `<li>${esc(d)}</li>`).join('')}</ol>${p.repo ? `<p style="margin-top:10px"><a href="${p.repo}" rel="noopener" style="color:var(--c)">github.com/hburhan786/EntAI →</a></p>` : ''}</div>
          <div class="blk"><h4>${T('why')}</h4><p class="why">${esc(L(p.why))}</p><a class="permalink" href="#${p.id}">${T('link')} : hburhan786.github.io/#${p.id}</a></div>
        </div></div></div></div>
    </section>`;
  }
  function contactSlide(n) {
    return `<section class="slide contact" id="contact" data-slide="${n}" aria-label="Contact">
      <div class="c-wrap">
        <a class="c-photo rv" href="profil.html"><img src="assets/img/me-sq.jpg" alt="Burhanuddin HOZEFA" width="160" height="160" loading="lazy"></a>
        <h2 class="big rv" style="--d:.08">${T('contactTitle')}</h2>
        <p class="section-sub rv" style="--d:.14">${T('contactSub')}</p>
        <div class="cta center rv" style="--d:.2">
          <a class="btn primary" href="mailto:burhanuddn786@gmail.com">${T('email')}</a>
          <a class="btn" href="https://www.linkedin.com/in/burhanuddin-hozefa/" rel="noopener">${T('linkedin')}</a>
          <a class="btn ghost" href="profil.html">${T('profile')} →</a>
        </div>
        <p class="mail rv" style="--d:.24">burhanuddn786@gmail.com</p>
        <p class="trustline rv" style="--d:.3">${T('trust')}</p>
        <p class="foot-in">© 2026 Burhanuddin HOZEFA · ${T('madeWith')} · <a href="mentions-legales.html">${T('legal')}</a></p>
      </div>
    </section>`;
  }

  /* ---------- lightbox for screenshots ---------- */
  function lightbox(id, i) {
    const list = S.shots[id]; let k = i;
    const box = document.createElement('div'); box.className = 'lb'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    const show = () => { const g = list[k]; box.innerHTML = `<button class="lb-x" aria-label="Fermer">×</button>${list.length > 1 ? '<button class="lb-p" aria-label="Précédent">‹</button><button class="lb-n" aria-label="Suivant">›</button>' : ''}<figure><picture><source srcset="assets/shots/${g.f}.webp" type="image/webp"><img src="assets/shots/${g.f}.jpg" alt="${esc(L(g))}"></picture><figcaption>${esc(L(g))} <span>${k + 1} / ${list.length}</span></figcaption></figure>`; };
    const close = () => { box.remove(); removeEventListener('keydown', key, true); };
    const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') { k = (k + 1) % list.length; show(); } if (e.key === 'ArrowLeft') { k = (k - 1 + list.length) % list.length; show(); } e.stopPropagation(); };
    box.onclick = e => { if (e.target.closest('.lb-x') || e.target === box) close(); else if (e.target.closest('.lb-n')) { k = (k + 1) % list.length; show(); } else if (e.target.closest('.lb-p')) { k = (k - 1 + list.length) % list.length; show(); } };
    addEventListener('keydown', key, true); show(); document.body.appendChild(box); box.querySelector('.lb-x').focus();
  }

  const deck = $('#deck');
  let slides = [], cur = 0;
  const seen = new Set();

  function render() {
    document.documentElement.lang = lang;
    $$('[data-i]').forEach(el => { const v = T(el.dataset.i); if (v != null) el.innerHTML = v; });
    $$('[data-i-label]').forEach(el => el.setAttribute('aria-label', T(el.dataset.iLabel)));
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    document.title = lang === 'fr' ? 'Burhanuddin HOZEFA · Agents IA et automatisation' : 'Burhanuddin HOZEFA · AI agents and automation';
    $$('.slide:not(.map-slide)').forEach(s => s.remove());
    deck.insertAdjacentHTML('beforeend', S.projects.map((p, i) => projectSlide(p, i + 1)).join('') + contactSlide(S.projects.length + 1));
    slides = $$('.slide');
    $('#prev').setAttribute('aria-label', T('prev')); $('#next').setAttribute('aria-label', T('next'));
    $('#pager').innerHTML = slides.map((s, i) => {
      const p = S.projects[i - 1];
      const label = i === 0 ? T('home') : p ? p.name : 'Contact';
      return `<button data-go="${i}" aria-label="${esc(label)}" ><span>${esc(label)}</span></button>`;
    }).join('');
    $$('#pager button').forEach(b => b.onclick = () => go(+b.dataset.go));
    if (window.buildHome) window.buildHome(); bind();
    seen.clear(); setCur(cur, true);
  }

  function bind() {
    $$('.p-sheet>button').forEach(b => b.onclick = () => { const s = b.parentElement, o = !s.classList.contains('open'); s.classList.toggle('open', o); b.setAttribute('aria-expanded', o); b.querySelector('span').textContent = o ? T('less') : T('more'); if (o) setTimeout(() => s.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }), 250); });
    $$('.shot').forEach(b => b.onclick = () => lightbox(b.dataset.g, +b.dataset.i));
    const ce = $('#cityEmbed'); if (ce) ce.querySelector('.enter-city').onclick = () => { ce.classList.add('live'); ce.insertAdjacentHTML('afterbegin', '<iframe src="city/" title="Dev Sensei City" allow="fullscreen"></iframe>'); };
    const ba = $('#ba'); if (ba) ba.querySelector('input').oninput = e => ba.style.setProperty('--x', e.target.value + '%');
  }

  function go(i, instant) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    deck.scrollTo({ left: i * deck.clientWidth, behavior: instant || reduce ? 'auto' : 'smooth' });
    setCur(i);
  }
  function setCur(i, force) {
    if (i === cur && !force && slides[i].classList.contains('on')) return;
    cur = i;
    slides.forEach((s, k) => s.classList.toggle('on', k === i));
    $$('#pager button').forEach((b, k) => b.setAttribute('aria-current', k === i ? 'true' : 'false'));
    $('#prev').disabled = i === 0; $('#next').disabled = i === slides.length - 1;
    document.body.classList.toggle('at-home', i === 0);
    const id = slides[i].id, h = i === 0 ? location.pathname + location.search : '#' + id;
    try { history.replaceState(null, '', h); } catch (e) { /* preview frames refuse this */ }
    play(slides[i]);
  }

  // which slide is in view (swipe, trackpad, keyboard)
  let t0;
  deck.addEventListener('scroll', () => { clearTimeout(t0); t0 = setTimeout(() => { const i = Math.round(deck.scrollLeft / deck.clientWidth); if (i !== cur) setCur(i); }, 90); }, { passive: true });
  addEventListener('keydown', e => {
    if (e.target.closest('input,textarea') || document.body.classList.contains('intro-on')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(cur + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(cur - 1); }
    if (e.key === 'Home') go(0);
  });
  $('#prev').onclick = () => go(cur - 1); $('#next').onclick = () => go(cur + 1);
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.getAttribute('href').slice(1);
    const i = id === '' || id === 'top' ? 0 : slides.findIndex(s => s.id === id);
    if (i < 0) return; e.preventDefault(); go(i);
  });
  $$('.lang button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; localStorage.setItem('lang', lang); render(); go(cur, true); }));
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { deck.scrollTo({ left: cur * deck.clientWidth }); }, 120); });

  /* ---------- motion: each slide plays its animation the first time it is shown ---------- */
  const tw = (o, v) => window.gsap ? gsap.to(o, v) : (Object.assign(o, Object.fromEntries(Object.entries(v).filter(([k]) => !['duration', 'ease', 'delay', 'stagger', 'onUpdate'].includes(k)))), v.onUpdate && v.onUpdate());
  function count(b, to) { if (reduce || !window.gsap) { b.textContent = num(to, lang); return; } const o = { v: 0 }; gsap.to(o, { v: to, duration: 1.6, ease: 'power3.out', onUpdate: () => b.textContent = num(Math.round(o.v), lang) }); }
  function play(s) {
    if (seen.has(s)) return; seen.add(s);
    const G = window.gsap && !reduce;
    if (s.classList.contains('map-slide')) {
      if (G) {
        gsap.from(s.querySelectorAll('.map-head > *'), { opacity: 0, y: 20, duration: .9, ease: 'expo.out', stagger: .08 });
      }
      return;
    }
    s.querySelectorAll('[data-count]').forEach(b => count(b, +b.dataset.count));
    s.querySelectorAll('.bar').forEach((b, i) => G ? gsap.to(b, { '--g': 1, duration: 1.4, ease: 'expo.out', delay: .4 + i * .35 }) : b.style.setProperty('--g', 1));
    s.querySelectorAll('.belt .track b').forEach((b, i) => G ? gsap.to(b, { '--g': 1, duration: 1.2, ease: 'expo.out', delay: .3 + i * .15 }) : b.style.setProperty('--g', 1));
    const tg = s.querySelectorAll('.tg .b'); if (tg.length) G ? gsap.to(tg, { opacity: 1, y: 0, duration: .5, ease: 'power2.out', stagger: .45, delay: .3 }) : tg.forEach(b => { b.style.opacity = 1; b.style.transform = 'none'; });
    const pr = s.querySelectorAll('.mc .pred i'); if (pr.length && G) { pr.forEach(b => b.style.opacity = .15); gsap.to(pr, { opacity: 1, duration: .25, stagger: .05, delay: .4 }); }
    const ba = s.querySelector('#ba'); if (ba && G) { const o = { x: 50 }; gsap.timeline({ delay: .5 }).to(o, { x: 22, duration: .9, ease: 'power2.inOut', onUpdate: () => ba.style.setProperty('--x', o.x + '%') }).to(o, { x: 64, duration: 1.1, ease: 'power2.inOut', onUpdate: () => { ba.style.setProperty('--x', o.x + '%'); ba.querySelector('input').value = o.x; } }); }
  }

  window.HOME = { go: i => go(i), lang: () => lang, svgI, idx: id => S.projects.findIndex(p => p.id === id) + 1, active: () => cur === 0 };
  const want = location.hash.slice(1);   // read before render(), which resets the URL to the home slide
  render();
  // deep link like /#find-travail opens that slide
  const start = want ? slides.findIndex(s => s.id === want) : 0;
  requestAnimationFrame(() => go(start > 0 ? start : 0, true));
})();
