// Public copy of Dev Sensei City. The private map reads a live database inside Claude;
// here the same code reads a cleaned snapshot (city-data.json) and, if set, a public
// status file that holds only "working" or "idle" per robot.
(function () {
  const STATUS_URL = window.CITY_STATUS_URL || 'https://api.github.com/repos/hburhan786/hburhan786.github.io/contents/status.json?ref=live-status';
  const snap = fetch('city-data.json').then(r => r.json()).catch(() => null);
  const docs = list => ({ docs: list.map(([id, v]) => ({ id, data: () => v })) });
  const db = {
    doc(path) {
      return {
        async get() { const s = await snap; if (path === 'map/live' && s) return { exists: true, data: () => ({ asOf: s.asOf }) }; return { exists: false, data: () => null }; },
        onSnapshot(cb) {
          if (path !== 'map/status' || !STATUS_URL) return () => {};
          const tick = () => fetch(STATUS_URL + (STATUS_URL.includes('?') ? '&' : '?') + 't=' + Math.floor(Date.now() / 60000))
            .then(r => r.ok ? r.json() : null).then(v => { if (v && v.content) { try { v = JSON.parse(decodeURIComponent(escape(atob(v.content.replace(/\s/g, ''))))); } catch (e) { v = null; } } if (v && v.agents && v.updated && Date.now() - new Date(v.updated) > 30 * 60000) for (const a of Object.values(v.agents)) a.state = 'idle';
              if (v && v.agents) cb({ exists: true, data: () => v }); }).catch(() => {});
          tick(); const h = setInterval(tick, 90000); return () => clearInterval(h);
        }
      };
    },
    collection(name) {
      return { onSnapshot(cb) { snap.then(s => { if (!s) return; const src = name === 'companies' ? s.companies : s.people; if (src) cb(docs(Object.entries(src))); }); return () => {}; } };
    }
  };
  window.claude = { use: async k => { if (k === 'db') return db; throw new Error('not available'); } };
})();
