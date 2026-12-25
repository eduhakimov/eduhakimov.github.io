/* Dissertatsiya hisobi: ikki xil diagramma (darajalar ulushi va ishonchli oraliqlar). Natija SVG matn, ekran va Word uchun bitta kod. */
(function (G) {
  'use strict';
  var TH = G.TH, H = TH.H, N = H.N;
  var M = {
    dark: { fg: '#f1eff0', mut: '#a3a3ad', tor: 'rgba(255,255,255,.09)', g: ['#e76624', '#338ced'], fon: '' },
    light: { fg: '#16171b', mut: '#5b5d66', tor: 'rgba(20,22,28,.1)', g: ['#e8642a', '#257de0'], fon: '' }
  };
  M.qogoz = { fg: '#16171b', mut: '#4c4e57', tor: '#e2e2e7', g: ['#e8642a', '#257de0'], fon: '#fff' };
  var GN = ['Tajriba guruhi', 'Nazorat guruhi'], DN = ['Yuqori', 'O‘rta', 'Quyi'];
  function f(v) { return Math.round(v * 100) / 100; }
  function t(X, Y, s, c, z, a, b) { return '<text x="' + f(X) + '" y="' + f(Y) + '" fill="' + c + '" font-size="' + z + '" font-weight="' + (b ? 700 : 500) + '" text-anchor="' + (a || 'middle') + '">' + s + '</text>'; }
  function l(a, b, c, d, r, w, k) { return '<line x1="' + f(a) + '" y1="' + f(b) + '" x2="' + f(c) + '" y2="' + f(d) + '" stroke="' + r + '" stroke-width="' + (w || 1) + '"' + (k ? ' stroke-dasharray="' + k + '"' : '') + ' stroke-linecap="round"/>'; }
  function belgi(P, w, T) { var s = '', X = 16, z = w < 520 ? 13 : 14.5; GN.forEach(function (n, g) { s += '<rect x="' + X + '" y="14" width="13" height="13" rx="4" fill="' + P.g[g] + '"/>' + t(X + 20, 25.5, n + (T ? ' (' + T[g] + ')' : ''), P.fg, z, 'start', 1); X += (w < 520 ? 162 : 200); }); return s; }
  /* k: 'avval' | 'song' | 'oraliq' */
  function chiz(k, R, o) {
    var P = M[o.mavzu], w = o.w, tor = w < 520, h = tor ? 330 : 370, s = '', nom = '';
    if (k === 'oraliq') {
      var q = [], a = R.bosq[0], b = R.bosq[1]; [[a, 'Tajriba avvali'], [b, 'Tajriba so‘ngi']].forEach(function (z) { if (z[0]) q.push([z[1], [z[0].x.X].concat(z[0].xo), [z[0].y.X].concat(z[0].yo)]); });
      h = 64 + q.length * 122 + 40; var lo = 3, hi = 1; q.forEach(function (z) { [1, 2].forEach(function (i) { lo = Math.min(lo, z[i][1]); hi = Math.max(hi, z[i][2]); }); }); var d = Math.max(.1, hi - lo); lo -= d * .12; hi += d * .12;
      var L = 28, Rr = w - 28, X = function (v) { return L + (v - lo) / (hi - lo) * (Rr - L); }, st = [.02, .05, .1, .2, .5].filter(function (z) { return (hi - lo) / z <= (tor ? 6 : 10); })[0] || .5, y2 = h - 34;
      for (var v = Math.ceil(lo / st) * st; v <= hi + 1e-9; v += st) s += l(X(v), 48, X(v), y2, P.tor) + t(X(v), y2 + 20, N(v, st < .1 ? 2 : 1), P.mut, 12.5);
      q.forEach(function (z, i) { var y = 64 + i * 122; s += t(L, y + 8, z[0], P.mut, 13.5, 'start', 1); [0, 1].forEach(function (g) { var u = z[g + 1], Y = y + 40 + g * 42; s += '<rect x="' + f(X(u[1])) + '" y="' + (Y - 9) + '" width="' + f(Math.max(2, X(u[2]) - X(u[1]))) + '" height="18" rx="9" fill="' + P.g[g] + '" fill-opacity=".28"/>' + l(X(u[1]), Y - 9, X(u[1]), Y + 9, P.g[g], 2.5) + l(X(u[2]), Y - 9, X(u[2]), Y + 9, P.g[g], 2.5) + '<circle cx="' + f(X(u[0])) + '" cy="' + Y + '" r="6.5" fill="' + P.g[g] + '"/>' + t(Math.max(60, Math.min(w - 60, X(u[0]))), Y - 14, N(u[0]) + '  [' + N(u[1]) + '; ' + N(u[2]) + ']', P.fg, 13, 'middle', 1); }); });
      nom = 'Ishonchli oraliqlar'; s = belgi(P, w) + s;
    } else {
      var z = R.bosq[k === 'avval' ? 0 : 1], pp = [z.x.p, z.y.p], mx = Math.ceil(Math.max.apply(null, pp[0].concat(pp[1])) * 10 + .3) * 10, T0 = 62, B = h - 38, Lf = 44, W = (w - Lf - 12) / 3, Y0 = function (v) { return B - v / mx * (B - T0); }, bw = Math.min(tor ? 42 : 76, W * .4);
      for (var c = 0; c <= mx; c += mx > 50 ? 20 : 10) s += l(Lf, Y0(c), w - 12, Y0(c), P.tor) + t(Lf - 8, Y0(c) + 4.5, c + '%', P.mut, 12.5, 'end');
      DN.forEach(function (n, i) { var cx = Lf + W * (i + .5); s += t(cx, h - 14, n, P.fg, 15, 'middle', 1); [0, 1].forEach(function (g) { var v = pp[g][i] * 100, x0 = cx + (g ? 1.5 : -bw - 1.5), y = Y0(v), r = Math.min(6, B - y); s += v ? '<path data-t="' + GN[g] + ', ' + n.toLowerCase() + ': ' + [z.x, z.y][g].a[i] + ' nafar, ' + N(v, 1) + '%" d="M' + f(x0) + ' ' + B + 'V' + f(y + r) + 'q0 -' + f(r) + ' ' + f(r) + ' -' + f(r) + 'h' + f(bw - 2 * r) + 'q' + f(r) + ' 0 ' + f(r) + ' ' + f(r) + 'V' + B + 'z" fill="' + P.g[g] + '"/>' : ''; s += t(x0 + bw / 2, y - (tor ? 20 : 22), N(v, tor ? 0 : 1) + '%', P.fg, tor ? 12.5 : 14, 'middle', 1) + t(x0 + bw / 2, y - 6, [z.x, z.y][g].a[i] + (tor ? '' : ' nafar'), P.mut, 12); }); });
      nom = 'Darajalar ulushi'; s = belgi(P, w, [z.x.n, z.y.n]) + l(Lf, B, w - 12, B, P.mut) + s;
    }
    var nam = R.st.namuna ? '<text x="' + w / 2 + '" y="' + h / 2 + '" text-anchor="middle" font-size="' + Math.min(92, w / 6) + '" font-weight="800" fill="' + P.fg + '" opacity=".1" transform="rotate(-14 ' + w / 2 + ' ' + h / 2 + ')">NAMUNA</text>' : '';
    return { w: w, h: h, svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" font-family="' + (o.mavzu === 'qogoz' ? 'Arial,sans-serif' : 'Manrope,Arial,sans-serif') + '" role="img" aria-label="' + nom + '">' + (P.fon ? '<rect width="' + w + '" height="' + h + '" fill="' + P.fon + '"/>' : '') + s + nam + '</svg>' };
  }
  TH.R = chiz;
})(typeof window !== 'undefined' ? window : globalThis);
