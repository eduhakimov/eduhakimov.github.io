/* Dars jadvalim: Google Calendar bilan ikki tomonlama ulash. (c) Hakimov B.M.
   Xavfsizlik:
   - faqat "calendar.app.created" ruxsati so'raladi: Google bu ruxsat bilan shu dastur yaratgan kalendardan boshqasini ochmaydi;
   - har so'rov kalendar raqamini tekshiradi, "primary" ga yozish kodda ham yopiq;
   - hech narsa reja ko'rsatilmasdan yozilmaydi yoki o'chirilmaydi; kirish kaliti faqat xotirada turadi, saqlanmaydi. */
(function (G) {
  'use strict';
  const DJ = G.DJ || require('./yadro.js'), I = G.DJ_ICS || require('./ics.js');
  const API = 'https://www.googleapis.com/calendar/v3', RUXSAT = 'https://www.googleapis.com/auth/calendar.app.created';
  const hex = s => [...s].map(c => c.charCodeAt(0).toString(16).padStart(2, '0')).join('');
  const eid = id => 'dj' + hex(id);                                   // Google id: faqat 0-9 va a-v
  const kalmi = k => /^[^\s/?#]+@group\.calendar\.google\.com$/.test(k || '');

  /* ---------- tadbir -> Google voqeasi ---------- */
  const dt = (s, m) => ({ dateTime: (m >= 1440 ? DJ.qosh(s, 1) : s) + 'T' + DJ.soat(m) + ':00+05:00', timeZone: I.TZ });
  function voqea(x, id, S, asl) {
    const m = JSON.stringify(x.meta || {});
    return { status: 'confirmed', summary: x.sarlavha, location: x.joy || '', description: x.izoh || '', start: dt(x.sana, x.b), end: dt(x.sana, x.t),
      reminders: { useDefault: false, overrides: S.eslatma > 0 ? [{ method: 'popup', minutes: S.eslatma }] : [] },
      extendedProperties: { private: { dj: id, ...(asl ? { asl } : {}), ...(m.length < 900 ? { m } : {}) } } };
  }
  function chiqish(T, S, gid) {   // {asosiy, yakka:[...]}: ko'chirilgan dars qatordan chiqariladi va alohida tadbir bo'ladi
    const e = voqea(T, T.id, S), id = gid || eid(T.id), r = { id, asosiy: e, yakka: [] };
    if (T.inter) {
      const ex = T.ex.concat(T.alm.map(a => a.asl)).sort();
      e.recurrence = ['RRULE:' + I.qoida(T)]; if (ex.length) e.recurrence.push(`EXDATE;TZID=${I.TZ}:` + ex.map(s => I.lok(s, T.b)).join(','));
      r.yakka = T.alm.map(a => ({ id: eid(T.id) + 'a' + a.asl.replace(/-/g, ''), ...voqea(a, T.id, S, a.asl) }));
    } else e.recurrence = [];
    return r;
  }

  /* ---------- Google voqealari -> tadbirlar ---------- */
  function lahza(x) { if (!x || !x.dateTime) return null; const d = new Date(Date.parse(x.dateTime) + 5 * 36e5); return isNaN(d) ? null : { sana: d.toISOString().slice(0, 10), daq: d.getUTCHours() * 60 + d.getUTCMinutes() }; }
  function asos(e) {
    const b = lahza(e.start), t = lahza(e.end); if (!b || !t) return null;
    let n = DJ.farq(b.sana, t.sana) * 1440 + t.daq; if (n <= b.daq) n = b.daq + 60; if (n > 1440) n = 1440;
    let meta = null; try { meta = JSON.parse(e.extendedProperties.private.m); } catch (z) { /* tashqi tadbir */ }
    return { sana: b.sana, b: b.daq, t: n, sarlavha: (e.summary || '?').trim(), joy: (e.location || '').trim(), izoh: (e.description || '').trim(), meta };
  }
  function kirish(V, chek) {   // [{id, T, gid, oyoq:[o'chiriladigan voqealar], bolak}]
    const r = [], priv = e => (e.extendedProperties && e.extendedProperties.private) || {}, tirik = V.filter(e => e.status !== 'cancelled');
    const yakkami = e => priv(e).dj && priv(e).asl && !e.recurringEventId && String(e.id).startsWith(eid(priv(e).dj) + 'a');
    for (const e of tirik) {
      if (e.recurringEventId || yakkami(e)) continue;
      const a = asos(e); if (!a) continue;
      const oz = priv(e).dj && e.id === eid(priv(e).dj), id = oz ? priv(e).dj : 'x' + hex(String(e.id)).slice(0, 78);
      const rr = (e.recurrence || []).find(x => /^RRULE:/.test(x)), ex = [], alm = [], oyoq = [];
      for (const x of e.recurrence || []) { const m = /^EXDATE(?:;TZID=([^:;]+))?(?:;[^:]*)?:(.*)$/.exec(x); if (m) m[2].split(',').forEach(v => { const q = I.vaqtOqi(v, m[1]); if (q) ex.push(q.sana); }); }
      for (const y of V) if (y.recurringEventId === e.id) {
        const o = lahza(y.originalStartTime) || (y.originalStartTime && y.originalStartTime.date ? { sana: y.originalStartTime.date } : null); if (!o) continue;
        if (y.status === 'cancelled') { ex.push(o.sana); continue; }
        const b = asos(y); if (b) { alm.push({ asl: o.sana, ...b }); oyoq.push(y.id); }
      }
      if (oz) for (const y of tirik) if (yakkami(y) && priv(y).dj === id) { const b = asos(y), s = priv(y).asl; oyoq.push(y.id); if (!b || alm.some(z => z.asl === s)) continue; alm.push({ asl: s, ...b }); const i = ex.indexOf(s); if (i >= 0) ex.splice(i, 1); }
      const l = I.yoy(id, a, rr ? rr.slice(6) : '', ex.filter(s => !alm.some(z => z.asl === s)), alm, chek); if (!l) continue;
      for (const T of l) r.push({ id: T.id, T, gid: e.id, oyoq, bolak: l.length > 1 });
    }
    return r;
  }
  // hamma darsi ko'chirilgan bitta darsli qator Google'da oddiy tadbirga teng
  function tekis(T) { if (!T.inter || T.sana !== T.oxir) return T; const a = T.alm[0]; return { ...T, ...(a || {}), id: T.id, inter: 0, sana: a ? a.sana : T.sana, oxir: a ? a.sana : T.sana, ex: [], alm: [] }; }

  /* ---------- uch tomonlama solishtirish ---------- */
  function rejala(L, R, asl) {   // asl: {id: {l, r}} oxirgi ulashdagi izlar
    const l = new Map(L.map(T => [T.id, tekis(T)])), r = new Map(R.map(x => [x.id, x])), O = [];
    for (const id of new Set([...l.keys(), ...r.keys()])) {
      const a = l.get(id), b = r.get(id), z = asl[id], il = a && I.iz(a), ir = b && I.iz(b.T), q = { id, L: a, R: b };
      if (a && b) {
        if (il === ir) continue; const lo = !z || z.l !== il, ro = !z || z.r !== ir; if (!lo && !ro) continue;
        O.push({ ...q, tur: lo && ro ? 'toqnash' : lo ? 'chiq-ozgar' : 'kir-ozgar' });
      } else if (a) O.push({ ...q, tur: !z ? 'chiq-yangi' : z.l === il ? 'kir-ochir' : 'toqnash' });
      else O.push({ ...q, tur: !z ? 'kir-yangi' : z.r === ir ? 'chiq-ochir' : 'toqnash' });
    }
    for (const o of O) {
      o.yopiq = !!(o.tur.startsWith('chiq') && ((o.R && o.R.bolak) || (o.L && o.L.inter && o.L.alm.length && DJ.farq(o.L.sana, o.L.oxir) / (7 * o.L.inter) + 1 - o.L.ex.length <= o.L.alm.length)));
      o.belgi = !o.yopiq && !/ochir|toqnash/.test(o.tur);               // o'chirish va to'qnashuv faqat o'zi belgilansa bajariladi
    }
    return O;
  }

  /* ---------- so'rovlar ---------- */
  function mijoz(kalitOl, fetchFn) {
    const f = fetchFn || G.fetch.bind(G);
    async function chaq(usul, yol, tana, ruxsat) {
      for (let i = 0; ; i++) {
        const x = await f(API + yol, { method: usul, headers: { Authorization: 'Bearer ' + await kalitOl(i > 0 && i < 2), ...(tana ? { 'Content-Type': 'application/json' } : {}) }, body: tana ? JSON.stringify(tana) : undefined });
        if (x.ok) return x.status === 204 ? {} : x.json();
        if ((ruxsat || []).includes(x.status)) return null;
        const m = await x.text().catch(() => '');
        if (x.status === 401 && i < 1) continue;
        if ((x.status === 429 || x.status >= 500 || (x.status === 403 && /rateLimit/i.test(m))) && i < 4) { await new Promise(k => setTimeout(k, 500 * 2 ** i)); continue; }
        const e = new Error('Google ' + x.status); e.kod = x.status; e.tana = m.slice(0, 300); throw e;
      }
    }
    const yol = (k, e) => { if (!kalmi(k)) throw new Error('Faqat "Dars jadvali" kalendariga yozish mumkin'); return '/calendars/' + encodeURIComponent(k) + '/events' + (e ? '/' + encodeURIComponent(e) : ''); };
    return {
      yarat: nom => chaq('POST', '/calendars', { summary: nom, timeZone: I.TZ }).then(x => x.id),
      bormi: k => { if (!kalmi(k)) return Promise.resolve(false); return chaq('GET', '/calendars/' + encodeURIComponent(k), null, [404, 410]).then(x => !!x); },
      async royxat(k) { const r = []; let p = ''; do { const x = await chaq('GET', yol(k) + '?maxResults=2500&showDeleted=false&singleEvents=false' + (p ? '&pageToken=' + encodeURIComponent(p) : '')); r.push(...(x.items || [])); p = x.nextPageToken || ''; } while (p); return r; },
      async qoy(k, id, e) { const x = await chaq('PUT', yol(k, id), e, [404]); return x || chaq('POST', yol(k), { id, ...e }); },
      ochir: (k, id) => chaq('DELETE', yol(k, id), null, [404, 410])
    };
  }

  /* ---------- tanlangan rejani bajarish ---------- */
  // tanlov: {id: true | 'men' | 'google'}; {S, asl, xato:[{id, xabar}]} qaytaradi
  async function bajar(m, k, S, O, tanlov, asl, L, odim) {
    const Z = { ...asl }, xato = [], kir = [], yoq = [], chiq = [];
    for (const o of O) {
      const q = tanlov[o.id]; if (!q || o.yopiq) continue; const t = o.tur;
      if (t === 'kir-yangi' || t === 'kir-ozgar' || (t === 'toqnash' && q === 'google' && o.R)) kir.push(o);
      else if (t === 'kir-ochir' || (t === 'toqnash' && q === 'google')) yoq.push(o);
      else if (t.startsWith('chiq') || (t === 'toqnash' && q === 'men')) chiq.push(o);
    }
    let Y = S;
    if (kir.length) Y = I.qabul(Y, kir.map(o => o.R.T), L).S;
    if (yoq.length) { Y = DJ.nusxa(Y); Y.darslar = Y.darslar.filter(d => !yoq.some(o => o.id === d.id)); yoq.forEach(o => { delete Z[o.id]; }); }
    const izlar = new Map(I.tadbirlar(Y, L).map(T => [T.id, T]));
    for (const o of kir) if (izlar.has(o.id)) Z[o.id] = { l: I.iz(tekis(izlar.get(o.id))), r: I.iz(o.R.T) };
    let n = 0;
    for (const o of chiq) {
      try {
        if (!o.L) { for (const x of o.R.oyoq) await m.ochir(k, x); await m.ochir(k, o.R.gid); delete Z[o.id]; }
        else {
          const x = chiqish(o.L, S, o.R && o.R.gid); await m.qoy(k, x.id, x.asosiy);
          for (const y of x.yakka) { const { id, ...e } = y; await m.qoy(k, id, e); }
          for (const y of (o.R && o.R.oyoq) || []) if (!x.yakka.some(z => z.id === y)) await m.ochir(k, y);
          Z[o.id] = { l: I.iz(o.L), r: I.iz(o.L) };
        }
      } catch (e) { xato.push({ id: o.id, xabar: e.message }); if (e.kod === 401) break; }
      if (odim) odim(++n, chiq.length);
    }
    return { S: Y, asl: Z, xato, kirdi: kir.length + yoq.length, chiqdi: chiq.length - xato.length };
  }

  /* ---------- Google kirish oynasi ---------- */
  function kirishOl(mijozId) {
    let kal = '', tug = 0, cl = null, yuk = null;
    const yukla = () => yuk || (yuk = new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.onload = ok; s.onerror = () => { yuk = null; no(new Error('tarmoq')); }; document.head.appendChild(s); }));
    return async function (yangi) {
      if (kal && !yangi && Date.now() < tug) return kal;
      await yukla();
      return new Promise((ok, no) => {
        cl = G.google.accounts.oauth2.initTokenClient({ client_id: mijozId, scope: RUXSAT,
          callback: x => { if (x.access_token && G.google.accounts.oauth2.hasGrantedAllScopes(x, RUXSAT)) { kal = x.access_token; tug = Date.now() + (x.expires_in - 60) * 1000; ok(kal); } else no(new Error('ruxsat')); },
          error_callback: () => no(new Error('ruxsat')) });
        cl.requestAccessToken({ prompt: '' });
      });
    };
  }
  G.DJ_G = { RUXSAT, eid, kalmi, chiqish, kirish, rejala, mijoz, bajar, kirishOl, tekis };
  if (typeof module !== 'undefined' && module.exports) module.exports = G.DJ_G;
})(typeof globalThis !== 'undefined' ? globalThis : this);
