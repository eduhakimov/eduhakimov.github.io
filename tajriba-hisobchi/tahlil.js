/* Tajriba hisobchi: kiritilgan ma'lumot -> shartlar -> tavsiya -> natija -> hisob qadamlari -> xulosa. DOM yo'q.
   Matn kalitlari til.js da; xulosa har doim o'zbekcha va faqat shu yerda hisoblangan sonlardan yig'iladi. */
(function (G) {
  'use strict';
  var TH = G.TH = G.TH || {}, S = TH.S || require('./yadro.js');

  /* ---------- son yozuvi ---------- */
  function verg() { var l = TH.lang; return l === 'en' || l === 'zh' ? '.' : ','; }
  function fx(x, d) { var s = x.toFixed(d); if (+s === 0) s = s.replace('-', ''); return s.replace('.', verg()).replace('-', '\u2212'); }
  function son(x, d) {
    if (x === null || x === undefined || !isFinite(x)) return '\u2014';
    if (d !== undefined) return fx(x, d);
    var a = Math.abs(x); if (a === 0) return '0'; if (a >= 1e7) return daraja(x); if (a >= 1000) return fx(x, Math.abs(x - Math.round(x)) < 1e-9 ? 0 : 1); if (a >= 1) return fx(x, 2); if (a >= 0.001) return fx(x, 3);
    return daraja(x);
  }
  function daraja(x) { var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); return fx(m, 2) + ' \\cdot 10^{' + String(e).replace('-', '\u2212') + '}'; }
  function matnSon(x, d) { return son(x, d).replace(/ \\cdot 10\^\{([^}]*)\}/, function (m, e) { return '\u00b710^' + e; }); }
  function butun(x) { return Math.abs(x - Math.round(x)) < 1e-9 ? String(Math.round(x)).replace('-', '\u2212') : fx(x, Math.abs(x * 2 - Math.round(x * 2)) < 1e-9 ? 1 : 2); }
  function pson(p, alfa) { if (p < 0.001) return '< ' + fx(0.001, 3); var d = 3; if (alfa && +p.toFixed(3) === alfa && p !== alfa) d = Math.abs(p - alfa) < 5e-5 ? 6 : 4; return '= ' + fx(p, d); }
  function foiz(x) { return fx(100 * x, 1) + '%'; }

  /* katak -> son: "12,5", " 80 ", "1 200" */
  function katak(s) {
    s = String(s === null || s === undefined ? '' : s).replace(/[\s\u00a0\u202f]/g, '').replace('\u2212', '-').replace('%', '');
    if (!s) return null; if (!/^[+-]?(\d+([.,]\d*)?|[.,]\d+)(e[+-]?\d+)?$/i.test(s)) return NaN;
    var v = +s.replace(',', '.'); return isFinite(v) && Math.abs(v) <= 1e12 ? v : NaN;
  }

  var MEZON = { ikki: ['styudent', 'uelch', 'mw', 'fisherF'], ikkijuft: ['styudent', 'uelch', 'mw'], juft: ['juft', 'wil'], kop: ['anova', 'uanova', 'kruskal'], sanoq: ['xi', 'fisher'] };
  var MEZ_UZ = {
    styudent: "bog'liqsiz tanlanmalar uchun Styudent t-mezoni", uelch: 'Uelch t-mezoni', mw: 'Mann\u2013Uitni U-mezoni', fisherF: 'Fisher F-mezoni (ikki dispersiyani taqqoslash)',
    juft: "bog'liq tanlanmalar uchun Styudent t-mezoni", wil: 'Uilkokson T-mezoni', anova: 'bir omilli dispersion tahlil (Fisher F-mezoni)', uanova: 'Uelch dispersion tahlili', kruskal: 'Kraskal\u2013Uollis H-mezoni', xi: 'Pirson \u03c7\u00b2-mezoni', fisher: 'Fisherning aniq mezoni'
  };

  /* ---------- ma'lumotni tayyorlash ---------- */
  function tayyor(st) {
    var U = st.ust, o = { nom: st.nom.slice(), gr: [], xato: 0, juftsiz: 0, izoh: [], joy: [] };
    var K = U.map(function (u) { return u.map(katak); });
    K.forEach(function (u) { u.forEach(function (v) { if (v !== null && isNaN(v)) o.xato++; }); });
    function bor(v) { return v !== null && v !== undefined && !isNaN(v); }
    function juftla(a, b) { var x = [], y = [], j = [], n = Math.max(a.length, b.length); for (var i = 0; i < n; i++) { if (bor(a[i]) && bor(b[i])) { x.push(a[i]); y.push(b[i]); j.push(i); } else if (bor(a[i]) || bor(b[i])) o.juftsiz++; } return [x, y, j]; }
    if (st.tur === 'juft') { var q = juftla(K[0] || [], K[1] || []); o.gr = [q[0], q[1]]; o.joy = [q[2], q[2]]; }
    else if (st.tur === 'ikkijuft') {
      var a = juftla(K[0] || [], K[1] || []), b = juftla(K[2] || [], K[3] || []);
      o.oldin = [a[0], b[0]]; o.keyin = [a[1], b[1]]; o.gr = [a, b].map(function (q) { return q[1].map(function (x, i) { return +(x - q[0][i]).toPrecision(13); }); }); o.joy = [a[2], b[2]];
      o.nom = [st.nom[0], st.nom[1]];
    } else K.forEach(function (u, g) { var v = [], j = []; u.forEach(function (x, i) { if (bor(x)) { v.push(x); j.push(i); } }); o.gr.push(v); o.joy.push(j); });
    return o;
  }

  function uzoq(a) { if (a.length < 4) return 0; var s = S.tartib(a), q1 = S.kvantil(s, .25), q3 = S.kvantil(s, .75), i = q3 - q1; return i ? a.filter(function (x) { return x < q1 - 3 * i || x > q3 + 3 * i; }).length : 0; }
  function darajali(gr) { var h = [].concat.apply([], gr), t = {}; h.forEach(function (x) { t[x] = 1; }); return h.length >= 6 && h.every(function (x) { return x === Math.round(x); }) && Object.keys(t).length <= 5; }

  /* ---------- asosiy tahlil ---------- */
  function tahlil(st) {
    var A = st.alfa, r = { tur: st.tur, alfa: A, mezonlar: MEZON[st.tur].slice(), shart: [], ogoh: [], namuna: !!st.namuna };
    if (st.tur === 'sanoq') return sanoq(st, r);
    var T = tayyor(st); r.T = T; r.gr = T.gr; r.nom = T.nom; r.n = T.gr.map(function (g) { return g.length; });
    r.tav = T.gr.map(function (g) { return S.tavsif(g, A); });
    var jami = S.sum(r.n), faol = T.gr.map(function (g, i) { return i; }).filter(function (i) { return T.gr[i].length; });
    if (st.tur === 'kop') { r.idx = faol; if (faol.length < T.gr.length) { r.gr = faol.map(function (i) { return T.gr[i]; }); r.nom = faol.map(function (i) { return T.nom[i]; }); r.tav = faol.map(function (i) { return r.tav[i]; }); r.n = r.gr.map(function (g) { return g.length; }); } } else r.idx = r.gr.map(function (_, i) { return i; });
    r.bosh = !jami; if (r.bosh) { r.xato = 'bosh'; r.olchov = st.olchov || 'ball'; yol(st, r); return r; }
    if (r.gr.length < 2 || r.n.some(function (n) { return !n; })) r.xato = st.tur === 'kop' ? 'guruhkam' : 'guruhbosh';

    /* shkala */
    var avto = st.tur === 'ikkijuft' ? darajali(T.oldin.concat(T.keyin)) : darajali(r.gr);
    r.olchovAvto = !st.olchov; r.olchov = st.olchov || (avto ? 'daraja' : 'ball');
    /* normallik: juft tajribada ayirma tekshiriladi */
    var tek = st.tur === 'juft' ? [r.gr[1].map(function (x, i) { return +(x - r.gr[0][i]).toPrecision(13); })] : r.gr, tn = st.tur === 'juft' ? [null] : r.nom;
    r.norm = tek.map(function (g, i) { var q = S.shapiro(g); q.nom = tn[i]; q.n = g.length; q.uz = uzoq(g); q.ok = !q.xato && (q.p >= 0.05); q.katta = g.length >= 30 && !q.uz; return q; });
    var normOk = r.norm.every(function (q) { return q.ok || (q.katta && q.xato !== 'teng'); }), normAniq = r.norm.every(function (q) { return q.ok; });
    r.normOk = normOk; r.normAniq = normAniq;
    r.lev = st.tur === 'juft' ? null : S.levene(r.gr); r.dispOk = !r.lev || !!r.lev.xato || r.lev.p >= 0.05;
    var minn = Math.min.apply(null, tek.map(function (g) { return g.length; }));

    /* tavsiya */
    var param = r.olchov === 'ball' && normOk;
    r.tavsiya = st.tur === 'juft' ? (param ? 'juft' : 'wil') : st.tur === 'kop' ? (param ? (r.dispOk ? 'anova' : 'uanova') : 'kruskal') : (param ? (r.dispOk ? 'styudent' : 'uelch') : 'mw');
    r.sabab = r.olchov !== 'ball' ? 'daraja' : !normOk ? 'nonorm' : st.tur !== 'juft' && !r.dispOk ? 'disp' : normAniq ? 'norm' : 'katta';
    r.mezon = r.mezonlar.indexOf(st.mezon) >= 0 ? st.mezon : r.tavsiya; r.qolda = r.mezon !== r.tavsiya && r.mezon !== 'fisherF';

    /* shartlar ro'yxati */
    var P = /^(styudent|uelch|juft|anova|uanova|fisherF)$/.test(r.mezon);
    r.shart.push({ k: 'hajm', h: minn < 5 ? 'yomon' : minn < 15 ? 'ogoh' : 'ok', v: { n: minn } });
    r.norm.forEach(function (q) {
      var h = q.xato === 'kam3' ? 'ogoh' : q.xato === 'teng' ? 'ogoh' : q.xato ? 'info' : q.ok ? 'ok' : !P ? 'info' : q.katta && r.mezon !== 'fisherF' ? 'ogoh' : 'yomon';
      r.shart.push({ k: q.xato ? 'norm.' + q.xato : q.ok ? 'norm.ok' : q.katta ? 'norm.katta' : 'norm.yoq', h: h, nom: q.nom, ayirma: st.tur === 'juft' || st.tur === 'ikkijuft', v: { W: matnSon(q.W, 3), p: q.xato ? '' : pson(q.p, 0.05), n: q.n } });
      if (q.uz) r.shart.push({ k: 'uzoq', h: P ? 'ogoh' : 'info', nom: q.nom, v: { n: q.uz } });
    });
    if (r.lev && !r.lev.xato) r.shart.push({ k: r.dispOk ? 'disp.ok' : 'disp.yoq', h: r.dispOk ? 'ok' : /^(styudent|anova)$/.test(r.mezon) ? 'yomon' : 'info', v: { F: matnSon(r.lev.F, 2), p: pson(r.lev.p, 0.05) } });
    if (r.olchov === 'daraja') r.shart.push({ k: 'daraja', h: P ? 'yomon' : 'ok', v: {} });
    r.shart.push({ k: st.tur === 'juft' ? 'juftlik' : 'mustaqil', h: 'siz', v: {} });
    if (T.juftsiz) r.shart.push({ k: 'juftsiz', h: 'ogoh', v: { n: T.juftsiz } });
    if (T.xato) r.shart.push({ k: 'kataklar', h: 'yomon', v: { n: T.xato } });

    if (!r.xato) hisob(st, r);
    if (!r.xato && P && !normOk && r.mezon !== 'fisherF') r.ogoh.push('param');
    if (!r.xato && P && r.mezon === 'fisherF' && !normAniq) r.ogoh.push('fnorm');
    if (!r.xato && /^(styudent|anova)$/.test(r.mezon) && !r.dispOk) r.ogoh.push('disp');
    if (!r.xato && P && r.olchov === 'daraja' && r.mezon !== 'fisherF') r.ogoh.push('daraja');
    if (!r.xato && minn < 5) r.ogoh.push('kichik');
    if (!r.xato && r.minp > A) r.ogoh.push('imkonsiz');
    yol(st, r); return r;
  }

  function hisob(st, r) {
    var A = r.alfa, g = r.gr, m = r.mezon, q, a = g[0], b = g[1];
    if (m === 'styudent' || m === 'uelch') q = S.styudent(a, b, A, m === 'uelch');
    else if (m === 'mw') q = S.manUitni(a, b, A); else if (m === 'fisherF') q = S.fisherF(a, b, A);
    else if (m === 'juft') q = S.juft(b, a, A); else if (m === 'wil') q = S.uilkokson(b, a, A);
    else if (m === 'anova') q = S.anova(g); else if (m === 'uanova') q = S.uelchAnova(g); else q = S.kruskal(g);
    if (q.xato) { r.xato = q.xato; return; }
    r.q = q; r.p = q.p; r.aham = q.p < A;
    var d = { styudent: ['t', q.t, [q.df]], uelch: ['t', q.t, [q.df]], juft: ['t', q.t, [q.df]], mw: ['U', q.U, []], wil: ['T', q.W, []], fisherF: ['F', q.F, [q.d1, q.d2]], anova: ['F', q.F, [q.d1, q.d2]], uanova: ['F', q.F, [q.d1, q.d2]], kruskal: ['H', q.H, [q.df]] }[m];
    r.belgi = d[0]; r.stat = d[1]; r.df = d[2];
    if (/^(styudent|uelch|juft)$/.test(m)) { r.farq = { k: 'ort', q: q.farq, lo: q.lo, hi: q.hi }; r.egri = { t: 't', v: q.df, x: q.t, krit: q.krit, iki: 1 }; r.tasir = tas('g', q.g, q.glo, q.ghi); r.krit = q.krit; }
    if (m === 'mw' || m === 'wil') { r.farq = { k: 'hl', q: q.hl, lo: q.lo, hi: q.hi, daraja: q.daraja }; var zk = -S.normInv(A / 2); r.egri = { t: 'z', x: m === 'mw' ? (q.U1 >= q.U2 ? q.z : -q.z) : (q.Tp >= q.Tm ? q.z : -q.z), krit: zk, iki: 1, taq: q.aniq }; r.tasir = tas('r', q.r); r.krit = q.krit; }
    /* aniq mezonda shu hajmda erishish mumkin bo'lgan eng kichik p */
    if (m === 'wil') r.minp = Math.pow(2, 1 - q.n); if (m === 'mw') r.minp = 2 * Math.exp(S.lgamma(q.n1 + 1) + S.lgamma(q.n2 + 1) - S.lgamma(q.n1 + q.n2 + 1));
    if (m === 'fisherF') { r.farq = { k: 'nisbat', q: q.nisbat, lo: q.lo, hi: q.hi, nol: 1 }; r.krit = q.krit; r.egri = { t: 'F', a: q.d1, b: q.d2, x: q.F, krit: q.krit }; }
    if (m === 'anova' || m === 'uanova') { r.krit = S.fKrit(A, q.d1, q.d2); r.egri = { t: 'F', a: q.d1, b: q.d2, x: q.F, krit: r.krit }; r.tasir = tas('eta', q.eta); r.juftlar = S.juftlar(r.gr, A, false); }
    if (m === 'kruskal') { r.krit = S.chiKrit(A, q.df); r.egri = { t: 'c', v: q.df, x: q.H, krit: r.krit }; r.tasir = tas('eps', q.eps); r.juftlar = S.juftlar(r.gr, A, true); }
    if (st.tur === 'ikkijuft') { /* qo'shimcha: boshlang'ich tenglik va guruh ichidagi o'zgarish */
      var pm = m !== 'mw', T = r.T; r.qosh = [
        { k: 'oldin', r: pm ? S.styudent(T.oldin[0], T.oldin[1], A, true) : S.manUitni(T.oldin[0], T.oldin[1], A), m: pm ? 'uelch' : 'mw' },
        { k: 'keyin', r: pm ? S.styudent(T.keyin[0], T.keyin[1], A, true) : S.manUitni(T.keyin[0], T.keyin[1], A), m: pm ? 'uelch' : 'mw' },
        { k: 'ichki', i: 0, r: pm ? S.juft(T.keyin[0], T.oldin[0], A) : S.uilkokson(T.keyin[0], T.oldin[0], A), m: pm ? 'juft' : 'wil' },
        { k: 'ichki', i: 1, r: pm ? S.juft(T.keyin[1], T.oldin[1], A) : S.uilkokson(T.keyin[1], T.oldin[1], A), m: pm ? 'juft' : 'wil' }];
      r.tavO = T.oldin.map(function (g) { return S.tavsif(g, A); }); r.tavK = T.keyin.map(function (g) { return S.tavsif(g, A); });
    }
  }
  var CH = { g: [.2, .5, .8], r: [.1, .3, .5], eta: [.01, .06, .14], eps: [.01, .06, .14], V: [.1, .3, .5] };
  function tas(k, q, lo, hi, ko) { var c = CH[k].map(function (x) { return k === 'V' ? x / Math.sqrt(ko) : x; }), a = Math.abs(q), d = 0; c.forEach(function (x) { if (a >= x) d++; }); return { k: k, q: q, lo: lo === undefined ? null : lo, hi: hi === undefined ? null : hi, d: d, ch: c }; }

  function sanoq(st, r) {
    var K = st.ust.map(function (u) { return u.map(katak); }), R = Math.max.apply(null, K.map(function (u) { return u.length; }).concat([0])), xt = 0, m = [], i, j; /* ustun = toifa, qator = guruh */
    for (i = 0; i < st.qator.length; i++) { m.push([]); for (j = 0; j < K.length; j++) { var v = i < R ? K[j][i] : null; if (v !== null && v !== undefined && (isNaN(v) || v < 0 || v !== Math.round(v))) { xt++; v = null; } m[i].push(v || 0); } }
    r.xatoKatak = xt; r.M0 = m; var qi = [], ui = []; m.forEach(function (x, i) { if (S.sum(x)) qi.push(i); }); st.nom.forEach(function (_, j) { if (S.sum(m.map(function (x) { return x[j]; }))) ui.push(j); });
    r.nom = qi.map(function (i) { return st.qator[i]; }); r.toifa = ui.map(function (j) { return st.nom[j]; }); r.M = qi.map(function (i) { return ui.map(function (j) { return m[i][j]; }); }); r.idx = qi; r.uidx = ui;
    r.bosh = !qi.length; r.olchov = 'toifa'; r.n = r.M.map(S.sum);
    if (qi.length < 2 || ui.length < 2) { r.xato = r.bosh ? 'bosh' : 'jadval'; r.tavsiya = r.mezon = 'xi'; r.mezonlar = ['xi']; yol(st, r); return r; }
    var q = S.xiKvadrat(r.M, r.alfa), kv = q.R === 2 && q.C === 2; if (!kv) r.mezonlar = ['xi'];
    r.tavsiya = kv && q.minE < 5 && q.fisher !== undefined ? 'fisher' : 'xi'; r.mezon = r.mezonlar.indexOf(st.mezon) >= 0 ? st.mezon : r.tavsiya; r.qolda = r.mezon !== r.tavsiya; r.sabab = r.tavsiya === 'fisher' ? 'kutkam' : 'sanoq';
    r.q = q; r.p = r.mezon === 'fisher' ? q.fisher : q.p; r.aham = r.p < r.alfa; r.belgi = r.mezon === 'fisher' ? null : '\u03c7\u00b2'; r.stat = q.x2; r.df = [q.df]; r.krit = q.krit; r.tasir = tas('V', q.V, null, null, q.ko); r.tasir.fi = kv;
    if (r.mezon === 'xi') r.egri = { t: 'c', v: q.df, x: q.x2, krit: q.krit };
    if (q.OR) r.farq = { k: 'or', q: q.OR, lo: q.orlo, hi: q.orhi, nol: 1, daraja: 1 - r.alfa };
    r.kutYomon = q.minE < 1 || q.ulush5 > 0.2;
    r.shart.push({ k: 'kut', h: r.kutYomon ? (r.mezon === 'xi' ? 'yomon' : 'info') : 'ok', v: { n: q.kam5, u: foiz(q.ulush5), m: matnSon(q.minE, 2) } });
    r.shart.push({ k: 'birmarta', h: 'siz', v: {} }); if (xt) r.shart.push({ k: 'sanoqxato', h: 'yomon', v: { n: xt } });
    if (r.mezon === 'xi' && r.kutYomon) r.ogoh.push(kv ? 'kutkam2' : 'kutkam'); if (q.N < 20) r.ogoh.push('kichik');
    yol(st, r); return r;
  }

  /* ---------- yo'l ko'rsatuvchi: har savol, tanlangan javob, kim javob berdi ---------- */
  function yol(st, r) {
    var h = st.hyp || {}, y = [], d = !r.bosh && !(r.xato && !r.norm);
    y.push({ k: 'olchov', j: r.tur === 'sanoq' ? 'toifa' : r.olchov, v: ['ball', 'daraja', 'toifa'], avto: d && r.olchovAvto && r.tur !== 'sanoq' });
    if (r.tur === 'sanoq') { y.push({ k: 'kut', j: d && !r.xato ? (r.kutYomon ? 'yoq' : 'ha') : (h.kut || 'ha'), v: ['ha', 'yoq'], data: d && !r.xato, q: r.q && !r.xato ? { m: matnSon(r.q.minE, 2) } : null }); if (!d) { r.tavsiya = r.mezon = (h.kut === 'yoq' ? 'fisher' : 'xi'); } r.yol = y; return; }
    y.push({ k: 'guruh', j: r.tur === 'kop' ? 'kop' : r.tur === 'juft' ? 'bir' : 'ikki', v: ['bir', 'ikki', 'kop'] });
    if (r.tur === 'ikki' || r.tur === 'ikkijuft') y.push({ k: 'oldin', j: r.tur === 'ikki' ? 'yoq' : 'ha', v: ['yoq', 'ha'] });
    var b = r.olchov === 'ball', nj = d && r.norm ? (r.normOk ? 'ha' : 'yoq') : (h.norm || 'ha');
    y.push({ k: 'norm', j: nj, v: ['ha', 'yoq'], data: d && !!r.norm, kerakmas: !b, q: d && r.norm ? { p: r.norm.map(function (q) { return q.xato ? '\u2014' : pson(q.p).replace(/^= /, ''); }).join(' / ') } : null, katta: d && r.normOk && !r.normAniq });
    var dj = d && r.lev && !r.lev.xato ? (r.dispOk ? 'ha' : 'yoq') : (h.disp || 'ha');
    if (r.tur !== 'juft') y.push({ k: 'disp', j: dj, v: ['ha', 'yoq'], data: d && r.lev && !r.lev.xato, kerakmas: !b || nj === 'yoq', q: d && r.lev && !r.lev.xato ? { p: pson(r.lev.p).replace(/^= /, '') } : null });
    if (!d) { var p = b && nj === 'ha', e = dj === 'ha'; r.tavsiya = r.mezon = r.tur === 'juft' ? (p ? 'juft' : 'wil') : r.tur === 'kop' ? (p ? (e ? 'anova' : 'uanova') : 'kruskal') : (p ? (e ? 'styudent' : 'uelch') : 'mw'); }
    r.yol = y;
  }

  /* ---------- hisob qadamlari: [kalit, [formula satrlari], o'zgaruvchilar] ---------- */
  function qadamlar(r) {
    if (r.xato || !r.q) return []; var q = r.q, m = r.mezon, o = [], s = son, A = r.alfa, b = butun;
    function n(k, f, v) { o.push({ k: k, f: f, v: v || {} }); }
    function qavs(x) { return x < 0 ? '(' + s(x) + ')' : s(x); }
    function ort(g, i, ind) { return '\\bar{x}_{' + ind + '}=\\frac{\\sum x_i}{n_{' + ind + '}}=\\frac{' + (Math.abs(S.sum(g) - Math.round(S.sum(g))) < 1e-9 ? b(S.sum(g)) : s(S.sum(g))) + '}{' + g.length + '}=' + s(r.tav[i].m); }
    function dsp(i, ind) { return 's_{' + ind + '}^2=\\frac{\\sum (x_i-\\bar{x}_{' + ind + '})^2}{n_{' + ind + '}-1}=\\frac{' + s(r.tav[i].v * (r.n[i] - 1)) + '}{' + (r.n[i] - 1) + '}=' + s(r.tav[i].v); }
    function pq(f) { return f + (r.p < 0.001 ? '<' + fx(0.001, 3) : '=' + pson(r.p, A).slice(2)); }
    if (m === 'styudent' || m === 'uelch') {
      n('ort', [ort(r.gr[0], 0, 1), ort(r.gr[1], 1, 2)]); n('disp', [dsp(0, 1), dsp(1, 2)]);
      if (m === 'styudent') { n('umdisp', ['s_p^2=\\frac{(n_1-1) s_1^2+(n_2-1) s_2^2}{n_1+n_2-2}', 's_p^2=\\frac{' + (q.n1 - 1) + ' \\cdot ' + s(q.v1) + '+' + (q.n2 - 1) + ' \\cdot ' + s(q.v2) + '}{' + (q.n1 + q.n2 - 2) + '}=' + s(q.sp2)]);
        n('t', ['t=\\frac{\\bar{x}_1-\\bar{x}_2}{\\sqrt{s_p^2 (\\frac{1}{n_1}+\\frac{1}{n_2})}}', 't=\\frac{' + s(q.m1) + '-' + qavs(q.m2) + '}{\\sqrt{' + s(q.sp2) + ' \\cdot (\\frac{1}{' + q.n1 + '}+\\frac{1}{' + q.n2 + '})}}=\\frac{' + s(q.farq) + '}{' + s(q.se) + '}=' + s(q.t, 3)]); n('df', ['df=n_1+n_2-2=' + q.n1 + '+' + q.n2 + '-2=' + q.df]); }
      else { n('t', ['t=\\frac{\\bar{x}_1-\\bar{x}_2}{\\sqrt{\\frac{s_1^2}{n_1}+\\frac{s_2^2}{n_2}}}', 't=\\frac{' + s(q.m1) + '-' + qavs(q.m2) + '}{\\sqrt{\\frac{' + s(q.v1) + '}{' + q.n1 + '}+\\frac{' + s(q.v2) + '}{' + q.n2 + '}}}=\\frac{' + s(q.farq) + '}{' + s(q.se) + '}=' + s(q.t, 3)]);
        n('dfu', ['df=\\frac{(\\frac{s_1^2}{n_1}+\\frac{s_2^2}{n_2})^2}{\\frac{(s_1^2/n_1)^2}{n_1-1}+\\frac{(s_2^2/n_2)^2}{n_2-1}}=' + s(q.df)]); }
      n('kritp', ['t_{\\text{krit}}(' + fx(A, 3).replace(/0+$/, '') + '; ' + b(q.df) + ')=' + s(q.krit, 3), pq('p=2 \\cdot P(T \\ge |t|)').replace('p=2', 'p=2')]);
      n('io', ['(\\bar{x}_1-\\bar{x}_2) \\pm t_{\\text{krit}} \\cdot SE=' + s(q.farq) + ' \\pm ' + s(q.krit, 3) + ' \\cdot ' + s(q.se), '[' + s(q.lo) + '; ' + s(q.hi) + ']'], { d: foiz(1 - A).replace(/[.,]0%/, '%') });
      n('g', ['d=\\frac{\\bar{x}_1-\\bar{x}_2}{s_p}=\\frac{' + s(q.farq) + '}{' + s(Math.sqrt(q.sp2)) + '}=' + s(q.d, 3), 'g=J \\cdot d=' + s(q.J, 3) + ' \\cdot ' + qavs(q.d) + '=' + s(q.g, 3)]);
    } else if (m === 'juft') {
      n('ayirma', ['d_i=\\text{' + r.nom[1].replace(/[{}\\]/g, '') + '}_i-\\text{' + r.nom[0].replace(/[{}\\]/g, '') + '}_i', '\\bar{d}=\\frac{\\sum d_i}{n}=\\frac{' + s(S.sum(q.ayirma)) + '}{' + q.n + '}=' + s(q.farq)]);
      n('sd', ['s_d=\\sqrt{\\frac{\\sum (d_i-\\bar{d})^2}{n-1}}=\\sqrt{\\frac{' + s(q.sd * q.sd * q.df) + '}{' + q.df + '}}=' + s(q.sd)]);
      n('t', ['t=\\frac{\\bar{d}}{s_d/\\sqrt{n}}=\\frac{' + s(q.farq) + '}{' + s(q.sd) + '/\\sqrt{' + q.n + '}}=' + s(q.t, 3)]); n('df', ['df=n-1=' + q.df]);
      n('kritp', ['t_{\\text{krit}}(' + fx(A, 3).replace(/0+$/, '') + '; ' + q.df + ')=' + s(q.krit, 3), pq('p=2 \\cdot P(T \\ge |t|)')]);
      n('io', ['\\bar{d} \\pm t_{\\text{krit}} \\cdot \\frac{s_d}{\\sqrt{n}}=' + s(q.farq) + ' \\pm ' + s(q.krit, 3) + ' \\cdot ' + s(q.se), '[' + s(q.lo) + '; ' + s(q.hi) + ']'], { d: foiz(1 - A).replace(/[.,]0%/, '%') });
      n('g', ['d_z=\\frac{\\bar{d}}{s_d}=' + s(q.d, 3), 'g=J \\cdot d_z=' + s(q.J, 3) + ' \\cdot ' + qavs(q.d) + '=' + s(q.g, 3)]);
    } else if (m === 'mw') {
      n('rang', ['R_1=\\sum \\text{rang}_1=' + b(q.R1) + ' \\quad R_2=' + b(q.R2), 'R_1+R_2=\\frac{N(N+1)}{2}=' + b((q.n1 + q.n2) * (q.n1 + q.n2 + 1) / 2)]);
      n('U', ['U_1=R_1-\\frac{n_1(n_1+1)}{2}=' + b(q.R1) + '-' + b(q.n1 * (q.n1 + 1) / 2) + '=' + b(q.U1), 'U_2=n_1 n_2-U_1=' + q.n1 * q.n2 + '-' + b(q.U1) + '=' + b(q.U2), 'U=\\min(U_1; U_2)=' + b(q.U)]);
      if (q.krit !== null && !q.bog) n('Ukrit', ['U_{\\text{krit}}=' + q.krit + ' \\quad U ' + (q.U <= q.krit ? '\\le' : '>') + ' U_{\\text{krit}}']);
      n('z', ['\\mu_U=\\frac{n_1 n_2}{2}=' + b(q.mu), '\\sigma_U=\\sqrt{\\frac{n_1 n_2}{12} (N+1-\\frac{\\sum (t^3-t)}{N(N-1)})}=' + s(q.s), 'z=\\frac{|U-\\mu_U|-0' + verg() + '5}{\\sigma_U}=' + s(q.z, 3)]);
      n(q.aniq ? 'paniq' : 'pasim', [pq('p')]); n('hl', ['\\Delta=\\text{Me}(x_i-y_j)=' + s(q.hl), '[' + s(q.lo) + '; ' + s(q.hi) + ']'], { d: foiz(q.daraja).replace(/[.,]0%/, '%') });
      n('rb', ['r=\\frac{2 U_1}{n_1 n_2}-1=\\frac{2 \\cdot ' + b(q.U1) + '}{' + q.n1 * q.n2 + '}-1=' + s(q.r, 3)]);
    } else if (m === 'wil') {
      n('ayirmaw', ['d_i=y_i-x_i \\quad n=' + q.N + (q.nol ? '-' + q.nol + '=' + q.n : '')], { n: q.nol });
      n('Tw', ['T_{+}=\\sum_{d_i>0} \\text{rang}|d_i|=' + b(q.Tp), 'T_{-}=\\sum_{d_i<0} \\text{rang}|d_i|=' + b(q.Tm), 'T=\\min(T_{+}; T_{-})=' + b(q.W)]);
      if (q.krit !== null && !q.bog) n('Ukrit', ['T_{\\text{krit}}=' + q.krit + ' \\quad T ' + (q.W <= q.krit ? '\\le' : '>') + ' T_{\\text{krit}}']);
      n('z', ['\\mu_T=\\frac{n(n+1)}{4}=' + b(q.mu), '\\sigma_T=\\sqrt{\\frac{n(n+1)(2n+1)}{24}-\\frac{\\sum (t^3-t)}{48}}=' + s(q.s), 'z=\\frac{|T-\\mu_T|}{\\sigma_T}=' + s(q.z, 3)]);
      n(q.aniq ? 'paniq' : 'pasim', [pq('p')]); n('hlw', ['\\Delta=\\text{Me}(\\frac{d_i+d_j}{2})=' + s(q.hl), '[' + s(q.lo) + '; ' + s(q.hi) + ']'], { d: foiz(q.daraja).replace(/[.,]0%/, '%') });
      n('rb', ['r=\\frac{T_{+}-T_{-}}{T_{+}+T_{-}}=' + s(q.r, 3)]);
    } else if (m === 'fisherF') {
      n('disp', [dsp(0, 1), dsp(1, 2)]); n('F2', ['F=\\frac{s_{\\text{max}}^2}{s_{\\text{min}}^2}=\\frac{' + s(Math.max(q.va, q.vb)) + '}{' + s(Math.min(q.va, q.vb)) + '}=' + s(q.F, 3)]); n('df', ['df_1=' + q.d1 + ' \\quad df_2=' + q.d2]);
      n('kritp', ['F_{\\text{krit}}(\\alpha/2)=' + s(q.krit, 3), pq('p=2 \\cdot P(F_{df_1; df_2} \\ge F)')]); n('ionis', ['\\frac{s_1^2}{s_2^2}=' + s(q.nisbat, 3), '[' + s(q.lo) + '; ' + s(q.hi) + ']'], { d: foiz(1 - A).replace(/[.,]0%/, '%') });
    } else if (m === 'anova') {
      n('ortk', r.gr.map(function (g, i) { return ort(g, i, i + 1); }).concat(['\\bar{x}=' + s(q.M)])); n('SSb', ['SS_{\\text{A}}=\\sum n_j (\\bar{x}_j-\\bar{x})^2=' + s(q.sb), 'df_1=k-1=' + q.d1]); n('SSw', ['SS_{\\text{E}}=\\sum \\sum (x_{ij}-\\bar{x}_j)^2=' + s(q.sw), 'df_2=N-k=' + q.d2]);
      n('Fa', ['MS_{\\text{A}}=\\frac{SS_{\\text{A}}}{df_1}=' + s(q.mb) + ' \\quad MS_{\\text{E}}=\\frac{SS_{\\text{E}}}{df_2}=' + s(q.mw), 'F=\\frac{MS_{\\text{A}}}{MS_{\\text{E}}}=\\frac{' + s(q.mb) + '}{' + s(q.mw) + '}=' + s(q.F, 3)]);
      n('kritp', ['F_{\\text{krit}}(' + q.d1 + '; ' + q.d2 + ')=' + s(r.krit, 3), pq('p=P(F_{df_1; df_2} \\ge F)')]); n('eta', ['\\eta^2=\\frac{SS_{\\text{A}}}{SS_{\\text{A}}+SS_{\\text{E}}}=' + s(q.eta, 3), '\\omega^2=' + s(q.omega, 3)]);
    } else if (m === 'uanova') {
      n('ortk', r.gr.map(function (g, i) { return ort(g, i, i + 1); })); n('vazn', ['w_j=\\frac{n_j}{s_j^2} \\quad W=\\sum w_j=' + s(q.sw), '\\bar{x}_w=\\frac{\\sum w_j \\bar{x}_j}{W}=' + s(q.mm)]);
      n('Fa', ['A=\\frac{\\sum w_j (\\bar{x}_j-\\bar{x}_w)^2}{k-1}=' + s(q.A), 'L=\\sum \\frac{(1-w_j/W)^2}{n_j-1}=' + s(q.L), 'B=1+\\frac{2(k-2)}{k^2-1} L=' + s(q.B, 3), 'F=\\frac{A}{B}=' + s(q.F, 3)]);
      n('df', ['df_1=k-1=' + q.d1, 'df_2=\\frac{k^2-1}{3 L}=' + s(q.d2)]); n('kritp', ['F_{\\text{krit}}=' + s(r.krit, 3), pq('p=P(F_{df_1; df_2} \\ge F)')]); n('eta', ['\\eta^2=\\frac{SS_{\\text{A}}}{SS_{\\text{A}}+SS_{\\text{E}}}=' + s(q.eta, 3), '\\omega^2=' + s(q.omega, 3)]);
    } else if (m === 'kruskal') {
      n('rang', q.R.map(function (R, i) { return 'R_{' + (i + 1) + '}=' + b(R) + ' \\quad n_{' + (i + 1) + '}=' + r.n[i]; })); n('H', ['H=\\frac{12}{N(N+1)} \\sum \\frac{R_j^2}{n_j}-3(N+1)=' + s(q.H0, 3)]);
      if (q.bog) n('Hc', ['C=1-\\frac{\\sum (t^3-t)}{N^3-N}=' + s(q.C, 4), 'H=\\frac{' + s(q.H0, 3) + '}{' + s(q.C, 4) + '}=' + s(q.H, 3)]); n('df', ['df=k-1=' + q.df]);
      n('kritp', ['\\chi_{\\text{krit}}^2=' + s(r.krit, 3), pq('p=P(\\chi_{' + q.df + '}^2 \\ge H)')]); n('eps', ['\\epsilon^2=\\frac{H}{N-1}=\\frac{' + s(q.H, 3) + '}{' + (q.N - 1) + '}=' + s(q.eps, 3)]);
    } else {
      n('kut', ['E_{ij}=\\frac{R_i \\cdot C_j}{N}', 'E_{11}=\\frac{' + b(q.qs[0]) + ' \\cdot ' + b(q.us[0]) + '}{' + b(q.N) + '}=' + s(q.E[0][0])]);
      if (m === 'xi') { n('x2', ['\\chi^2=\\sum \\frac{(O_{ij}-E_{ij})^2}{E_{ij}}=' + s(q.x2, 3)]); n('df', ['df=(' + q.R + '-1) \\cdot (' + q.C + '-1)=' + q.df]); n('kritp', ['\\chi_{\\text{krit}}^2=' + s(q.krit, 3), pq('p=P(\\chi_{' + q.df + '}^2 \\ge \\chi^2)')]); if (q.yeyts !== undefined) n('yeyts', ['\\chi_Y^2=\\sum \\frac{(|O_{ij}-E_{ij}|-0' + verg() + '5)^2}{E_{ij}}=' + s(q.yeyts, 3) + ' \\quad p' + (q.pyeyts < .001 ? '<' + fx(.001, 3) : '=' + fx(q.pyeyts, 3))]); }
      else n('fishp', ['P=\\frac{R_1! R_2! C_1! C_2!}{N! a! b! c! d!}', pq('p=\\sum_{P_i \\le P} P_i')]);
      n(r.tasir.fi ? 'fi' : 'V', ['V=\\sqrt{\\frac{\\chi^2}{N \\cdot \\min(R-1; C-1)}}=\\sqrt{\\frac{' + s(q.x2, 3) + '}{' + b(q.N) + ' \\cdot ' + q.ko + '}}=' + s(q.V, 3)]);
      if (q.OR) n('or', ['OR=\\frac{a \\cdot d}{b \\cdot c}=\\frac{' + b(r.M[0][0]) + ' \\cdot ' + b(r.M[1][1]) + '}{' + b(r.M[0][1]) + ' \\cdot ' + b(r.M[1][0]) + '}=' + s(q.OR), '[' + s(q.orlo) + '; ' + s(q.orhi) + ']'], { d: foiz(1 - A).replace(/[.,]0%/, '%') });
    }
    return o;
  }

  /* ---------- o'zbekcha xulosa (paragraflar) ---------- */
  var DAR = ['juda kichik', 'kichik', "o'rtacha", 'katta'];
  function xulosa(r, st) {
    var L = TH.lang; TH.lang = 'uz'; try { return xulosa0(r, st); } finally { TH.lang = L; }
  }
  function xulosa0(r, st) {
    if (r.xato || !r.q) return []; var o = [], q = r.q, s = matnSon, m = r.mezon, A = son(r.alfa).replace(/0+$/, ''), ko = (st.korsatkich || '').trim(), P = pson(r.p, r.alfa), dar = foiz(1 - r.alfa).replace(',0%', '%'), rangli = /^(mw|wil|kruskal)$/.test(m);
    var bor = (st.birlik || '').trim(); function bir() { return bor ? ' ' + bor : ''; }
    function guruh(i, t) { t = t || r.tav; return r.nom[i] + ' (n = ' + t[i].n + '; ' + (rangli ? 'Me = ' + s(t[i].med) + '; kvartillar: ' + s(t[i].q1) + ' va ' + s(t[i].q3) : 'M = ' + s(t[i].m) + '; SD = ' + s(t[i].sd)) + ')'; }
    function va(a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' va ' + a[a.length - 1]; }
    var bosh = ko ? '\u00ab' + ko + "\u00bb ko'rsatkichi bo'yicha " : '', usul = 'Tahlilda ' + MEZ_UZ[m] + " qo'llandi; ahamiyatlilik darajasi \u03b1 = " + A + (/^(xi|anova|uanova|kruskal)$/.test(m) ? '.' : ', mezon ikki tomonlama.');
    var hama = r.nom.map(function (_, i) { return i; });
    /* 1. nima taqqoslandi */
    if (r.tur === 'sanoq') o.push(cap(bosh + va(r.nom.map(function (x, i) { return x + ' (n = ' + r.n[i] + ')'; })) + ' ' + r.toifa.length + " toifa (" + r.toifa.join(', ') + ") bo'yicha taqqoslandi. " + usul));
    else if (r.tur === 'juft') o.push(cap(bosh + 'bir guruhning ikki holatdagi natijasi taqqoslandi: ' + va(hama.map(function (i) { return guruh(i); })) + '. ' + usul));
    else if (r.tur === 'ikkijuft') o.push(cap(bosh + "ikki guruhda har bir ishtirokchining o'sishi (keyingi natijadan oldingisining ayirmasi) hisoblandi va guruhlar o'zaro taqqoslandi: " + va(hama.map(function (i) { return guruh(i); })) + '. ' + usul));
    else o.push(cap(bosh + va(hama.map(function (i) { return guruh(i); })) + ' natijalari taqqoslandi. ' + usul));
    /* 2. shartlar */
    if (r.tur === 'sanoq') o.push(r.kutYomon ? "Kutilgan sonlarning " + foiz(q.ulush5) + " qismi 5 dan kichik (eng kichigi " + s(q.minE, 2) + ")" + (m === 'fisher' ? ", shu sababli aniq mezondan foydalanildi." : ", ya'ni \u03c7\u00b2-mezon sharti to'liq bajarilmagan: natijaga ehtiyotkorlik bilan qarash lozim.") : "Kutilgan sonlarning eng kichigi " + s(q.minE, 2) + " ga teng, \u03c7\u00b2-mezonning kutilgan sonlarga oid sharti bajarilgan.");
    else {
      var nx = r.norm.filter(function (x) { return !x.xato; }), g = nx.map(function (x) { return (x.nom && x.nom !== null ? x.nom + ': ' : '') + 'W = ' + s(x.W, 3) + ', p ' + pson(x.p, .05); }).join('; '), e = [];
      if (nx.length) e.push('Shapiro\u2013Uilk mezoni ' + (r.tur === 'juft' ? 'ayirmalar taqsimotining ' : r.tur === 'ikkijuft' ? "o'sish taqsimotining " : 'taqsimotning ') + 'normallikdan chetlanishini ' + (nx.every(function (x) { return x.ok; }) ? 'aniqlamadi' : nx.length > 1 && nx.some(function (x) { return x.ok; }) ? 'guruhlarning bir qismida aniqladi' : 'aniqladi') + ' (' + g + ').');
      if (r.lev && !r.lev.xato) e.push("Levene mezoniga ko'ra dispersiyalar " + (r.dispOk ? 'tafovuti ahamiyatli emas' : 'tafovuti ahamiyatli') + ' (F = ' + s(r.lev.F, 2) + '; p ' + pson(r.lev.p, .05) + ').');
      if (r.olchov === 'daraja') e.push(r.olchovAvto ? "Qiymatlar 5 tadan ko'p bo'lmagan butun darajadan iborat bo'lgani uchun shkala tartibli deb olindi." : 'Shkala tartibli deb belgilangan.');
      if (e.length) o.push(e.join(' '));
    }
    if (r.qolda) o.push("Shartlarni tekshirish natijasiga ko'ra tavsiya etiladigan mezon: " + MEZ_UZ[r.tavsiya] + ". Hisob tadqiqotchi tanlagan mezon bo'yicha bajarildi.");
    /* 3. natija */
    var st1 = m === 'fisher' ? 'p ' + P : (r.belgi + (r.df.length ? '(' + r.df.map(butun).join('; ') + ')' : '') + ' = ' + (/^(mw|wil)$/.test(m) ? butun(r.stat) : s(r.stat, 2)) + (/^(mw|wil)$/.test(m) ? '; z = ' + s(q.z, 2) : '') + '; p ' + P), N;
    var nima = { sanoq: 'Guruhlarning toifalar bo\'yicha taqsimotidagi farq', juft: 'Ikki holat o\'rtasidagi farq', ikkijuft: "Guruhlarning o'sishidagi farq", kop: 'Guruhlar o\'rtasidagi farq', ikki: 'Guruhlar o\'rtasidagi farq' }[r.tur]; if (m === 'fisherF') nima = 'Guruhlar dispersiyalaridagi farq';
    N = nima + ' ' + A + " darajada statistik jihatdan " + (r.aham ? 'ahamiyatli' : 'ahamiyatli emas') + ': ' + st1 + '.';
    if (r.aham && r.farq && /^(ort|hl)$/.test(r.farq.k) && r.farq.q !== 0) N += r.tur === 'juft' ? ' ' + r.nom[1] + ' natijalar ' + r.nom[0].toLowerCase() + ' natijalarga nisbatan ' + (r.farq.q > 0 ? 'yuqori.' : 'past.') : " Yuqoriroq " + (r.tur === 'ikkijuft' ? "o'sish" : "ko'rsatkich") + ": " + r.nom[r.farq.q > 0 ? 0 : 1] + '.';
    if (!r.aham) N += " Bu xulosa guruhlar bir xil ekanini bildirmaydi: mavjud ma'lumot farq borligini tasdiqlash uchun yetarli bo'lmadi.".replace('guruhlar bir xil', r.tur === 'juft' ? "o'zgarish yo'q" : 'guruhlar bir xil');
    o.push(N);
    if (r.ogoh.indexOf('imkonsiz') >= 0) o.push('Bu hajmdagi tanlanmada tanlangan mezon ' + A + ' darajada ahamiyatli natija bera olmaydi: eng kichik mumkin bo\'lgan p ' + pson(r.minp) + '.');
    /* 4. kattalik */
    var K = [];
    if (r.farq) { var f = r.farq, fd = f.daraja ? foiz(f.daraja).replace(',0%', '%') : dar, or = ' (' + fd + " ishonch oralig'i: " + s(f.lo) + ' dan ' + s(f.hi) + ' gacha)';
      K.push(f.k === 'ort' ? (r.tur === 'juft' ? "O'rtacha o'zgarish " : "O'rtachalar farqi ") + s(f.q) + bir() + or + '.' : f.k === 'hl' ? 'Xodjes\u2013Leman bahosi (siljish) ' + s(f.q) + bir() + or + '.' : f.k === 'or' ? 'Imkoniyatlar nisbati OR = ' + s(f.q) + or + '.' : 'Dispersiyalar nisbati ' + s(f.q) + or + '.'); }
    if (r.tasir) { var t = r.tasir, tn = { g: 'Xedjes g', r: 'rang-biserial korrelyatsiya r', eta: '\u03b7\u00b2', eps: '\u03b5\u00b2', V: t.fi ? 'Kramer V (\u03c6)' : 'Kramer V' }[t.k]; K.push("Ta'sir kattaligi: " + tn + ' = ' + s(t.q, 2) + (t.lo !== null ? ' (' + dar + " ishonch oralig'i: " + s(t.lo, 2) + ' dan ' + s(t.hi, 2) + ' gacha)' : '') + ", shartli shkala bo'yicha " + DAR[t.d] + '.'); }
    o.push(K.join(' '));
    /* 5. juftlar / qo'shimcha */
    if (r.juftlar && r.aham) { var ah = r.juftlar.filter(function (x) { return !x.r.xato && x.ph < r.alfa; }); o.push('Juft-juft taqqoslashda (Xolm tuzatmasi bilan) ' + (ah.length ? 'ahamiyatli farq quyidagi juftlarda kuzatildi: ' + ah.map(function (x) { return r.nom[x.i] + ' \u2013 ' + r.nom[x.j] + ' (p ' + pson(x.ph, r.alfa) + ')'; }).join('; ') + '.' : 'alohida juftlarning birortasida ham ahamiyatli farq topilmadi.')); }
    if (r.qosh) { var a = r.qosh[0].r; if (!a.xato) o.push('Tajribadan oldin guruhlar o\'rtasidagi farq ' + (a.p < r.alfa ? 'ahamiyatli edi' : 'ahamiyatli emas edi') + ' (p ' + pson(a.p, r.alfa) + ')' + (a.p < r.alfa ? ": boshlang'ich darajasi turlicha guruhlarning o'sishini taqqoslashda buni alohida izohlash kerak." : '.')); }
    /* 6. chegara */
    if (r.ogoh.indexOf('kichik') >= 0) o.push("Tanlanma juda kichik, shu sababli natija dastlabki baho sifatida qaralishi lozim.");
    o.push(r.aham ? "Statistik ahamiyatlilik farqning sababini ko'rsatmaydi: uni tajriba usuli bilan bog'lash uchun guruhlar qanday tuzilgani va boshqa omillar qanday nazorat qilingani asoslanishi kerak." : "Farqni aniqroq baholash uchun tanlanma hajmini oldindan hisoblab, tajribani kengroq guruhda o'tkazish mumkin.");
    return o.map(TH.tutuq);
  }
  function cap(s) { return s.replace(/^([\u00ab]?)([a-z\u0430-\u044f])/, function (m, a, b) { return a + b.toUpperCase(); }); }
  var AP = "['`\u00b4\u02bb\u02bc\u2018\u2019]";
  TH.tutuq = function (s) { return String(s).replace(new RegExp('([oOgG])' + AP, 'g'), '$1\u2018').replace(new RegExp('([A-FH-NP-Za-fh-np-z\u2018])' + AP + '(?=[A-Za-z])', 'g'), '$1\u2019'); };

  TH.A = { tahlil: tahlil, qadamlar: qadamlar, xulosa: xulosa, son: matnSon, sonF: son, pson: pson, foiz: foiz, butun: butun, katak: katak, MEZON: MEZON, MEZ_UZ: MEZ_UZ, DAR: DAR };
  if (typeof module !== 'undefined' && module.exports) module.exports = TH;
})(typeof window !== 'undefined' ? window : globalThis);
