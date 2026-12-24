/* Tajriba hisobchi: statistika yadrosi. Kutubxonasiz, DOM yo'q, brauzerda ham, Node'da ham ishlaydi.
   Har bir funksiya sinov/solishtir.py orqali SciPy bilan solishtiriladi. (c) Hakimov B.M. */
(function (G) {
  'use strict';
  var EPS = 1e-16, S2PI = Math.sqrt(2 * Math.PI);

  /* ---------- maxsus funksiyalar ---------- */
  var LG = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  function lgamma(x) {
    if (x < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * x))) - lgamma(1 - x);
    if (x > 20) { var u = 1 / (x * x); return (x - 0.5) * Math.log(x) - x + 0.5 * Math.log(2 * Math.PI) + (1 / 12 - u * (1 / 360 - u * (1 / 1260 - u * (1 / 1680 - u / 1188)))) / x; }
    x -= 1; var a = LG[0], t = x + 7.5; for (var i = 1; i < 9; i++) a += LG[i] / (x + i);
    return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
  }
  /* to'liqsiz beta: I_x(a,b), Lents usulida uzluksiz kasr */
  function bcf(a, b, x) {
    var T = 1e-300, c = 1, d = 1 - (a + b) * x / (a + 1), h; if (Math.abs(d) < T) d = T; d = 1 / d; h = d;
    for (var m = 1; m < 5000; m++) {
      var m2 = 2 * m, q = m * (b - m) * x / ((a + m2 - 1) * (a + m2));
      d = 1 + q * d; if (Math.abs(d) < T) d = T; c = 1 + q / c; if (Math.abs(c) < T) c = T; d = 1 / d; h *= d * c;
      q = -(a + m) * (a + b + m) * x / ((a + m2) * (a + m2 + 1));
      d = 1 + q * d; if (Math.abs(d) < T) d = T; c = 1 + q / c; if (Math.abs(c) < T) c = T; d = 1 / d; var e = d * c; h *= e;
      if (Math.abs(e - 1) < 3 * EPS) break;
    }
    return h;
  }
  /* y = 1 - x alohida beriladi: dumlarda aniqlik yo'qolmasin */
  function ibeta(a, b, x, y) {
    if (y === undefined) y = 1 - x;
    if (!(x > 0)) return 0; if (!(y > 0)) return 1;
    var f = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(y));
    return x < (a + 1) / (a + b + 2) ? f * bcf(a, b, x) / a : 1 - f * bcf(b, a, y) / b;
  }
  /* to'liqsiz gamma, yuqori dum Q(a,x) */
  function gammaQ(a, x) {
    if (!(x > 0)) return 1;
    var f = Math.exp(-x + a * Math.log(x) - lgamma(a)), i;
    if (x < a + 1) { var s = 1 / a, t = s; for (i = 1; i < 10000; i++) { t *= x / (a + i); s += t; if (t < s * EPS) break; } return 1 - s * f; }
    var T = 1e-300, b = x + 1 - a, c = 1 / T, d = 1 / b, h = d;
    for (i = 1; i < 10000; i++) { var an = -i * (i - a); b += 2; d = an * d + b; if (Math.abs(d) < T) d = T; c = b + an / c; if (Math.abs(c) < T) c = T; d = 1 / d; var e = d * c; h *= e; if (Math.abs(e - 1) < 3 * EPS) break; }
    return f * h;
  }

  /* ---------- taqsimotlar: sf = yuqori dum ---------- */
  function normSf(z) { return z >= 0 ? 0.5 * gammaQ(0.5, z * z / 2) : 1 - 0.5 * gammaQ(0.5, z * z / 2); }
  function normCdf(z) { return normSf(-z); }
  function normPdf(z) { return Math.exp(-z * z / 2) / S2PI; }
  function tSf(t, v) { var p = 0.5 * ibeta(v / 2, 0.5, v / (v + t * t), t * t / (v + t * t)); return t >= 0 ? p : 1 - p; }
  function fSf(f, a, b) { return f <= 0 ? 1 : ibeta(b / 2, a / 2, b / (b + a * f), a * f / (b + a * f)); }
  function chiSf(x, v) { return gammaQ(v / 2, x / 2); }
  function tPdf(t, v) { return Math.exp(lgamma((v + 1) / 2) - lgamma(v / 2) - 0.5 * Math.log(v * Math.PI) - (v + 1) / 2 * Math.log(1 + t * t / v)); }
  function fPdf(x, a, b) { return x <= 0 ? 0 : Math.exp(lgamma((a + b) / 2) - lgamma(a / 2) - lgamma(b / 2) + a / 2 * Math.log(a / b) + (a / 2 - 1) * Math.log(x) - (a + b) / 2 * Math.log(1 + a * x / b)); }
  function chiPdf(x, v) { return x <= 0 ? 0 : Math.exp((v / 2 - 1) * Math.log(x) - x / 2 - v / 2 * Math.LN2 - lgamma(v / 2)); }

  /* kamayuvchi funksiya uchun ildiz: f(x) = p */
  function teskari(f, p, lo, hi) {
    for (var i = 0; i < 200 && f(hi) > p; i++) { lo = hi; hi *= 2; }
    for (i = 0; i < 200; i++) { var m = (lo + hi) / 2; if (m === lo || m === hi) break; if (f(m) > p) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  function normInv(p) { /* pastki dum bo'yicha */
    if (p <= 0) return -Infinity; if (p >= 1) return Infinity; if (p === 0.5) return 0;
    if (p > 0.5) return -normInv(1 - p);
    return -teskari(normSf, p, 0, 4);
  }
  function tKrit(a, v) { return teskari(function (t) { return tSf(t, v); }, a, 0, 8); }
  function fKrit(a, d1, d2) { return teskari(function (t) { return fSf(t, d1, d2); }, a, 0, 8); }
  function chiKrit(a, v) { return teskari(function (t) { return chiSf(t, v); }, a, 0, 2 * v + 10); }

  /* markazlashmagan t: P(T <= t). Lent (1989), AS 243; yig'indi eng katta haddan ikki tomonga */
  function nctCdf(t, v, d) {
    if (t < 0) return 1 - nctCdf(-t, v, -d);
    var x = t * t / (v + t * t), y = v / (v + t * t), h = d * d / 2, s = 0;
    if (t > 0) {
      if (h === 0) return 1 - tSf(t, v);
      var o = Math.floor(h), lh = Math.log(h);
      var had = function (j) {
        var p = Math.exp(-h + j * lh - lgamma(j + 1)), q = (d < 0 ? -1 : 1) * Math.exp(-h + (j + 0.5) * lh - lgamma(j + 1.5));
        return [p * ibeta(j + 0.5, v / 2, x, y) + q * ibeta(j + 1, v / 2, x, y), p + Math.abs(q)];
      };
      for (var j = o; j < o + 5000; j++) { var u = had(j); s += u[0]; if (u[1] < 1e-17) break; }
      for (j = o - 1; j >= 0; j--) { u = had(j); s += u[0]; if (u[1] < 1e-17) break; }
    }
    return Math.min(1, Math.max(0, normSf(d) + 0.5 * s));
  }
  /* t qiymat uchun markazdan siljish parametrining ishonch oralig'i */
  function nctIO(t, v, a) {
    if (Math.abs(t) > 35) return null;
    function top(p) { var lo = t - 1, hi = t + 1, i; for (i = 0; i < 60 && nctCdf(t, v, lo) < p; i++) lo -= Math.pow(1.6, i); for (i = 0; i < 60 && nctCdf(t, v, hi) > p; i++) hi += Math.pow(1.6, i); for (i = 0; i < 70; i++) { var m = (lo + hi) / 2; if (nctCdf(t, v, m) > p) lo = m; else hi = m; } return (lo + hi) / 2; }
    return [top(1 - a / 2), top(a / 2)];
  }

  /* ---------- tavsifiy statistika ---------- */
  function sum(a) { var s = 0, c = 0; for (var i = 0; i < a.length; i++) { var y = a[i] - c, t = s + y; c = (t - s) - y; s = t; } return s; }
  function ort(a) { return sum(a) / a.length; }
  function kv(a, m) { if (m === undefined) m = ort(a); return sum(a.map(function (x) { return (x - m) * (x - m); })); }
  function disp(a) { if (a.length < 2) return NaN; var m = ort(a), k = kv(a, m), chek = 1e-13 * Math.max(Math.abs(m), 1e-300); return k <= a.length * chek * chek ? 0 : k / (a.length - 1); }
  function tartib(a) { return Float64Array.from(a).sort(); }
  function kvantil(s, p) { var h = (s.length - 1) * p, i = Math.floor(h); return i + 1 < s.length ? s[i] + (h - i) * (s[i + 1] - s[i]) : s[i]; }
  function tavsif(a, alfa) {
    var n = a.length; if (!n) return { n: 0 };
    var s = tartib(a), m = ort(a), v = disp(a), sd = Math.sqrt(v), se = sd / Math.sqrt(n), h = n > 1 ? tKrit((alfa || 0.05) / 2, n - 1) * se : NaN;
    return { n: n, m: m, v: v, sd: sd, se: se, lo: m - h, hi: m + h, med: kvantil(s, 0.5), q1: kvantil(s, 0.25), q3: kvantil(s, 0.75), min: s[0], max: s[n - 1] };
  }
  /* o'rtacha ranglar, bog'lamlar bilan */
  function ranglar(a) {
    var ix = a.map(function (_, i) { return i; }).sort(function (p, q) { return a[p] - a[q]; }), r = new Array(a.length), T = 0, bog = false;
    for (var i = 0; i < ix.length;) { var j = i; while (j < ix.length && a[ix[j]] === a[ix[i]]) j++; var k = j - i; if (k > 1) { T += k * k * k - k; bog = true; } for (var q = i; q < j; q++) r[ix[q]] = (i + 1 + j) / 2; i = j; }
    return { r: r, T: T, bog: bog };
  }

  /* ---------- normallik: Shapiro-Uilk (Royston 1995, AS R94) ---------- */
  function poly(c, x) { var s = 0; for (var i = c.length - 1; i >= 0; i--) s = s * x + c[i]; return s; }
  function shapiro(a) {
    var n = a.length; if (n < 3) return { xato: 'kam3' }; if (n > 5000) return { xato: 'kop5000' };
    if (disp(a) === 0) return { xato: 'teng' };
    var x = tartib(a), n2 = n >> 1, w = new Array(n2), m = [], i;
    if (n === 3) w[0] = Math.SQRT1_2;
    else {
      var ss = 0; for (i = 0; i < n2; i++) { m[i] = normInv((i + 1 - 0.375) / (n + 0.25)); ss += m[i] * m[i]; } ss *= 2;
      var rs = Math.sqrt(ss), u = 1 / Math.sqrt(n), a1 = poly([0, .221157, -.147981, -2.07119, 4.434685, -2.706056], u) - m[0] / rs, bosh, fac;
      if (n > 5) { var a2 = poly([0, .042981, -.293762, -1.752461, 5.682633, -3.582633], u) - m[1] / rs; fac = Math.sqrt((ss - 2 * m[0] * m[0] - 2 * m[1] * m[1]) / (1 - 2 * a1 * a1 - 2 * a2 * a2)); w[1] = a2; bosh = 2; }
      else { fac = Math.sqrt((ss - 2 * m[0] * m[0]) / (1 - 2 * a1 * a1)); bosh = 1; }
      w[0] = a1; for (i = bosh; i < n2; i++) w[i] = -m[i] / fac;
    }
    /* 1-W ni to'g'ridan-to'g'ri hisoblash: W birga yaqin bo'lganda aniqlik yo'qolmaydi */
    var rng = x[n - 1] - x[0], y = Array.from(x, function (q) { return (q - x[0]) / rng; }), my = ort(y), av = new Array(n).fill(0);
    for (i = 0; i < n2; i++) { av[i] = -w[i]; av[n - 1 - i] = w[i]; }
    var sa = 0, sx = 0, sax = 0; for (i = 0; i < n; i++) { var d = y[i] - my; sa += av[i] * av[i]; sx += d * d; sax += av[i] * d; }
    var r = Math.sqrt(sa * sx), w1 = (r - sax) * (r + sax) / (sa * sx), W = 1 - w1, p;
    if (n === 3) { p = 6 / Math.PI * (Math.asin(Math.sqrt(W)) - Math.asin(Math.sqrt(0.75))); return { W: W, p: Math.min(1, Math.max(0, p)), n: n }; }
    var l = Math.log(w1), L = Math.log(n), mu, sg;
    if (n <= 11) { var g = poly([-2.273, .459], n); if (l >= g) return { W: W, p: 0, n: n }; l = -Math.log(g - l); mu = poly([.544, -.39978, .025054, -6.714e-4], n); sg = Math.exp(poly([1.3822, -.77857, .062767, -.0020322], n)); }
    else { mu = poly([-1.5861, -.31082, -.083751, .0038915], L); sg = Math.exp(poly([-.4803, -.082676, .0030302], L)); }
    return { W: W, p: normSf((l - mu) / sg), n: n };
  }

  /* ---------- dispersiyalar ---------- */
  function levene(gr) { /* mediana bo'yicha (Braun-Forsayt) */
    if (gr.some(function (g) { return g.length < 2; })) return { xato: 'kam2' };
    var z = gr.map(function (g) { var m = kvantil(tartib(g), 0.5); return g.map(function (x) { return Math.abs(x - m); }); });
    var r = anova(z); return r.xato ? r : { F: r.F, d1: r.d1, d2: r.d2, p: r.p };
  }
  function fisherF(a, b, alfa) {
    if (a.length < 2 || b.length < 2) return { xato: 'kam2' };
    var va = disp(a), vb = disp(b); if (va === 0 || vb === 0) return { xato: 'disp0' };
    var F = va / vb, d1 = a.length - 1, d2 = b.length - 1, kattaA = va >= vb, Fk = kattaA ? F : 1 / F, k1 = kattaA ? d1 : d2, k2 = kattaA ? d2 : d1;
    var q = alfa / 2, y = fKrit(q, d1, d2), pst = 1 / fKrit(q, d2, d1);
    return { F: Fk, d1: k1, d2: k2, p: Math.min(1, 2 * fSf(Fk, k1, k2)), krit: fKrit(q, k1, k2), nisbat: F, lo: F / y, hi: F / pst, va: va, vb: vb, kattaA: kattaA };
  }

  /* ---------- Styudent ---------- */
  function Jt(v) { return v > 1 ? Math.exp(lgamma(v / 2) - lgamma((v - 1) / 2)) / Math.sqrt(v / 2) : NaN; } /* Hedjes tuzatmasi */
  function styudent(a, b, alfa, uelch) {
    var n1 = a.length, n2 = b.length; if (n1 < 2 || n2 < 2) return { xato: 'kam2' };
    var m1 = ort(a), m2 = ort(b), v1 = disp(a), v2 = disp(b), d = m1 - m2, se, df, sp2 = ((n1 - 1) * v1 + (n2 - 1) * v2) / (n1 + n2 - 2);
    if (v1 === 0 && v2 === 0) return { xato: 'disp0' };
    if (uelch) { var e1 = v1 / n1, e2 = v2 / n2; se = Math.sqrt(e1 + e2); df = (e1 + e2) * (e1 + e2) / (e1 * e1 / (n1 - 1) + e2 * e2 / (n2 - 1)); }
    else { se = Math.sqrt(sp2 * (1 / n1 + 1 / n2)); df = n1 + n2 - 2; }
    var t = d / se, k = tKrit(alfa / 2, df), v = n1 + n2 - 2, c = Math.sqrt(1 / n1 + 1 / n2), dc = d / Math.sqrt(sp2), J = Jt(v), io = nctIO(dc / c, v, alfa);
    return { t: t, df: df, p: 2 * tSf(Math.abs(t), df), krit: k, farq: d, se: se, lo: d - k * se, hi: d + k * se, m1: m1, m2: m2, v1: v1, v2: v2, n1: n1, n2: n2, sp2: sp2, d: dc, J: J, g: J * dc, glo: io ? J * io[0] * c : null, ghi: io ? J * io[1] * c : null };
  }
  function juft(a, b, alfa) { /* a - b */
    var d = a.map(function (x, i) { return x - b[i]; }), n = d.length; if (n < 2) return { xato: 'kam2' };
    var m = ort(d), v = disp(d); if (v === 0) return { xato: 'ayirma0' };
    var sd = Math.sqrt(v), se = sd / Math.sqrt(n), t = m / se, df = n - 1, k = tKrit(alfa / 2, df), io = nctIO(t, df, alfa), J = Jt(df);
    return { t: t, df: df, p: 2 * tSf(Math.abs(t), df), krit: k, farq: m, sd: sd, se: se, lo: m - k * se, hi: m + k * se, n: n, d: m / sd, J: J, g: J * m / sd, glo: io && J * io[0] / Math.sqrt(n), ghi: io && J * io[1] / Math.sqrt(n), ayirma: d };
  }

  /* ---------- dispersion tahlil ---------- */
  function anova(gr) {
    var k = gr.length, N = 0; if (k < 2 || gr.some(function (g) { return g.length < 1; })) return { xato: 'kam2' };
    gr.forEach(function (g) { N += g.length; }); if (N - k < 1) return { xato: 'kam2' };
    var hamma = [].concat.apply([], gr), M = ort(hamma), sb = 0, sw = 0;
    gr.forEach(function (g) { var m = ort(g); sb += g.length * (m - M) * (m - M); sw += g.length > 1 ? disp(g) * (g.length - 1) : 0; });
    if (sw === 0) return { xato: 'disp0' };
    var d1 = k - 1, d2 = N - k, F = (sb / d1) / (sw / d2);
    return { F: F, d1: d1, d2: d2, p: fSf(F, d1, d2), sb: sb, sw: sw, mb: sb / d1, mw: sw / d2, M: M, N: N, k: k, eta: sb / (sb + sw), omega: Math.max(0, (sb - d1 * sw / d2) / (sb + sw + sw / d2)) };
  }
  function uelchAnova(gr) {
    var k = gr.length; if (gr.some(function (g) { return g.length < 2; })) return { xato: 'kam2' };
    var m = gr.map(ort), v = gr.map(disp); if (v.some(function (x) { return x === 0; })) return { xato: 'disp0' };
    var w = gr.map(function (g, i) { return g.length / v[i]; }), sw = sum(w), mm = sum(w.map(function (x, i) { return x * m[i]; })) / sw;
    var A = sum(w.map(function (x, i) { return x * (m[i] - mm) * (m[i] - mm); })) / (k - 1), L = sum(w.map(function (x, i) { return Math.pow(1 - x / sw, 2) / (gr[i].length - 1); }));
    var B = 1 + 2 * (k - 2) / (k * k - 1) * L, F = A / B, d2 = (k * k - 1) / (3 * L), o = anova(gr);
    return { F: F, d1: k - 1, d2: d2, p: fSf(F, k - 1, d2), A: A, B: B, L: L, mm: mm, sw: sw, k: k, N: o.N, eta: o.eta, omega: o.omega };
  }
  function kruskal(gr) {
    var k = gr.length; if (k < 2 || gr.some(function (g) { return !g.length; })) return { xato: 'kam2' };
    var h = [].concat.apply([], gr), N = h.length, r = ranglar(h), i = 0, s = 0, R = [];
    var C = 1 - r.T / (N * N * N - N); if (!(C > 0)) return { xato: 'teng' };
    gr.forEach(function (g) { var q = 0; for (var j = 0; j < g.length; j++) q += r.r[i++]; R.push(q); s += q * q / g.length; });
    var H0 = 12 / (N * (N + 1)) * s - 3 * (N + 1), H = H0 / C;
    return { H: H, H0: H0, C: C, df: k - 1, p: chiSf(H, k - 1), R: R, N: N, eps: H / (N - 1), bog: r.bog };
  }

  /* ---------- rang mezonlari: aniq taqsimot ---------- */
  /* r2: ikkilangan ranglar (butun son). k ta element tanlanganda yig'indi taqsimoti (ehtimolliklar) */
  function yigindiTaq(r2, k) {
    var J = 0, i, j, s; r2.forEach(function (x) { J += x; });
    var erkin = k === undefined, K = erkin ? 1 : k + 1, q = []; for (i = 0; i < K; i++) q.push(new Float64Array(J + 1)); q[0][0] = 1;
    var bor = 0;
    for (i = 0; i < r2.length; i++) {
      var x = r2[i]; bor += x;
      if (erkin) { for (s = bor; s >= x; s--) q[0][s] += q[0][s - x]; }
      else for (j = Math.min(k, i + 1); j >= 1; j--) { var A = q[j], B = q[j - 1]; for (s = bor; s >= x; s--) A[s] += B[s - x]; }
    }
    var z = q[K - 1], T = 0; for (s = 0; s <= J; s++) T += z[s]; for (s = 0; s <= J; s++) z[s] /= T; return z;
  }
  function dumlar(z, u) { var p = 0, q = 0; for (var s = 0; s < z.length; s++) { if (s <= u) p += z[s]; if (s >= u) q += z[s]; } return Math.min(1, 2 * Math.min(p, q)); }
  function ketma(n) { var a = []; for (var i = 1; i <= n; i++) a.push(i); return a; }
  /* bog'lamsiz U uchun: P(U<=c)>=q bo'lgan eng kichik c */
  function kvU(z, siljish, q) { var p = 0; for (var s = siljish; s < z.length; s++) { p += z[s]; if (p >= q * (1 - 1e-12)) return { c: s - siljish, p: p, oldin: p - z[s] }; } return { c: 0, p: 1, oldin: 0 }; }

  function manUitni(a, b, alfa) {
    var n1 = a.length, n2 = b.length; if (n1 < 1 || n2 < 1) return { xato: 'kam1' };
    var N = n1 + n2, r = ranglar(a.concat(b)), R1 = 0, i; for (i = 0; i < n1; i++) R1 += r.r[i];
    if (r.T === N * N * N - N) return { xato: 'teng' };
    var U1 = R1 - n1 * (n1 + 1) / 2, U2 = n1 * n2 - U1, U = Math.min(U1, U2), mu = n1 * n2 / 2;
    var s = Math.sqrt(n1 * n2 / 12 * (N + 1 - r.T / (N * (N - 1)))), z = (Math.max(U1, U2) - mu - 0.5) / s, aniq = r.bog ? N <= 40 : n1 <= 50 && n2 <= 50, p;
    var pn = Math.min(1, 2 * normSf(z));
    if (aniq) p = r.bog ? dumlar(yigindiTaq(r.r.map(function (q) { return Math.round(2 * q); }), n1), Math.round(2 * R1)) : dumlar(yigindiTaq(ketma(N), n1), Math.round(R1)); else p = pn;
    var o = { U: U, U1: U1, U2: U2, R1: R1, R2: N * (N + 1) / 2 - R1, n1: n1, n2: n2, mu: mu, s: s, z: z, p: p, pn: pn, aniq: aniq, bog: r.bog, r: 2 * U1 / (n1 * n2) - 1, krit: null };
    var c = null, daraja = 1 - alfa;
    if (n1 <= 50 && n2 <= 50) { var kk = kvU(yigindiTaq(ketma(N), n1), n1 * (n1 + 1) / 2, alfa / 2); c = kk.c; if (Math.abs(kk.p - alfa / 2) < 1e-12) { o.krit = c; } else o.krit = c - 1; if (o.krit < 0) o.krit = null; if (c === 0) { c = 1; daraja = 1 - 2 * kk.p; } }
    else c = Math.max(1, Math.floor(mu - normInv(1 - alfa / 2) * s));
    if (n1 * n2 <= 1e6) { var d = new Float64Array(n1 * n2), q = 0; for (i = 0; i < n1; i++) for (var j = 0; j < n2; j++) d[q++] = a[i] - b[j]; d.sort(); o.hl = kvantil(d, 0.5); o.lo = d[c - 1]; o.hi = d[n1 * n2 - c]; o.daraja = daraja; }
    return o;
  }
  function uilkokson(a, b, alfa) { /* a - b */
    var d0 = a.map(function (x, i) { var q = x - b[i], m = 1e-12 * Math.max(Math.abs(x), Math.abs(b[i])); return Math.abs(q) <= m ? 0 : +q.toPrecision(13); }), d = d0.filter(function (x) { return x !== 0; }), n = d.length, i;
    if (!d0.length) return { xato: 'kam1' }; if (!n) return { xato: 'ayirma0' };
    var r = ranglar(d.map(Math.abs)), Tp = 0, Tm = 0; for (i = 0; i < n; i++) if (d[i] > 0) Tp += r.r[i]; else Tm += r.r[i];
    var mu = n * (n + 1) / 4, s = Math.sqrt(n * (n + 1) * (2 * n + 1) / 24 - r.T / 48), W = Math.min(Tp, Tm), z = (Math.max(Tp, Tm) - mu) / s, aniq = n <= 50, pn = Math.min(1, 2 * normSf(z));
    var p = aniq ? dumlar(yigindiTaq(r.r.map(function (q) { return Math.round(2 * q); })), Math.round(2 * Tp)) : pn;
    var o = { W: W, Tp: Tp, Tm: Tm, n: n, nol: d0.length - n, N: d0.length, mu: mu, s: s, z: z, p: p, pn: pn, aniq: aniq, bog: r.bog, r: (Tp - Tm) / (Tp + Tm), krit: null, ayirma: d0 };
    var c, daraja = 1 - alfa, M = n * (n + 1) / 2;
    if (aniq) { var kk = kvU(yigindiTaq(ketma(n)), 0, alfa / 2); c = kk.c; o.krit = Math.abs(kk.p - alfa / 2) < 1e-12 ? c : c - 1; if (o.krit < 0) o.krit = null; if (c === 0) { c = 1; daraja = 1 - 2 * kk.p; } }
    else c = Math.max(1, Math.floor(mu - normInv(1 - alfa / 2) * s));
    if (M <= 1e6) { var w = new Float64Array(M), q = 0; for (i = 0; i < n; i++) for (var j = i; j < n; j++) w[q++] = (d[i] + d[j]) / 2; w.sort(); o.hl = kvantil(w, 0.5); o.lo = w[c - 1]; o.hi = w[M - c]; o.daraja = daraja; }
    return o;
  }

  /* ---------- xi-kvadrat va Fisherning aniq mezoni ---------- */
  function xiKvadrat(m, alfa) {
    var R = m.length, C = R ? m[0].length : 0, i, j; if (R < 2 || C < 2) return { xato: 'jadval' };
    var qs = m.map(sum), us = m[0].map(function (_, q) { return sum(m.map(function (r) { return r[q]; })); }), N = sum(qs);
    if (!N) return { xato: 'bosh' }; if (qs.some(function (x) { return !x; }) || us.some(function (x) { return !x; })) return { xato: 'nolqator' };
    var E = [], H = [], x2 = 0, yt = 0, kam5 = 0, minE = Infinity;
    for (i = 0; i < R; i++) { E.push([]); H.push([]); for (j = 0; j < C; j++) { var e = qs[i] * us[j] / N, d = m[i][j] - e, h = d * d / e; E[i].push(e); H[i].push(h); x2 += h; if (e < 5) kam5++; minE = Math.min(minE, e); var ad = Math.max(0, Math.abs(d) - 0.5); yt += ad * ad / e; } }
    var df = (R - 1) * (C - 1), ko = Math.min(R, C) - 1, o = { x2: x2, df: df, p: chiSf(x2, df), krit: chiKrit(alfa, df), E: E, H: H, qs: qs, us: us, N: N, V: Math.sqrt(x2 / (N * ko)), ko: ko, kam5: kam5, ulush5: kam5 / (R * C), minE: minE, R: R, C: C };
    if (R === 2 && C === 2) {
      var a = m[0][0], b = m[0][1], c = m[1][0], dd = m[1][1], z = normInv(1 - alfa / 2); o.yeyts = yt; o.pyeyts = chiSf(yt, 1);
      if (a && b && c && dd) { var l = Math.log(a * dd / (b * c)), s = Math.sqrt(1 / a + 1 / b + 1 / c + 1 / dd); o.OR = a * dd / (b * c); o.orlo = Math.exp(l - z * s); o.orhi = Math.exp(l + z * s); }
      if (N <= 1e6) o.fisher = fisherAniq(a, b, c, dd);
    }
    return o;
  }
  function fisherAniq(a, b, c, d) {
    var n1 = a + b, n2 = c + d, k = a + c, N = n1 + n2;
    function lC(n, r) { return lgamma(n + 1) - lgamma(r + 1) - lgamma(n - r + 1); }
    var L = lC(N, k), lo = Math.max(0, k - n2), hi = Math.min(k, n1), p0 = Math.exp(lC(n1, a) + lC(n2, k - a) - L), p = 0;
    for (var i = lo; i <= hi; i++) { var q = Math.exp(lC(n1, i) + lC(n2, k - i) - L); if (q <= p0 * (1 + 1e-7)) p += q; }
    return Math.min(1, p);
  }

  /* juft-juft taqqoslash, Xolm tuzatmasi bilan */
  function xolm(ps) { var ix = ps.map(function (_, i) { return i; }).sort(function (a, b) { return ps[a] - ps[b]; }), m = ps.length, o = [], q = 0; ix.forEach(function (i, j) { q = Math.max(q, Math.min(1, (m - j) * ps[i])); o[i] = q; }); return o; }
  function juftlar(gr, alfa, rang) {
    var o = []; for (var i = 0; i < gr.length; i++) for (var j = i + 1; j < gr.length; j++) { var r = rang ? manUitni(gr[i], gr[j], alfa) : styudent(gr[i], gr[j], alfa, true); o.push({ i: i, j: j, r: r, p: r.xato ? 1 : r.p }); }
    var h = xolm(o.map(function (x) { return x.p; })); o.forEach(function (x, q) { x.ph = h[q]; }); return o;
  }
  /* zichlik: Gauss yadrosi, Silverman kengligi */
  function zichlik(a, xs) {
    var n = a.length, s = tartib(a), sd = Math.sqrt(disp(a)), iqr = (kvantil(s, .75) - kvantil(s, .25)) / 1.34, h = 0.9 * Math.min(sd || Infinity, iqr || Infinity) * Math.pow(n, -0.2);
    if (!isFinite(h) || h <= 0) h = sd ? 0.9 * sd * Math.pow(n, -0.2) : 0; if (!h) return null;
    return xs.map(function (x) { var q = 0; for (var i = 0; i < n; i++) q += normPdf((x - s[i]) / h); return q / (n * h); });
  }

  G.TH = G.TH || {};
  G.TH.S = { lgamma: lgamma, ibeta: ibeta, gammaQ: gammaQ, normSf: normSf, normCdf: normCdf, normInv: normInv, normPdf: normPdf, tSf: tSf, fSf: fSf, chiSf: chiSf, tPdf: tPdf, fPdf: fPdf, chiPdf: chiPdf, tKrit: tKrit, fKrit: fKrit, chiKrit: chiKrit, nctCdf: nctCdf, nctIO: nctIO,
    sum: sum, ort: ort, disp: disp, kvantil: kvantil, tartib: tartib, tavsif: tavsif, ranglar: ranglar, shapiro: shapiro, levene: levene, fisherF: fisherF, styudent: styudent, juft: juft, anova: anova, uelchAnova: uelchAnova, kruskal: kruskal, manUitni: manUitni, uilkokson: uilkokson, xiKvadrat: xiKvadrat, fisherAniq: fisherAniq, xolm: xolm, juftlar: juftlar, zichlik: zichlik };
  if (typeof module !== 'undefined' && module.exports) module.exports = G.TH.S;
})(typeof window !== 'undefined' ? window : globalThis);
