/* Masala arenasi: arena xaritasi, masala oynasi, tekshirish. (c) 2026 Hakimov B.M.
   Shaxsiy natija faqat shu qurilmada: "__" bilan boshlangan kalitni saytning umumiy kirish tizimi bulutga ko'chirmaydi. */
(function () {
  'use strict';
  var KEY = '__masala-arenasi', MV = ['shart', 'sikl', 'satr', 'royxat', 'lugat', 'saralash', 'ikki', 'rekursiya', 'graf', 'dp'], HAMMA = window.MA_M, BY = {};
  HAMMA.forEach(function (m) { BY[m.id] = m; m.mi = MV.indexOf(m.m); });
  var TARTIB = []; [1, 2, 3].forEach(function (d) { HAMMA.forEach(function (m) { if (m.d === d) { TARTIB.push(m); } }); });   // tavsiya etilgan ketma-ketlik
  var $ = function (s, r) { return (r || document).querySelector(s); }, app = $('#app');

  /* ---------- holat ---------- */
  var S = { y: {}, u: {}, h: {}, k: {}, kun: {}, mv: 0 };
  try { var o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o && typeof o === 'object') { Object.keys(S).forEach(function (k) { if (o[k] != null && typeof o[k] === typeof S[k]) { S[k] = o[k]; } }); } } catch (e) { /* saqlanmagan */ }
  S.mv = Math.max(0, Math.min(9, S.mv | 0));
  function saqla() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* joy yo'q */ } }
  function sana(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function orqaga(n) { var d = new Date(); d.setHours(12); d.setDate(d.getDate() - n); return d; }
  function zanjir() { var n = 0, i = S.kun[sana()] ? 0 : 1; while (S.kun[sana(orqaga(i))]) { n++; i++; } return n; }
  function yechilgan(f) { return HAMMA.filter(function (m) { return S.y[m.id] && (!f || f(m)); }).length; }
  function navbatdagi(dan) { var i = dan ? TARTIB.indexOf(dan) : -1; for (var k = 1; k <= TARTIB.length; k++) { var m = TARTIB[(i + k) % TARTIB.length]; if (!S.y[m.id]) { return m; } } return null; }

  /* ---------- til ---------- */
  function til() { return (window.I18N && I18N.lang()) || 'uz'; }
  function L(k, q) { var s = MA_TIL[til()][k]; if (s == null) { s = MA_TIL.uz[k]; } if (q && typeof s === 'string') { s = s.replace(/\{(\w+)\}/g, function (m, n) { return q[n] != null ? q[n] : m; }); } return s; }
  function nom(m) { return m.n[Math.max(0, ['uz', 'ru', 'en', 'zh'].indexOf(til()))]; }
  function e(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mat(s) { return e(s).split('`').map(function (x, i) { return i % 2 ? '<code>' + x + '</code>' : x.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }).join(''); }
  var I = { chap: 'M15 5 8 12l7 7', ong: 'm9 5 7 7-7 7', ijro: 'M8 5v14l11-7z', olov: 'M12 3c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.500 2-4 0 2 1 3 2 3 1.500-2-.5-6 1-10z', tik: 'm5 12.500 4.500 4.500L19 7.500', qulf: 'M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z', qayta: 'M5 12a7 7 0 1 0 2.200-5M5 4v4h4', film: 'M4 6h16v12H4zM10 9.500v5l4-2.500z', quti: 'm4 8 8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8', yop: 'M6 6l12 12M18 6 6 18' };
  function ic(n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + I[n] + '"/></svg>'; }
  function kosh(d, s) { return '<svg class="kosh d' + d + (s ? ' yon' : '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.500 21 9l-9 13.500L3 9z"/>' + (s ? '<path class="nur" d="M12 1.500 21 9l-9 3-9-3z"/>' : '') + '</svg>'; }

  /* ---------- arena xaritasi: o'n qirrali girih ---------- */
  var CH = [[82, -13], [131, 13], [186, -16], [252, 18]];                  // chegara radiusi va singanligi
  function nuq(b, j) { var r = CH[b][0] + (j % 2 ? 1 : -1) * CH[b][1], a = (j * 18 - 90) * Math.PI / 180; return [r * Math.cos(a), r * Math.sin(a)]; }
  function yul(p) { return 'M' + p.map(function (x) { return x[0].toFixed(1) + ' ' + x[1].toFixed(1); }).join('L') + 'Z'; }
  function medal(o) {
    o = o || {}; var h = '', keyin = navbatdagi(), i, d, k;
    for (i = 0; i < 10; i++) {
      var g = '', a1 = i * 2 - 1;
      for (d = 1; d <= 3; d++) { for (k = 0; k < 2; k++) {
        var m = HAMMA[i * 6 + (d - 1) * 2 + k], j = a1 + k, p = [nuq(d - 1, j + 20), nuq(d, j + 20), nuq(d, j + 21), nuq(d - 1, j + 21)], yo = S.y[m.id];
        g += '<path class="ks d' + d + (yo ? ' yon' : '') + (keyin === m && !o.kichik ? ' nav' : '') + (o.yangi === m.id ? ' yangi' : '') + '" data-m="' + m.id + '" style="--n:' + (d * 90 + i * 28) + 'ms" d="' + yul(p) + '"/>';
        if (yo) { var c = p.reduce(function (s, x) { return [s[0] + x[0] / 4, s[1] + x[1] / 4]; }, [0, 0]); g += '<path class="nur" d="' + yul([p[0], p[1], c]) + '"/>'; }
      } }
      var ax = (i * 36 - 90) * Math.PI / 180, tx = 290 * Math.cos(ax), ty = 290 * Math.sin(ax), nx = nom2(i);
      h += o.kichik ? g : '<g class="sek' + (S.mv === i ? ' tan' : '') + '" data-s="' + i + '" tabindex="0" role="button" aria-pressed="' + (S.mv === i) + '" aria-label="' + e(L('M')[i] + ', ' + sekSoni(i) + ' / 6') + '">' + g +
        '<text x="' + tx.toFixed(0) + '" y="' + (ty - (nx.length - 1) * 8 + 5).toFixed(0) + '" text-anchor="middle">' + nx.map(function (s, n) { return '<tspan x="' + tx.toFixed(0) + '" dy="' + (n ? 17 : 0) + '">' + e(s) + '</tspan>'; }).join('') + '</text></g>';
    }
    var y = []; for (i = 0; i < 20; i++) { var r = i % 2 ? 64 : 47, a = (i * 18 - 90) * Math.PI / 180; y.push([r * Math.cos(a), r * Math.sin(a)]); }
    h += '<path class="ort" d="' + yul(y) + '"/>' + '<text class="osn" y="' + (o.kichik ? 13 : 4) + '" text-anchor="middle">' + yechilgan() + '</text>' + (o.kichik ? '' : '<text class="osm" y="24" text-anchor="middle">/ 60</text>');
    return '<svg class="medal' + (o.kichik ? ' kichik' : '') + '" viewBox="' + (o.kichik ? '-275 -275 550 550' : '-352 -324 704 648') + '" ' + (o.kichik ? 'aria-hidden="true"' : 'role="group" aria-label="' + e(L('arena')) + '"') + '><defs><linearGradient id="g1" x2="1" y2="1"><stop offset="0" stop-color="#53efdc"/><stop offset="1" stop-color="#12a99b"/></linearGradient><linearGradient id="g2" x2="1" y2="1"><stop offset="0" stop-color="#7db1ff"/><stop offset="1" stop-color="#2a5cf0"/></linearGradient><linearGradient id="g3" x2="1" y2="1"><stop offset="0" stop-color="#ffd877"/><stop offset="1" stop-color="#ee9421"/></linearGradient></defs>' + h + '</svg>';
  }
  function nom2(i) { var s = L('M')[i]; return s.length > 11 && s.indexOf(' ') > 0 ? [s.slice(0, s.indexOf(' ')), s.slice(s.indexOf(' ') + 1)] : [s]; }
  function sekSoni(i) { return yechilgan(function (m) { return m.mi === i; }); }

  /* ---------- bosh sahifa ---------- */
  function royxat() {
    var i = S.mv, h = '<h2 tabindex="-1">' + e(L('M')[i]) + ' <small>' + sekSoni(i) + ' / 6</small></h2><p>' + e(L('MT')[i]) + '</p><ul>';
    HAMMA.filter(function (m) { return m.mi === i; }).forEach(function (m) {
      var hol = S.y[m.id] ? L('yechB') : S.u[m.id] ? L('urin', { n: S.u[m.id] }) : S.k[m.id] ? L('qor') : '';
      h += '<li><a href="#' + m.id + '" class="qat' + (S.y[m.id] ? ' yo' : '') + '" data-m="' + m.id + '">' + kosh(m.d, S.y[m.id]) + '<span class="qn">' + e(nom(m)) + '</span>' + (MA_T[m.id] ? '<span class="qj" title="' + e(L('jonli')) + '">' + ic('film') + '<span class="yk">' + e(L('jonli')) + '</span></span>' : '') + '<span class="qd">' + e(hol || L('D')[m.d - 1]) + '</span></a></li>';
    });
    return h + '</ul>';
  }
  function natija() {
    var z = zanjir(), bug = !!S.kun[sana()], h = '';
    for (var i = 27; i >= 0; i--) { var d = orqaga(i), n = S.kun[sana(d)] || 0; h += '<i class="' + (n ? 'b' + Math.min(3, n) : '') + '" title="' + e(L('kunB', { k: d.getDate() + '.' + ('0' + (d.getMonth() + 1)).slice(-2), n: n })) + '"></i>'; }
    return '<div class="nt"><h2>' + e(L('nat')) + '</h2><p>' + e(L('natT')) + '</p></div><div class="nd">' + [1, 2, 3].map(function (d) { var n = yechilgan(function (m) { return m.d === d; }); return '<div class="dar d' + d + '">' + kosh(d, n > 0) + '<b>' + n + '<small> / 20</small></b><span>' + e(L('D')[d - 1]) + '</span><em><i style="width:' + n * 5 + '%"></i></em></div>'; }).join('') + '</div>' +
      '<div class="nk"><div class="zan"><b>' + z + '</b><span>' + e(L('ket')) + '</span></div><p>' + e(bug ? L('ket2') : L('ket1')) + '</p><div class="k28" role="img" aria-label="' + e(L('kun28') + ': ' + Object.keys(S.kun).filter(function (k) { return k >= sana(orqaga(27)); }).length) + '">' + h + '</div><p>' + e(L('yolsiz')) + ': <b>' + yechilgan(function (m) { return !S.h[m.id]; }) + '</b></p></div>' +
      '<div class="ni"><p>' + e(L('izoh')) + ' ' + e(L('pyL')) + '</p><div class="oc"><button type="button" class="mat-t" data-a="och">' + e(L('och')) + '</button></div></div>';
  }
  function bosh() {
    var k = navbatdagi(), bor = yechilgan() || Object.keys(S.k).length;
    app.className = 'bosh';
    app.innerHTML = '<section class="ar"><div class="kir"><h1 tabindex="-1">' + e(L('sar')) + '</h1><p>' + e(L('kir')) + '</p>' + (k ? '<a class="tug asos" href="#' + k.id + '">' + ic('ijro') + '<span>' + e(L(bor ? 'davom' : 'boshla')) + '<small>' + e(L('keyM', { n: nom(k) })) + '</small></span></a>' : '<p class="tamom">' + e(L('tamom')) + '</p>') + '</div>' +
      '<div class="xar">' + medal() + '<div class="xiz" aria-hidden="true"></div></div>' +
      '<div class="roy"><nav class="mvz" aria-label="' + e(L('mavzular')) + '">' + L('M').map(function (n, i) { return '<button type="button" data-s="' + i + '" aria-pressed="' + (i === S.mv) + '">' + e(n) + '</button>'; }).join('') + '</nav><div class="rq">' + royxat() + '</div></div></section>' +
      (L('tilT') ? '<p class="tilt">' + e(L('tilT')) + '</p>' : '') + '<section class="nat">' + natija() + '</section>';
    document.title = L('nom') + ' | Eduhakimov'; tasma();
  }
  function tasma() { var b = $('.mvz [aria-pressed=true]'); if (b) { b.parentNode.scrollLeft = b.offsetLeft - b.parentNode.clientWidth / 2 + b.offsetWidth / 2; } }
  function tanla(i, fok) {
    S.mv = i; saqla();
    document.querySelectorAll('.sek').forEach(function (g) { var t = +g.getAttribute('data-s') === i; g.classList.toggle('tan', t); g.setAttribute('aria-pressed', t); });
    document.querySelectorAll('.mvz button').forEach(function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-s') === i); });
    var r = $('.rq'); r.innerHTML = royxat(); r.classList.remove('kel'); void r.offsetWidth; r.classList.add('kel'); tasma();
    if (fok) { var y = $('.roy').getBoundingClientRect(); if (y.top > innerHeight * .72) { $('.roy').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'center' }); } }
  }

  /* ---------- masala oynasi ---------- */
  var M = null, muh = null, tasv = null, saqT = 0;
  function boshKod(m) { return 'def yechim(' + m.p + '):\n    # ' + (til() === 'uz' ? 'kodingiz shu yerda' : til() === 'ru' ? 'пишите код здесь' : til() === 'zh' ? '在这里编写代码' : 'write your code here') + '\n    '; }
  function masala(m) {
    M = m; S.mv = m.mi; saqla(); var t = TARTIB.indexOf(m), ol = TARTIB[t - 1], ke = TARTIB[t + 1], tb = MA_T[m.id];
    app.className = 'mas';
    app.innerHTML = '<div class="mb"><a class="orq" href="#">' + ic('chap') + e(L('orqa')) + '</a><span class="mbn">' + e(L('M')[m.mi]) + '</span><span class="mbk">' + (ol ? '<a class="dt" href="#' + ol.id + '" aria-label="' + e(L('old')) + '" title="' + e(L('old') + ': ' + nom(ol)) + '">' + ic('chap') + '</a>' : '') + '<b>' + (t + 1) + ' / 60</b>' + (ke ? '<a class="dt" href="#' + ke.id + '" aria-label="' + e(L('kel')) + '" title="' + e(L('kel') + ': ' + nom(ke)) + '">' + ic('ong') + '</a>' : '') + '</span></div>' +
      '<div class="ms"><h1 tabindex="-1">' + kosh(m.d, S.y[m.id]) + '<span>' + e(nom(m)) + '</span></h1><p class="msd d' + m.d + '">' + e(L('D')[m.d - 1]) + (S.y[m.id] ? ', ' + e(L('yechB').toLowerCase()) : '') + '</p></div>' +
      '<div class="tabl" role="tablist">' + [['sh', L('sh')], ['yy', L('yy') + ' <small>' + (S.h[m.id] || 0) + '/3</small>']].concat(tb ? [['tas', L('tas')]] : []).concat([['kod', L('kod')]]).map(function (x) { return '<button type="button" role="tab" id="t-' + x[0] + '" aria-controls="p-' + x[0] + '" data-tab="' + x[0] + '">' + (x[0] === 'yy' ? x[1] : e(x[1])) + '</button>'; }).join('') + '</div>' +
      '<div class="chap"><section id="p-sh" role="tabpanel" aria-labelledby="t-sh" lang="uz">' + shart(m) + '</section><section id="p-yy" role="tabpanel" aria-labelledby="t-yy"></section>' + (tb ? '<section id="p-tas" role="tabpanel" aria-labelledby="t-tas"></section>' : '') + '</div>' +
      '<div class="ong" id="p-kod" role="tabpanel" aria-labelledby="t-kod"><div class="mquti"></div><p class="yk" id="muh-y">' + e(L('muhY')) + '</p><div class="amal"><button type="button" class="tug asos" data-a="tek">' + ic('ijro') + '<span>' + e(L('tek')) + '</span></button><button type="button" class="tug" data-a="sina" aria-expanded="false">' + e(L('sina')) + '</button><button type="button" class="dt" data-a="tikla" aria-label="' + e(L('tikla')) + '" title="' + e(L('tikla')) + '">' + ic('qayta') + '</button></div><div class="osti"></div><div class="nati" aria-live="polite"></div></div>';
    muh = MA_MUH($('.mquti'), { kod: S.k[m.id] || boshKod(m), matn: L, yubor: tekshir, ozgardi: function (k) { clearTimeout(saqT); saqT = setTimeout(function () { kodSaqla(m, k); }, 400); } });
    yollar(); tab('sh'); if (!P.tayyor) { $('.nati').innerHTML = '<p class="py">' + e(L('pyH')) + '</p>'; }
    document.title = nom(m) + ' | ' + L('nom');
  }
  function kodSaqla(m, k) { if (k.trim() === boshKod(m).trim()) { delete S.k[m.id]; } else { S.k[m.id] = k; } saqla(); }
  function shart(m) {
    return (L('tilT') ? '<p class="tilt">' + e(L('tilT')) + '</p>' : '') + m.x.split('\n\n').map(function (p) { return '<p>' + mat(p).replace(/\n/g, '<br>') + '</p>'; }).join('') +
      '<h2>' + e(L('mis')) + '</h2><div class="misl">' + m.s.slice(0, m.ns).map(function (s) { return '<div><code>' + MA_RANG('yechim' + arg(s.a)) + '</code><span aria-hidden="true">' + ic('ong') + '</span><code class="jv">' + MA_RANG(py(s.e)) + '</code></div>'; }).join('') + '</div><h2>' + e(L('chek')) + '</h2><p class="chk">' + e(m.c) + '</p>';
  }
  function arg(a) { return a.replace(/,\)$/, ')'); }
  function py(v) { return v === null ? 'None' : v === true ? 'True' : v === false ? 'False' : Array.isArray(v) ? '[' + v.map(py).join(', ') + ']' : typeof v === 'object' ? '{' + Object.keys(v).map(function (k) { return py(k) + ': ' + py(v[k]); }).join(', ') + '}' : typeof v === 'string' ? (v.indexOf("'") >= 0 && v.indexOf('"') < 0 ? '"' + v + '"' : "'" + v.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'") : String(v); }
  function yollar() {
    var n = S.h[M.id] || 0;
    $('#p-yy').innerHTML = '<p>' + e(L('yolT')) + '</p><ol class="yol">' + M.y.map(function (y, i) { return '<li class="' + (i < n ? 'och' : '') + '"><h3>' + e(L('yolN')[i]) + '</h3>' + (i < n ? '<p lang="uz">' + mat(y) + '</p>' : i === n ? '<button type="button" class="tug" data-a="yol">' + e(L('yolO')) + '</button>' : '<p class="yk2">' + ic('qulf') + e(L('yolK')) + '</p>') + '</li>'; }).join('') + '</ol>';
    $('#t-yy small').textContent = n + '/3';
  }
  function yolOch() { S.h[M.id] = Math.min(3, (S.h[M.id] || 0) + 1); saqla(); yollar(); tab('yy'); var x = document.querySelectorAll('.yol li')[S.h[M.id] - 1]; x.tabIndex = -1; x.focus({ preventScroll: true }); var y = x.getBoundingClientRect(); if (y.top < 70 || y.bottom > innerHeight) { x.scrollIntoView({ block: 'center' }); } var d = $('.nati [data-a=yol]'); if (d) { if (S.h[M.id] > 2) { d.remove(); } else { d.textContent = L('yolOch', { n: S.h[M.id] + 1 }); } } }
  function keng() { return matchMedia('(min-width:960px)').matches; }
  function tab(n) {
    if (n === 'kod' && keng()) { n = 'sh'; }
    app.setAttribute('data-tab', n);
    document.querySelectorAll('.tabl [role=tab]').forEach(function (b) { var t = b.getAttribute('data-tab') === n; b.setAttribute('aria-selected', t); b.tabIndex = t ? 0 : -1; });
    ['sh', 'yy', 'tas', 'kod'].forEach(function (x) { var p = $('#p-' + x); if (p) { p.hidden = x !== n && !(x === 'kod' && keng()); } });
    if (n === 'tas' && !tasv) { tasv = MA_TASVIR($('#p-tas'), M.id, L); }
  }

  /* ---------- Python ishchisi ---------- */
  var P = { w: null, tayyor: false, foiz: 0, q: 0, ish: null, soat: 0, k: 1 }, CHEK = 2500, NOM = 12;
  function ishchi() {
    if (P.w) { return P.w; }
    P.w = new Worker('ishchi.js?v=1'); P.tayyor = false; P.foiz = 0;
    P.w.onmessage = function (ev) { xabar(ev.data); };
    P.w.onerror = function (x) { if (x.preventDefault) { x.preventDefault(); } oldir(); if (P.ish) { P.ish.xato('yuk'); P.ish = null; } };
    return P.w;
  }
  function oldir() { clearTimeout(P.soat); if (P.w) { P.w.terminate(); P.w = null; } P.tayyor = false; }
  function yubor(o, ish) { if (P.ish) { oldir(); } P.q++; o.q = P.q; P.ish = ish; ishchi().postMessage(o); if (!P.tayyor) { ish.yuk(P.foiz); } }
  function qorovul(i) { clearTimeout(P.soat); P.soat = setTimeout(function () { var x = P.ish; P.ish = null; oldir(); ishchi().postMessage({ t: 'yukla' }); if (x) { x.vaqt(i); } }, CHEK * P.k + 900); }
  function xabar(d) {
    var x = P.ish;
    if (d.t === 'yuk') { P.foiz = d.f; if (x) { x.yuk(d.f); } return; }
    if (d.t === 'tayyor') { P.tayyor = true; return; }
    if (d.t === 'yuklanmadi') { oldir(); P.ish = null; if (x) { x.xato('yuk'); } return; }
    if (d.q !== P.q || !x) { return; }
    if (d.t === 'bosqich') { if (d.i < 0) { P.k = Math.max(1, Math.min(8, d.k / NOM)); x.bosh(); } else { x.bosqich(d.i); } qorovul(d.i); return; }
    if (d.t === 'yiqildi') { P.ish = null; oldir(); ishchi().postMessage({ t: 'yukla' }); x.nat({ ok: 0, i: d.i, x: { tur: d.tur, m: d.m, q: 0 } }); return; }
    clearTimeout(P.soat);
    if (d.t === 'kod') { if (d.x || d.yoq) { x.kod(d); } else if (x.sinash) { qorovul(0); } else { qorovul(-2); clearTimeout(P.soat); } return; }
    if (d.t === 'nat') { if (d.ms > CHEK * P.k) { d.ok = 0; d.vaqt = 1; } x.nat(d); return; }
    if (d.t === 'sinov') { P.ish = null; x.sinov(d); return; }
    if (d.t === 'tugadi') { P.ish = null; x.tugadi(); }
  }

  /* ---------- tekshirish ---------- */
  function nuqtalar(s, n, j, x) { return '<div class="nuq" aria-hidden="true">' + s.map(function (_, i) { return '<i class="' + (i < n ? 'ha' : i === x ? 'yo' : i === j ? 'jor' : '') + '"></i>'; }).join('') + '</div>'; }
  function band(b) { var t = $('.amal [data-a=tek],.amal [data-a=toxt]'); if (!t) { return; } t.setAttribute('data-a', b ? 'toxt' : 'tek'); t.classList.toggle('ishda', !!b); t.innerHTML = ic(b ? 'yop' : 'ijro') + '<span>' + e(L(b ? 'toxt' : 'tek')) + '</span>'; }
  function yukK(N, f) { N.innerHTML = '<div class="nb"><h2>' + e(L('yuk')) + ' <b>' + f + '%</b></h2><div class="yuk"><i style="width:' + f + '%"></i></div><p>' + e(L('yukT')) + '</p></div>'; }
  function tekshir() {
    if (P.ish) { return; } var m = M, N = $('.nati'), n = m.s.length, otdi = 0, eng = 0, yiq = null, joriy = -1;
    var kod = muh.kod(); clearTimeout(saqT); kodSaqla(m, kod); muh.xato(0); ostiYop(); band(1);
    function mos() { return M === m && document.contains(N); }
    function tugat() { if (mos()) { band(0); } }
    function urin() { if (!S.y[m.id]) { S.u[m.id] = (S.u[m.id] || 0) + 1; saqla(); } }
    function holat() { if (mos()) { N.innerHTML = '<div class="nb"><h2>' + e(L('ket0')) + '</h2>' + nuqtalar(m.s, otdi, joriy) + '<p>' + e(L('sinovN', { i: Math.max(1, joriy + 1), n: n })) + '</p></div>'; } }
    yubor({ t: 'tekshir', kod: kod, s: m.s.map(function (s) { var x = {}; ['a', 'g', 'e', 'b', 'h'].forEach(function (k) { if (k in s) { x[k] = s[k]; } }); return x; }) }, {
      yuk: function (f) { if (mos()) { yukK(N, f); } }, bosh: holat, bosqich: function (i) { joriy = i; holat(); },
      nat: function (d) { if (d.ok) { otdi++; eng = Math.max(eng, d.ms); return; } yiq = d; urin(); tugat(); if (mos()) { yiqildi(N, m, d, otdi); } },
      vaqt: function (i) { urin(); tugat(); if (mos()) { yiqildi(N, m, { i: Math.max(0, i), vaqt: 1 }, otdi); } },
      kod: function (d) { yiq = d; urin(); tugat(); if (mos()) { N.innerHTML = '<div class="nb yo">' + (d.yoq ? '<h2>' + e(L('yoqF')) + '</h2><p>' + mat(L('yoqFT', { p: m.p })) + '</p>' : xatoK(d.x)) + chiqish(d.chiq) + '</div>'; korin(N); } },
      xato: function () { tugat(); if (mos()) { N.innerHTML = '<div class="nb yo"><h2>' + e(L('yukX')) + '</h2><p>' + e(L('yukXT')) + '</p><button type="button" class="tug" data-a="tek">' + e(L('qayta')) + '</button></div>'; } },
      tugadi: function () { tugat(); if (!yiq && otdi === n) { otdiK(N, m, eng, mos()); } }
    });
  }
  function toxtat() { oldir(); P.ish = null; band(0); $('.nati').innerHTML = '<p class="py">' + e(L('toxtadi')) + '</p>'; }
  function chiqish(c) { return c && c.trim() ? '<h3>' + e(L('chiqN')) + '</h3><pre class="chq">' + e(c.replace(/\s+$/, '')) + '</pre>' : ''; }
  function korin(N) { var r = N.getBoundingClientRect(), y = Math.min(r.bottom - innerHeight + 24, r.top - 130); if (y > 0) { scrollBy({ top: y, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); } }
  function turN(t) { return L('tur')[t] || L('tur').boshqa; }
  function yiqildi(N, m, d, otdi) {
    var s = m.s[d.i] || m.s[0], sv = L('S')[s.t], h = '<div class="nb yo"><h2>' + e(d.vaqt ? L('vaqt') : L('yiq', { i: d.i + 1 })) + '</h2>' + nuqtalar(m.s, otdi, -1, d.i) + '<p>' + e(L('yiqT', { a: otdi, n: m.s.length })) + '</p>';
    h += '<div class="holat"><b>' + e(sv[0]) + '</b><p>' + mat(sv[1]) + '</p></div>';
    if (d.vaqt) { h += '<p>' + e(L('vaqtT', { s: String(Math.round(CHEK * P.k / 100) / 10).replace('.', til() === 'uz' || til() === 'ru' ? ',' : '.') })) + ' ' + mat(L(s.t === 'katta' ? 'vaqtK' : 'vaqtS')) + '</p>'; }
    else if (d.x) { h += xatoK(d.x); }
    else if (d.d) { var p = d.d.split(':'), k = p[0]; h += '<p class="tsh">' + mat(L('T')[k].replace('{a}', turN(p[1] === 'float' ? 'float' : p[1])).replace('{b}', turN(p[2]))) + '</p>'; }
    if (d.i < m.ns && !d.vaqt) { h += '<dl><dt>' + e(L('kirN')) + '</dt><dd><code>' + MA_RANG('yechim' + arg(s.a)) + '</code></dd>' + (d.x ? '' : '<dt>' + e(L('kutN')) + '</dt><dd><code>' + e(py(s.e)) + '</code></dd><dt>' + e(L('sizN')) + '</dt><dd><code class="siz">' + e(d.r) + '</code></dd>') + '</dl>'; }
    else if (s.t !== 'katta') { h += '<p class="xir">' + e(L('yashir')) + '</p>'; }
    h += chiqish(d.chiq); var n = S.h[m.id] || 0; if (n < 3) { h += '<button type="button" class="tug" data-a="yol">' + e(L('yolOch', { n: n + 1 })) + '</button>'; }
    N.innerHTML = h + '</div>'; korin(N);
  }
  function otdiK(N, m, eng, kor) {
    var yangi = !S.y[m.id]; if (yangi) { S.y[m.id] = Date.now(); var b = sana(); S.kun[b] = (S.kun[b] || 0) + 1; saqla(); }
    if (!kor) { return; }
    var k = navbatdagi(m);
    N.innerHTML = '<div class="nb ha">' + medal({ kichik: 1, yangi: m.id }) + '<div><h2>' + e(L('otdi')) + '</h2><p>' + e(L('otdiT', { n: m.s.length, ms: Math.max(1, Math.round(eng)) })) + '</p>' + nuqtalar(m.s, m.s.length) + (k ? '<a class="tug asos" href="#' + k.id + '"><span>' + e(L('keyingi')) + '<small>' + e(nom(k)) + '</small></span></a>' : '<p>' + e(L('tamom')) + '</p>') + '<a class="tug" href="#">' + e(L('arenaga')) + '</a></div></div>';
    $('.ms h1').firstChild.outerHTML = kosh(m.d, 1); $('.msd').textContent = L('D')[m.d - 1] + ', ' + L('yechB').toLowerCase(); korin(N);
  }

  /* ---------- xatoni tushuntirish ---------- */
  function sabab(x) {
    var t = x.tur, m = x.m, X = L('X'), k;
    if (t === 'IndentationError' || t === 'TabError') { return X[/expected an indented/.test(m) ? 'chekK' : 'chekO']; }
    if (t === 'SyntaxError') { k = /expected ':'/.test(m) ? 'ikkinuqta' : /was never closed/.test(m) ? 'qavs' : /unmatched|does not match/.test(m) ? 'qavsO' : /unterminated/.test(m) ? 'tirnoq' : /==|cannot assign/.test(m) ? 'teng' : /comma/.test(m) ? 'vergul' : /invalid (character|non-printable)/.test(m) ? 'belgi' : 'sintaksis'; return X[k]; }
    if (t === 'UnboundLocalError') { return X.local; }
    if (t === 'NameError') { var p = m.split('|'); return X[p[0] ? 'nomY' : 'nom'].replace('{a}', p[1] || '').replace('{b}', p[0]); }
    if (t === 'TypeError') { k = /NoneType/.test(m) ? 'nonetur' : /concatenate|unsupported operand.*str|must be str/.test(m) ? 'satrson' : /positional argument|missing \d|takes .* argument|expected (at|exactly|\d)/.test(m) ? 'argson' : /not callable/.test(m) ? 'chaqir' : 'tur'; return X[k]; }
    if (t === 'AttributeError') { return X[/NoneType/.test(m) ? 'nonetur' : 'atribut']; }
    return X[{ IndexError: 'indeks', KeyError: 'kalit', ValueError: 'qiymat', ZeroDivisionError: 'nolga', RecursionError: 'chuqur', MemoryError: 'xotira', ModuleNotFoundError: 'modul', ImportError: 'modul', EOFError: 'input' }[t] || 'boshqa'];
  }
  function xatoK(x, kichik) { if (x.q && muh) { muh.xato(x.q); } var as = x.m.indexOf('|') >= 0 && x.tur === 'NameError' ? x.m.split('|').slice(2).join('|') : x.m; return '<h' + (kichik ? 3 : 2) + ' class="xs">' + e(x.q ? L('xq', { q: x.q }) : L('xs')) + '</h' + (kichik ? 3 : 2) + '><p>' + mat(sabab(x)) + '</p><p class="asl">' + e(L('asl')) + ': <code>' + e(x.tur + (as ? ': ' + as : '')) + '</code></p>'; }

  /* ---------- o'z misoli va qayta tiklash ---------- */
  function ostiYop() { var o = $('.osti'); if (o) { o.innerHTML = ''; var b = $('[data-a=sina]'); if (b) { b.setAttribute('aria-expanded', 'false'); } } }
  function sinaOch() {
    var b = $('[data-a=sina]'); if (b.getAttribute('aria-expanded') === 'true') { ostiYop(); return; } b.setAttribute('aria-expanded', 'true');
    $('.osti').innerHTML = '<form class="sin"><label for="sn">' + e(L('sinaS')) + ' <code>(' + e(M.p) + ')</code></label><div><input id="sn" autocomplete="off" autocapitalize="off" spellcheck="false" translate="no"><button class="tug">' + e(L('sinaB')) + '</button></div></form>';
    var s = $('#sn'); s.value = arg(M.s[0].a).slice(1, -1); s.focus();
  }
  function sinaT() {
    if (P.ish) { return; } var m = M, N = $('.nati'), a = $('#sn').value.replace(/[‘’ʻʼ]/g, "'").replace(/[“”„]/g, '"'); muh.xato(0); band(1);
    function yoz(h) { if (M === m && document.contains(N)) { band(0); N.innerHTML = h; korin(N); } }
    yubor({ t: 'sina', kod: muh.kod(), arg: a }, {
      sinash: 1, yuk: function (f) { if (M === m) { yukK(N, f); } }, bosh: function () { if (M === m) { N.innerHTML = '<p class="py">' + e(L('ket0')) + '</p>'; } }, bosqich: function () { }, tugadi: function () { band(0); }, nat: function (d) { yoz('<div class="nb yo">' + xatoK(d.x) + '</div>'); },
      vaqt: function () { yoz('<div class="nb yo"><h2>' + e(L('vaqt')) + '</h2><p>' + mat(L('vaqtS')) + '</p></div>'); }, xato: function () { yoz('<div class="nb yo"><h2>' + e(L('yukX')) + '</h2><p>' + e(L('yukXT')) + '</p></div>'); },
      kod: function (d) { yoz('<div class="nb yo">' + (d.yoq ? '<h2>' + e(L('yoqF')) + '</h2><p>' + mat(L('yoqFT', { p: m.p })) + '</p>' : xatoK(d.x)) + '</div>'); },
      sinov: function (d) { yoz(d.arg ? '<div class="nb yo"><p>' + e(L('sinaX')) + '</p><p class="asl"><code>' + e(d.x.tur + ': ' + d.x.m) + '</code></p></div>' : d.x ? '<div class="nb yo">' + xatoK(d.x) + chiqish(d.chiq) + '</div>' : '<div class="nb"><h3>' + e(L('sinaN')) + '</h3><pre class="chq">' + e(d.r) + '</pre>' + chiqish(d.chiq) + '</div>'); }
    });
  }
  function tikla() { var o = $('.osti'); o.innerHTML = '<div class="soq"><p>' + e(L('tiklaS')) + '</p><button type="button" class="tug" data-a="tiklaHa">' + e(L('tiklaHa')) + '</button><button type="button" class="mat-t" data-a="ostiYop">' + e(L('yoqB')) + '</button></div>'; $('[data-a=tiklaHa]').focus(); }

  /* ---------- hodisalar ---------- */
  function yol() { var h = decodeURIComponent(location.hash.slice(1)); return BY[h] || null; }
  function och(fok) {
    if (muh && M && saqT) { clearTimeout(saqT); saqT = 0; kodSaqla(M, muh.kod()); }
    if (P.ish) { oldir(); P.ish = null; } if (tasv) { tasv.yop(); tasv = null; } var m = yol(); M = muh = null;
    if (m) { masala(m); } else { bosh(); }
    if (fok) { scrollTo(0, 0); var h = $('#app h1'); if (h) { h.focus({ preventScroll: true }); } }
  }
  app.addEventListener('click', function (ev) {
    var a = ev.target.closest('[data-a]'), t = ev.target.closest('[data-tab]'), k = ev.target.closest('.ks'), s = ev.target.closest('[data-s]');
    if (t && t.getAttribute('role') === 'tab') { tab(t.getAttribute('data-tab')); return; }
    if (a) {
      var n = a.getAttribute('data-a');
      if (n === 'tek') { tekshir(); } else if (n === 'toxt') { toxtat(); } else if (n === 'sina') { sinaOch(); } else if (n === 'tikla') { tikla(); } else if (n === 'ostiYop') { ostiYop(); } else if (n === 'yol') { yolOch(); }
      else if (n === 'tiklaHa') { muh.qoy(boshKod(M)); ostiYop(); delete S.k[M.id]; saqla(); }
      else if (n === 'och') { a.parentNode.innerHTML = '<p>' + e(L('ochS')) + '</p><button type="button" class="tug xav" data-a="ochHa">' + e(L('ha')) + '</button><button type="button" class="mat-t" data-a="ochYoq">' + e(L('yoqB')) + '</button>'; $('[data-a=ochYoq]').focus(); }
      else if (n === 'ochYoq') { $('.nat').innerHTML = natija(); $('[data-a=och]').focus(); }
      else if (n === 'ochHa') { S = { y: {}, u: {}, h: {}, k: {}, kun: {}, mv: 0 }; saqla(); bosh(); var o = $('.oc'); o.innerHTML = '<p role="status" tabindex="-1">' + e(L('ochdi')) + '</p>'; o.firstChild.focus({ preventScroll: true }); }
      return;
    }
    if (k && matchMedia('(min-width:960px) and (hover:hover)').matches && s && s.classList.contains('tan')) { location.hash = k.getAttribute('data-m'); return; }
    if (s) { tanla(+s.getAttribute('data-s'), !!k || s.classList.contains('sek')); }
  });
  app.addEventListener('submit', function (ev) { ev.preventDefault(); sinaT(); });
  app.addEventListener('keydown', function (ev) {
    var g = ev.target.closest && ev.target.closest('.sek'), t = ev.target.closest && ev.target.closest('[role=tab]');
    if (g && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); tanla(+g.getAttribute('data-s')); }
    if (g && /^Arrow/.test(ev.key)) { ev.preventDefault(); var i = (+g.getAttribute('data-s') + (/Right|Down/.test(ev.key) ? 1 : 9)) % 10; tanla(i); document.querySelectorAll('.sek')[i].focus(); }
    if (t && /^Arrow(Left|Right)$/.test(ev.key)) { ev.preventDefault(); var h = [].filter.call(document.querySelectorAll('.tabl [role=tab]'), function (b) { return b.offsetWidth; }), n = h[(h.indexOf(t) + (ev.key === 'ArrowRight' ? 1 : h.length - 1)) % h.length]; tab(n.getAttribute('data-tab')); n.focus(); }
  });
  app.addEventListener('mouseover', function (ev) {
    var k = ev.target.closest('.ks'), q = ev.target.closest('.qat'), m = k || q, x = $('.xiz'); document.querySelectorAll('.ks.kor').forEach(function (b) { b.classList.remove('kor'); });
    if (!x) { return; } if (!m) { x.textContent = ''; return; } var ms = BY[m.getAttribute('data-m')]; x.textContent = nom(ms); var y = $('.ks[data-m="' + ms.id + '"]'); if (y) { y.classList.add('kor'); }
  });
  function sarlavha() { $('#nom').textContent = L('nom'); }
  window.addEventListener('hashchange', function () { och(true); });
  window.addEventListener('pagehide', function () { if (muh && M) { kodSaqla(M, muh.kod()); } });
  window.addEventListener('storage', function (ev) { if (ev.key === KEY && ev.newValue && !M) { try { S = Object.assign(S, JSON.parse(ev.newValue)); bosh(); } catch (x) { /* */ } } });
  matchMedia('(min-width:960px)').addEventListener('change', function () { if (M) { tab(app.getAttribute('data-tab') || 'sh'); } });
  if (window.I18N) { I18N.on(function () { var k = muh && muh.kod(), m = M; if (m && k != null) { kodSaqla(m, k); } sarlavha(); och(false); }); }
  sarlavha(); och(false);
  window.MA = { S: function () { return S; }, P: P, muh: function () { return muh; }, tartib: TARTIB, CHEK: CHEK };
})();
