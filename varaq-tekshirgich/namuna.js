/* Varaq tekshirgich: sun'iy "suratga olingan varaq" yasovchi. Sahifadagi namuna va aniqlik sinovi shundan foydalanadi. (c) Hakimov B.M. */
(function (g) {
  'use strict';
  function tasodif(u) { return function () { u |= 0; u = u + 0x6D2B79F5 | 0; var t = Math.imul(u ^ u >>> 15, 1 | u); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function gaus(R) { return Math.sqrt(-2 * Math.log(R() + 1e-12)) * Math.cos(6.2832 * R()); }
  function yangi(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

  /* bitta doirachani qo'lda bo'yash */
  function boya(x, p, r, R, o) {
    var s = o.siyoh, a = o.zich, tur = o.tur, i;
    x.save(); x.translate(p[0] + gaus(R) * r * 0.08, p[1] + gaus(R) * r * 0.08); x.rotate(R() * 6.3); x.globalAlpha = a; x.strokeStyle = x.fillStyle = s; x.lineCap = 'round';
    if (tur === 'x') { x.lineWidth = 0.55; x.globalAlpha = Math.min(1, a * 1.2); x.beginPath(); x.moveTo(-r * 0.8, -r * 0.8); x.lineTo(r * 0.8, r * 0.8); x.moveTo(r * 0.8, -r * 0.8); x.lineTo(-r * 0.8, r * 0.8); x.stroke(); }
    else {
      var q = o.qamrov;
      x.beginPath(); for (i = 0; i <= 14; i++) { var f = i / 14 * 6.2832, d = r * q * (0.93 + R() * 0.14); x.lineTo(Math.cos(f) * d, Math.sin(f) * d); } x.fill();
      x.globalAlpha = Math.min(1, a * 0.5); x.lineWidth = 0.35;   // qalam izlari
      for (i = 0; i < 6; i++) { var y = (i / 5 - 0.5) * 1.7 * r * q, e = Math.sqrt(Math.max(0, r * r * q * q - y * y)); x.beginPath(); x.moveTo(-e, y + gaus(R) * 0.12); x.lineTo(e, y + gaus(R) * 0.12); x.stroke(); }
    }
    x.restore();
  }

  /* to'ldirilgan varaq (tekis). o: {cfg, matn, daraja, urug, raqam, variant, javob?} */
  function toldir(o) {
    var R = tasodif(o.urug), M = g.Maket, m = M.joyla(o.cfg), S = 7, cv = yangi(210 * S, 297 * S), x = cv.getContext('2d'), haq = [], H = o.belgi || {};
    M.kanvas(x, M.chiz(m, o.matn || {}), S); x.save(); x.scale(S, S);
    var ruchka = R() < 0.45, siyoh = ruchka ? (R() < 0.75 ? '#1d2f86' : '#17171c') : '#3a3a40', asos = ruchka ? 0.82 + R() * 0.15 : 0.55 + R() * 0.35, qam = 0.8 + R() * 0.2;
    if (H.yengil) { siyoh = '#4a4a50'; asos = 0.3 + R() * 0.16; }
    function bir(p, r, f, t) { boya(x, p, r, R, { siyoh: siyoh, zich: Math.min(1, asos * (f || 1) * (0.92 + R() * 0.16)), qamrov: Math.min(1.02, qam * (0.92 + R() * 0.16)), tur: t }); }
    m.savol.forEach(function (a, q) {
      var j = o.javob ? o.javob[q] : Math.floor(R() * o.cfg.k), z = R(), t = 'oddiy', j2;
      if (o.sof) z = 1;
      if (z < 0.035) t = 'bosh'; else if (z < 0.06) t = 'ikki'; else if (z < 0.075) t = 'ochirilgan'; else if (z < 0.095 && H.xbelgi) t = 'x';
      if (t !== 'bosh') bir(a[j], m.r, 1, t === 'x' ? 'x' : '');
      if (t === 'ikki' || t === 'ochirilgan') { j2 = (j + 1 + Math.floor(R() * (o.cfg.k - 1))) % o.cfg.k; if (t === 'ikki') bir(a[j2], m.r); else boya(x, a[j2], m.r, R, { siyoh: '#55555a', zich: 0.1 + R() * 0.1, qamrov: 0.95 }); }
      haq.push({ t: t, j: t === 'bosh' ? -1 : j, j2: j2 });
    });
    var rq = m.id.map(function (a, i) { var j = o.raqam ? +o.raqam[i] : Math.floor(R() * 10); bir(a[j], m.idr); return j; });
    var vr = o.variant != null ? o.variant : Math.floor(R() * o.cfg.vr); if (m.variant.length) bir(m.variant[vr], 2.8);
    x.restore();
    return { cv: cv, haq: haq, raqam: rq, variant: vr, m: m, S: S };
  }

  /* suratga olish: perspektiva, burilish, egilish, g'ijim, soya, xiralik, shovqin */
  function surat(tl, s) {
    var R = tasodif(s.urug), W = s.w, H = s.h, out = yangi(W, H), ox = out.getContext('2d', { willReadFrequently: true }), im = ox.createImageData(W, H), D = im.data;
    var SW = tl.cv.width, SH = tl.cv.height, src = tl.cv.getContext('2d').getImageData(0, 0, SW, SH).data, i, x, y;
    /* kamera: varaq tekisligi 3D da buriladi */
    var tx = s.engash * (R() * 2 - 1), ty = s.engash * (R() * 2 - 1), tz = s.burish * (R() * 2 - 1) + (s.tontar || 0), cx = Math.cos(tx), sx = Math.sin(tx), cy = Math.cos(ty), sy = Math.sin(ty), cz = Math.cos(tz), sz = Math.sin(tz);
    var r11 = cy * cz, r12 = -cy * sz, r21 = cx * sz + sx * sy * cz, r22 = cx * cz - sx * sy * sz, r31 = sx * sz - cx * sy * cz, r32 = sx * cz + cx * sy * sz, Z = 620, f = 1;
    function pr(X, Y) { var d = r31 * X + r32 * Y + Z; return [(r11 * X + r12 * Y) / d, (r21 * X + r22 * Y) / d]; }
    var bs = [[-105, -148.5], [105, -148.5], [105, 148.5], [-105, 148.5]].map(function (p) { return pr(p[0], p[1]); }), mx = [1e9, -1e9], my = [1e9, -1e9];
    bs.forEach(function (b) { mx[0] = Math.min(mx[0], b[0]); mx[1] = Math.max(mx[1], b[0]); my[0] = Math.min(my[0], b[1]); my[1] = Math.max(my[1], b[1]); });
    f = Math.min(W / (mx[1] - mx[0]), H / (my[1] - my[0])) * s.kadr;
    var px = W / 2 - f * (mx[0] + mx[1]) / 2 + (R() - 0.5) * W * (1 - s.kadr) * 0.8, py = H / 2 - f * (my[0] + my[1]) / 2 + (R() - 0.5) * H * (1 - s.kadr) * 0.8;
    /* teskari gomografiya: [f*r11, f*r12, 0; ...] + siljish */
    var a = f * r11 + px * r31, b = f * r12 + px * r32, c = px * Z, d = f * r21 + py * r31, e = f * r22 + py * r32, ff = py * Z, gg = r31, hh = r32, ii = Z;
    var A = e * ii - ff * hh, Bq = ff * gg - d * ii, C = d * hh - e * gg, Dd = c * hh - b * ii, E = a * ii - c * gg, Fq = b * gg - a * hh, G = b * ff - c * e, Hq = c * d - a * ff, I = a * e - b * d;
    var eg = s.egilish * (R() < 0.5 ? -1 : 1), eg2 = s.egilish * 0.5 * (R() * 2 - 1), to = []; for (i = 0; i < 5; i++) to.push([(0.8 + R() * 2.4) / 60, (0.8 + R() * 2.4) / 60, R() * 6.3, R() * 6.3, s.gijim * (0.3 + R() * 0.5)]);
    var fon = [[62, 44, 32], [24, 25, 30], [176, 160, 138], [96, 102, 110], [205, 203, 198]][Math.floor(R() * 5)], qog = [250 - R() * 10, 248 - R() * 12, 242 - R() * 22], isf = 0.45 + R() * 0.5;
    var gx = (R() * 2 - 1) * s.nur, gy = (R() * 2 - 1) * s.nur, vin = s.nur * 0.4, sb = s.soya ? R() * 6.2832 : 0, sc = Math.cos(sb), ss = Math.sin(sb), so = (R() - 0.35) * 0.5, sk = s.soya * (0.6 + 0.4 * R()), sy2 = 0.012 + R() * 0.09;
    var lr = (W * W + H * H) / 4, yx = (0.2 + R() * 0.6) * W, yy = (0.2 + R() * 0.6) * H, yr = W * (0.08 + R() * 0.12), pq = (s.printer || 0) * 255;
    var narsa = [R() * W, R() * H, 0.05 + R() * 0.08, R() * 3.1];
    for (y = 0, i = 0; y < H; y++) for (x = 0; x < W; x++, i += 4) {
      var lx = x - W / 2, ly = y - H / 2, lk = 1 + (s.linza || 0) * (lx * lx + ly * ly) / lr, xq = W / 2 + lx * lk, yq = H / 2 + ly * lk, q = C * xq + Fq * yq + I, X = (A * xq + Dd * yq + G) / q, Y = (Bq * xq + E * yq + Hq) / q, u = X / 105, v = Y / 148.5, nx = x / W - 0.5, ny = y / H - 0.5, cr, cg, cb, sh = 1;
      var on = u > -1 && u < 1 && v > -1 && v < 1;
      if (on) {
        var dy = eg * (1 - u * u) * (0.6 + 0.4 * v), dx = eg2 * (1 - v * v), der = 0;
        for (var t = 0; t < 5; t++) { var T = to[t], an = X * T[0] + Y * T[1] + T[2]; dx += T[4] * 0.5 * Math.sin(an); dy += T[4] * 0.5 * Math.cos(an + T[3]); der += T[4] * Math.cos(an); }
        sh += der * 0.045 + eg * u * 0.012;
        var fx = (X + 105 + dx) * tl.S - 0.5, fy = (Y + 148.5 + dy) * tl.S - 0.5, X0 = fx | 0, Y0 = fy | 0;
        if (fx < 0 || fy < 0 || X0 >= SW - 1 || Y0 >= SH - 1) { cr = qog[0]; cg = qog[1]; cb = qog[2]; }
        else { var wx = fx - X0, wy = fy - Y0, k = (Y0 * SW + X0) * 4, w0 = (1 - wx) * (1 - wy), w1 = wx * (1 - wy), w2 = (1 - wx) * wy, w3 = wx * wy, L = SW * 4;
          cr = (src[k] * w0 + src[k + 4] * w1 + src[k + L] * w2 + src[k + L + 4] * w3) / 255 * qog[0]; cg = (src[k + 1] * w0 + src[k + 5] * w1 + src[k + L + 1] * w2 + src[k + L + 5] * w3) / 255 * qog[1]; cb = (src[k + 2] * w0 + src[k + 6] * w1 + src[k + L + 2] * w2 + src[k + L + 6] * w3) / 255 * qog[2]; }
      } else {
        var tola = 1 + 0.08 * Math.sin(y * 0.07 + 3 * Math.sin(x * 0.006)); cr = fon[0] * tola; cg = fon[1] * tola; cb = fon[2] * tola;
        var ax = x - narsa[0], ay = y - narsa[1], c1 = Math.cos(narsa[3]), s1 = Math.sin(narsa[3]), bx = ax * c1 + ay * s1, by = -ax * s1 + ay * c1; if (Math.abs(bx) < W * 0.25 && Math.abs(by) < W * narsa[2] * 0.4) { cr = 30; cg = 60; cb = 120; }
      }
      sh *= 1 + gx * nx * 1.6 + gy * ny * 1.6 - vin * (nx * nx + ny * ny) * 2;
      if (sk) { var sd = (nx * sc + ny * ss + so) / sy2; sh *= 1 - sk / (1 + Math.exp(-sd * 4)); }
      sh *= 0.62 + isf * 0.4; if (on && pq) { cr = pq * 0.5 + cr * (1 - pq / 510); cg = pq * 0.5 + cg * (1 - pq / 510); cb = pq * 0.5 + cb * (1 - pq / 510); }
      var ya = s.yaltir ? 255 * s.yaltir * Math.exp(-((x - yx) * (x - yx) + (y - yy) * (y - yy)) / (yr * yr)) : 0; D[i] = cr * sh + ya; D[i + 1] = cg * sh + ya; D[i + 2] = cb * sh + ya; D[i + 3] = 255;
    }
    ox.putImageData(im, 0, 0);
    /* xiralik (fokus va qo'l qaltirashi) */
    if (s.xira > 0.2 || s.qaltir > 0.5) {
      var cp = yangi(W, H), z = cp.getContext('2d', { willReadFrequently: true });
      if (s.xira > 0.2) { z.filter = 'blur(' + s.xira.toFixed(2) + 'px)'; z.drawImage(out, 0, 0); z.filter = 'none'; ox.drawImage(cp, 0, 0); }
      if (s.qaltir > 0.5) { var bur = R() * 3.14, n = Math.max(3, Math.ceil(s.qaltir) + 1); z.drawImage(out, 0, 0); for (i = 1; i < n; i++) { ox.globalAlpha = 1 / (i + 1); var h1 = (i % 2 ? 1 : -1) * Math.ceil(i / 2) / (n - 1) * s.qaltir; ox.drawImage(cp, Math.cos(bur) * h1, Math.sin(bur) * h1); } ox.globalAlpha = 1; }
    }
    if (s.shovqin > 0) { im = ox.getImageData(0, 0, W, H); D = im.data; for (i = 0; i < D.length; i += 4) { var nn = gaus(R) * s.shovqin; D[i] += nn + (R() - 0.5) * s.shovqin; D[i + 1] += nn; D[i + 2] += nn + (R() - 0.5) * s.shovqin; } ox.putImageData(im, 0, 0); }
    return out;
  }
  /* uch qiyinlik darajasi */
  function sharoit(daraja, urug) {
    var R = tasodif(urug ^ 0x5bd1e995), q = { oson: 0.35, orta: 0.7, ogir: 1, juda: 1.45 }[daraja], o = { oson: [[1200, 1600], [1080, 1920]], orta: [[1200, 1600], [1080, 1920], [1500, 2000]], ogir: [[1080, 1920], [1200, 1600], [1080, 1440]], juda: [[1080, 1920], [960, 1280], [1200, 1600]] }[daraja], e = o[Math.floor(R() * o.length)];
    function a(m) { return m * q * (0.35 + 0.65 * R()); }
    return { urug: urug, w: e[0], h: e[1], engash: a(0.5), burish: a(0.32), kadr: 0.97 - a(0.2), egilish: a(4.5), gijim: a(1.5), nur: a(0.5), soya: R() < 0.55 ? a(0.62) : 0, xira: a(2), qaltir: R() < 0.4 ? a(3.4) : 0, shovqin: a(13), linza: a(0.05) * (R() < 0.5 ? -1 : 1), yaltir: R() < 0.35 * q ? a(0.6) : 0, printer: a(0.4), jpeg: 0.92 - a(0.42), tontar: R() < 0.12 ? Math.PI : 0 };
  }
  g.Namuna = { toldir: toldir, surat: surat, sharoit: sharoit, tasodif: tasodif };
})(typeof self !== 'undefined' ? self : globalThis);
