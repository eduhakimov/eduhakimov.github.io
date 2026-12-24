/* Varaq tekshirgich: rasmdan javoblarni o'qish yadrosi. Tashqi kutubxonasiz, Worker va Node da ham ishlaydi. (c) Hakimov B.M.
   Yo'l: kulrang rasm -> 4 burchak belgisi -> perspektiva -> varaq kodi (nazorat yig'indisi bilan) -> langar belgilari bo'yicha
   egilishni tuzatish -> har doiracha qoraligini atrofidagi oq qog'ozga nisbatan o'lchash -> ishonch darajasi. */
(function (g) {
  'use strict';
  var M = g.Maket || (typeof require === 'function' ? require('./maket.js') && globalThis.Maket : null);

  function kulrang(d, w, h) {
    var o = new Uint8Array(w * h), n = w * h, i, j = 0;
    for (i = 0; i < n; i++, j += 4) o[i] = (d[j] * 77 + d[j + 1] * 150 + d[j + 2] * 29) >> 8;
    return o;
  }
  /* yig'indi jadvali: istalgan to'rtburchak o'rtachasi 4 ta o'qishda */
  function jadval(k, w, h) {
    var W = w + 1, S = new Uint32Array(W * (h + 1)), x, y, q, p = 0;
    for (y = 1; y <= h; y++) { q = 0; for (x = 1; x <= w; x++) { q += k[p++]; S[y * W + x] = S[(y - 1) * W + x] + q; } }
    return { S: S, w: w, h: h };
  }
  function orta(J, x, y, r) {   // markazi (x,y), yarim eni r bo'lgan kvadrat o'rtachasi
    var x0 = Math.round(x - r), y0 = Math.round(y - r), x1 = Math.round(x + r), y1 = Math.round(y + r), W = J.w + 1;
    if (x1 <= x0) x1 = x0 + 1; if (y1 <= y0) y1 = y0 + 1;
    if (x0 < 0) x0 = 0; if (y0 < 0) y0 = 0; if (x1 > J.w) x1 = J.w; if (y1 > J.h) y1 = J.h;
    if (x1 <= x0 || y1 <= y0) return -1;
    return (J.S[y1 * W + x1] - J.S[y0 * W + x1] - J.S[y1 * W + x0] + J.S[y0 * W + x0]) / ((x1 - x0) * (y1 - y0));
  }
  function kichrayt(J, f) {
    var w = Math.floor(J.w / f), h = Math.floor(J.h / f), o = new Uint8Array(w * h), W = J.w + 1, x, y, X = new Int32Array(w + 1), i = 0;
    for (x = 0; x <= w; x++) X[x] = Math.min(J.w, Math.round(x * f));
    for (y = 0; y < h; y++) {
      var a = Math.round(y * f) * W, b = Math.min(J.h, Math.round((y + 1) * f)) * W, dy = (b - a) / W;
      for (x = 0; x < w; x++) o[i++] = (J.S[b + X[x + 1]] - J.S[a + X[x + 1]] - J.S[b + X[x]] + J.S[a + X[x]]) / ((X[x + 1] - X[x]) * dy);
    }
    return { k: o, w: w, h: h };
  }

  /* ---------- burchak belgilariga nomzodlar ---------- */
  function belgilar(k, w, h, nis, oyna) {
    var J = jadval(k, w, h), S = J.S, W = w + 1, r = Math.max(8, Math.round(Math.min(w, h) / oyna)), lab = new Int32Array(w * h), ota = [0], x, y, i = 0;
    function top(a) { while (ota[a] !== a) { ota[a] = ota[ota[a]]; a = ota[a]; } return a; }
    for (y = 0; y < h; y++) {
      var y0 = Math.max(0, y - r), y1 = Math.min(h, y + r + 1);
      for (x = 0; x < w; x++, i++) {
        var x0 = x > r ? x - r : 0, x1 = x + r + 1 < w ? x + r + 1 : w;
        var s = (S[y1 * W + x1] - S[y0 * W + x1] - S[y1 * W + x0] + S[y0 * W + x0]) / ((x1 - x0) * (y1 - y0));
        if (k[i] >= s * nis - 5) continue;
        var u = y ? lab[i - w] : 0, l = x ? lab[i - 1] : 0;
        if (u && l) { var a = top(u), b = top(l); if (a < b) { ota[b] = a; lab[i] = a; } else { ota[a] = b; lab[i] = b; } }
        else if (u || l) lab[i] = u || l; else { ota.push(ota.length); lab[i] = ota.length - 1; }
      }
    }
    var n = ota.length, T = new Int32Array(n), st = [], c; for (i = 1; i < n; i++) T[i] = -1;
    i = 0;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++, i++) {
      if (!lab[i]) continue; var t = top(lab[i]), q = T[t];
      if (q < 0) { q = T[t] = st.length; st.push({ n: 0, x: 0, y: 0, xx: 0, yy: 0, xy: 0, a: x, b: x, c: y, d: y }); }
      c = st[q]; c.n++; c.x += x; c.y += y; c.xx += x * x; c.yy += y * y; c.xy += x * y; if (x < c.a) c.a = x; if (x > c.b) c.b = x; c.d = y;
    }
    var min = 5, max = Math.min(w, h) * 0.16, katta = [], kichik = [];
    st.forEach(function (c) {
      if (c.n < 4) return;
      c.w = c.b - c.a + 1; c.h = c.d - c.c + 1; c.s = Math.max(c.w, c.h); c.x /= c.n; c.y /= c.n;
      if (c.s > max || Math.min(c.w, c.h) < c.s * 0.42) return;
      kichik.push(c); if (c.s >= min * 1.6) katta.push(c);
    });
    var A = [], Bb = [];
    katta.forEach(function (c) {
      var vx = c.xx / c.n - c.x * c.x, vy = c.yy / c.n - c.y * c.y, vxy = c.xy / c.n - c.x * c.y, D = Math.sqrt(Math.max(1e-6, vx * vy - vxy * vxy)), f = c.n / (12 * D);
      if (f < 0.72) {   // halqa: ichida nuqtasi bormi
        for (var i = 0; i < kichik.length; i++) {
          var e = kichik[i], q = e.n / c.n;
          if (e === c || q < 0.06 || q > 0.75 || Math.abs(e.x - c.x) > c.s * 0.14 + 0.7 || Math.abs(e.y - c.y) > c.s * 0.14 + 0.7) continue;
          if (f < 0.13) continue;
          A.push({ x: (e.x * e.n + c.x * c.n) / (e.n + c.n) + 0.5, y: (e.y * e.n + c.y * c.n) / (e.n + c.n) + 0.5, s: Math.sqrt(12 * D * 0.7), t: 1 }); return;
        }
      }
      if (f > 0.3 && f < 1.12) Bb.push({ x: c.x + 0.5, y: c.y + 0.5, s: Math.sqrt(12 * D * (f > 0.7 ? 1 : 0.8)), t: f > 0.85 || f < 0.7 ? 0.4 : 0 });   // xiralikdan halqa va nuqta qo'shilib ketgan
    });
    return { A: A, B: Bb };
  }

  /* ---------- perspektiva ---------- */
  function yech(A, b) {
    var n = b.length, i, j, k;
    for (i = 0; i < n; i++) {
      var p = i; for (j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j;
      if (Math.abs(A[p][i]) < 1e-12) return null;
      var t = A[i]; A[i] = A[p]; A[p] = t; t = b[i]; b[i] = b[p]; b[p] = t;
      for (j = i + 1; j < n; j++) { var f = A[j][i] / A[i][i]; if (!f) continue; for (k = i; k < n; k++) A[j][k] -= f * A[i][k]; b[j] -= f * b[i]; }
    }
    for (i = n - 1; i >= 0; i--) { for (j = i + 1; j < n; j++) b[i] -= A[i][j] * b[j]; b[i] /= A[i][i]; }
    return b;
  }
  function gomo(P, Q) {
    var A = [], b = [];
    P.forEach(function (p, i) {
      var q = Q[i], x = p[0] / 100, y = p[1] / 100;
      A.push([x, y, 1, 0, 0, 0, -x * q.x, -y * q.x]); b.push(q.x); A.push([0, 0, 0, x, y, 1, -x * q.y, -y * q.y]); b.push(q.y);
    });
    var r = yech(A, b); if (!r) return null;
    return function (x, y) { x /= 100; y /= 100; var d = r[6] * x + r[7] * y + 1; return [(r[0] * x + r[1] * y + r[2]) / d, (r[3] * x + r[4] * y + r[5]) / d]; };
  }

  function tortlik(A) {   // eng ishonchli to'rtliklar
    var n = A.length, R = [], a, b, c, d;
    for (a = 0; a < n - 3; a++) for (b = a + 1; b < n - 2; b++) for (c = b + 1; c < n - 1; c++) for (d = c + 1; d < n; d++) {
      var q = [A[a], A[b], A[c], A[d]], mx = (q[0].x + q[1].x + q[2].x + q[3].x) / 4, my = (q[0].y + q[1].y + q[2].y + q[3].y) / 4;
      var s = q.map(function (p) { return p.s; }).sort(function (x, y) { return x - y; }); if (s[0] < s[3] * 0.42) continue;
      q.sort(function (u, v) { return Math.atan2(u.y - my, u.x - mx) - Math.atan2(v.y - my, v.x - mx); });
      var e = [], ok = true, i, per = 0, sg = 0;
      for (i = 0; i < 4; i++) {
        var p = q[i], r = q[(i + 1) % 4], z = q[(i + 2) % 4], L = Math.hypot(r.x - p.x, r.y - p.y), cr = (r.x - p.x) * (z.y - r.y) - (r.y - p.y) * (z.x - r.x);
        e.push(L); per += L; if (cr <= L * Math.hypot(z.x - r.x, z.y - r.y) * 0.34) ok = false;
      }
      if (!ok || e[0] / e[2] > 2.1 || e[2] / e[0] > 2.1 || e[1] / e[3] > 2.1 || e[3] / e[1] > 2.1) continue;
      var nis = (e[0] + e[2]) / (e[1] + e[3]); if (nis < 1) nis = 1 / nis; if (nis > 2.6) continue;
      var kut = per / ((s[0] + s[1] + s[2] + s[3]) / 4) / 99.8; if (kut < 0.6 || kut > 1.7) continue;
      var t = q[0].t + q[1].t + q[2].t + q[3].t;
      R.push({ q: q, b: t * 1.5 - Math.abs(Math.log(kut)) * 3 - Math.abs(Math.log(nis / 1.48)) - (1 - s[0] / s[3]) });
    }
    return R.sort(function (x, y) { return y.b - x.b; }).slice(0, 14);
  }

  /* ---------- varaq kodi ---------- */
  /* Varaq tepasi egilgan bo'lsa, kod qatori yoy bo'lib qoladi: avval qatorning o'zi kuzatiladi, keyin kataklar o'qiladi. */
  function kodIzi(J, H, pm) {
    var A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], b = [0, 0, 0], x, y, n = 0;
    for (x = 33; x <= 177; x += 1.2) {
      var u = (x - 105) / 90.5, v = [], mx = 0, i;
      for (y = 6.5; y <= 22.6; y += 0.7) { var p = H(x, y), I = orta(J, p[0], p[1], pm * 0.35); if (I < 0) return null; v.push(I); if (I > mx) mx = I; }
      var s = 0, m = 0; for (i = 0; i < v.length; i++) { var w = 1 - v[i] / mx - 0.32; if (w > 0) { s += w; m += w * (6.5 + 0.7 * i); } }
      if (s < 0.8 || s > 6) continue;
      var dy = m / s - M.KOD.y, q = 1 - u * u, f = [q, q * u, q * u * u]; n++;
      for (i = 0; i < 3; i++) { b[i] += f[i] * dy * s; for (var j = 0; j < 3; j++) A[i][j] += f[i] * f[j] * s; }
    }
    if (n < 12) return null; for (x = 0; x < 3; x++) A[x][x] += 0.02;
    var c = yech(A, b); return c && function (u) { return (1 - u * u) * (c[0] + c[1] * u + c[2] * u * u); };
  }
  /* g'ijim qatorni yoniga ham suradi: qora bo'laklar markazi chapdan va o'ngdan kuzatib boriladi */
  function yonIz(J, H, pm, iz) {
    var K = M.KOD, v = [], x, i, mn = 1, mx = 0, R = [], bosh = -1;
    for (x = 30; x <= 180; x += 0.3) { var y = K.y + iz((x - 105) / 90.5), p = H(x, y), a = H(x, y - 4), b = H(x, y + 4), o = Math.max(orta(J, a[0], a[1], pm * 0.5), orta(J, b[0], b[1], pm * 0.5)), d = 1 - orta(J, p[0], p[1], pm * 0.45) / Math.max(o, 8); v.push(d); if (d < mn) mn = d; if (d > mx) mx = d; }
    if (mx - mn < 0.2) return [];
    var T = (mx + mn) / 2;
    for (i = 0; i <= v.length; i++) { var q = i < v.length && v[i] > T; if (q && bosh < 0) bosh = i; if (!q && bosh >= 0) { var e = (i - bosh) * 0.3, n = Math.max(1, Math.round((e + 0.9) / 3.6)); if (e > 0.8) R.push([30 + (bosh + i - 1) * 0.15 - (n - 1) * 1.8 - K.x0]); bosh = -1; } }
    function izla(L) { var off = 0, o = []; L.forEach(function (r) { var z = r[0] - off, i = Math.round(z / 3.6), e = z - i * 3.6; off += 0.75 * e; o.push([K.x0 + r[0], r[0] - i * 3.6]); }); return o; }
    var c = izla(R), t = izla(R.slice().reverse()).reverse(), ar = c.map(function (a, i) { return a[0] < 105 ? a : t[i]; });
    return [ar, c, t].map(function (L) {
      L = [[24, 0]].concat(L, [[186, 0]]);
      return function (x) { for (var i = 1; i < L.length - 1 && L[i][0] < x; i++); var a = L[i - 1], b = L[i], f = (x - a[0]) / (b[0] - a[0] || 1); return a[1] + (b[1] - a[1]) * Math.max(0, Math.min(1, f)); };
    });
  }
  var YON = [[0, 0], [0.8, 0], [-0.8, 0], [0, 1], [0, -1], [1.5, 0], [-1.5, 0], [0.8, 1], [-0.8, -1], [0.8, -1], [-0.8, 1]];
  function kodOqi(J, H, pm) {
    var K = M.KOD, i, e, best = null, iz = kodIzi(J, H, pm); if (!iz) return null;
    var yo = yonIz(J, H, pm, iz).concat(YON);
    for (e = 0; e < yo.length; e++) {
      var v = [], mn = 9, mx = -9;
      for (i = 0; i < K.soni; i++) {
        var x = K.x0 + K.qadam * i, u = (x - 105) / 90.5, y = K.y + iz(u), xx = x + (typeof yo[e] === 'function' ? yo[e](x) : (1 - u * u) * (yo[e][0] + yo[e][1] * u * 1.6)), p = H(xx, y), a = H(xx, y - 4), b = H(xx, y + 4), r = pm * 0.7;
        var I = orta(J, p[0], p[1], r), o = Math.max(orta(J, a[0], a[1], r * 0.8), orta(J, b[0], b[1], r * 0.8));
        if (I < 0 || o < 12) { v = null; break; }
        var d = 1 - I / o; v.push(d); if (d < mn) mn = d; if (d > mx) mx = d;
      }
      if (!v || mx - mn < 0.22) continue;
      var T = (mx + mn) / 2, c = M.ochKod(v.map(function (d) { return d > T ? 1 : 0; }));
      if (!c) continue;
      var ch = 1; v.forEach(function (d) { ch = Math.min(ch, Math.abs(d - T) / (mx - mn)); });
      if (!best || ch > best.chet) best = { c: c, chet: ch, kontrast: mx - mn, qora: mx, iz: iz };
    }
    return best && best.chet > 0.05 ? best : null;
  }

  /* ---------- egilgan qog'oz: langar belgilari bo'yicha yupqa plastina (TPS) ---------- */
  function U(r2) { return r2 < 1e-9 ? 0 : r2 * Math.log(r2); }
  function plastina(P, D, yum) {
    var n = P.length, A = [], bx = [], by = [], i, j;
    for (i = 0; i < n; i++) { var s = []; for (j = 0; j < n; j++) { var a = (P[i][0] - P[j][0]) / 100, b = (P[i][1] - P[j][1]) / 100; s.push(U(a * a + b * b) + (i === j ? yum : 0)); } s.push(1, P[i][0] / 100, P[i][1] / 100); A.push(s); bx.push(D[i][0]); by.push(D[i][1]); }
    for (i = 0; i < 3; i++) { var z = []; for (j = 0; j < n; j++) z.push(i === 0 ? 1 : P[j][i - 1] / 100); z.push(0, 0, 0); A.push(z); bx.push(0); by.push(0); }
    var wx = yech(A.map(function (r) { return r.slice(); }), bx), wy = yech(A, by); if (!wx || !wy) return null;
    return function (x, y) {
      var dx = wx[n] + wx[n + 1] * x / 100 + wx[n + 2] * y / 100, dy = wy[n] + wy[n + 1] * x / 100 + wy[n + 2] * y / 100;
      for (var i = 0; i < n; i++) { var a = (x - P[i][0]) / 100, b = (y - P[i][1]) / 100, u = U(a * a + b * b); dx += wx[i] * u; dy += wy[i] * u; }
      return [dx, dy];
    };
  }
  function langarTop(J, F, p, R) {   // F: mm -> piksel; atrofdan qora kvadratchani izlaydi, siljishni mm da qaytaradi
    var q = 0.4, y, x, N = Math.round((R + 3.4) / q), n = 2 * N + 1, o = F(p[0], p[1]), ex = F(p[0] + 1, p[1]), ey = F(p[0], p[1] + 1);
    var ax = ex[0] - o[0], ay = ex[1] - o[1], bx = ey[0] - o[0], by = ey[1] - o[1], pm = Math.sqrt(Math.abs(ax * by - ay * bx)), W = n + 1, S = new Float64Array(W * W), r = Math.max(0.5, pm * q * 0.5);
    for (y = 0; y < n; y++) { var s = 0; for (x = 0; x < n; x++) { var u = (x - N) * q, v = (y - N) * q, I = orta(J, o[0] + ax * u + bx * v, o[1] + ay * u + by * v, r); s += I < 0 ? 128 : I; S[(y + 1) * W + x + 1] = S[y * W + x + 1] + s; } }
    function kv(x0, y0, x1, y1) { return (S[y1 * W + x1] - S[y0 * W + x1] - S[y1 * W + x0] + S[y0 * W + x0]) / ((x1 - x0) * (y1 - y0)); }
    var K = Math.round(R / q), best = 0, bxx = 0, byy = 0, B = null;
    for (y = -K; y <= K; y++) for (x = -K; x <= K; x++) {
      var cx = N + x, cy = N + y, ich = kv(cx - 2, cy - 2, cx + 3, cy + 3);   // 2 mm ichki qism
      var t = Math.min(kv(cx - 3, cy - 7, cx + 4, cy - 4), kv(cx - 3, cy + 5, cx + 4, cy + 8), kv(cx - 7, cy - 3, cx - 4, cy + 4), kv(cx + 5, cy - 3, cx + 8, cy + 4));
      if (t < 8) continue;
      var b = 1 - ich / t - 0.012 * Math.hypot(x, y) * q; if (b > best) { best = b; bxx = x; byy = y; B = t; }
    }
    if (best < 0.22) return null;
    var sw = 0, sx = 0, sy = 0;   // og'irlik markazi: piksel ulushidagi aniqlik
    for (y = -5; y <= 5; y++) for (x = -5; x <= 5; x++) { var c0 = N + bxx + x, c1 = N + byy + y, I2 = kv(c0, c1, c0 + 1, c1 + 1), wv = Math.max(0, 0.85 - I2 / B); sw += wv; sx += wv * x; sy += wv * y; }
    if (!sw) return null;
    return { d: [(bxx + sx / sw) * q, (byy + sy / sw) * q], b: best };
  }
  function tekisla(J, H, m, iz) {
    var P0 = M.BURCHAK.slice(), D0 = [[0, 0], [0, 0], [0, 0], [0, 0]];
    [45, 75, 105, 135, 165].forEach(function (x) { P0.push([x, 14.5]); D0.push([0, iz((x - 105) / 90.5)]); });   // kod qatorining egilishi ham ma'lum nuqta
    function tps(L) { return plastina(P0.concat(L.map(function (l) { return l.p; })), D0.concat(L.map(function (l) { return l.d; })), 0.002); }
    function yasa(tp) { return function (x, y) { var d = tp(x, y); return H(x + d[0], y + d[1]); }; }
    function toza(L, chek) {   // qo'shnilariga o'xshamagan langar tashlanadi
      return L.filter(function (a) {
        var q = L.filter(function (b) { return b !== a; }).concat(P0.map(function (p, i) { return { p: p, d: D0[i] }; })).map(function (b) { return { b: b, r: Math.hypot(b.p[0] - a.p[0], b.p[1] - a.p[1]) }; }).sort(function (x, y) { return x.r - y.r; }).slice(0, 5);
        var x = q.map(function (e) { return e.b.d[0]; }).sort(function (u, v) { return u - v; }), y = q.map(function (e) { return e.b.d[1]; }).sort(function (u, v) { return u - v; });
        return Math.hypot(x[2] - a.d[0], y[2] - a.d[1]) < chek;
      });
    }
    /* ma'lum nuqtalardan boshlab, eng yaqin langarga qadam-baqadam o'tiladi */
    var L = [], qol = m.langar.slice(), tp = tps(L); if (!tp) return null;
    while (qol.length) {
      var bi = 0, br = 1e9; qol.forEach(function (p, i) { P0.concat(L.map(function (l) { return l.p; })).forEach(function (q) { var r = Math.hypot(p[0] - q[0], p[1] - q[1]); if (r < br) { br = r; bi = i; } }); });
      var p = qol.splice(bi, 1)[0], d = tp(p[0], p[1]), r = langarTop(J, yasa(tp), p, Math.min(5.2, 2.2 + br * 0.05));
      if (r) { L.push({ p: p, d: [d[0] + r.d[0], d[1] + r.d[1]] }); tp = tps(L) || tp; }
    }
    L = toza(L, 3.2); tp = tps(L) || tp;
    var F = yasa(tp), L2 = [];
    m.langar.forEach(function (p) { var r = langarTop(J, F, p, 2); if (!r) return; var d = tp(p[0], p[1]); L2.push({ p: p, d: [d[0] + r.d[0], d[1] + r.d[1]], q: Math.hypot(r.d[0], r.d[1]) }); });
    L2 = toza(L2, 3); var tp2 = tps(L2); if (tp2) F = yasa(tp2);
    var egi = 0, siljish = 0; L2.forEach(function (l) { egi = Math.max(egi, Math.hypot(l.d[0], l.d[1])); siljish = Math.max(siljish, l.q); });
    return { F: F, topildi: L2.length / m.langar.length, egilish: egi, siljish: siljish };
  }

  /* ---------- doirachalar ---------- */
  var DISK = []; (function () { for (var y = -3; y <= 3; y++) for (var x = -3; x <= 3; x++) if (x * x + y * y <= 10) DISK.push([x / 3.4, y / 3.4]); })();
  function doira(J, F, p, r) {
    var o = F(p[0], p[1]), a = F(p[0] + r, p[1]), b = F(p[0], p[1] + r), ax = a[0] - o[0], ay = a[1] - o[1], bx = b[0] - o[0], by = b[1] - o[1], pr = Math.sqrt(Math.abs(ax * by - ay * bx));
    var s = 0, i, q = Math.max(0.5, pr * 0.13), oq = [], qora = 0, V = [];
    for (i = 0; i < DISK.length; i++) { var u = DISK[i][0] * 0.78, v = DISK[i][1] * 0.78, I = orta(J, o[0] + ax * u + bx * v, o[1] + ay * u + by * v, q); if (I < 0) return null; V.push(I); s += I; }
    [[1.03, 1.03], [-1.03, 1.03], [1.03, -1.03], [-1.03, -1.03]].forEach(function (t) { oq.push(orta(J, o[0] + ax * t[0] + bx * t[1], o[1] + ay * t[0] + by * t[1], Math.max(0.5, pr * 0.14))); });
    oq.sort(function (x, y) { return y - x; }); var W = (oq[0] + oq[1] + oq[2]) / 3; if (W < 10) return null;
    for (i = 0; i < V.length; i++) if (V[i] < W * 0.72) qora++;
    return { d: Math.max(0, 1 - s / DISK.length / W), q: qora / V.length, x: o[0], y: o[1] };
  }
  function kvantil(a, q) { a = a.slice().sort(function (x, y) { return x - y; }); return a.length ? a[Math.min(a.length - 1, Math.floor(q * a.length))] : 0; }

  /* bitta qator (savol yoki raqam xonasi) uchun qaror. holat: aniq, bosh, ikki, shubha */
  function qaror(v, T, lo) {
    var a = 0, b = -1, i; for (i = 1; i < v.length; i++) if (v[i] > v[a]) a = i;
    for (i = 0; i < v.length; i++) if (i !== a && (b < 0 || v[i] > v[b])) b = i;
    if (v[a] < lo) return { j: -1, h: 'bosh' };
    if (v[a] < T) return { j: a, h: 'shubha' };
    if (v[b] >= T) return v[b] < v[a] * 0.55 ? { j: a, h: 'shubha', j2: b } : { j: -1, h: 'ikki', j2: b, j1: a };
    if (v[b] >= Math.max(lo, v[a] * 0.33)) return { j: a, h: 'shubha', j2: b };
    return { j: a, h: 'aniq' };
  }

  function oqi(kul, w, h, o) {
    o = o || {}; var J = jadval(kul, w, h), usul = o.jonli ? [[0.8, 9, 1000]] : [[0.8, 9, 1100], [0.92, 7, 1000], [0.68, 8, 1100], [0.94, 8, 700], [0.86, 12, 800], [0.88, 6, 1500]], topilgan = null, eng = 0, u, i;
    if (o.jonli && o.navbat) usul = [[[0.8, 9, 1000], [0.92, 7, 900], [0.7, 9, 800]][o.navbat % 3]];
    for (u = 0; u < usul.length && !topilgan; u++) {
      var f = Math.max(1, Math.max(w, h) / usul[u][2]), k = f > 1.02 ? kichrayt(J, f) : { k: kul, w: w, h: h }, N = belgilar(k.k, k.w, k.h, usul[u][0], usul[u][1]);
      if (f <= 1.02) f = 1;
      eng = Math.max(eng, Math.min(4, N.A.length));
      var A = N.A.sort(function (a, b) { return b.s - a.s; }).slice(0, 10), nom = [A];
      if (A.length < 9) nom.push(A.concat(N.B.sort(function (a, b) { return b.s - a.s; }).slice(0, 12 - A.length)));
      for (var z = 0; z < nom.length && !topilgan; z++) {
        var T4 = tortlik(nom[z]);
        for (i = 0; i < T4.length && !topilgan; i++) for (var b = 0; b < 4; b++) {
          var q = [0, 1, 2, 3].map(function (j) { var p = T4[i].q[(j + b) % 4]; return { x: p.x * f, y: p.y * f }; }), H = gomo(M.BURCHAK, q); if (!H) continue;
          var e = (Math.hypot(q[1].x - q[0].x, q[1].y - q[0].y) + Math.hypot(q[2].x - q[3].x, q[2].y - q[3].y)) / 362, c = kodOqi(J, H, e);
          if (c) { topilgan = { H: H, q: q, pm: e, kod: c, usul: u }; break; }
        }
      }
    }
    if (!topilgan) return { ok: false, sabab: eng >= 4 ? 'kod' : 'burchak', burchak: eng };
    var m = M.joyla(topilgan.kod.c), tk = tekisla(J, topilgan.H, m, topilgan.kod.iz);
    if (!tk) return { ok: false, sabab: 'kod', burchak: 4 };
    if (tk.topildi < 0.35) return { ok: false, sabab: 'burchak', burchak: 4 };   // yo'l belgilari yo'q: varaq yopilgan yoki soxta burchak topilgan
    var F = tk.F, tashqi = false;
    function olch(ps, r) { return ps.map(function (p) { var d = doira(J, F, p, r); if (!d) { tashqi = true; return { d: 0, q: 0, x: 0, y: 0 }; } return d; }); }
    var S = m.savol.map(function (a) { return olch(a, m.r); }), I = m.id.map(function (a) { return olch(a, m.idr); }), V = m.variant.length ? olch(m.variant, 2.8) : [];
    if (tashqi) return { ok: false, sabab: 'chet', burchak: 4 };
    var c = m.cfg, tag = [], hammasi = [], j;
    for (j = 0; j < c.k; j++) tag.push(kvantil(S.map(function (a) { return a[j].d; }), 0.3));
    var past = kvantil(tag, 0); tag = tag.map(function (t) { return Math.min(t, past + 0.09); });   // hamma bir harfni belgilagan bo'lsa ham buzilmasin
    var v = S.map(function (a) { return a.map(function (d, j) { var x = d.d - tag[j]; hammasi.push(x); return x; }); });
    var pastki = hammasi.slice().sort(function (a, b) { return a - b; }).slice(0, Math.ceil(hammasi.length * 0.6)), md = kvantil(pastki, 0.5);
    var shovqin = 1.48 * kvantil(pastki.map(function (x) { return Math.abs(x - md); }), 0.5);
    var bor = v.map(function (a) { return Math.max.apply(0, a); }).filter(function (x) { return x > 0.16; }), F0 = bor.length > 2 ? kvantil(bor, 0.5) : 0.5;
    var T = Math.min(0.27, Math.max(0.13, 0.42 * F0)), lo = Math.min(T * 0.8, Math.max(0.055, 0.17 * F0, 5 * shovqin));
    var javob = v.map(function (a) { return qaror(a, T, lo); });
    function guruh(G) { var hm = []; G.forEach(function (a) { a.forEach(function (d) { hm.push(d.d); }); }); var t = kvantil(hm, 0.35); return G.map(function (a) { return qaror(a.map(function (d) { return d.d - t; }), T, lo); }); }
    var raqam = I.length ? guruh(I) : [], vr = V.length ? guruh([V])[0] : { j: 0, h: 'aniq' };
    var shub = javob.filter(function (a) { return a.h === 'shubha'; }).length, sabab = [];
    if (topilgan.pm < 2.6) sabab.push('mayda');
    if (tk.topildi < 0.62 || tk.siljish > 0.6) sabab.push('langar');
    if (topilgan.kod.kontrast < 0.33) sabab.push('kontrast');
    if (topilgan.kod.chet < 0.14) sabab.push('xira');
    if (tk.egilish > 9) sabab.push('egik');
    if (shub > Math.max(3, c.n * 0.15)) sabab.push('shubha');
    return {
      ok: true, cfg: c, burchaklar: topilgan.q, javob: javob, raqam: raqam, variant: vr, sabab: sabab, ishonch: sabab.length ? 'past' : 'yaxshi',
      joy: S.map(function (a) { return a.map(function (d) { return [d.x, d.y]; }); }), idJoy: I.map(function (a) { return a.map(function (d) { return [d.x, d.y]; }); }), rad: m.r * topilgan.pm,
      olchov: { pm: topilgan.pm, langar: tk.topildi, egilish: tk.egilish, siljish: tk.siljish, kontrast: topilgan.kod.kontrast, chet: topilgan.kod.chet, T: T, lo: lo, F0: F0, shovqin: shovqin, usul: topilgan.usul }, v: o.batafsil ? v : undefined, F: o.F ? F : undefined
    };
  }
  /* to'g'rilangan varaq rasmi (ko'rib chiqish uchun): s = piksel/mm */
  function tekisRasm(rgba, w, h, F, s) {
    var W = Math.round(210 * s), H = Math.round(297 * s), o = new Uint8ClampedArray(W * H * 4), Q = 12, gx = Math.ceil(W / Q) + 1, gy = Math.ceil(H / Q) + 1, G = [], x, y;
    for (y = 0; y < gy; y++) for (x = 0; x < gx; x++) G.push(F(x * Q / s, y * Q / s));
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      var a = Math.floor(x / Q), b = Math.floor(y / Q), u = x / Q - a, v = y / Q - b, p = G[b * gx + a], q = G[b * gx + a + 1], r = G[(b + 1) * gx + a], t = G[(b + 1) * gx + a + 1];
      var X = Math.round((p[0] * (1 - u) + q[0] * u) * (1 - v) + (r[0] * (1 - u) + t[0] * u) * v), Y = Math.round((p[1] * (1 - u) + q[1] * u) * (1 - v) + (r[1] * (1 - u) + t[1] * u) * v), i = (y * W + x) * 4;
      if (X < 0 || Y < 0 || X >= w || Y >= h) { o[i] = o[i + 1] = o[i + 2] = 40; } else { var k = (Y * w + X) * 4; o[i] = rgba[k]; o[i + 1] = rgba[k + 1]; o[i + 2] = rgba[k + 2]; } o[i + 3] = 255;
    }
    return { d: o, w: W, h: H };
  }
  g.OMR = { kulrang: kulrang, oqi: oqi, tekisRasm: tekisRasm, qaror: qaror };
})(typeof self !== 'undefined' ? self : globalThis);
