/* Dars jadvalim: o'quv rejadan fan tanlash hisobi. Rejalar otm/adu.js da, faqat ADU tanlanganda yuklanadi. (c) Hakimov B.M. */
(function (G) {
  'use strict';
  const SH = ['k', 'e', 's', 'm'], JOY = typeof document !== 'undefined' ? document.currentScript.src.replace(/otm\.js.*$/, '') : '';
  let kut = null;
  function yukla() {   // bir marta yuklanadi; xato bo'lsa keyingi bosishda qayta uriniladi
    if (G.DJ_ADU) return Promise.resolve(G.DJ_ADU);
    return kut = kut || new Promise((ok, yoq) => { const s = document.createElement('script'); s.src = JOY + 'otm/adu.js?v=3'; s.onload = () => { kut = null; G.DJ_ADU ? ok(G.DJ_ADU) : yoq(new Error('reja')); }; s.onerror = () => { kut = null; s.remove(); yoq(new Error('tarmoq')); }; document.head.appendChild(s); });
  }
  const oquvYil = sana => +sana.slice(0, 4) - (+sana.slice(5, 7) >= 8 ? 0 : 1), kuzgi = sana => { const o = +sana.slice(5, 7); return o >= 8 || o === 1; };
  const semlar = r => r[4].split(' ').map(q => +q.slice(0, q.indexOf(':')));
  const noyob = l => [...new Set(l)];
  const shakllar = (A, d) => { const l = new Set(A.reja.filter(r => r[0] === d).map(r => r[1])); return SH.filter(s => l.has(s)); };
  const yonlar = (A, d, sh) => noyob(A.reja.filter(r => r[0] === d && r[1] === sh).map(r => r[3])).sort((a, b) => a - b);
  function reja(A, t, kurs, yil) {   // shu kurs qabul yilining rejasi; bo'lmasa shu semestrlari bor eng yaqin yilniki
    const q = yil - kurs + 1, l = A.reja.filter(r => r[0] === t.d && r[1] === t.sh && r[3] === t.yon && semlar(r).some(s => Math.ceil(s / 2) === kurs));
    return l.sort((a, b) => Math.abs(a[2] - q) - Math.abs(b[2] - q) || b[2] - a[2])[0] || null;
  }
  const kurslar = (A, t) => noyob(A.reja.filter(r => r[0] === t.d && r[1] === t.sh && r[3] === t.yon).flatMap(r => semlar(r).map(s => Math.ceil(s / 2)))).sort((a, b) => a - b);
  const kursSem = (r, kurs) => semlar(r).filter(s => Math.ceil(s / 2) === kurs);
  function fanlar(A, r, sem) {
    const q = r[4].split(' ').find(x => x.startsWith(sem + ':')); if (!q) return [];
    return q.slice(q.indexOf(':') + 1).split(';').map(x => { const t = x[0] === '*', [i, kr, m, a, l, s] = (t ? x.slice(1) : x).split(',').map(Number); return { nom: A.fan[i], kr: kr || 0, m: m || 0, a: a || 0, l: l || 0, s: s || 0, tanlov: t }; });
  }
  // tanlovni to'g'rilaydi: yuqoridagi tanlov o'zgarsa, pastdagilar mavjud qiymatga tushadi
  function moslash(A, t, sana) {
    const y = oquvYil(sana), x = { ...t }, sh = shakllar(A, x.d); if (!sh.includes(x.sh)) x.sh = sh[0];
    const yo = yonlar(A, x.d, x.sh); if (!yo.includes(x.yon)) x.yon = null; if (x.yon == null) return { ...x, sh_: sh, yo, ku: [], se: [], r: null, l: [] };
    const ku = kurslar(A, x); if (!ku.includes(x.kurs)) x.kurs = ku[0];
    const r = reja(A, x, x.kurs, y), se = kursSem(r, x.kurs); if (!se.includes(x.sem)) x.sem = se[kuzgi(sana) ? 0 : se.length - 1];
    return { ...x, sh_: sh, yo, ku, se, r, qabul: y - x.kurs + 1, l: fanlar(A, r, x.sem) };
  }
  // xona qidirish: so'rov bo'sh bo'lsa tanlangan bino, aks holda hamma bino (onlayn va tashqi joylar oxirida)
  const soda = s => s.toLowerCase().replace(/[ʻʼ’‘`]/g, "'");
  function xonalar(A, bi, sorov) {
    const q = soda(sorov || '').split(/\s+/).filter(Boolean), l = [];
    A.bino.forEach((b, i) => { if (!q.length && i !== bi) return; b[2].forEach((x, j) => { const m = soda(x[0] + ' ' + b[0]); if (q.every(z => m.includes(z))) l.push({ k: i + ':' + j, nom: x[0], tur: x[1], sigim: x[2], bino: b[0] }); }); });
    return l;
  }
  // ADU qo'ng'iroqlari (2026-12-25): kunduzgi, 2-smena va kechki paralar bitta qatorda; dual ta'lim alohida
  const VAQT = [{ bosh: '08:30', dav: 80, tan: [10, 10, 10, 10, 10, 10, 10], son: 8 }, { bosh: '09:00', dav: 80, tan: [10], son: 2 }];
  const vaqtmi = a => VAQT.findIndex(s => s.bosh === a.bosh && s.dav === a.dav && s.son === a.son && s.tan.every((t, i) => a.tan[i] === t) && !Object.keys(a.qol || {}).length);
  function guruhlar(A, fi, sorov, sana) {   // kurs qabul yilidan hisoblanadi
    const q = soda(sorov || '').split(/\s+/).filter(Boolean), y = oquvYil(sana), l = [];
    A.guruh.forEach((f, i) => { if (!q.length && i !== fi) return; f[1].forEach((x, j) => { const m = soda(x[0] + ' ' + f[0]); if (q.every(z => m.includes(z))) l.push({ k: i + ':' + j, nom: x[0], sigim: x[1], kurs: x[2] ? y - x[2] + 1 : 0, sh: x[3], bino: f[0] }); }); });
    return l;
  }
  G.DJ_OTM = { VAQT, vaqtmi, guruhlar, xonalar, yukla, oquvYil, shakllar, yonlar, kurslar, reja, fanlar, moslash };
  if (typeof module !== 'undefined' && module.exports) module.exports = G.DJ_OTM;
})(typeof globalThis !== 'undefined' ? globalThis : this);
