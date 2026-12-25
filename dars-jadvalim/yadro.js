/* Dars jadvalim: hisob-kitob mantig'i (ko'rinishdan alohida). (c) Hakimov B.M.
   Sana "YYYY-MM-DD", vaqt esa yarim tundan boshlab daqiqa. Hamma hisob Toshkent vaqtida (UTC+5, yozgi vaqt yo'q).
   Holat (S) joyida o'zgartirilmaydi: har amal yangi nusxa qaytaradi, shuning uchun hisoblar WeakMap'da saqlanadi. */
(function (G) {
  'use strict';
  const KUN = 864e5;
  const TURLAR = ['maruza', 'amaliy', 'lab', 'seminar', 'mustaqil', 'imtihon'];
  const RANGLAR = ['#ff7a45', '#3b9eff', '#22b58b', '#a47bff', '#f2b01e', '#f2608f', '#19b5c9', '#8fb53a', '#d98557', '#7187ff'];

  /* ---------- sana va vaqt ---------- */
  const ms = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));
  const iso = m => new Date(m).toISOString().slice(0, 10);
  const qosh = (s, n) => iso(ms(s) + n * KUN);
  const farq = (a, b) => Math.round((ms(b) - ms(a)) / KUN);
  const hk = s => (new Date(ms(s)).getUTCDay() + 6) % 7 + 1;         // 1 = dushanba
  const dush = s => qosh(s, 1 - hk(s));
  const sanami = s => typeof s === 'string' && /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(ms(s)) && iso(ms(s)) === s;
  const daq = v => { const m = /^(\d{1,2}):(\d\d)$/.exec(String(v == null ? '' : v).trim()); return m && +m[1] < 24 && +m[2] < 60 ? +m[1] * 60 + +m[2] : null; };
  const soat = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  const toshkent = t => { const d = new Date((t == null ? Date.now() : t) + 5 * 36e5); return { sana: d.toISOString().slice(0, 10), daq: d.getUTCHours() * 60 + d.getUTCMinutes(), son: d.getUTCSeconds() }; };
  const nusxa = x => JSON.parse(JSON.stringify(x));
  let hisob = 0;
  const yangiId = () => { let r = ''; const c = G.crypto && G.crypto.getRandomValues ? G.crypto.getRandomValues(new Uint8Array(10)) : Array.from({ length: 10 }, () => Math.floor(Math.random() * 256)); for (const x of c) r += (x % 32).toString(32); return 'd' + r + (hisob++ % 32).toString(32); };

  /* ---------- qo'ng'iroqlar ---------- */
  // a: {bosh:'08:30', dav:80, tan:[10,10,30], son:6, qol:{indeks:{b,t}}}. Qo'lda tuzatilgan paradan keyingilari ham suriladi.
  function qongiroq(a, kamida) {
    const r = [], n = Math.max(a.son, kamida || 0); let c = daq(a.bosh); if (c == null) c = 510;
    for (let i = 0; i < n; i++) {
      const q = (a.qol && a.qol[i]) || {}, b = q.b != null ? q.b : c, t = q.t != null ? q.t : b + a.dav;
      const tan = i < n - 1 ? (a.tan[i] != null ? a.tan[i] : 10) : 0;
      r.push({ n: i + 1, b, t, tan, qol: q.b != null || q.t != null, xato: t <= b || (i > 0 && b < r[i - 1].t) || t > 1439 });
      c = t + tan;
    }
    return r;
  }
  const top = (l, id) => l.find(x => x.id === id);
  function vaqt(S, o) {
    if (o.v) return { b: o.v[0], t: o.v[1] };
    const a = top(S.andozalar, o.andoza) || S.andozalar[0], son = o.son || 1, q = qongiroq(a, o.para + son - 1);
    return { b: q[o.para - 1].b, t: q[o.para + son - 2].t };
  }
  // berilgan vaqtga mos para (5 daqiqagacha farq bilan)
  function paraTop(S, b, t) {
    for (const a of S.andozalar) {
      const q = qongiroq(a);
      for (let i = 0; i < q.length; i++) if (Math.abs(q[i].b - b) <= 5) for (let j = i; j < q.length; j++) if (Math.abs(q[j].t - t) <= 5) return { andoza: a.id, para: i + 1, son: j - i + 1, v: null };
    }
    const a = S.andozalar[0], q = qongiroq(a); let y = 0;
    q.forEach((x, i) => { if (Math.abs(x.b - b) < Math.abs(q[y].b - b)) y = i; });
    return { andoza: a.id, para: y + 1, son: 1, v: [b, t] };
  }

  /* ---------- semestr, hafta, bayram ---------- */
  const hafta = (sem, s) => 1 + farq(dush(sem.bosh), dush(s)) / 7;
  const toqmi = (sem, n) => (Math.abs(n) % 2 === 1) === (sem.birinchi !== 'juft');
  const haftalar = sem => hafta(sem, sem.tug);
  const semTop = (S, s) => S.semestrlar.find(x => s >= x.bosh && s <= x.tug) || null;
  const joriySem = S => top(S.semestrlar, S.sem) || S.semestrlar[0];
  const B = new WeakMap(), H = new WeakMap(), T = new WeakMap();
  function bayramlar(S) {
    if (B.has(S)) return B.get(S);
    const m = new Map();
    for (const x of S.bayramlar) if (!x.taxminiy) for (let s = x.bosh, i = 0; s <= x.tug && i < 200; s = qosh(s, 1), i++) m.set(s, x.nom);
    B.set(S, m); return m;
  }
  const DOIMIY = [['01-01', 'yangiyil'], ['03-08', 'xotinqiz'], ['03-21', 'navroz'], ['05-09', 'xotira'], ['09-01', 'mustaqillik'], ['10-01', 'ustoz'], ['12-08', 'konstitutsiya']];
  // hayit sanalari astronomik taxmin: rasmiy kun har yili e'lon qilinadi, shuning uchun tasdiqlanmaguncha darsga ta'sir qilmaydi
  const HAYIT = [['2026-03-20', 'ramazon'], ['2026-05-27', 'qurbon'], ['2027-03-10', 'ramazon'], ['2027-05-16', 'qurbon'], ['2028-02-27', 'ramazon'], ['2028-05-05', 'qurbon'], ['2029-02-14', 'ramazon'], ['2029-04-24', 'qurbon'], ['2030-02-04', 'ramazon'], ['2030-04-13', 'qurbon']];
  function bayramTaklif(dan, gacha) {
    const r = [];
    for (let y = +dan.slice(0, 4); y <= +gacha.slice(0, 4); y++) for (const [k, nom] of DOIMIY) {
      const s = y + '-' + k;
      if (s >= dan && s <= gacha) r.push({ bosh: s, tug: s, kalit: nom });
      if (hk(s) === 7) { const z = qosh(s, 1); if (z >= dan && z <= gacha) r.push({ bosh: z, tug: z, kalit: nom, kochgan: true }); }
    }
    for (const [s, nom] of HAYIT) if (s >= dan && s <= gacha) r.push({ bosh: s, tug: s, kalit: nom, taxminiy: true });
    return r.sort((a, b) => a.bosh < b.bosh ? -1 : 1);
  }

  /* ---------- darslarni sanalarga yoyish ---------- */
  function aslSanalar(S, d) {
    if (d.bir) return [d.bir];
    const sem = top(S.semestrlar, d.sem); if (!sem) return [];
    const r = [], n1 = Math.max(1, d.danH || 1), n2 = Math.min(haftalar(sem), d.gachaH || 999), d0 = dush(sem.bosh);
    for (let n = n1; n <= n2; n++) {
      if (d.hafta === 'toq' && !toqmi(sem, n)) continue;
      if (d.hafta === 'juft' && toqmi(sem, n)) continue;
      const s = qosh(d0, (n - 1) * 7 + d.kun - 1);
      if (s >= sem.bosh && s <= sem.tug) r.push(s);
    }
    return r;
  }
  const kalit = o => [o.sem, o.fan, o.tur, (o.guruhlar || []).slice().sort().join('+')].join('|');
  const sanaladi = o => o.holat !== 'bekor' && o.holat !== 'bayram';
  const tartib = (a, b) => a.sana < b.sana ? -1 : a.sana > b.sana ? 1 : a.b - b.b || (a.k < b.k ? -1 : 1);
  function hodisalar(S) {
    if (H.has(S)) return H.get(S);
    const bay = bayramlar(S), r = [];
    for (const d of S.darslar) for (const asl of aslSanalar(S, d)) {
      const e = d.bir ? null : (d.ist && d.ist[asl]) || null;
      const o = { sem: d.sem, fan: d.fan, tur: d.tur, guruhlar: d.guruhlar, xona: d.xona, andoza: d.andoza, para: d.para, son: d.son || 1, v: d.v || null, izoh: d.izoh || '' };
      if (e) for (const k in e) if (k !== 'bekor') o[k] = e[k];
      o.id = d.id; o.asl = asl; o.k = d.id + '|' + asl; o.sana = (e && e.sana) || asl; o.bir = !!d.bir;
      o.holat = d.bir ? 'qoshimcha' : e && e.bekor ? 'bekor' : e && e.sana ? 'kochgan' : bay.has(asl) ? 'bayram' : e ? 'ozgargan' : 'oddiy';
      if (bay.has(o.sana)) o.bayram = bay.get(o.sana);
      const q = vaqt(S, o); o.b = q.b; o.t = q.t; o.key = kalit(o);
      r.push(o);
    }
    r.sort(tartib);
    const jami = {};
    for (const o of r) if (sanaladi(o)) { o.n = (jami[o.key] || 0) + 1; jami[o.key] = o.n + o.son - 1; }
    for (const o of r) o.jami = jami[o.key] || 0;
    H.set(S, r); return r;
  }
  const oraliq = (S, dan, gacha) => hodisalar(S).filter(o => o.sana >= dan && o.sana <= gacha);

  /* ---------- to'qnashuvlar ---------- */
  const bino = (S, x) => { const q = x && top(S.xonalar, x); return q ? q.bino || '' : ''; };
  function juft(S, a, b) {
    if (a.sana !== b.sana) return null;
    if (a.b < b.t && b.b < a.t) return 'vaqt';
    const [p, q] = a.b <= b.b ? [a, b] : [b, a], x = bino(S, p.xona), y = bino(S, q.xona);
    return x && y && x !== y && q.b - p.t < S.yol ? 'bino' : null;
  }
  function toqnash(S) {
    if (T.has(S)) return T.get(S);
    const m = new Map(), l = hodisalar(S).filter(sanaladi), q = (o, x) => { if (!m.has(o.k)) m.set(o.k, []); m.get(o.k).push(x); };
    for (let i = 0; i < l.length; i++) {
      for (let j = i + 1; j < l.length && l[j].sana === l[i].sana; j++) {
        const t = juft(S, l[i], l[j]);
        if (t) { const x = { tur: t, oraliq: l[j].b - l[i].t }; q(l[i], { ...x, bilan: l[j].k }); q(l[j], { ...x, bilan: l[i].k }); }
      }
      const o = l[i], x = o.xona && top(S.xonalar, o.xona);
      if (x && x.sigim) { const n = (o.guruhlar || []).reduce((s, g) => s + ((top(S.guruhlar, g) || {}).son || 0), 0); if (n > x.sigim) q(o, { tur: 'sigim', bor: x.sigim, kerak: n }); }
      if (o.bayram && o.holat !== 'oddiy') q(o, { tur: 'bayram' });
    }
    T.set(S, m); return m;
  }
  // sudrash paytida: yangi joy boshqa dars bilan to'qnashadimi
  function joyTekshir(S, o, chetla) {
    const v = vaqt(S, o), n = { ...o, b: v.b, t: v.t }; let r = null;
    for (const x of hodisalar(S)) if (x.sana === o.sana && x.k !== chetla && sanaladi(x)) { const t = juft(S, n, x); if (t === 'vaqt') return { tur: t, x }; if (t) r = { tur: t, x }; }
    return r;
  }

  /* ---------- o'zgartirish: 'bu' | 'keyin' | 'hamma' ---------- */
  const MAYDON = ['fan', 'tur', 'guruhlar', 'xona', 'andoza', 'para', 'son', 'v', 'izoh'];
  const bir = (a, b) => JSON.stringify(a == null || a === '' ? null : a) === JSON.stringify(b == null || b === '' ? null : b);
  function ozgartir(S, id, asl, x, qamrov) {
    const Y = nusxa(S), d = top(Y.darslar, id); if (!d) return S;
    if (d.bir) { for (const k of MAYDON) if (k in x) d[k] = x[k]; if (x.sana) d.bir = x.sana; return Y; }
    d.ist = d.ist || {};
    if (x.sana && dush(x.sana) !== dush(asl)) qamrov = 'bu';           // boshqa haftaga faqat bitta dars ko'chadi
    if (qamrov === 'bu') {
      const e = { ...(d.ist[asl] || {}) }; delete e.bekor;
      for (const k of MAYDON) if (k in x) e[k] = x[k];
      if (x.sana) e.sana = x.sana;
      for (const k of MAYDON) if (k in e && bir(e[k], d[k])) delete e[k];
      if (e.sana === asl && !bayramlar(S).has(asl)) delete e.sana;
      if (Object.keys(e).length) d.ist[asl] = e; else delete d.ist[asl];
      return Y;
    }
    const sem = top(Y.semestrlar, d.sem), w = hafta(sem, asl); let m = d;
    if (qamrov === 'keyin' && aslSanalar(S, d).some(s => s < asl)) {
      m = nusxa(d); m.id = yangiId(); m.danH = w; d.gachaH = w - 1; m.ist = {};
      for (const k of Object.keys(d.ist)) if (hafta(sem, k) >= w) { m.ist[k] = d.ist[k]; delete d.ist[k]; }
      Y.darslar.push(m);
    }
    const e = m.ist[asl];
    if (e) { for (const k in x) delete e[k]; if (!Object.keys(e).length) delete m.ist[asl]; }
    for (const k of MAYDON) if (k in x) m[k] = x[k];
    if ('hafta' in x) m.hafta = x.hafta;
    if ('danH' in x && m === d) m.danH = x.danH;
    if ('gachaH' in x) m.gachaH = x.gachaH;
    const f = x.sana ? farq(asl, x.sana) : 0;
    if (f) { m.kun += f; const i = {}; for (const k in m.ist) i[qosh(k, f)] = m.ist[k]; m.ist = i; }
    // reja soati fan, tur va guruhga bog'langan: shular hamma darsda o'zgarsa, reja ham ko'chadi
    const eski = kalit(top(S.darslar, id)), yangi = kalit(m);
    if (eski !== yangi && Y.reja[eski] && !Y.reja[yangi] && !Y.darslar.some(z => kalit(z) === eski)) { Y.reja[yangi] = Y.reja[eski]; delete Y.reja[eski]; }
    return Y;
  }
  function ochir(S, id, asl, qamrov) {
    const Y = nusxa(S), d = top(Y.darslar, id); if (!d) return S;
    const oldin = !d.bir && aslSanalar(S, d).some(s => s < asl);
    if (d.bir || qamrov === 'hamma' || (qamrov === 'keyin' && !oldin)) { Y.darslar = Y.darslar.filter(x => x.id !== id); return Y; }
    d.ist = d.ist || {};
    if (qamrov === 'bu') { d.ist[asl] = { bekor: true }; return Y; }
    const sem = top(Y.semestrlar, d.sem), w = hafta(sem, asl); d.gachaH = w - 1;
    for (const k of Object.keys(d.ist)) if (hafta(sem, k) >= w) delete d.ist[k];
    return Y;
  }
  function tikla(S, id, asl) { const Y = nusxa(S), d = top(Y.darslar, id); if (d && d.ist) delete d.ist[asl]; return Y; }
  function qoshDars(S, d) {
    const Y = nusxa(S), n = { id: yangiId(), sem: S.sem, hafta: 'har', son: 1, danH: null, gachaH: null, guruhlar: [], xona: '', izoh: '', v: null, ist: {}, ...d };
    if (n.bir) { delete n.kun; const s = semTop(S, n.bir); if (s) n.sem = s.id; }
    Y.darslar.push(n); return Y;
  }

  /* ---------- to'ldirish uchun bo'sh joylar ---------- */
  function boshJoylar(S, o, bugun, soni) {
    const sem = top(S.semestrlar, o.sem), bay = bayramlar(S), r = []; if (!sem) return r;
    const a = top(S.andozalar, o.andoza) || S.andozalar[0], q = qongiroq(a);
    let s = o.asl > bugun ? qosh(o.asl, -7) : bugun; if (s <= bugun) s = qosh(bugun, 1); if (s < sem.bosh) s = sem.bosh;
    for (; s <= sem.tug; s = qosh(s, 1)) {
      if (!sem.ish.includes(hk(s)) || bay.has(s)) continue;
      const kun = hodisalar(S).filter(x => x.sana === s && sanaladi(x));
      for (let p = 1; p + o.son - 1 <= q.length; p++) {
        const y = { ...o, sana: s, para: p, v: null }; if (joyTekshir(S, y, o.k)) continue;
        const v = vaqt(S, y); let b = Math.abs(farq(o.asl, s)) * 3;
        if (!kun.length) b += 40;                                     // butun boshli yangi ish kuni ochilmasin
        else b += Math.min(...kun.map(x => Math.max(x.b - v.t, v.b - x.t))) / 6;
        b += p > 5 ? 12 : 0;
        r.push({ sana: s, para: p, b: v.b, t: v.t, ball: b, bosh: !kun.length });
      }
    }
    const k = {}; return r.sort((x, y) => x.ball - y.ball).filter(x => (k[x.sana] = (k[x.sana] || 0) + 1) <= 2).slice(0, soni || 6);
  }

  /* ---------- sanoq va yuklama ---------- */
  const otdi = (o, hz) => o.sana < hz.sana || (o.sana === hz.sana && o.t <= hz.daq);
  function sanoq(S, hz, semId) {
    const m = new Map(), sp = S.soatPara || 2;
    for (const o of hodisalar(S)) {
      if (semId && o.sem !== semId) continue;
      let x = m.get(o.key); if (!x) m.set(o.key, x = { key: o.key, sem: o.sem, fan: o.fan, tur: o.tur, guruhlar: o.guruhlar, otilgan: 0, jami: 0, yoqolgan: [], keyingi: null });
      if (!sanaladi(o)) { x.yoqolgan.push(o); continue; }
      x.jami += o.son; if (otdi(o, hz)) x.otilgan += o.son; else if (!x.keyingi) x.keyingi = o;
    }
    for (const x of m.values()) {
      x.qolgan = x.jami - x.otilgan; x.soatJami = x.jami * sp; x.soatOtilgan = x.otilgan * sp;
      const r = S.reja && S.reja[x.key]; x.reja = r > 0 ? r : null; x.farq = x.reja ? x.soatJami - x.reja : null;
      x.kerak = x.farq < 0 ? Math.ceil(-x.farq / sp) : 0;
    }
    return [...m.values()].sort((a, b) => a.fan < b.fan ? -1 : a.fan > b.fan ? 1 : TURLAR.indexOf(a.tur) - TURLAR.indexOf(b.tur));
  }
  function yuklama(S, hz) {
    const r = { jami: 0, otilgan: 0, reja: 0, tur: {}, sem: {} };
    for (const x of sanoq(S, hz)) {
      r.jami += x.soatJami; r.otilgan += x.soatOtilgan; r.reja += x.reja || 0;
      r.tur[x.tur] = (r.tur[x.tur] || 0) + x.soatJami;
      const s = r.sem[x.sem] = r.sem[x.sem] || { jami: 0, tur: {} }; s.jami += x.soatJami; s.tur[x.tur] = (s.tur[x.tur] || 0) + x.soatJami;
    }
    return r;
  }

  /* ---------- hozir ---------- */
  function hozir(S, hz) {
    const l = hodisalar(S).filter(sanaladi), kun = l.filter(o => o.sana === hz.sana);
    const dars = kun.find(o => o.b <= hz.daq && hz.daq < o.t) || null;
    const keyingi = l.find(o => o.sana > hz.sana || (o.sana === hz.sana && o.b > hz.daq)) || null;
    const a = top(S.andozalar, (dars || kun[0] || {}).andoza) || S.andozalar[0], q = qongiroq(a);
    const para = q.find(p => p.b <= hz.daq && hz.daq < p.t) || null;
    const tanaffus = !para && !dars && q.some((p, i) => q[i + 1] && p.t <= hz.daq && hz.daq < q[i + 1].b);
    return { kun, dars, keyingi, para, tanaffus, bayram: bayramlar(S).get(hz.sana) || null };
  }

  /* ---------- holatni yaratish va tekshirish ---------- */
  const ANDOZA = { bosh: '08:30', dav: 80, tan: [10, 10, 40, 10, 10], son: 6 };
  function boshHolat() {
    const id = yangiId();
    return { v: 1, ism: '', otm: { tur: '', nom: '' }, andozalar: [{ id: yangiId(), nom: '', namuna: true, qol: {}, ...nusxa(ANDOZA) }], fanlar: [], guruhlar: [], binolar: [], xonalar: [], yol: 15, soatPara: 2, eslatma: 10,
      semestrlar: [{ id, nom: '', bosh: '', tug: '', birinchi: 'toq', ish: [1, 2, 3, 4, 5, 6] }], sem: id, bayramlar: [], darslar: [], reja: {}, icsN: 0, icsOldin: {} };
  }
  // zaxira fayli yoki eski saqlangan holat: noto'g'ri qismlar tashlanadi, dastur qulamaydi
  function tuzat(x) {
    if (!x || typeof x !== 'object' || !Array.isArray(x.andozalar) || !Array.isArray(x.semestrlar) || !Array.isArray(x.darslar)) return null;
    const S = boshHolat(), str = (v, n) => String(v == null ? '' : v).slice(0, n || 200), son = (v, a, b, d) => { v = Math.round(+v); return v >= a && v <= b ? v : d; };
    const idm = v => /^[\w-]{1,80}$/.test(v || '') ? v : null, l = v => Array.isArray(v) ? v.filter(i => i && typeof i === 'object' && idm(i.id)).slice(0, 2000) : [];
    const vr = v => Array.isArray(v) && v[0] >= 0 && v[1] > v[0] && v[1] <= 1440 ? [+v[0], +v[1]] : null;
    S.ism = str(x.ism); S.yol = son(x.yol, 0, 120, 15); S.soatPara = son(x.soatPara, 1, 6, 2); S.eslatma = son(x.eslatma, 0, 1440, 10); S.icsN = son(x.icsN, 0, 1e9, 0); S.namuna = !!x.namuna;
    const o = x.otm && typeof x.otm === 'object' ? x.otm : {}; S.otm = { tur: ['adu', 'boshqa'].includes(o.tur) ? o.tur : '', nom: str(o.nom, 160) };
    S.andozalar = l(x.andozalar).map(a => { const q = {}; for (const k in a.qol || {}) if (/^\d{1,2}$/.test(k)) { const z = a.qol[k] || {}, y = {}; if (z.b >= 0 && z.b < 1440) y.b = +z.b; if (z.t > 0 && z.t < 1440) y.t = +z.t; if (y.b != null || y.t != null) q[k] = y; }
      return { id: a.id, nom: str(a.nom), namuna: !!a.namuna, bosh: daq(a.bosh) == null ? '08:30' : soat(daq(a.bosh)), dav: son(a.dav, 10, 300, 80), son: son(a.son, 1, 14, 6), tan: (Array.isArray(a.tan) ? a.tan : []).slice(0, 14).map(t => son(t, 0, 300, 10)), qol: q }; });
    if (!S.andozalar.length) S.andozalar = boshHolat().andozalar;
    S.fanlar = l(x.fanlar).map((f, i) => ({ id: f.id, nom: str(f.nom), qisqa: str(f.qisqa, 12), rang: /^#[0-9a-f]{6}$/i.test(f.rang) ? f.rang : RANGLAR[i % RANGLAR.length] }));
    S.guruhlar = l(x.guruhlar).map(g => ({ id: g.id, nom: str(g.nom), son: son(g.son, 0, 999, 0) }));
    S.binolar = l(x.binolar).map(g => ({ id: g.id, nom: str(g.nom) }));
    S.xonalar = l(x.xonalar).map(g => ({ id: g.id, nom: str(g.nom), bino: top(S.binolar, g.bino) ? g.bino : '', sigim: son(g.sigim, 0, 9999, 0) }));
    S.semestrlar = l(x.semestrlar).filter(s => sanami(s.bosh) && sanami(s.tug) && s.bosh <= s.tug && farq(s.bosh, s.tug) < 400).map(s => ({ id: s.id, nom: str(s.nom), bosh: s.bosh, tug: s.tug, birinchi: s.birinchi === 'juft' ? 'juft' : 'toq', ish: [1, 2, 3, 4, 5, 6, 7].filter(k => Array.isArray(s.ish) ? s.ish.includes(k) : k < 7) }));
    if (!S.semestrlar.length) return null;
    S.sem = top(S.semestrlar, x.sem) ? x.sem : S.semestrlar[0].id;
    S.bayramlar = l(x.bayramlar).filter(b => sanami(b.bosh) && sanami(b.tug) && b.bosh <= b.tug).map(b => ({ id: b.id, bosh: b.bosh, tug: b.tug, nom: str(b.nom), taxminiy: !!b.taxminiy }));
    const may = (d, tola) => { const r = {}, bor = k => tola || k in d;
      if (bor('fan')) r.fan = top(S.fanlar, d.fan) ? d.fan : ''; if (bor('tur')) r.tur = TURLAR.includes(d.tur) ? d.tur : 'maruza';
      if (bor('guruhlar')) r.guruhlar = (Array.isArray(d.guruhlar) ? d.guruhlar : []).filter(g => top(S.guruhlar, g)); if (bor('xona')) r.xona = top(S.xonalar, d.xona) ? d.xona : '';
      if (bor('andoza')) r.andoza = top(S.andozalar, d.andoza) ? d.andoza : S.andozalar[0].id; if (bor('para')) r.para = son(d.para, 1, 14, 1); if (bor('son')) r.son = son(d.son, 1, 14, 1); if (bor('v')) r.v = vr(d.v); if (bor('izoh')) r.izoh = str(d.izoh, 1000); return r; };
    S.darslar = l(x.darslar).map(d => { const r = { id: d.id, sem: top(S.semestrlar, d.sem) ? d.sem : S.sem, ...may(d, true), hafta: ['toq', 'juft'].includes(d.hafta) ? d.hafta : 'har', danH: son(d.danH, 1, 99, null), gachaH: d.gachaH == null ? null : son(d.gachaH, 0, 99, null), ist: {} };
      if (sanami(d.bir)) r.bir = d.bir; else r.kun = son(d.kun, 1, 7, 1);
      for (const k in d.ist || {}) if (sanami(k) && d.ist[k] && typeof d.ist[k] === 'object') { const e = may(d.ist[k], false); if (sanami(d.ist[k].sana)) e.sana = d.ist[k].sana; r.ist[k] = d.ist[k].bekor ? { bekor: true } : e; }
      return r; }).filter(d => d.fan);
    for (const k in x.reja || {}) if (x.reja[k] > 0 && x.reja[k] < 5000) S.reja[k] = +x.reja[k];
    for (const k in x.icsOldin || {}) if (idm(k) && x.icsOldin[k] && sanami(x.icsOldin[k].sana)) S.icsOldin[k] = { sana: x.icsOldin[k].sana, b: son(x.icsOldin[k].b, 0, 1439, 0), t: son(x.icsOldin[k].t, 1, 1440, 60), sarlavha: str(x.icsOldin[k].sarlavha) };
    return S;
  }

  G.DJ = { KUN, TURLAR, RANGLAR, ANDOZA, iso, ms, qosh, farq, hk, dush, sanami, daq, soat, toshkent, nusxa, yangiId, qongiroq, top, vaqt, paraTop, hafta, toqmi, haftalar, semTop, joriySem, bayramlar, bayramTaklif,
    aslSanalar, kalit, sanaladi, hodisalar, oraliq, bino, toqnash, joyTekshir, ozgartir, ochir, tikla, qoshDars, boshJoylar, sanoq, yuklama, otdi, hozir, boshHolat, tuzat };
  if (typeof module !== 'undefined' && module.exports) module.exports = G.DJ;
})(typeof globalThis !== 'undefined' ? globalThis : this);
