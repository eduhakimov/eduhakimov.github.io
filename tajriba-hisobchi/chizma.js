/* Tajriba hisobchi: SVG diagrammalar. Natija matn (string): ekranga ham, faylga ham, Word'ga ham shu bitta kod chizadi. DOM yo'q. */
(function (G) {
  'use strict';
  var TH = G.TH = G.TH || {}, S = TH.S;
  /* ranglar dataviz tekshirgichidan o'tgan (rang ko'rmaslik uchun ham yonma-yon guruhlar farqlanadi) */
  var MAVZU = {
    dark: { fg: '#f1eff0', mut: '#a3a3ad', tor: 'rgba(255,255,255,.09)', chiz: 'rgba(255,255,255,.26)', fon: 'none', yuza: '#0e1016', q: ['#e76624', '#338ced', '#00a888', '#d28e05', '#9887ef', '#e24d8b'], ok: '#3ec98a', yom: '#ff7b72', to: .5, font: 'Manrope,Arial,sans-serif' },
    light: { fg: '#16171b', mut: '#5b5d66', tor: 'rgba(20,22,28,.09)', chiz: 'rgba(20,22,28,.3)', fon: 'none', yuza: '#ffffff', q: ['#e8642a', '#257de0', '#00a888', '#c99000', '#6a4ce2', '#ee7fac'], ok: '#0a7d4b', yom: '#c62828', to: .42, font: 'Manrope,Arial,sans-serif' }
  };
  MAVZU.qogoz = Object.assign({}, MAVZU.light, { fon: '#ffffff', font: 'Arial,sans-serif', tor: '#e4e4e8', chiz: '#9a9ba3' });

  function x(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function f(v) { return (Math.round(v * 100) / 100).toString(); }
  function matn(X, Y, s, o) { o = o || {}; return '<text x="' + f(X) + '" y="' + f(Y) + '" fill="' + o.c + '" font-size="' + (o.s || 12.5) + '"' + (o.b ? ' font-weight="700"' : ' font-weight="500"') + (o.a ? ' text-anchor="' + o.a + '"' : '') + (o.r ? ' transform="rotate(' + o.r + ' ' + f(X) + ' ' + f(Y) + ')"' : '') + (o.h ? ' paint-order="stroke" stroke="' + o.h + '" stroke-width="4" stroke-linejoin="round"' : '') + '>' + x(s) + '</text>'; }
  function chiz(a, b, c, d, r, w, k) { return '<line x1="' + f(a) + '" y1="' + f(b) + '" x2="' + f(c) + '" y2="' + f(d) + '" stroke="' + r + '" stroke-width="' + (w || 1) + '"' + (k ? ' stroke-dasharray="' + k + '"' : '') + ' stroke-linecap="round"/>'; }
  function qisqa(s, n) { s = String(s); return s.length > n ? s.slice(0, n - 1).trim() + '\u2026' : s; }
  function qadam(a, b, n) { var d = (b - a) / n || 1, p = Math.pow(10, Math.floor(Math.log10(d))), q = d / p; return (q < 1.5 ? 1 : q < 3.5 ? 2 : q < 7.5 ? 5 : 10) * p; }
  function belgilar(a, b, n) { var q = qadam(a, b, n), r = [], i = Math.ceil(a / q - 1e-9); for (; i * q <= b + q * 1e-9; i++) r.push(+(i * q).toPrecision(12)); return r; }
  function yoz(v) { var a = Math.abs(v); if (a && (a >= 1e6 || a < 1e-3)) return v.toExponential(1); return String(+v.toPrecision(6)).replace('.', TH.lang === 'en' || TH.lang === 'zh' ? '.' : ',').replace('-', '\u2212'); }
  function T(k, v) { return TH.t(k, v); }
  function son(v) { return TH.A.son(v); }

  function qobiq(o, ich, defs, nom) {
    var M = o.M, w = o.w, h = o.h, bosh = o.sarlavha ? 34 : 0;
    var nam = o.namuna ? '<g pointer-events="none" opacity="' + (o.fayl ? .16 : .1) + '"><text x="' + w / 2 + '" y="' + (h / 2 + bosh + 18) + '" text-anchor="middle" font-size="' + Math.min(86, w / 7) + '" font-weight="800" fill="' + M.fg + '" transform="rotate(-14 ' + w / 2 + ' ' + (h / 2 + bosh) + ')">' + x(T('namuna.b')) + '</text></g>' : '';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + (h + bosh) + '" width="' + w + '" height="' + (h + bosh) + '" font-family="' + M.font + '" role="img" aria-label="' + x(nom) + '"><defs>' + defs + '</defs>' + (M.fon !== 'none' ? '<rect width="' + w + '" height="' + (h + bosh) + '" fill="' + M.fon + '"/>' : '') + (bosh ? matn(16, 24, o.sarlavha, { c: M.fg, s: 15, b: 1 }) : '') + '<g transform="translate(0 ' + bosh + ')">' + ich + '</g>' + nam + '</svg>';
  }
  function grad(id, c, a, b, t) { return '<linearGradient id="' + id + '" x1="0" x2="0" y1="' + (t ? 1 : 0) + '" y2="' + (t ? 0 : 1) + '"><stop offset="0" stop-color="' + c + '" stop-opacity="' + a + '"/><stop offset="1" stop-color="' + c + '" stop-opacity="' + b + '"/></linearGradient>'; }
  function oraliq(gr, chet) { var a = Infinity, b = -Infinity; gr.forEach(function (g) { g.forEach(function (v) { if (v < a) a = v; if (v > b) b = v; }); }); if (a === b) { a -= 1; b += 1; } var d = (b - a) * chet; return [a - d, b + d]; }
  function xoqi(o, lo, hi, X, y1, y2, nom) { var M = o.M, s = ''; belgilar(lo, hi, Math.max(3, Math.floor(o.w / 90))).forEach(function (v) { s += chiz(X(v), y1, X(v), y2, M.tor) + matn(X(v), y2 + 18, yoz(v), { c: M.mut, a: 'middle', s: 12 }); }); return s + (nom ? matn(o.w - 16, y2 + 36, qisqa(nom, Math.floor(o.w / 9)), { c: M.mut, a: 'end', s: 12 }) : ''); }
  function markaz(r) { return /^(mw|wil|kruskal)$/.test(r.mezon) ? 'med' : 'm'; }
  function rangi(M, r, i) { return M.q[(r.idx ? r.idx[i] : i) % 6]; }

  /* ---------- 1. taqsimot: ikki guruh ko'zgu ko'rinishida, ko'p guruh qatorma-qator ---------- */
  function taqsimot(r, st, o) {
    var M = o.M, gr = r.gr, k = gr.length, u = 'c' + 0, koz = k === 2, w = o.w, tel = w < 520; o.h = o.h || (koz ? (tel ? 380 : 430) : Math.min(640, 70 + k * (tel ? 92 : 104)));
    var L = oraliq(gr, 0.14), l = 18, X = function (v) { return l + (v - L[0]) / (L[1] - L[0]) * (w - 2 * l); }, past = o.h - 44, tepa = koz ? 10 : 14, s = '', d = '', xs = [], i;
    for (i = 0; i <= 90; i++) xs.push(L[0] + (L[1] - L[0]) * i / 90);
    var z = gr.map(function (g) { return g.length > 2 ? S.zichlik(g, xs) : null; }), mz = 0; z.forEach(function (q) { if (q) q.forEach(function (v) { if (v > mz) mz = v; }); }); if (!(mz > 0)) mz = 1;
    var qator = koz ? 0 : (past - tepa) / k, orta = koz ? (tepa + past) / 2 : 0, yarim = koz ? 19 : 0, bal = koz ? orta - yarim - tepa - 30 : qator - 34, mk = markaz(r);
    s += xoqi(o, L[0], L[1], X, tepa, past, (st.korsatkich || '') + (st.birlik ? (st.korsatkich ? ', ' : '') + st.birlik : ''));
    gr.forEach(function (g, i) {
      var c = rangi(M, r, i), yon = koz && i === 1 ? 1 : -1, y0 = koz ? orta + yon * yarim : tepa + qator * (i + 1) - 6, t = r.tav[i], id = u + 'g' + i; d += grad(id, c, M.to + .14, .04, yon > 0 ? 1 : 0);
      if (z[i]) { var p = z[i].map(function (v, j) { return f(X(xs[j])) + ' ' + f(y0 + yon * v / mz * bal); }); s += '<path d="M' + f(X(L[0])) + ' ' + f(y0) + 'L' + p.join('L') + 'L' + f(X(L[1])) + ' ' + f(y0) + 'Z" fill="url(#' + id + ')"/><path d="M' + p.join('L') + '" fill="none" stroke="' + c + '" stroke-width="2.2" stroke-linejoin="round"/>'; }
      s += chiz(l, y0, w - l, y0, M.chiz);
      /* har bir qiymat bitta nuqta: bir xil joydagilar ustma-ust taxlanadi */
      var R = g.length > 120 ? 2.6 : g.length > 50 ? 3.4 : 4.4, eni = 2 * R + 1.4, uy = {}, max = 0, tart = g.map(function (v, j) { return [v, j]; }).sort(function (a, b) { return a[0] - b[0]; });
      tart.forEach(function (q) { var b = Math.round(X(q[0]) / eni); uy[b] = (uy[b] || 0) + 1; if (uy[b] > max) max = uy[b]; }); var qd = Math.min(eni, (bal - 2 * R) / Math.max(1, max)); uy = {};
      if (g.length <= 1500) tart.forEach(function (q) { var b = Math.round(X(q[0]) / eni), n = uy[b] = (uy[b] || 0) + 1; s += '<circle cx="' + f(X(q[0])) + '" cy="' + f(y0 + yon * (R + 2 + (n - 1) * qd)) + '" r="' + R + '" fill="' + c + '" stroke="' + M.yuza + '" stroke-width="1"' + (o.fayl ? '' : ' data-g="' + i + '" data-j="' + q[1] + '" data-t="' + x(r.nom[i] + ': ' + son(q[0]) + (st.birlik ? ' ' + st.birlik : '')) + '"') + '/>'; });
      if (g.length) { var xm = X(t[mk]), yu = y0 + yon * (bal + 6); s += chiz(xm, y0, xm, yu, M.fg, 2); }
      var yz = koz ? (yon < 0 ? tepa + 12 : past - 6) : y0 - bal - 8, chap = koz ? false : 0;
      s += '<rect x="' + l + '" y="' + f(yz - 10) + '" width="11" height="11" rx="3" fill="' + c + '"/>' + matn(l + 18, yz, qisqa(r.nom[i], tel ? 20 : 40), { c: M.fg, s: 13.5, b: 1, h: M.yuza }) + matn(w - l, yz, 'n = ' + g.length + (g.length ? '; ' + (mk === 'm' ? 'M' : 'Me') + ' = ' + son(t[mk]) : ''), { c: M.fg, a: 'end', s: 13, h: M.yuza });
    });
    if (koz && gr[0].length && gr[1].length) { var a = X(r.tav[0][mk]), b = X(r.tav[1][mk]), q1 = Math.min(a, b), q2 = Math.max(a, b); s += chiz(q1, orta, q2, orta, M.fg, 2) + chiz(a, orta - yarim, a, orta, M.fg, 2) + chiz(b, orta, b, orta + yarim, M.fg, 2); var df = T('ch.farq') + ' ' + son(Math.abs(r.tav[0][mk] - r.tav[1][mk])), ong = q2 + 8 + df.length * 7.4 < w - l; s += matn(ong ? q2 + 9 : q1 - 9, orta + 4.5, df, { c: M.fg, b: 1, s: 13, a: ong ? '' : 'end' }); }
    return qobiq(o, s, d, T('ch.taqsimot'));
  }

  /* y o'qi (o'ngdan chapga matn emas, chapda sonlar) */
  function yoqi(o, lo, hi, Y, l) { var M = o.M, s = ''; belgilar(lo, hi, 5).forEach(function (v) { s += chiz(l, Y(v), o.w - 14, Y(v), M.tor) + matn(l - 8, Y(v) + 4, yoz(v), { c: M.mut, a: 'end', s: 12 }); }); return s; }
  function nomlar(o, r, xj, eni, y) { var s = ''; r.nom.forEach(function (n, i) { var t = Math.max(6, Math.floor(eni / 7.6)); s += '<rect x="' + f(xj(i) - 5) + '" y="' + f(y + 8) + '" width="10" height="10" rx="3" fill="' + rangi(o.M, r, i) + '"/>' + matn(xj(i), y + 34, qisqa(n, t), { c: o.M.fg, a: 'middle', s: 12.5, b: 1 }); }); return s; }

  /* ---------- 2. quti ---------- */
  function quti(r, st, o) {
    var M = o.M, k = r.gr.length, w = o.w, l = 54; o.h = o.h || (w < 520 ? 380 : 430); var past = o.h - 48, L = oraliq(r.gr, .08), Y = function (v) { return past - (v - L[0]) / (L[1] - L[0]) * (past - 16); }, eni = (w - l - 14) / k, B = Math.min(92, eni * .46), xj = function (i) { return l + eni * (i + .5); };
    var s = yoqi(o, L[0], L[1], Y, l), d = '', u = 'q' + 0;
    r.gr.forEach(function (g, i) {
      if (!g.length) return; var t = r.tav[i], c = rangi(M, r, i), X = xj(i), iq = t.q3 - t.q1, ichk = g.filter(function (v) { return v >= t.q1 - 1.5 * iq && v <= t.q3 + 1.5 * iq; }), a = Math.min.apply(null, ichk), b = Math.max.apply(null, ichk); d += grad(u + i, c, .6, .22);
      s += chiz(X, Y(b), X, Y(t.q3), c, 2) + chiz(X, Y(t.q1), X, Y(a), c, 2) + chiz(X - B / 5, Y(b), X + B / 5, Y(b), c, 2) + chiz(X - B / 5, Y(a), X + B / 5, Y(a), c, 2);
      s += '<rect x="' + f(X - B / 2) + '" y="' + f(Y(t.q3)) + '" width="' + f(B) + '" height="' + f(Math.max(2, Y(t.q1) - Y(t.q3))) + '" rx="6" fill="url(#' + u + i + ')" stroke="' + c + '" stroke-width="2" data-t="' + x(r.nom[i] + ': Q1 ' + son(t.q1) + ', Me ' + son(t.med) + ', Q3 ' + son(t.q3)) + '"/>' + chiz(X - B / 2 + 1, Y(t.med), X + B / 2 - 1, Y(t.med), M.fg, 3);
      s += '<path d="M' + f(X) + ' ' + f(Y(t.m) - 6) + 'l6 6l-6 6l-6 -6Z" fill="' + M.yuza + '" stroke="' + M.fg + '" stroke-width="2" data-t="' + x(r.nom[i] + ': M ' + son(t.m)) + '"/>';
      g.forEach(function (v, j) { if (v < a || v > b) s += '<circle cx="' + f(X) + '" cy="' + f(Y(v)) + '" r="4.5" fill="none" stroke="' + c + '" stroke-width="2" data-g="' + i + '" data-j="' + j + '" data-t="' + x(r.nom[i] + ': ' + son(v)) + '"/>'; });
      if (eni > 110) s += matn(X + B / 2 + 8, Y(t.med) + 4, son(t.med), { c: M.fg, s: 12.5, b: 1 });
    });
    return qobiq(o, s + nomlar(o, r, xj, eni, past), d, T('ch.quti'));
  }

  /* ---------- 3. ustun: o'rtacha va ishonch oralig'i; asos chizig'i doim 0 ---------- */
  function ustun(r, st, o) {
    var M = o.M, k = r.gr.length, w = o.w, l = 54; o.h = o.h || (w < 520 ? 380 : 430); var past = o.h - 48, mx = 0, mn = 0; r.tav.forEach(function (t) { if (!t.n) return; mx = Math.max(mx, t.m, t.hi || 0); mn = Math.min(mn, t.m, t.lo && t.m < 0 ? t.lo : 0, t.lo || 0); }); mx += (mx - mn) * .1 || 1; if (mn < 0) mn -= (mx - mn) * .06;
    var Y = function (v) { return past - (v - mn) / (mx - mn) * (past - 16); }, eni = (w - l - 14) / k, B = Math.min(110, eni * .5), xj = function (i) { return l + eni * (i + .5); }, s = yoqi(o, mn, mx, Y, l), d = '', u = 'u' + 0;
    r.tav.forEach(function (t, i) {
      if (!t.n) return; var c = rangi(M, r, i), X = xj(i), y = Math.min(Y(t.m), Y(0)), h = Math.abs(Y(t.m) - Y(0)); d += grad(u + i, c, .95, .5, t.m < 0);
      var q = Math.min(4, h), a = X - B / 2, b = X + B / 2; s += '<path d="' + (t.m >= 0 ? 'M' + f(a) + ' ' + f(y + h) + 'V' + f(y + q) + 'Q' + f(a) + ' ' + f(y) + ' ' + f(a + q) + ' ' + f(y) + 'H' + f(b - q) + 'Q' + f(b) + ' ' + f(y) + ' ' + f(b) + ' ' + f(y + q) + 'V' + f(y + h) + 'Z' : 'M' + f(a) + ' ' + f(y) + 'V' + f(y + h - q) + 'Q' + f(a) + ' ' + f(y + h) + ' ' + f(a + q) + ' ' + f(y + h) + 'H' + f(b - q) + 'Q' + f(b) + ' ' + f(y + h) + ' ' + f(b) + ' ' + f(y + h - q) + 'V' + f(y) + 'Z') + '" fill="url(#' + u + i + ')" data-t="' + x(r.nom[i] + ': M ' + son(t.m) + ', SD ' + son(t.sd)) + '"/>';
      if (isFinite(t.lo)) s += chiz(X, Y(t.lo), X, Y(t.hi), M.fg, 2) + chiz(X - 9, Y(t.lo), X + 9, Y(t.lo), M.fg, 2) + chiz(X - 9, Y(t.hi), X + 9, Y(t.hi), M.fg, 2);
      s += matn(X + (isFinite(t.lo) ? 14 : 0), Y(t.m) - 9, son(t.m), { c: M.fg, b: 1, s: 13.5, a: isFinite(t.lo) ? '' : 'middle', h: M.yuza });
    });
    s += chiz(l, Y(0), w - 14, Y(0), M.chiz, 1.4); return qobiq(o, s + nomlar(o, r, xj, eni, past), d, T('ch.ustun'));
  }

  /* ---------- 4. oldin va keyin: har bir ishtirokchi bitta chiziq ---------- */
  function juftlik(r, st, o) {
    var M = o.M, w = o.w, l = 54, iki = r.tur === 'ikkijuft', A = iki ? r.T.oldin : [r.gr[0]], B = iki ? r.T.keyin : [r.gr[1]]; o.h = o.h || (w < 520 ? 380 : 430);
    var past = o.h - 48, L = oraliq(A.concat(B), .08), Y = function (v) { return past - (v - L[0]) / (L[1] - L[0]) * (past - 34); }, s = yoqi(o, L[0], L[1], Y, l), k = A.length, eni = (w - l - 14) / k;
    A.forEach(function (a, g) {
      var x0 = l + eni * g + eni * .2, x1 = l + eni * (g + 1) - eni * .2, c = iki ? M.q[g] : null, n = [0, 0, 0], mk = markaz(r);
      a.forEach(function (v, i) { var b = B[g][i], z = b > v ? 0 : b < v ? 1 : 2; n[z]++; var rg = iki ? c : z === 0 ? M.q[2] : z === 1 ? M.q[0] : M.mut; if (a.length <= 400) s += '<path d="M' + f(x0) + ' ' + f(Y(v)) + 'L' + f(x1) + ' ' + f(Y(b)) + '" stroke="' + rg + '" stroke-width="1.8" stroke-opacity="' + (iki ? .34 : .55) + '"' + (z === 1 ? ' stroke-dasharray="5 4"' : '') + ' fill="none" data-t="' + x(son(v) + ' \u2192 ' + son(b)) + '" data-g="' + g + '" data-j="' + i + '"/><circle cx="' + f(x0) + '" cy="' + f(Y(v)) + '" r="3.4" fill="' + rg + '"/><circle cx="' + f(x1) + '" cy="' + f(Y(b)) + '" r="3.4" fill="' + rg + '"/>'; });
      var ta = S.tavsif(a), tb = S.tavsif(B[g]); if (a.length) s += chiz(x0, Y(ta[mk]), x1, Y(tb[mk]), M.yuza, 7) + chiz(x0, Y(ta[mk]), x1, Y(tb[mk]), M.fg, 3.4) + matn(x0 - 9, Y(ta[mk]) + 4, son(ta[mk]), { c: M.fg, b: 1, a: 'end', s: 13, h: M.yuza }) + matn(x1 + 9, Y(tb[mk]) + 4, son(tb[mk]), { c: M.fg, b: 1, s: 13, h: M.yuza });
      var on = iki ? T('old') : r.nom[0], kn = iki ? T('key') : r.nom[1]; s += matn(x0, past + 20, qisqa(on, 16), { c: M.fg, a: 'middle', b: 1 }) + matn(x1, past + 20, qisqa(kn, 16), { c: M.fg, a: 'middle', b: 1 });
      if (iki) s += '<rect x="' + f((x0 + x1) / 2 - 5) + '" y="' + f(past + 11) + '" width="10" height="10" rx="3" fill="' + c + '"/>' + matn((x0 + x1) / 2, past + 38, qisqa(r.nom[g], Math.floor(eni / 8)), { c: M.fg, a: 'middle', b: 1 });
      s += matn((x0 + x1) / 2, 18, '\u2191 ' + n[0] + ',  \u2193 ' + n[1] + ',  = ' + n[2], { c: M.mut, a: 'middle', s: 13, b: 1 });
    });
    return qobiq(o, s, '', T('ch.juftlik'));
  }

  /* ---------- 5. mezon egri chizig'i: kritik soha va hisoblangan qiymat ---------- */
  function mezon(r, st, o) {
    var M = o.M, e = r.egri, w = o.w, l = 18; o.h = o.h || (w < 520 ? 340 : 390); if (!e) return qobiq(o, matn(w / 2, o.h / 2, T('ch.yoq'), { c: M.mut, a: 'middle', s: 14 }), '', T('ch.mezon'));
    var F = e.t === 't' ? function (q) { return S.tPdf(q, e.v); } : e.t === 'z' ? S.normPdf : e.t === 'F' ? function (q) { return S.fPdf(q, e.a, e.b); } : function (q) { return S.chiPdf(q, e.v); };
    var hi = e.iki ? Math.max(4, e.krit * 1.35) : e.krit * 1.7, chet = Math.abs(e.x) > hi * .96; if (!chet && Math.abs(e.x) > hi) hi = Math.abs(e.x) * 1.1; if (Math.abs(e.x) < hi * 2.2 && chet) { hi = Math.abs(e.x) * 1.12; chet = false; } var lo = e.iki ? -hi : 0, past = o.h - 44, X = function (q) { return l + (q - lo) / (hi - lo) * (w - 2 * l); }, N = 220, P = [], mx = 0, i;
    for (i = 0; i <= N; i++) { var q = lo + (hi - lo) * i / N, v = F(q); if (i === 0 && !isFinite(v)) v = 0; P.push([q, v]); } P.forEach(function (p) { if (p[0] > hi * .015 || e.iki) mx = Math.max(mx, p[1]); }); if (!e.iki) { var f0 = F(1e-9); if (isFinite(f0) && f0 < mx * 1.6) mx = Math.max(mx, f0); } var Y = function (v) { return past - Math.min(v, mx * 1.03) / mx * (past - 74); };
    function yol(a, b) { var z = P.filter(function (p) { return p[0] > a && p[0] < b; }); z.unshift([a, F(e.iki ? a : Math.max(a, 1e-9))]); z.push([b, F(b)]); if (!isFinite(z[0][1])) z[0][1] = mx; return z.map(function (p) { return f(X(p[0])) + ' ' + f(Y(p[1])); }).join('L'); }
    var s = '', u = 'm' + 0, d = grad(u, M.q[1], .34, .03) + grad(u + 'k', M.q[0], .85, .45);
    belgilar(lo, hi, Math.max(4, Math.floor(w / 100))).forEach(function (v) { s += matn(X(v), past + 18, yoz(v), { c: M.mut, a: 'middle', s: 12 }); });
    s += '<path d="M' + f(X(lo)) + ' ' + past + 'L' + yol(lo, hi) + 'L' + f(X(hi)) + ' ' + past + 'Z" fill="url(#' + u + ')"/>'; if (e.krit < hi) s += '<path d="M' + f(X(e.krit)) + ' ' + past + 'L' + yol(e.krit, hi) + 'L' + f(X(hi)) + ' ' + past + 'Z" fill="url(#' + u + 'k)"/>'; if (e.iki) s += '<path d="M' + f(X(lo)) + ' ' + past + 'L' + yol(lo, -e.krit) + 'L' + f(X(-e.krit)) + ' ' + past + 'Z" fill="url(#' + u + 'k)"/>';
    s += '<path d="M' + yol(lo, hi) + '" fill="none" stroke="' + M.q[1] + '" stroke-width="2.2"/>' + chiz(l, past, w - l, past, M.chiz);
    [e.krit].concat(e.iki ? [-e.krit] : []).forEach(function (v) { if (v > hi) return; s += chiz(X(v), past, X(v), 64, M.q[0], 1.6, '5 5') + matn(X(v), 56, (e.iki ? (v < 0 ? '\u2212' : '+') : '') + son(Math.abs(v)), { c: M.mut, a: 'middle', s: 12.5 }); });
    var xx = Math.max(X(lo) + 4, Math.min(X(hi) - 4, X(e.x))), nom = (e.t === 'z' ? 'z' : r.belgi) + ' = ' + son(e.x) + (chet ? (e.x > 0 ? ' \u2192' : ' \u2190') : ''), en = nom.length * 8.4 + 22, bx = Math.max(2, Math.min(w - en - 2, xx - en / 2));
    s += chiz(xx, past, xx, 32, M.fg, 2.6) + '<circle cx="' + f(xx) + '" cy="' + past + '" r="5" fill="' + M.fg + '" stroke="' + M.yuza + '" stroke-width="2"/><rect x="' + f(bx) + '" y="6" width="' + f(en) + '" height="28" rx="14" fill="' + M.fg + '"/>' + matn(bx + en / 2, 25, nom, { c: M.yuza, a: 'middle', b: 1, s: 14 });
    return qobiq(o, s, d, T('ch.mezon'));
  }

  /* ---------- 6. sanoq: ulushlar va kutilgan sonlar ---------- */
  function legenda(o, a, y, rg) { var s = '', X = 16, q = 0; a.forEach(function (n, i) { n = qisqa(n, 18); var e = 28 + n.length * 7.4; if (X + e > o.w - 8 && X > 16) { X = 16; y += 22; q++; } s += '<rect x="' + f(X) + '" y="' + f(y - 10) + '" width="11" height="11" rx="3" fill="' + rg(i) + '"/>' + matn(X + 17, y, n, { c: o.M.fg, s: 13 }); X += e; }); return [s, y]; }
  function ulush(r, st, o) {
    var M = o.M, w = o.w, k = r.nom.length, rg = function (i) { return M.q[r.uidx[i] % 6]; }, le = legenda(o, r.toifa, 20, rg), y0 = le[1] + 18, H = 44, Q = H + 34, s = le[0]; o.h = o.h || y0 + k * Q + 26;
    r.nom.forEach(function (n, i) { var y = y0 + i * Q, X = 16, W = w - 32; s += matn(16, y + 12, qisqa(n, Math.floor(w / 10)), { c: M.fg, b: 1, s: 13.5 }) + matn(w - 16, y + 12, 'n = ' + r.n[i], { c: M.mut, a: 'end', s: 13 }); r.M[i].forEach(function (v, j) { var e = v / r.n[i] * W; if (!v) return; s += '<rect x="' + f(X + 1) + '" y="' + f(y + 20) + '" width="' + f(Math.max(1, e - 2)) + '" height="' + (H - 8) + '" rx="' + Math.min(5, e / 3).toFixed(1) + '" fill="' + rg(j) + '" data-t="' + x(n + ', ' + r.toifa[j] + ': ' + v + ' (' + TH.A.foiz(v / r.n[i]) + ')') + '"/>'; if (e > 50) s += matn(X + e / 2, y + 43, TH.A.foiz(v / r.n[i]), { c: '#101114', a: 'middle', b: 1, s: 13 }); X += e; }); });
    return qobiq(o, s, '', T('ch.ulush'));
  }
  function kutilgan(r, st, o) {
    var M = o.M, w = o.w, l = 46, R = r.nom.length, C = r.toifa.length, rg = function (i) { return M.q[r.idx[i] % 6]; }, le = legenda(o, r.nom.concat([T('ch.kutb')]), 20, function (i) { return i < R ? rg(i) : M.fg; }); o.h = o.h || (w < 520 ? 380 : 410); var tepa = le[1] + 16, past = o.h - 34, mx = 0; r.M.forEach(function (a, i) { a.forEach(function (v, j) { mx = Math.max(mx, v, r.q.E[i][j]); }); }); mx *= 1.1;
    var Y = function (v) { return past - v / mx * (past - tepa); }, eni = (w - l - 14) / C, B = Math.min(46, eni * .78 / R), s = le[0] + yoqi(o, 0, mx, Y, l);
    r.toifa.forEach(function (n, j) { var X0 = l + eni * (j + .5) - B * R / 2; r.nom.forEach(function (g, i) { var v = r.M[i][j], X = X0 + i * B, h = past - Y(v), q = Math.min(4, h), a = X + 1, b = X + B - 1; s += '<path d="M' + f(a) + ' ' + past + 'V' + f(Y(v) + q) + 'Q' + f(a) + ' ' + f(Y(v)) + ' ' + f(a + q) + ' ' + f(Y(v)) + 'H' + f(b - q) + 'Q' + f(b) + ' ' + f(Y(v)) + ' ' + f(b) + ' ' + f(Y(v) + q) + 'V' + past + 'Z" fill="' + rg(i) + '" data-t="' + x(g + ', ' + n + ': ' + v + ' / ' + T('ch.kutb') + ' ' + son(r.q.E[i][j])) + '"/>' + chiz(X - 1, Y(r.q.E[i][j]), X + B + 1, Y(r.q.E[i][j]), M.fg, 2.6); if (B > 22) { var ye = Y(r.q.E[i][j]), ich = ye < Y(v) + 4 && ye > Y(v) - 22 && past - Y(v) > 26; s += matn(X + B / 2, ich ? Y(v) + 19 : Y(v) - 7, v, { c: ich ? '#14151a' : M.fg, a: 'middle', b: 1 }); } }); s += matn(l + eni * (j + .5), past + 20, qisqa(n, Math.floor(eni / 7.4)), { c: M.fg, a: 'middle', b: 1 }); });
    return qobiq(o, s + chiz(l, past, w - 14, past, M.chiz), '', T('ch.kutilgan'));
  }

  var TUR = { taqsimot: taqsimot, quti: quti, ustun: ustun, juftlik: juftlik, mezon: mezon, ulush: ulush, kutilgan: kutilgan };
  TH.CH = {
    MAVZU: MAVZU, roy: function (tur) { return tur === 'sanoq' ? ['ulush', 'kutilgan', 'mezon'] : tur === 'juft' || tur === 'ikkijuft' ? ['taqsimot', 'juftlik', 'quti', 'ustun', 'mezon'] : ['taqsimot', 'quti', 'ustun', 'mezon']; },
    chiz: function (k, r, st, o) { o = Object.assign({ w: 720 }, o); o.M = MAVZU[o.mavzu || 'dark']; o.namuna = st.namuna; return TUR[k](r, st, o); },
    /* ikki SVG matni bir xil tuzilgan bo'lsa, atributlardagi sonlarni oraliq qiymatga keltiradi (silliq o'tish) */
    otish: function (a, b) {
      var re = /-?\d+(?:\.\d+)?/g, A = a.split(/(>[^<]*<)/), B = b.split(/(>[^<]*<)/); if (A.length !== B.length || b.length > 260000) return null; var q = [];
      for (var i = 0; i < B.length; i += 2) { if (A[i] === B[i]) { q.push(null); continue; } var m = A[i].match(re), n = B[i].match(re); if (!m || !n || m.length !== n.length || A[i].replace(re, '#') !== B[i].replace(re, '#')) return null; q.push([m.map(Number), n.map(Number), B[i].split(re)]); }
      return function (t) { if (t >= 1) return b; var o = ''; for (var i = 0; i < B.length; i++) { if (i % 2) { o += B[i]; continue; } var z = q[i / 2]; if (!z) { o += B[i]; continue; } var s = z[2][0]; for (var j = 0; j < z[1].length; j++) s += (Math.round((z[0][j] + (z[1][j] - z[0][j]) * t) * 100) / 100) + z[2][j + 1]; o += s; } return o; };
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
