/* Varaq tekshirgich: ball, savollar tahlili va matndan kalit o'qish. Ekranga bog'liq emas, sinovi sinov/tahlil.test.mjs da. (c) Hakimov B.M. */
(function (g) {
  'use strict';
  var HARF = 'ABCDE';
  /* "1-A, 2) b, 3.C" yoki "ABCDA BCDAA" yoki kirillcha. Qaytaradi: {k: [0..4 yoki null], topildi, ortiqcha} */
  function kalitMatn(s, n, kk) {
    s = String(s || '').toUpperCase();
    var rus = /[БГ]/.test(s), xar = rus ? { 'А': 'A', 'Б': 'B', 'В': 'C', 'Г': 'D', 'Д': 'E' } : { 'А': 'A', 'В': 'B', 'С': 'C', 'Д': 'D', 'Е': 'E' };
    s = s.replace(/[А-ЯЁ]/g, function (c) { return xar[c] || c; });
    var k = [], i, m, top = 0, ort = 0, re = /(\d{1,3})\s*[.)\]:=–—-]*\s*([A-E])(?![A-ZА-ЯЁ'‘’ʻ])/g, J = [];
    for (i = 0; i < n; i++) k.push(null);
    while ((m = re.exec(s))) J.push([+m[1], HARF.indexOf(m[2])]);
    var harflar = [], qator = s.replace(/\d+\s*[.)\]:=–—-]*/g, ' ').split(/[^A-ZА-ЯЁ'‘’ʻ*?_]+/);
    qator.forEach(function (w) { if (/^[A-E*?_]+$/.test(w)) w.split('').forEach(function (c) { harflar.push(HARF.indexOf(c)); }); });
    if (J.length && J.length >= harflar.length * 0.6) J.forEach(function (x) { if (x[0] >= 1 && x[0] <= n && x[1] < kk) k[x[0] - 1] = x[1]; else ort++; });
    else harflar.forEach(function (j, q) { if (q < n && j < kk) { if (j >= 0) k[q] = j; } else ort++; });
    k.forEach(function (x) { if (x != null) top++; });
    return { k: k, topildi: top, ortiqcha: ort };
  }
  function royxatMatn(s) {   // har qatorda bitta talaba; oldida raqam bo'lsa, o'sha raqam olinadi
    var o = [], band = {}, nav = 1;
    String(s || '').split(/\r?\n/).forEach(function (q) {
      q = q.replace(/\t/g, ' ').trim(); if (!q) return; var m = /^(\d{1,6})\s*[.)\-:]?\s+(.+)$/.exec(q) || /^(\d{1,6})[.)](.+)$/.exec(q), r = m ? +m[1] : null; if (m) q = m[2].trim();
      if (r == null || band[r]) { while (band[nav]) nav++; r = nav; } band[r] = 1; o.push({ r: r, ism: q.slice(0, 60) });
    });
    return o;
  }
  /* bitta varaq bahosi. shubha: qaror kutayotgan javoblar soni; ular to'g'ri deb sanalmaydi */
  function ball(t, x) {
    var K = (t.kalit || [])[x.variant < 0 ? 0 : x.variant] || [], r = { togri: 0, xato: 0, bosh: 0, ikki: 0, shubha: 0, jami: 0, kalitsiz: 0, q: [] };
    x.javob.forEach(function (a, i) {
      var k = K[i], h; if (k == null) { r.kalitsiz++; r.q.push('kalitsiz'); return; } r.jami++;
      if (a.h === 'shubha') { r.shubha++; h = 'shubha'; } else if (a.h === 'bosh') { r.bosh++; h = 'bosh'; } else if (a.h === 'ikki') { r.ikki++; h = 'ikki'; } else if (a.j === k) { r.togri++; h = 'togri'; } else { r.xato++; h = 'xato'; }
      r.q.push(h);
    });
    r.foiz = r.jami ? r.togri / r.jami * 100 : 0; r.ball = r.togri * (t.birBall || 1);
    r.kutadi = r.shubha > 0 || x.variant < 0 || !!x.ishonchsiz; r.baho = r.kutadi || !r.jami ? null : baho(t, r.foiz);
    return r;
  }
  function baho(t, f) { var c = t.chegara || [90, 70, 60]; f = Math.round(f * 100) / 100; return f >= c[0] ? 5 : f >= c[1] ? 4 : f >= c[2] ? 3 : 2; }
  function ortacha(a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : 0; }
  /* savollar tahlili, bitta variant bo'yicha (A va B variantda bir raqamli savol boshqa savol) */
  function tahlil(t, variant) {
    var X = t.natija.filter(function (x) { return x.variant === variant && !x.ishonchsiz; }).map(function (x) { return { x: x, b: ball(t, x) }; }).filter(function (e) { return !e.b.kutadi && e.b.jami; });
    var N = X.length, foiz = X.map(function (e) { return e.b.foiz; }), S = [], n = t.n, i, K = (t.kalit || [])[variant] || [];
    var tar = X.slice().sort(function (a, b) { return b.b.togri - a.b.togri; }), g27 = Math.max(1, Math.round(N * 0.27)), pq = 0;
    for (i = 0; i < n; i++) {
      var tan = [0, 0, 0, 0, 0], bosh = 0, ikki = 0, tog = 0, T = [], Z = [];
      X.forEach(function (e) { var a = e.x.javob[i], h = e.b.q[i]; if (a.h === 'bosh') bosh++; else if (a.h === 'ikki') ikki++; else if (a.j >= 0) tan[a.j]++; var z = h === 'togri' ? 1 : 0; tog += z; T.push(e.b.togri - z); Z.push(z); });
      var p = N ? tog / N : null, D = null, rb = null;
      if (K[i] == null) { S.push({ i: i, kalitsiz: true, tan: tan, bosh: bosh, ikki: ikki }); continue; }
      if (N >= 10) {
        var yu = tar.slice(0, g27), pa = tar.slice(-g27), f = function (L) { return L.filter(function (e) { return e.b.q[i] === 'togri'; }).length / L.length; }; D = f(yu) - f(pa);
        var mt = ortacha(T), sd = Math.sqrt(ortacha(T.map(function (v) { return (v - mt) * (v - mt); })));
        if (sd && p > 0 && p < 1) rb = (ortacha(T.filter(function (_, q) { return Z[q]; })) - mt) / sd * Math.sqrt(p / (1 - p));
      }
      pq += p * (1 - p);
      S.push({ i: i, p: p, xato: N - tog, D: D, r: rb, tan: tan, bosh: bosh, ikki: ikki, hukm: hukm(p, D, N) });
    }
    var bl = X.map(function (e) { return e.b.togri; }), mb = ortacha(bl), vb = N > 1 ? bl.reduce(function (s, v) { return s + (v - mb) * (v - mb); }, 0) / N : 0, son = S.filter(function (s) { return !s.kalitsiz; }).length;
    var tf = foiz.slice().sort(function (a, b) { return a - b; });
    return { N: N, savol: S, ortacha: ortacha(foiz), mediana: N ? (tf[(N - 1) >> 1] + tf[N >> 1]) / 2 : 0, eng: tf[N - 1] || 0, past: tf[0] || 0, kr20: N >= 10 && vb > 0 && son > 1 ? son / (son - 1) * (1 - pq / vb) : null };
  }
  function hukm(p, D, N) {   // o'qituvchiga aytiladigan xulosa kaliti
    if (!N) return 'yoq'; if (D != null && D < 0) return 'teskari';
    if (p < 0.2) return 'juda-qiyin'; if (D != null && D < 0.2 && p <= 0.9) return 'ajratmaydi';
    if (p > 0.9) return 'juda-oson'; return p < 0.4 ? 'qiyin' : p > 0.75 ? 'oson' : 'yaxshi';
  }
  /* jonli kamera: ketma-ket ikki kadr bir xil bo'lsagina qabul qilinadi; farq qilgan savol shubhali bo'ladi */
  function birlashtir(a, b) {
    function rq(x) { return x.raqam.map(function (r) { return r.h + r.j; }).join() + '|' + x.variant.h + x.variant.j + '|' + JSON.stringify(x.cfg); }
    if (!a || !b || rq(a) !== rq(b)) return null; var farq = 0;
    var j = b.javob.map(function (y, i) { var x = a.javob[i]; if (x.h === y.h && x.j === y.j) return y; farq++; return { j: y.j >= 0 ? y.j : x.j, h: 'shubha', j2: y.j2 }; });
    return farq > Math.max(2, b.javob.length * 0.06) ? null : j;
  }
  g.Tahlil = { kalitMatn: kalitMatn, royxatMatn: royxatMatn, ball: ball, baho: baho, tahlil: tahlil, birlashtir: birlashtir };
})(typeof self !== 'undefined' ? self : globalThis);
