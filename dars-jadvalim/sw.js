/* Dars jadvalim: internetsiz ishlash. Fayllar birinchi ochilishdayoq saqlanadi; aloqa bo'lsa har doim yangisi olinadi. (c) Hakimov B.M.
   Keshning nomi "hb-" bilan boshlanmaydi: saytning umumiy sw.js fayli unga tegmaydi. */
const NOM = 'dars-jadvalim-v7';
const OZ = ['./', 'uslub.css', 'yadro.js', 'otm.js', 'ustoz.js', 'ics.js', 'oqi.js', 'google-sozlama.js', 'google.js', 'rasm.js', 'til.js', 'ilova.js', 'belgi.svg', 'manifest.webmanifest', '../fonts/fonts.css', '../dizayn.css', '../i18n.js', '../mavzu.js', '../eh-uy.js', '../himoya.js', '../fonts/manrope-latin.woff2', '../fonts/manrope-cyrillic.woff2', '../fonts/unbounded-latin.woff2', '../fonts/unbounded-cyrillic.woff2', '../logo/icon-192.png'];
const kalit = u => { const x = new URL(u, self.location); return x.origin + x.pathname; };
self.addEventListener('install', e => e.waitUntil(caches.open(NOM).then(c => Promise.all(OZ.map(u => fetch(u, { cache: 'reload' }).then(r => r.ok && c.put(kalit(u), r)).catch(() => { })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('dars-jadvalim-') && n !== NOM).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || r.headers.get('range')) return;
  const k = kalit(r.url), saqlangan = () => caches.open(NOM).then(c => c.match(k));
  const tarmoq = fetch(r).then(x => { if (x.ok && x.type === 'basic' && !x.redirected) { const n = x.clone(); e.waitUntil(caches.open(NOM).then(c => c.put(k, n))); } return x; });
  const sekin = new Promise(ok => setTimeout(() => saqlangan().then(x => x && ok(x)), 4000));   // juda sekin aloqada 4 soniyadan keyin nusxa
  if (/\.woff2$/.test(u.pathname)) { e.respondWith(saqlangan().then(x => x || tarmoq)); tarmoq.catch(() => { }); return; }
  e.respondWith(Promise.race([tarmoq, sekin]).catch(() => saqlangan().then(x => x || Response.error())));
});
