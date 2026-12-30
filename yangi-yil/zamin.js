/* Zamin: dasturxon, ko'rpachalar, uy rejasi yoki hovli. Hamma xonada bir xil chiziladi, uni hech kim surolmaydi. */
window.Zamin = (function () {
  'use strict';
  var Q = 480, B = 300;   // bir bo'lak dasturxon
  var im = function (n, x, y, w, h, g) { return '<image href="' + Zamin.yol + n + '?2" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" preserveAspectRatio="none"' + (g ? ' transform="' + g + '"' : '') + '/>'; };
  /* avtoturargoh: mashina joylari yotiq */
  var turar = function (x, y, w, h) { return im('avtoturargoh.webp', -h / 2, -w / 2, h, w, 'translate(' + (x + w / 2) + ' ' + (y + h / 2) + ') rotate(90)'); };
  var r = function (x, y, w, h, f, q) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '" ' + (q || '') + '/>'; };
  var t = function (x, y, s, m) { return '<text x="' + x + '" y="' + y + '" font-family="Unbounded,Manrope,sans-serif" font-weight="700" font-size="' + s + '" fill="#f7f2e6" fill-opacity=".62">' + m + '</text>'; };
  var tur = ['korpacha-atlas.webp', 'korpacha-adras.webp', 'korpacha-lola.webp'];
  /* gilamlar yonma-yon yoziladi: haqiqiy so'zana va kashta suratlari */
  function gilam(w, h) { var k = Math.max(1, Math.round(w / (h * .72))), g = w / k, s = '', N = ['gilam-kashta.webp', 'sozana-sariq.webp', 'sozana-qizil.webp']; for (var i = 0; i < k; i++) s += r(-w / 2 + i * g + 2, -h / 2 + 8, g - 8, h, '#000', 'fill-opacity=".35"') + im(N[Math.abs(i * 2 - k + 1) % 4 ? 1 + (i % 2) : 0], -w / 2 + i * g + 4, -h / 2, g - 8, h); return s; }
  function dasturxon(n) {
    var w = n * Q, x0 = -w / 2, s = '<rect x="' + (x0 - 14) + '" y="' + (-B / 2 - 14) + '" width="' + (w + 28) + '" height="' + (B + 28) + '" rx="10" fill="#000" fill-opacity=".34"/>', i;
    for (i = 0; i < n; i++) s += im(tur[i % 3], x0 + i * Q + 5, -B / 2 - 186, Q - 10, 172) + im(tur[(i + 1) % 3], x0 + i * Q + 5, B / 2 + 14, Q - 10, 172);
    s += im(tur[2], -B / 2 - 6, -86, B + 12, 172, 'translate(' + (x0 - 100) + ' 0) rotate(-90)') + im(tur[2], -B / 2 - 6, -86, B + 12, 172, 'translate(' + (-x0 + 100) + ' 0) rotate(90)');
    for (i = 0; i < n; i++) s += im('dasturxon-asl.webp', x0 + i * Q - 3, -B / 2, Q + 6, B);
    return s + '<rect x="' + x0 + '" y="' + -B / 2 + '" width="' + w + '" height="' + B + '" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>';
  }
  function xona(x, y, w, h, f, nom, naq) { return r(x, y, w, h, f) + (naq ? r(x, y, w, h, 'url(#' + naq + ')') : '') + t(x + 34, y + 66, 34, nom); }
  function uy(n) {
    var W = Math.max(n * Q + 760, 2700), x = -W / 2, y = -780, H = 1560, o = 1000, D = 'stroke="#e9e2cf" stroke-width="22" stroke-linejoin="round" fill="none"';
    var k1 = Math.round(W * .36), k2 = Math.round(W * .64), s = '';
    s += xona(x, y, W, H, '#5b4030', 'Mehmonxona', 'pol') + gilam(W - 180, 1280);
    s += xona(x, y - o, k1, o, '#3d4a4f', 'Oshxona', 'kafel') + xona(x + k1, y - o, k2 - k1, o, '#4a3a2e', 'Dahliz', 'pol') + xona(x + k2, y - o, W - k2, o, '#2f4550', 'Hammom', 'kafel');
    s += xona(x, y + H, k1, o, '#3b2f55', 'Yotoqxona', 'pol') + xona(x + k1, y + H, k2 - k1, o, '#26335c', 'O\'yin xonasi', 'pol') + xona(x + k2, y + H, W - k2, o, '#33503f', 'Bolalar xonasi', 'pol');
    s += r(x + W, y, 520, H, '#26304f') + t(x + W + 34, y + 66, 34, 'Balkon');
    // oshxona jihozi
    s += r(x + 30, y - o + 100, 150, o - 140, '#c9b79a', 'rx="8"') + r(x + 46, y - o + 150, 118, 190, '#20232c', 'rx="10"') + [0, 1, 2, 3].map(function (i) { return '<circle cx="' + (x + 78 + (i % 2) * 54) + '" cy="' + (y - o + 198 + (i >> 1) * 92) + '" r="22" fill="none" stroke="#ff7a3a" stroke-width="6"/>'; }).join('') + r(x + 50, y - o + 430, 110, 150, '#e8edf3', 'rx="16"') + r(x + 64, y - o + 446, 82, 118, '#aeb8c6', 'rx="12"');
    // eshiklar: devordagi ochiq joylar
    var dev = 'M' + x + ' ' + (y - o) + 'H' + (x + W) + 'V' + y + 'M' + x + ' ' + (y - o) + 'V' + (y + H + o) + 'H' + (x + W) + 'V' + (y + H) + 'M' + x + ' ' + y + 'H' + (x + k1 - 260) + 'M' + (x + k1 - 90) + ' ' + y + 'H' + (x + (k1 + k2) / 2 - 130) + 'M' + (x + (k1 + k2) / 2 + 130) + ' ' + y + 'H' + (x + W)
      + 'M' + (x + k1) + ' ' + (y - o) + 'V' + y + 'M' + (x + k2) + ' ' + (y - o) + 'V' + (y - 300) + 'M' + (x + k2) + ' ' + (y - 120) + 'V' + y
      + 'M' + x + ' ' + (y + H) + 'H' + (x + k1 - 300) + 'M' + (x + k1 - 120) + ' ' + (y + H) + 'H' + (x + (k1 + k2) / 2 - 90) + 'M' + (x + (k1 + k2) / 2 + 90) + ' ' + (y + H) + 'H' + (x + k2 + 120) + 'M' + (x + k2 + 300) + ' ' + (y + H) + 'H' + (x + W) + 'M' + (x + k1) + ' ' + (y + H) + 'v' + o + 'M' + (x + k2) + ' ' + (y + H) + 'v' + o
      + 'M' + (x + W) + ' ' + y + 'V' + (y + 560) + 'M' + (x + W) + ' ' + (y + H - 560) + 'V' + (y + H);
    return s + '<path d="' + dev + '" ' + D + '/><path d="M' + (x + W) + ' ' + y + 'h520v' + H + 'h-520" ' + D.replace('22', '10') + ' stroke-dasharray="60 14"/>';
  }
  /* Devor bilan o'ralgan hovli: dasturxon ko'chada emas, uyning o'zida turadi. Faqat orqa ko'rinish:
     hech narsa saqlanmaydi, mehmonlar qo'ygan narsalar joyidan qo'zg'almaydi, bezak esa ular turgan joyga qo'yilmaydi. */
  var AY = 820, AB = 1050, DV = 74;
  function ayvon(n, bosh) {
    var W = n * Q / 2, X = W + AY, Y = AB, sx = -W - 420, sw = 2 * W + 840, i, s = '', qo = function (nm, x, y, w, h, g) { if (bosh && !bosh(x, y, w, h)) return; s += im(nm, x, y, w, h, g); };
    s += r(-X + 10, -Y + 22, 2 * X, 2 * Y, '#000', 'fill-opacity=".45" rx="22"') + r(-X, -Y, 2 * X, 2 * Y, 'url(#gisht)') + r(-X, -Y, 2 * X, 2 * Y, '#0b1034', 'fill-opacity=".34"');
    // qor uyumlari devor tagida
    s += '<g fill="url(#qor)" opacity=".94"><path d="M' + -X + ' ' + -Y + 'H' + X + 'v250q-120 70 -330 20t-420 10t-' + (X * .5) + ' -40t-' + (X * .4) + ' 30T' + -X + ' ' + (-Y + 300) + 'z"/><path d="M' + -X + ' ' + Y + 'H' + X + 'v-250q-200 -60 -420 -10T' + (260) + ' ' + (Y - 170) + 'v170zM' + -X + ' ' + Y + 'v-280q190 -50 380 0T' + -260 + ' ' + (Y - 180) + 'v180z"/></g>';
    // supa soyasi, iliq yorug'lik
    s += '<ellipse cx="0" cy="0" rx="' + (W + 820) + '" ry="900" fill="url(#iliq)"/>' + r(sx + 12, -540, sw, 1130, '#000', 'fill-opacity=".5" rx="26"');
    // devor va cherepitsa
    var d = function (x, y, w, h, b) { return r(x, y, w, h, b ? 'url(#tom2)' : 'url(#tom)') + (b ? r(x + w / 2 - 5, y, 10, h, '#3b1a10') : r(x, y + h / 2 - 5, w, 10, '#3b1a10')); };
    s += d(-X - DV, -Y - DV, 2 * X + 2 * DV, DV) + d(-X - DV, Y, X + DV - 190, DV) + d(190, Y, X + DV - 190, DV) + d(-X - DV, -Y, DV, 2 * Y, 1) + d(X, -Y, DV, 2 * Y, 1);
    s += r(-X, -Y, 2 * X, 26, '#000', 'fill-opacity=".38"') + r(-X, -Y, 22, 2 * Y, '#000', 'fill-opacity=".34"');
    // darvoza yo'lagi
    s += r(-190, Y - 6, 26, DV + 12, '#5a3720', 'rx="5"') + r(164, Y - 6, 26, DV + 12, '#5a3720', 'rx="5"');
    qo('foto/gilam-eski.webp', -105, 640, 210, 340);
    // daraxt va butalar: tepadan olingan haqiqiy suratlar
    [[-X + 60, -Y + 60, 380, 0], [X - 440, -Y + 60, 380, 1], [-X + 70, Y - 420, 340, 1], [X - 420, Y - 430, 350, 0], [-X + 430, -Y + 40, 210, 1], [X - 660, -Y + 40, 210, 1], [-X + 30, -150, 250, 1], [X - 280, -130, 250, 1]].forEach(function (p) { if (bosh && !bosh(p[0], p[1], p[2], p[2])) return; s += '<circle cx="' + (p[0] + p[2] / 2 + 16) + '" cy="' + (p[1] + p[2] / 2 + 22) + '" r="' + p[2] * .47 + '" fill="#000" fill-opacity=".36"/>' + im(p[3] ? 'buta.webp' : 'daraxt-yashil.webp', p[0], p[1], p[2], p[2]) + '<circle cx="' + (p[0] + p[2] * .46) + '" cy="' + (p[1] + p[2] * .42) + '" r="' + p[2] * .3 + '" fill="url(#qdog)"/>'; });
    var ar = function (x) { if (bosh && !bosh(x, -Y + 70, 360, 360)) return; s += '<circle cx="' + (x + 196) + '" cy="' + (-Y + 274) + '" r="172" fill="#000" fill-opacity=".4"/>' + im('archa-tepadan.webp', x, -Y + 70, 360, 360); };
    ar(-W * .5 - 180); ar(W * .5 - 180); qo('sovga-atlas.webp', -W * .5 + 190, -Y + 330, 104, 65, 'rotate(12 ' + (-W * .5 + 242) + ' ' + (-Y + 362) + ')'); qo('sovga-sozana.webp', -W * .5 + 176, -Y + 236, 64, 77); qo('sovga-adras.webp', W * .5 - 262, -Y + 330, 76, 76, 'rotate(-14 ' + (W * .5 - 224) + ' ' + (-Y + 368) + ')'); qo('sovga-buxoro.webp', W * .5 + 186, -Y + 340, 92, 77);
    qo('oq-kreslo.webp', -X + 430, Y - 330, 170, 214); qo('oq-kreslo.webp', X - 600, Y - 330, 170, 214, 'translate(' + (2 * X - 1030) + ' 0) scale(-1 1)');
    [['rezina-shippak', -260, 584, 62, 54], ['rezina-shippak', 190, 584, 62, 54]].forEach(function (p) { qo('foto/' + p[0] + '.webp', p[1], p[2], p[3], p[4]); });
    qo('mato-shippak.webp', -350, 584, 56, 63); qo('mato-shippak.webp', 280, 584, 56, 63);
    qo('foto/mushuk-uxlagan.webp', W + 280, 400, 100, 92);
    // chiroq iplari: devordan devorga
    var rang = ['#ffd27a', '#ff8d5c', '#ffe7ae', '#ff6f91', '#9fe0ff'], ip = function (a, b, os, k) { var o = '<path d="M' + a[0] + ' ' + a[1] + 'Q' + (a[0] + b[0]) / 2 + ' ' + ((a[1] + b[1]) / 2 + os) + ' ' + b[0] + ' ' + b[1] + '" fill="none" stroke="#120d1c" stroke-opacity=".8" stroke-width="4"/>', j, z, x, y, m = k + n; for (j = 1; j < m; j++) { z = j / m; x = (1 - z) * (1 - z) * a[0] + 2 * z * (1 - z) * (a[0] + b[0]) / 2 + z * z * b[0]; y = (1 - z) * (1 - z) * a[1] + 2 * z * (1 - z) * ((a[1] + b[1]) / 2 + os) + z * z * b[1]; var c = rang[j % 5]; o += '<circle cx="' + x + '" cy="' + (y + 6) + '" r="46" fill="' + c + '" fill-opacity=".13"/><circle cx="' + x + '" cy="' + (y + 6) + '" r="24" fill="' + c + '" fill-opacity=".26"/><circle cx="' + x + '" cy="' + (y + 6) + '" r="9.500" fill="#fff6dd"/>'; } return o; };
    s += ip([-X, -Y + 470], [0, -Y], 60, 9) + ip([0, -Y], [X, -Y + 470], 60, 9) + ip([-X, Y - 470], [-190, Y], 40, 7) + ip([190, Y], [X, Y - 470], 40, 7) + ip([-X, -Y + 470], [-X, Y - 470], 0, 7) + ip([X, -Y + 470], [X, Y - 470], 0, 7);
    return s;
  }
  function ochiq(n, bosh) { var c = chegara('ochiq', n); return ayvon(n, bosh) + r(c[0], c[1], c[2], c[3], '#2a1d15', 'rx="26"') + r(c[0], c[1], c[2], c[3], 'url(#pol)', 'rx="26"') + gilam(n * Q + 500, 900); }
  /* Mahalla: hovli atrofidagi keng joy. Eski hovli, avtoturargoh va maydonlar o'z joyida qoladi (ustida mehmonlarning narsalari bor),
     yangi joylar ulardan tashqarida ochiladi va dasturxon uzaysa, chetga suriladi. */
  function joylar(n) {
    var e = Math.max(0, (n - 4) * Q / 2);
    return [['Katta stadion', -10700 - e, -700, 5000, 3420], ['Katta avtoturargoh', -10700 - e, 3500, 5000, 3110], ['Mehmon supalari', -4300, 3500, 8700, 2500], ['Archazor', -4300, 6350, 8700, 1900], ['Muz maydoni', 5300 + e, 3500, 5200, 3380], ['Suv bog\'i', 6900 + e, -900, 3700, 3900], ['Uylar', -10700 - e, -5600, 21400 + 2 * e, 3000], ['Gulxon', gulxon(n)[0] - 1300, gulxon(n)[1] - 1300, 2600, 2600], ['Kompyuter zali', -10700 - e, 7250, 5000, 4550], ['Shinam zal', 5300 + e, 7250, 5000, 4550]];
  }
  /* gulxon: kichik basseyn bilan suv bog'i orasida; kompyuter stollari; mehmon supalari (to'rttadan keyin yangi qator ochiladi) */
  function gulxon(n) { return [n * Q / 2 + 4045, 260]; }
  function stollar(n) { var J = joylar(n), l = []; [8, 9].forEach(function (z) { for (var i = 0; i < 25; i++) l.push([J[z][1] + 180 + (i % 5) * 970, J[z][2] + 110 + (i / 5 | 0) * 885]); }); return l; }
  function supaQ(i) { return [-4300 + (i % 4) * 2200, i < 4 ? 3500 : 8700 + ((i >> 2) - 1) * 2750, 2100, 2500]; }
  /* uylar va archazor o'rinlari: chizish va egallash (maydon.js) uchun bitta manba */
  function uylar(n) { var J = joylar(n), c = atrof('hovli', n, 1), x1 = c[0] + c[2], kx = J[0][1] + 5230, l = [], i, j; for (i = J[6][1] + 100, j = 0; i < x1 - 1500; i += 2150, j++) { if (i < kx + 380 && i + 1700 > kx - 80) i = kx + 420; var w = 1500 + (j % 3) * 110, h = 1050 + (j * 7 % 4) * 70; if (i + w > x1 - 200) break; l.push([i, -4300 + (j % 2) * 260, w, h]); } return l; }
  function archalar(n) { var q = joylar(n)[3], l = [], i; for (i = 0; i < 26; i++) l.push([q[1] + (i % 13) * 670 + ((i * 37) % 5) * 26, q[2] + (i / 13 | 0) * 900 + ((i * 53) % 7) * 46, 430 + (i * 29 % 4) * 45, i % 4 === 1 ? 1 : i % 4 === 3 ? 2 : 0]); return l; }
  function mahalla(n, bosh) {
    var J = joylar(n), c = atrof('hovli', n, 1), x0 = c[0], x1 = c[0] + c[2], s = '', i, j, kx = J[0][1] + 5000 + 230;
    var yoz = function (q) { return '<text x="' + (q[1] + 10) + '" y="' + (q[2] - 60) + '" font-family="Unbounded,Manrope,sans-serif" font-weight="800" font-size="170" letter-spacing="-4" fill="#26304f" fill-opacity=".8">' + q[0] + '</text>'; };
    var soya = function (x, y, w, h, q) { return r(x + 26, y + 34, w, h, '#26304f', 'fill-opacity=".3" rx="' + (q || 20) + '"'); };
    var dar = function (x, y, d, k) { if (bosh && !bosh(x, y, d, d)) return ''; return '<circle cx="' + (x + d / 2 + 20) + '" cy="' + (y + d / 2 + 28) + '" r="' + d * .46 + '" fill="#26304f" fill-opacity=".3"/>' + im(['archa-tepadan.webp', 'daraxt-yashil.webp', 'buta.webp'][k], x, y, d, d) + (k ? '<circle cx="' + (x + d * .45) + '" cy="' + (y + d * .42) + '" r="' + d * .32 + '" fill="url(#qdog)"/>' : ''); };
    s += r(x0, c[1], c[2], c[3], '#dfeaf6', 'rx="300"') + r(x0, c[1], c[2], c[3], 'url(#qor)', 'rx="300"');
    // ko'chalar: biri hovli tepasidan, biri chapdan
    s += r(x0, -1500, c[2], 300, 'url(#yolq)') + '<g transform="translate(' + kx + ' 0) rotate(90)">' + r(c[1], -300, c[3], 300, 'url(#yolt)') + '</g>' + r(kx, -1500, 300, 300, '#5b5d63');
    // uylar: tomi, qori va mo'risi bilan
    uylar(n).forEach(function (u, j) { var i = u[0], y = u[1], w = u[2], h = u[3];
      s += soya(i, y, w, h, 10) + r(i, y, w, h, 'url(#tom)') + r(i, y, w, h / 2, '#fff', 'fill-opacity=".16"') + r(i, y + h / 2 - 9, w, 18, '#3b1a10') + '<path d="M' + i + ' ' + y + 'h' + w + 'v' + h * .2 + 'q' + -w * .2 + ' 70 ' + -w * .45 + ' 10t' + -w * .55 + ' 30z" fill="#eef4fb" fill-opacity=".93"/>' + r(i + w * .7, y + h * .6, 110, 110, '#7a3b28', 'stroke="#2b120b" stroke-width="12"') + r(i + w * .7 + 28, y + h * .6 + 28, 54, 54, '#140b0a')
        + r(i + w / 2 - 80, y + h, 160, -1500 - y - h, 'url(#gisht)') + dar(i - 60, y + h + 180, 420, j % 3) + dar(i + w - 420, y + h + 230, 360, (j + 1) % 3); });
    for (i = x0 + 300, j = 0; i < x1 - 700; i += 640, j++) if (Math.abs(i + 200 - kx) > 480) s += dar(i, c[1] + 200 + (j * 5 % 3) * 120, 400 + (j % 3) * 60, (j * 2) % 3);
    // katta stadion, avtoturargoh
    var q = J[0]; s += yoz(q) + soya(q[1], q[2], q[3], q[4]) + im('futbol-maydon.webp', q[1], q[2], q[3], q[4]);
    q = J[1]; s += yoz(q); [0, 1].forEach(function (p) { s += turar(q[1] + p * 2520, q[2], 2480, 3110); });
    // mehmon supalari: har birida o'z gilami, ustiga kim xohlasa dasturxon yozadi
    q = J[2]; s += yoz(q); Zamin.supa.forEach(function (i) { var z = supaQ(i), X = z[0]; q = [0, 0, z[1], 0, z[3]]; s += soya(X, q[2], 2100, q[4], 26) + r(X, q[2], 2100, q[4], '#7a5233', 'rx="26"') + r(X, q[2], 2100, q[4], 'url(#pol)', 'rx="26"') + '<g transform="translate(' + (X + 1050) + ' ' + (q[2] + 1250) + ')">' + r(-900, -1080, 1800, 2160, '#000', 'fill-opacity=".3" rx="8"') + [0, 1, 2, 3].map(function (k) { return im(['sozana-qizil.webp', 'gilam-kashta.webp', 'sozana-sariq.webp'][(k + i + (k >> 1)) % 3], -900 + (k % 2) * 900, -1080 + (k >> 1) * 1080, 895, 1075); }).join('') + im('dasturxon-asl.webp', -480, -150, 960, 300, 'rotate(90)') + [0, 1].map(function (k) { return im(tur[(i + k) % 3], -480, -86, 960, 172, 'translate(' + (k ? 250 : -250) + ' 0) rotate(' + (k ? 90 : -90) + ')'); }).join('') + '</g>'; });
    s += davra(n, dar) + zal(J[8], 0, dar) + zal(J[9], 1, dar);
    // archazor
    q = J[3]; s += yoz(q); archalar(n).forEach(function (a) { s += dar(a[0], a[1], a[2], a[3]); });
    // muz maydoni
    q = J[4]; s += yoz(q) + soya(q[1], q[2], q[3], q[4], 700) + im('muz.webp', q[1], q[2], q[3], q[4]);
    // suv bog'i
    q = J[5]; s += yoz(q) + soya(q[1], q[2], q[3], q[4]) + r(q[1], q[2], q[3], q[4], 'url(#deka)', 'rx="20"') + im('hovuz-toshli.webp', q[1] + 200, q[2] + 200, 3300, 1900) + im('hovuz-kichik.webp', q[1] + 200, q[2] + 2350, 1950, 1290) + im('hovuz-vannali.webp', q[1] + 2650, q[2] + 2250, 700, 1470);
    return s;
  }
  /* gulxon maydoni: tosh yo'lak, xoda o'rindiqlar, ko'rpachalar */
  function davra(n, dar) {
    var g = gulxon(n), s = '<g transform="translate(' + g[0] + ' ' + g[1] + ')">', i, a; s += '<circle r="1290" cx="22" cy="30" fill="#26304f" fill-opacity=".26"/><circle r="1290" fill="url(#gisht)"/><circle r="1290" fill="#1b1430" fill-opacity=".42"/><circle r="1290" fill="none" stroke="#eef4fb" stroke-width="54" stroke-opacity=".9"/><circle r="1150" fill="url(#iliq)"/><circle r="1150" fill="url(#iliq)"/><circle r="330" fill="#5d5148"/><circle r="330" fill="none" stroke="#3b332d" stroke-width="10"/>';
    for (i = 0; i < 18; i++) s += '<g transform="rotate(' + i * 20 + ') translate(0 -262)"><ellipse rx="47" ry="38" cx="5" cy="7" fill="#000" fill-opacity=".4"/><ellipse rx="46" ry="37" fill="' + ['#8b8781', '#9d9890', '#77736e'][i % 3] + '"/><ellipse rx="27" ry="15" cx="-8" cy="-11" fill="#fff" fill-opacity=".2"/></g>';
    s += '<circle r="218" fill="#1c1310"/><circle r="205" fill="#5a1f0d"/>'; for (i = 0; i < 30; i++) { a = i * 2.4; s += '<circle cx="' + (Math.cos(a) * 32 * Math.sqrt(i)).toFixed(0) + '" cy="' + (Math.sin(a) * 32 * Math.sqrt(i)).toFixed(0) + '" r="' + (15 + i * 7 % 13) + '" fill="' + ['#ff6a1f', '#2a1712', '#c93a12', '#3a221a'][i % 4] + '"/>'; }
    for (i = 0; i < 6; i++) s += '<g transform="rotate(' + i * 60 + ')">' + r(-24, -196, 48, 168, '#5f3a22', 'rx="14"') + r(-13, -190, 9, 154, '#8a5a36', 'rx="4"') + '<ellipse cx="0" cy="-194" rx="24" ry="12" fill="#c99a68"/><ellipse cx="0" cy="-194" rx="13" ry="6" fill="#8a5a36"/></g>';
    for (i = 0; i < 10; i++) s += '<g transform="rotate(' + (i * 36 + 18) + ') translate(0 -560)">' + r(-108, -82, 226, 178, '#000', 'fill-opacity=".34" rx="26"') + im(tur[i % 3], -115, -88, 230, 176) + '</g>';
    for (i = 0; i < 8; i++) s += '<g transform="rotate(' + (i * 45) + ') translate(0 -940)">' + r(-262, -52, 540, 128, '#000', 'fill-opacity=".36" rx="58"') + r(-270, -62, 540, 124, '#6b4327', 'rx="56"') + r(-240, -46, 480, 16, '#93623c', 'rx="8"') + r(-200, -12, 380, 10, '#51311c', 'rx="5"') + r(-226, 18, 420, 12, '#51311c', 'rx="6"') + '<ellipse cx="-258" cy="0" rx="21" ry="57" fill="#d0a271"/><ellipse cx="-258" cy="0" rx="12" ry="34" fill="none" stroke="#8a5a36" stroke-width="6"/><ellipse cx="258" cy="0" rx="21" ry="57" fill="#d0a271"/><ellipse cx="258" cy="0" rx="12" ry="34" fill="none" stroke="#8a5a36" stroke-width="6"/>' + r(-120, -56, 240, 112, ['#b3364a', '#2f6f9e', '#c98a2b', '#3c8a5a'][i % 4], 'rx="14"') + [-84, -42, 0, 42, 84].map(function (x) { return r(x - 5, -56, 10, 112, '#fff', 'fill-opacity=".28"'); }).join('') + '</g>';
    s += '</g>'; [[-1500, -1180, 380, 1], [1080, -1190, 400, 0], [-1470, 930, 360, 2], [1110, 960, 420, 0], [-1690, 1300, 400, 0], [1500, 1420, 380, 1], [-300, 1390, 420, 0], [420, 1450, 360, 2]].forEach(function (p) { s += dar(g[0] + p[0], g[1] + p[1], p[2], p[3]); });
    return s + '<text x="' + g[0] + '" y="' + (g[1] + 1210) + '" text-anchor="middle" font-family="Unbounded,Manrope,sans-serif" font-weight="800" font-size="104" letter-spacing="-2" fill="#ffe3a1" fill-opacity=".9">Gulxon</text>';
  }
  /* kompyuter zali: 0 qorong'i va neon chiziqli, 1 iliq yog'och polli */
  function zal(q, t, dar) {
    var x = q[1], y = q[2], w = q[3], h = q[4], i, s = '<text x="' + (x + 10) + '" y="' + (y - 60) + '" font-family="Unbounded,Manrope,sans-serif" font-weight="800" font-size="170" letter-spacing="-4" fill="#26304f" fill-opacity=".8">' + q[0] + '</text>' + r(x + 26, y + 36, w, h, '#26304f', 'fill-opacity=".34" rx="60"') + r(x, y, w, h, t ? '#8a5e3f' : '#151a30', 'rx="60"');
    s += t ? r(x, y, w, h, 'url(#pol)', 'rx="60"') + r(x, y, w, h, '#ffb5c9', 'fill-opacity=".16" rx="60"') : r(x, y, w, h, 'url(#neon)', 'rx="60"');
    for (i = 0; i < 5; i++) s += t ? r(x + 90, y + 80 + i * 885, w - 180, 750, ['#f3d3dc', '#e6dcc8', '#dbe3f0', '#f3d3dc', '#e6dcc8'][i], 'fill-opacity=".5" rx="70"') + r(x + 112, y + 102 + i * 885, w - 224, 706, 'none', 'rx="56" stroke="#fff" stroke-opacity=".6" stroke-width="8" stroke-dasharray="34 22"') : r(x + 90, y + 806 + i * 885, w - 180, 10, ['#ff4d6d', '#8f6bff', '#3fd2ff', '#5be584', '#ff9f43'][i], 'fill-opacity=".9" rx="5"') + r(x + 90, y + 790 + i * 885, w - 180, 42, ['#ff4d6d', '#8f6bff', '#3fd2ff', '#5be584', '#ff9f43'][i], 'fill-opacity=".2" rx="21"');
    s += r(x, y, w, h, 'none', 'rx="60" stroke="' + (t ? '#f1dfc4' : '#6f7bff') + '" stroke-width="26"') + (t ? '' : r(x + 24, y + 24, w - 48, h - 48, 'none', 'rx="44" stroke="#3fd2ff" stroke-opacity=".5" stroke-width="6"'));
    for (i = 0; i < 25; i++) { var a = x + 180 + (i % 5) * 970, b = y + 110 + (i / 5 | 0) * 885; s += r(a + 12, b + 18, 760, 400, '#000', 'fill-opacity=".34" rx="16"') + r(a, b, 760, 400, t ? '#d9b88c' : '#2b3150', 'rx="14"') + r(a, b, 760, 12, '#fff', 'fill-opacity=".18" rx="6"') + '<circle cx="' + (a + 380) + '" cy="' + (b + 490) + '" r="74" fill="' + (t ? '#f0c3cf' : '#3a4270') + '"/><circle cx="' + (a + 380) + '" cy="' + (b + 490) + '" r="46" fill="#fff" fill-opacity=".12"/>'; }
    for (i = 0; i < 8; i++) s += dar(x + 60 + i * 610, y + h + 90 + (i * 3 % 4) * 30, 340 + (i % 3) * 40, i % 3);
    return s;
  }
  function hovli(n, bosh, keng) {
    var W = n * Q, L = -W / 2 - 900, R = W / 2 + 700, LP = L, s = keng ? mahalla(n, bosh) : r(L - 2300, -2500, R - L + 4100, 5600, '#dfeaf6', 'rx="160"') + r(L - 2300, -2500, R - L + 4100, 5600, 'url(#qor)', 'rx="160"');
    s += turar(LP - 2000, -1000, 1800, 2320) + (keng ? '' : im('yol.webp', L - 2300, -1500, R - L + 4100, 300));
    s += im('hovuz-bog.webp', R + 250, -760, 1150, 940) + im('muz.webp', R + 200, 420, 1250, 812);
    s += im('futbol-maydon.webp', -2050, 1250, 1950, 1256) + im('basketbol-maydon.webp', 200, 1300, 1750, 972);
    [[-1500, -2100], [-900, -2200], [-200, -2080], [500, -2230], [1200, -2100], [1800, -2200], [-2300, 2200], [2250, 1500], [2300, 2300], [L - 700, 1500], [R + 460, -1180]].forEach(function (p, i) { s += im(['daraxt-yashil.webp', 'buta.webp', 'daraxt-yashil.webp'][i % 3], p[0], p[1], 330, 330) + '<circle cx="' + (p[0] + 150) + '" cy="' + (p[1] + 140) + '" r="105" fill="url(#qdog)"/>'; });
    s += ayvon(n, bosh) + r(-W / 2 - 420, -560, W + 840, 1120, '#7a5233', 'rx="26"') + r(-W / 2 - 420, -560, W + 840, 1120, 'url(#pol)', 'rx="26"') + gilam(W + 660, 960);
    return s + '<g style="mix-blend-mode:multiply">' + t(L - 1960, -1050, 60, '').replace('#f7f2e6', '#26304f') + '</g>';
  }
  var DEF = '<defs><pattern id="neon" width="240" height="240" patternUnits="userSpaceOnUse"><path d="M0 0H240M0 0V240" stroke="#6f7bff" stroke-opacity=".22" stroke-width="5"/></pattern><pattern id="yolq" width="570" height="300" y="-1500" patternUnits="userSpaceOnUse"><image href="../rasm/yol.webp" width="571" height="300" preserveAspectRatio="none"/></pattern><pattern id="yolt" width="570" height="300" patternUnits="userSpaceOnUse"><image href="../rasm/yol.webp" width="571" height="300" preserveAspectRatio="none"/></pattern><pattern id="deka" width="900" height="595" patternUnits="userSpaceOnUse"><image href="../rasm/deka.webp" width="902" height="597" preserveAspectRatio="none"/></pattern><pattern id="gisht" width="420" height="420" patternUnits="userSpaceOnUse"><image href="../rasm/gisht-yolak.webp" width="421" height="421"/></pattern><pattern id="tom" width="300" height="300" patternUnits="userSpaceOnUse"><image href="../rasm/tom-cherepitsa.webp" width="301" height="301"/></pattern><pattern id="tom2" width="300" height="300" patternUnits="userSpaceOnUse" patternTransform="rotate(90)"><image href="../rasm/tom-cherepitsa.webp" width="301" height="301"/></pattern><radialGradient id="iliq"><stop offset="0" stop-color="#ffb35c" stop-opacity=".5"/><stop offset=".7" stop-color="#ff9d4a" stop-opacity=".2"/><stop offset="1" stop-color="#ff9d4a" stop-opacity="0"/></radialGradient><pattern id="pol" width="520" height="520" patternUnits="userSpaceOnUse"><image href="' + '../rasm/pol.webp' + '" width="521" height="521" opacity=".82"/></pattern><pattern id="kafel" width="90" height="90" patternUnits="userSpaceOnUse"><path d="M0 0H90V90" stroke="#fff" stroke-opacity=".13" stroke-width="3" fill="none"/></pattern><radialGradient id="qdog"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".55" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><pattern id="qor" width="1300" height="1300" patternUnits="userSpaceOnUse"><image href="../rasm/qor-yer.webp" width="1302" height="1302"/></pattern></defs>';
  function chegara(fon, n) { var W = n * Q; if (fon === 'uy') { var w = Math.max(W + 760, 2700); return [-w / 2 - 40, -1820, w + 620, 4200 - 560]; } if (fon === 'hovli') return [-W / 2 - 3200, -2500, W + 5700, 5600]; return [-W / 2 - 420, -560, W + 840, 1120]; }
  function atrof(fon, n, keng) { if (keng && fon === 'hovli') { var e = Math.max(0, (n - 4) * Q / 2); var u = supaQ(Math.max.apply(0, Zamin.supa)); return [-11200 - e, -6500, 22300 + 2 * e, 6500 + Math.max(12350, u[1] + 2900)]; } if (fon === 'uy' || fon === 'hovli') return chegara(fon, n); var X = n * Q / 2 + AY + DV + 20; return [-X, -AB - DV - 20, 2 * X, 2 * (AB + DV + 20) + 10]; }
  return {
    /* "Joylar" ro'yxati: nomi va ko'rinadigan maydoni */
    joylar: function (fon, n) { if (fon !== 'hovli') return []; var c = atrof('hovli', n, 1); return [['Hovlimiz', -n * Q / 2 - 900, -1130, n * Q + 1800, 2270], ['Butun mahalla'].concat(c)].concat(joylar(n)); },
    uylar: uylar, archalar: archalar, gulxon: gulxon, stollar: stollar, supaQ: supaQ, supa: [0], yol: '../rasm/', Q: Q, B: B, chegara: chegara,
    /* fon chizilgan maydon: 'ochiq' da supaning o'zidan kattaroq, chunki atrofida hovli bor */
    atrof: atrof,
    svg: function (fon, n, bosh, keng) { var c = atrof(fon, n, keng); return { c: c, s: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + c.join(' ') + '" width="' + c[2] + '" height="' + c[3] + '">' + DEF + (fon === 'uy' ? uy(n) : fon === 'hovli' ? hovli(n, bosh, keng) : ochiq(n, bosh)) + dasturxon(n) + '</svg>' }; },
    /* o'rinlar: har ko'rpachada uch kishi, chetlarda bittadan */
    orinlar: function (n) { var o = [], i, j, x0 = -n * Q / 2; var tart = []; for (i = 0; i < n; i++) tart.push(i); tart.sort(function (a, b) { return Math.abs(a - (n - 1) / 2) - Math.abs(b - (n - 1) / 2); }); tart.forEach(function (i) { for (j = 0; j < 3; j++) { o.push([x0 + i * Q + 90 + j * 150, -B / 2 - 104]); o.push([x0 + i * Q + 90 + j * 150, B / 2 + 96]); } }); o.push([x0 - 100, 0], [-x0 + 100, 0]); return o; }
  };
})();
