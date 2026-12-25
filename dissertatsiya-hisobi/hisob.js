/* Dissertatsiya hisobi: jadvallar -> tekshiruv -> statistika -> hujjat bloklari. DOM yo'q, Node'da ham ishlaydi.
   Ekrandagi varaq ham, Word ham shu bloklardan chiqadi. Kiritilmagan katak hech qachon taxmin qilinmaydi: "ma'lumot yo'q" bo'lib qoladi. */
(function (G) {
  'use strict';
  var TH = G.TH, S = TH.S, A = TH.A, YOQ = "ma'lumot yo'q", DAR = ['yuqori', "o'rta", 'quyi'], Z = 1.96;
  function N(v, d) { return v === null || v === undefined || !isFinite(v) ? '—' : A.son(v, d === undefined ? 2 : d); }
  function foiz(k, n, d) { return N(100 * k / n, d === undefined ? 1 : d) + '%'; }
  function kes(s) { return String(s === null || s === undefined ? '' : s).replace(/\$/g, '＄').replace(/\s+/g, ' ').trim(); }
  function bosh(a) { return a.every(function (v) { return !String(v === undefined || v === null ? '' : v).trim(); }); }
  /* katak: null = bo'sh, NaN = butun manfiymas son emas */
  function sanoq(s) { var v = A.katak(s); return v === null ? null : isNaN(v) || v < 0 || v !== Math.round(v) || v > 1e6 ? NaN : v; }
  function bor(v) { return v !== null && v !== undefined && !isNaN(v); }
  function yig(a) { return a.every(bor) ? a.reduce(function (x, y) { return x + y; }, 0) : null; }
  function bir(s) { s = kes(s); return s ? s[0].toUpperCase() + s.slice(1) : s; }

  /* 12 ta katak tartibi (namunadagi jadval kabi): tajriba [yuqori t.a., t.s., o'rta t.a., t.s., quyi t.a., t.s.], keyin nazorat */
  function ol(q, g, s) { return [0, 1, 2].map(function (d) { return q[g * 6 + d * 2 + s]; }); }

  function yangi() { return { v: 1, usul: 'jadval', namuna: false, mavzu: '', metodika: '', bolim: '3.2', kim: 'talaba', obj: [qatorObj()], mez: [qatorMez(), qatorMez(), qatorMez()], xom: '', yu: '', or: '' }; }
  /* obyekt qatori: 0 muassasa, 1 qisqartma, 2 yo'nalish, 3 kurs, 4 guruhlar soni, 5 tajriba, 6 nazorat, 7 guruh nomi, 8 talabalar soni */
  function qatorObj() { return { q: ['', '', '', '', '', '', '', '', ''], k: bosh12() }; }
  function qatorMez() { return { nom: '', k: bosh12() }; }
  function bosh12() { return ['', '', '', '', '', '', '', '', '', '', '', '']; }

  /* ---------- har respondentning xom bahosi -> jadvallar ---------- */
  function ustunlar(h) {
    return h.map(function (s) {
      var t = kes(s).toLowerCase().replace(/[‘’ʻʼ`´]/g, "'"), m;
      if (/muassasa|otm|universitet|institut/.test(t)) return { r: 'muas' };
      if (/yo'nalish/.test(t)) return { r: 'yon' }; if (/^kurs/.test(t)) return { r: 'kurs' };
      if (/^(tur|guruh turi|toifa)/.test(t)) return { r: 'tur' }; if (/^guruh/.test(t)) return { r: 'guruh' };
      if (/^(№|n|t\/?r|id|raqam)$/.test(t)) return { r: 'tash' }; if (/ism|familiya|f\.? ?i\.? ?(sh|o)?|talaba|o'quvchi/.test(t)) return { r: 'ism' };
      if ((m = /^(.*?)[\s:,(_-]*(tajriba\s*)?(avvali|avval|oldin|boshida|t\.?\s?a\.?)[)\s]*$/.exec(t)) && m[1]) return { r: 'baho', s: 0, m: kes(s).slice(0, m[1].length).trim() };
      if ((m = /^(.*?)[\s:,(_-]*(tajriba\s*)?(so'ngi|so'nggi|so'ng|keyin|oxirida|yakuni|t\.?\s?s\.?)[)\s]*$/.exec(t)) && m[1]) return { r: 'baho', s: 1, m: kes(s).slice(0, m[1].length).trim() };
      return { r: 'tash', nom: kes(s) };
    });
  }
  function xomdan(st) {
    var o = { xato: '', ust: [], jami: 0, olindi: 0, chala: 0, buzuq: 0, obj: [], mez: [], umum: null }, q = (TH.O.matnQator(st.xom || '').q || []).filter(function (r) { return !bosh(r); });
    if (q.length < 2) { o.xato = 'bosh'; return o; }
    var U = o.ust = ustunlar(q[0]), ix = {}; U.forEach(function (u, i) { if (u.r !== 'baho' && ix[u.r] === undefined) ix[u.r] = i; });
    var M = []; U.forEach(function (u, i) { if (u.r !== 'baho') return; var z = M.filter(function (x) { return x.k === u.m.toLowerCase(); })[0]; if (!z) M.push(z = { k: u.m.toLowerCase(), nom: bir(u.m), i: [null, null] }); if (z.i[u.s] === null) z.i[u.s] = i; });
    var to = M.filter(function (m) { return m.i[0] !== null && m.i[1] !== null; }); o.juftsiz = M.filter(function (m) { return to.indexOf(m) < 0; }).map(function (m) { return m.nom; });
    if (ix.muas === undefined) { o.xato = 'muas'; return o; } if (ix.tur === undefined) { o.xato = 'tur'; return o; } if (!to.length) { o.xato = 'baho'; return o; }
    var yu = A.katak(st.yu), or = A.katak(st.or); o.jami = q.length - 1; if (!bor(yu) || !bor(or) || or >= yu) { o.xato = 'chegara'; return o; }
    function dar(v) { return v >= yu ? 0 : v >= or ? 1 : 2; }
    function o12() { return [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; }
    var ob = {}, tart = [], mz = to.map(function (m) { return { nom: m.nom, k: o12() }; }), um = o12(), oxm = '';
    q.slice(1).forEach(function (r) {
      var mu = kes(r[ix.muas]) || oxm, tr = kes(r[ix.tur]).toLowerCase(), g = /^t/.test(tr) ? 0 : /^n/.test(tr) ? 1 : -1; oxm = mu;
      var b = to.map(function (m) { return [A.katak(r[m.i[0]]), A.katak(r[m.i[1]])]; });
      if (g < 0 || !mu || b.some(function (x) { return x.some(function (v) { return v !== null && (isNaN(v) || v < 0); }); })) { o.buzuq++; return; }
      if (b.some(function (x) { return x[0] === null || x[1] === null; })) { o.chala++; return; }
      o.olindi++; var kk = mu.toLowerCase(), O = ob[kk]; if (!O) { O = ob[kk] = { nom: mu, k: o12(), yo: {}, t: [] }; tart.push(O); }
      var yn = ix.yon === undefined ? '' : kes(r[ix.yon]), ku = ix.kurs === undefined ? '' : kes(r[ix.kurs]), yk = yn + '|' + ku, Y = O.yo[yk]; if (!Y) { Y = O.yo[yk] = { yon: yn, kurs: ku, n: [0, 0], g: {} }; O.t.push(Y); }
      Y.n[g]++; if (ix.guruh !== undefined && kes(r[ix.guruh])) { var gk = kes(r[ix.guruh]), gz = Y.g[gk.toLowerCase()] || (Y.g[gk.toLowerCase()] = { nom: gk, n: [0, 0] }); gz.n[g]++; } else Y.siz = 1;
      [0, 1].forEach(function (s) { var w = 0; b.forEach(function (x, i) { w += x[s]; mz[i].k[g * 6 + dar(x[s]) * 2 + s]++; }); var d = dar(+(w / b.length).toFixed(9)); O.k[g * 6 + d * 2 + s]++; um[g * 6 + d * 2 + s]++; });
    });
    if (!o.olindi) { o.xato = 'qator'; return o; }
    tart.forEach(function (O) { O.t.forEach(function (Y, i) { var K = Object.keys(Y.g), qu = function (a, bir1, bir2) { o.obj.push({ q: a, k: bir1 && bir2 ? O.k.map(String) : bosh12() }); }; if (!K.length || Y.siz) qu([i ? '' : O.nom, '', Y.yon, Y.kurs, '', String(Y.n[0]), String(Y.n[1]), '', ''], !i, 1); else K.forEach(function (gk, j) { var z = Y.g[gk]; qu([i || j ? '' : O.nom, '', j ? '' : Y.yon, j ? '' : Y.kurs || (i ? '—' : ''), '', String(z.n[0]), String(z.n[1]), z.nom, ''], !i, !j); }); }); });
    o.mez = mz.map(function (m) { return { nom: m.nom, k: m.k.map(String) }; }); o.umum = um; return o;
  }

  /* ---------- bosqich statistikasi ---------- */
  function bosqich(t, n) {
    function g(a) { var N0 = a[0] + a[1] + a[2], p = a.map(function (v) { return v / N0; }), X = (3 * a[0] + 2 * a[1] + a[2]) / N0, D = Math.max(0, (9 * a[0] + 4 * a[1] + a[2]) / N0 - X * X), s; if (D < 1e-12) D = 0; s = Math.sqrt(D); return { a: a, n: N0, p: p, X: X, f: X * 100 / 3, D: D, S: s, C: s * 100 / (Math.sqrt(N0) * X), d: Z * s / Math.sqrt(N0) }; }
    var x = g(t), y = g(n), r = x.n + y.n - 2, se = Math.sqrt(x.D / x.n + y.D / y.n), o = { x: x, y: y, r: r, se: se };
    o.T = se > 0 ? (x.X - y.X) / se : null; o.tk = r > 0 ? S.tKrit(.025, r) : null; o.pt = o.T === null || r < 1 ? null : Math.min(1, 2 * S.tSf(Math.abs(o.T), r)); o.ta = o.T !== null && r > 0 && Math.abs(o.T) > o.tk;
    var q = 0, k = -1, mk = Infinity; t.forEach(function (a, i) { var b = n[i]; if (!(a + b)) return; k++; q += Math.pow(a * y.n - b * x.n, 2) / (a + b); mk = Math.min(mk, (a + b) * Math.min(x.n, y.n) / (x.n + y.n)); });
    o.k = k; o.mk = mk; o.q = k > 0 ? q / (x.n * y.n) : null; o.qk = k > 0 ? S.chiKrit(.05, k) : null; o.pq = k > 0 ? S.chiSf(o.q, k) : null; o.qa = k > 0 && o.q > o.qk;
    o.xo = [x.X - x.d, x.X + x.d]; o.yo = [y.X - y.d, y.X + y.d]; o.kesish = o.xo[0] <= o.yo[1] && o.yo[0] <= o.xo[1];
    o.sam = o.xo[0] / o.yo[1]; o.bil = o.xo[0] - o.yo[0]; o.farq = x.X - y.X; return o;
  }

  /* ---------- to'liq hisob ---------- */
  function hisobla(st) {
    var R = { st: st, tek: [], xom: null }, T = R.tek, ob = st.obj, mz = st.mez;
    function te(tur, m, joy) { T.push({ tur: tur, m: TH.tutuq(m), joy: joy || null }); }
    if (st.usul === 'xom') { R.xom = xomdan(st); ob = R.xom.obj; mz = R.xom.mez; }
    /* muassasalar: nomi yozilgan qator yangisini boshlaydi, nomsiz qator oldingisiga tegishli */
    var M = [], q0 = null; ob.forEach(function (r, i) {
      if (bosh(r.q) && bosh(r.k)) return; if (kes(r.q[0]) || kes(r.q[1]) || !q0) { q0 = { i: i, nom: kes(r.q[0]) || kes(r.q[1]), qis: kes(r.q[1]) || kes(r.q[0]), qt: [], k: r.k.map(sanoq) }; M.push(q0); if (!q0.nom) te('xato', (i + 1) + "-qatorda muassasa nomi yozilmagan.", ['obj', i, 0]); }
      /* kurs bloki: kursi (yoki yo'nalishi) yozilgan qator yangisini boshlaydi; faqat guruh nomi bor qator oldingi kursga tegishli */
      var z = son(r, i, q0.nom || (i + 1) + '-qator'), L = q0.qt[q0.qt.length - 1];
      if (L && !kes(r.q[0]) && !kes(r.q[1]) && !kes(r.q[2]) && !kes(r.q[3]) && z.nom) L.qa.push(z); else q0.qt.push({ i: i, yon: kes(r.q[2]), kurs: kes(r.q[3]), qa: [z] });
    });
    function son(r, i, nom) {
      var v = [4, 5, 6, 8].map(function (c) { return sanoq(r.q[c]); }), z = { i: i, nom: kes(r.q[7]), g: v[0], n: [v[1], v[2]], j: v[3] };
      ['Guruhlar soni', 'Tajriba guruhi', 'Nazorat guruhi', 'Talabalar soni'].forEach(function (nm, c) { if (v[c] !== null && isNaN(v[c])) te('xato', nom + ': «' + nm + "» katagida butun son bo'lishi kerak.", ['obj', i, [4, 5, 6, 8][c]]); });
      if (v.some(function (a) { return a !== null && isNaN(a); })) { z.buz = 1; return z; }
      if (z.j !== null) { /* umumiy son va guruhlardan biri berilsa, ikkinchisi ayirma */
        if (bor(z.n[0]) && bor(z.n[1])) { if (z.n[0] + z.n[1] !== z.j) te('xato', nom + (z.nom ? ', ' + z.nom : kes(r.q[3]) ? ', ' + kes(r.q[3]) : '') + ': tajriba va nazorat ' + (z.n[0] + z.n[1]) + ' nafar, talabalar soni esa ' + z.j + '.', ['obj', i, 8]); }
        else [0, 1].forEach(function (g) { if (bor(z.n[g]) && z.n[1 - g] === null) { if (z.n[g] > z.j) te('xato', nom + ": guruhdagi son talabalar sonidan katta.", ['obj', i, 5 + g]); else z.n[1 - g] = z.j - z.n[g]; } });
      } else if (z.nom) [0, 1].forEach(function (g) { if (bor(z.n[g]) && z.n[1 - g] === null) { z.n[1 - g] = 0; z.bitta = g; } }); /* nomli guruh yo tajriba, yo nazorat */
      if (z.nom && z.g === null) z.g = 1; return z;
    }
    M.forEach(function (m) { m.qt.forEach(function (b) {
      var u = b.qa[0], G = b.qa.slice(1); b.umum = !u.nom && G.length > 0; b.gr = u.nom ? b.qa : G;
      var s = [0, 1].map(function (g) { return b.gr.length ? yig(b.gr.map(function (z) { return z.n[g]; })) : null; });
      b.n = u.nom || !G.length ? (u.nom ? s : u.n) : [0, 1].map(function (g) { if (bor(u.n[g]) && bor(s[g]) && u.n[g] !== s[g]) te('xato', m.nom + (b.kurs ? ', ' + b.kurs : '') + ': guruhlar yig\'indisi ' + s[g] + ', kurs bo\'yicha esa ' + u.n[g] + ' (' + ['tajriba', 'nazorat'][g] + ').', ['obj', u.i, 5 + g]); return u.n[g] !== null ? u.n[g] : s[g]; });
      b.g = u.nom || G.length && u.g === null ? yig(b.gr.map(function (z) { return z.g; })) : u.g; b.j = b.n.every(bor) ? b.n[0] + b.n[1] : u.j;
    }); });
    M.forEach(function (m) { m.n = [0, 1].map(function (g) { return yig(m.qt.map(function (z) { return z.n[g]; })); }); m.g = yig(m.qt.map(function (z) { return z.g; })); m.j = yig(m.qt.map(function (z) { return z.j; })); });
    var nomlar = {}; M.forEach(function (m) { var k = m.nom.toLowerCase(); if (k && nomlar[k]) te('ogoh', '«' + m.nom + '» ikki marta kiritilgan. Bitta muassasa bo\'lsa, keyingi qatorda nomini bo\'sh qoldiring.', ['obj', m.i, 0]); nomlar[k] = 1; });
    var Q = mz.map(function (m, i) { return { i: i, nom: kes(m.nom), k: m.k.map(sanoq), b: bosh(m.k) }; }).filter(function (m) { return m.nom || !m.b; });
    Q.forEach(function (m) { if (!m.nom) te('xato', (m.i + 1) + '-mezon nomi yozilmagan.', ['mez', m.i, 0]); });
    R.M = M; R.Q = Q; R.n = [0, 1].map(function (g) { return M.length ? yig(M.map(function (m) { return m.n[g]; })) : null; }); R.gur = M.length ? yig(M.map(function (m) { return m.g; })) : null; R.jam = M.length ? yig(M.map(function (m) { return m.j; })) : null;
    var GN = ['tajriba guruhi', 'nazorat guruhi'], BN = ['tajriba avvali', "tajriba so'ngi"], bo = 0;
    function qatorTek(k, n, nom, j, i) { [0, 1].forEach(function (g) { [0, 1].forEach(function (s) {
      var a = ol(k, g, s), xt = -1; a.forEach(function (v, d) { if (v !== null && isNaN(v)) xt = d; });
      if (xt >= 0) return te('xato', nom + ': ' + GN[g] + ', ' + DAR[xt] + ', ' + BN[s] + ' katagida butun son bo\'lishi kerak.', [j, i, g * 6 + xt * 2 + s]);
      if (!a.every(bor)) { bo += a.filter(function (v) { return v === null; }).length; return; }
      if (bor(n[g]) && yig(a) !== n[g]) te('xato', nom + ': ' + GN[g] + ', ' + BN[s] + ". Darajalar yig'indisi " + yig(a) + ', guruhda esa ' + n[g] + ' nafar.', [j, i, g * 6 + s]); }); }); }
    M.forEach(function (m) { if (M.some(function (z) { return z.k.some(function (v) { return v !== null; }); })) qatorTek(m.k, m.n, m.nom || (m.i + 1) + '-qator', 'kes', m.i); m.n.forEach(function (v, g) { if (v === null && m.qt.every(function (z) { return z.n[g] === null || !isNaN(z.n[g]); })) { var z = m.qt.filter(function (z) { return z.n[g] === null; })[0]; te('info', (m.nom || 'Muassasa') + (z.kurs ? ', ' + z.kurs : '') + ': ' + GN[g] + ' soni kiritilmagan.', ['obj', z.i, 5 + g]); } }); });
    Q.forEach(function (m) { qatorTek(m.k, R.n, '«' + (m.nom || m.i + 1) + '» mezoni', 'mez', m.i); });
    /* jami: 12 ta yig'indi muassasalar kesimidan */
    R.J = bosh12().map(function (_, i) { return M.length ? yig(M.map(function (m) { return m.k[i]; })) : null; });
    R.O = bosh12().map(function (_, i) { var a = Q.map(function (m) { return m.k[i]; }); return Q.length && a.every(bor) ? yig(a) / a.length : null; });
    if (st.usul !== 'xom' && Q.length) { var ay = -1; R.O.forEach(function (v, i) { if (v !== null && R.J[i] !== null && Math.abs(v - R.J[i]) >= 1 && ay < 0) ay = i; });
      if (ay >= 0) te('xato', "Mezonlar o'rtachasi muassasalar kesimidagi jamiga mos emas: " + GN[ay > 5 ? 1 : 0] + ', ' + DAR[(ay % 6) >> 1] + ', ' + BN[ay % 2] + '. Mezonlarda ' + N(R.O[ay], 2) + ', muassasalarda ' + R.J[ay] + '.', ['kes', M[0].i, ay]); else R.mosO = R.O.every(function (v) { return v !== null; }) && R.J.every(function (v) { return v !== null; }); }
    /* manba: muassasalar kesimi to'liq bo'lsa o'sha, bo'lmasa mezonlar o'rtachasi (butunga yaxlitlanadi, yig'indi saqlanadi) */
    R.man = [null, null]; R.Y = bosh12().map(function () { return null; }); R.kesBor = M.some(function (m) { return !bosh(m.k.map(function (z) { return z === null ? '' : z; })); });
    [0, 1].forEach(function (s) {
      if ([0, 1].every(function (g) { return ol(R.J, g, s).every(bor); })) { R.man[s] = 'kes'; return; }
      if (st.usul === 'xom' || !Q.length) return;
      var ok = [0, 1].map(function (g) {
        var S = Q.map(function (m) { return yig(ol(m.k, g, s)); }); if (!S.every(bor)) return null;
        if (S.some(function (z) { return z !== S[0]; })) { if (!bor(R.n[g])) te('xato', bir(BN[s]) + ', ' + GN[g] + ": mezonlarda respondentlar soni har xil (" + S.join(', ') + ').', ['mez', Q[0].i, g * 6 + s]); return null; }
        var a = ol(R.O, g, s), y = a.map(function (z) { return Math.floor(z + 1e-9); }), q = S[0] - yig(y);
        [0, 1, 2].sort(function (i, j) { return (a[j] - y[j]) - (a[i] - y[i]) || i - j; }).slice(0, q).forEach(function (i) { y[i]++; }); return y;
      });
      if (ok[0] && ok[1]) { R.man[s] = 'mez'; ok.forEach(function (y, g) { y.forEach(function (z, d) { R.Y[g * 6 + d * 2 + s] = z; }); }); }
    });
    R.kam = R.man[1] ? null : kamol(); /* so'nggi bosqich hisobi uchun birinchi yetishmagan joy */
    function kamol() {
      if (st.usul === 'xom') return { m: "Xom baholarni kiriting va daraja chegaralarini belgilang.", joy: ['xom'] };
      if (!Q.length) return { m: 'Mezonlar jadvalini to\'ldiring: mezon nomi va yuqori, o\'rta, quyi darajadagi sonlar.', joy: ['mez', 0, -1] };
      for (var i = 0; i < Q.length; i++) for (var g = 0; g < 2; g++) { var d = ol(Q[i].k, g, 1).indexOf(null); if (d >= 0) return { m: '«' + (Q[i].nom || Q[i].i + 1) + '» mezoni: ' + GN[g] + ', ' + DAR[d] + ' daraja, ' + BN[1] + ' soni kiritilmagan.', joy: ['mez', Q[i].i, g * 6 + d * 2 + 1] }; }
      return { m: 'Tekshiruvdagi xatolarni tuzating.', joy: null };
    }
    R.bosq = [0, 1].map(function (s) { var F = R.man[s] === 'mez' ? R.Y : R.J, t = ol(F, 0, s), n = ol(F, 1, s); return t.every(bor) && n.every(bor) && yig(t) > 1 && yig(n) > 1 ? bosqich(t, n) : null; });
    if (M.length && R.man.indexOf('mez') >= 0) te('info', "Muassasalar kesimi " + (R.kesBor ? "to'liq emas" : 'kiritilmagan') + ". Hisob mezonlar o'rtachasidan olindi.", ['kes', M[0].i, 0]);
    if (bo) te('info', bo + " ta katak bo'sh. Ular to'ldirilmaydi, hujjatda «ma'lumot yo'q» deb yoziladi.", null);
    var X = R.xom; if (X && !X.xato) { if (X.chala) te('ogoh', X.chala + " nafarning bahosi to'liq emas, ular hech bir jadvalga kirmadi.", ['xom']); if (X.buzuq) te('ogoh', X.buzuq + " ta qator o'qilmadi: muassasa, guruh turi (T yoki N) yoki bahoni tekshiring.", ['xom']); if (X.juftsiz.length) te('ogoh', 'Avvali yoki so\'ngi ustuni topilmagan mezon: ' + X.juftsiz.join(', ') + '.', ['xom']); }
    var a = R.bosq[0], b = R.bosq[1];
    if (a && (a.ta || a.qa)) te('ogoh', "Tajriba boshlanishidan oldin guruhlar teng emas edi. So'nggi farqni faqat metodika bilan izohlab bo'lmaydi.", null);
    [a, b].forEach(function (z, s) { if (!z) return; if (z.mk < 5) te('ogoh', bir(BN[s]) + ': χ² uchun kutilgan sonlarning eng kichigi ' + N(z.mk, 1) + ' (kamida 5 kerak), natija taxminiy.', null); if (Math.min(z.x.n, z.y.n) < 30) te('ogoh', bir(BN[s]) + ': guruhda 30 nafardan kam, 1,96 ga asoslangan oraliq taxminiy.', null); });
    R.xato = T.filter(function (t) { return t.tur === 'xato'; }).length;
    if (!R.xato && R.n[0] !== null && R.n[1] !== null) { te('ok', 'Respondentlar soni: ' + R.n[0] + ' + ' + R.n[1] + ' = ' + (R.n[0] + R.n[1]) + ' nafar.'); if (b) te('ok', "Har muassasa va mezonda kiritilgan darajalar yig'indisi guruhdagi songa teng."); if (R.mosO) te('ok', "Mezonlar o'rtachasi muassasalar jamiga mos."); }
    T.sort(function (p, q) { var o = { xato: 0, ogoh: 1, info: 2, ok: 3 }; return o[p.tur] - o[q.tur]; });
    R.tayyor = !!b && !R.xato && R.n[0] !== null && R.n[1] !== null; return R;
  }

  /* ---------- xulosa: faqat hisoblangan sonlardan ---------- */
  function xulosa(R) {
    var a = R.bosq[0], b = R.bosq[1], o = []; if (!b) return o;
    var yq = b.farq >= 0 ? 'tajriba' : 'nazorat', ik = b.ta && b.qa;
    if (a) o.push(a.ta || a.qa ? "Tajriba avvalida guruhlar o'rtasida statistik ahamiyatli farq bor edi, ya'ni guruhlar boshlang'ich holatda teng bo'lmagan." : "Tajriba avvalida guruhlar o'rtasida statistik ahamiyatli farq aniqlanmadi: o'rtacha ko'rsatkichlar " + N(a.x.X) + ' va ' + N(a.y.X) + " ball.");
    else o.push("Tajriba avvalidagi ma'lumot to'liq kiritilmagan, shuning uchun guruhlarning boshlang'ich tengligi tekshirilmadi.");
    if (ik) o.push('Tajriba so\'ngida ' + yq + " guruhining o'rtacha ko'rsatkichi yuqoriroq: tajriba guruhida " + N(b.x.X) + ' ball, nazorat guruhida ' + N(b.y.X) + ' ball. Styudent va Pirson mezonlari bo\'yicha bu farq 0,05 darajada statistik ahamiyatli.');
    else if (b.ta || b.qa) o.push('Tajriba so\'ngida mezonlar natijasi bir xil emas: ' + (b.ta ? "Styudent mezoni o'rtacha ko'rsatkichlar farqini ahamiyatli deb ko'rsatdi, Pirson mezoni esa darajalar taqsimotida ahamiyatli farq aniqlamadi" : "Pirson mezoni darajalar taqsimotida ahamiyatli farq aniqladi, Styudent mezoni bo'yicha esa o'rtacha ko'rsatkichlar farqi ahamiyatli emas") + ". Shu sababli natija ehtiyotkorlik bilan talqin qilinishi kerak.");
    else o.push("Tajriba so'ngida guruhlar o'rtasidagi farq 0,05 darajada statistik ahamiyatli emas (tajriba guruhida " + N(b.x.X) + ' ball, nazorat guruhida ' + N(b.y.X) + " ball). Mavjud ma'lumot metodikaning ustunligini tasdiqlash uchun yetarli bo'lmadi.");
    if (ik && b.farq < 0) o.push("Natija nazorat guruhi foydasiga bo'lgani uchun metodikaning samaradorligi haqidagi faraz bu ma'lumotda o'z tasdig'ini topmadi.");
    else if (ik && a && (a.ta || a.qa)) o.push("Boshlang'ich tafovut mavjudligi sababli so'nggi farqni to'liq metodika ta'siri deb baholab bo'lmaydi.");
    else if (ik && a) o.push("Boshlang'ich holatda ahamiyatli farq aniqlanmagani va so'nggi natijalar tajriba guruhida yuqoriroq bo'lgani metodikaning ijobiy ta'siri haqidagi farazga mos keladi. Boshqa omillar qanday nazorat qilingani tajriba tavsifida asoslanadi.");
    else if (ik) o.push("Boshlang'ich tenglik tekshirilmagani uchun bu farqni metodika ta'siri deb baholashga asos yetarli emas.");
    return o;
  }
  TH.H = { yangi: yangi, qatorObj: qatorObj, qatorMez: qatorMez, bosh12: bosh12, sanoq: sanoq, ustunlar: ustunlar, xomdan: xomdan, bosqich: bosqich, hisobla: hisobla, xulosa: xulosa, ol: ol, N: N, foiz: foiz, kes: kes, bir: bir, bor: bor, bosh: bosh, YOQ: YOQ, DAR: DAR, reja: reja };

  /* ---------- tajribadan oldin: guruhga nechta respondent kerak ---------- */
  function kuch(n, e) { var v = 2 * n - 2, k = S.tKrit(.025, v), nc = e * Math.sqrt(n / 2); return 1 - S.nctCdf(k, v, nc) + S.nctCdf(-k, v, nc); }
  function reja(farq, s, quv, yoq) {
    var e = Math.abs(farq) / s; if (!(e > 0) || !isFinite(e) || !(quv > .05 && quv < 1) || !(yoq >= 0 && yoq < 1)) return null;
    var n = Math.max(2, Math.floor(2 * Math.pow((Z + S.normInv(quv)) / e, 2))); if (n > 200000) return { ko: true };
    if (n < 3000) { while (n > 2 && kuch(n - 1, e) >= quv) n--; while (kuch(n, e) < quv) n++; } else n += 2;
    return { n: n, j: Math.ceil(n / (1 - yoq) - 1e-9), e: e, quv: n < 3000 ? kuch(n, e) : quv };
  }
})(typeof window !== 'undefined' ? window : globalThis);
