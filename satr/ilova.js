/* Satr: sahifa. Hisob yadro.js da, raqamlar natija.js da. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, S = window.Satr, R = window.SatrNatija, morf = null, xato = false;
  var T = function (k, v) { return window.I18N ? I18N.t('st.' + k, v) : k; };
  var LAM = [0, 25, 50, 100, 200, 400, 800, 1600], PX = 18, QAT = 30;
  var NAMUNA = 'Oʻzbek tilida soʻz qoʻshimchalar hisobiga uzayadi: kitob, kitoblar, kitoblarimiz, kitoblarimizdan. Shuning uchun darsliklarimizning tor ustunlarida satr oxiri koʻpincha uzun soʻzning oʻrtasiga toʻgʻri keladi. Oʻzbekistondagi maktablarda foydalaniladigan nashrlarda bunday joylar har sahifada uchraydi. Soʻzni oʻzak bilan qoʻshimcha orasidan boʻlish mumkin, qoʻshimchaning oʻrtasidan boʻlish ham qoidaga zid emas. Satr ikkalasidan birinchisini tanlashga harakat qiladi, lekin buning evaziga soʻzlar orasidagi boʻshliqlarni haddan tashqari kengaytirib yubormaydi.';
  var h = { yozuv: 'eski', eni: 372, lam: 5, usul: 'B2', matn: NAMUNA };
  var cx = document.createElement('canvas').getContext('2d'), enK = {};
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function r1(x) { return (x < 0 ? -1 : 1) * Math.round(Math.abs(x) * 10 + 1e-6) / 10; }
  function son(x, n) { var s = n == null ? String(x) : x.toFixed(n), l = window.I18N ? I18N.lang() : 'uz'; return l === 'uz' || l === 'ru' ? s.replace('.', ',') : s; }
  function en(t) { if (enK[t] === undefined) { cx.font = PX + 'px "Satr Serif", serif'; enK[t] = cx.measureText(t).width; } return enK[t]; }

  /* ---------- matn -> so'zlar ---------- */
  var HARF = /^[a-zöğşçʼ]+$/, BOLAK = /[A-Za-zÀ-ɏЀ-ӿ'`´‘’ʻʼ′]+/g;
  function ogir(t, y) { return t.replace(BOLAK, function (m) { var o = S.oqi(m); return HARF.test(o.k) ? S.yoz(o.k, o.b, y).join('') : m; }); }
  function soz(x, y) {
    var m = x.match(/^([^A-Za-zÀ-ɏЀ-ӿ0-9]*)(.*?)([^A-Za-zÀ-ɏЀ-ӿ0-9'`´‘’ʻʼ′]*)$/), o = S.oqi(m[2]);
    if (!m[2] || !HARF.test(o.k)) return { matn: ogir(x, y), joy: [], bol: null };
    var r = S.yoz(o.k, o.b, y), t = S.tahlil(o.k, morf), bosh = o.b.filter(Boolean).length > 1;
    var joy = bosh ? [] : t.joy.map(function (p, i) { return { p: p, mos: t.mos[i] }; }).filter(function (j) { return r[j.p] !== ''; });
    joy.forEach(function (j) { j.a = m[1] + r.slice(0, j.p).join('') + '-'; j.z = r.slice(j.p).join('') + m[3]; });
    return { matn: m[1] + r.join('') + m[3], joy: joy, r: r, old: m[1], orqa: m[3] };
  }
  var sozK = {};
  function sozlar(t) { var id = h.yozuv + (morf ? 1 : 0) + t; if (sozK.id !== id) sozK = { id: id, v: t.trim().split(/\s+/).filter(Boolean).map(function (x) { return soz(x, h.yozuv); }) }; return sozK.v; }

  /* ---------- satrlash va chizish ---------- */
  function satrla(Z, usul, eni) {
    var e = en(' '), bosh = { en: e, cho: e / 2, qis: e / 3 }, c = en('-'), lam = LAM[h.lam];
    var z = Z.map(function (w) { return { en: en(w.matn), joy: usul === 'B0' ? [] : w.joy.map(function (j) { return { chap: en(j.a), ong: en(j.z), chiz: c, jar: 50 + (usul === 'U' && morf && !j.mos ? lam : 0) }; }) }; });
    return { z: z, L: usul === 'B0' || usul === 'B1' ? S.ochkoz(z, bosh, eni, usul === 'B1') : S.knuth(z, bosh, eni), e: e };
  }
  function chiz(el, son1, Z, usul) {
    var o = satrla(Z, usul, h.eni), z = o.z, L = o.L, K = el.__k || (el.__k = {}), bor = {}, ic = [], siy = 0, k = 0, mos = 0;
    function qoy(id, matn, x, y) {
      var s = K[id]; bor[id] = 1;
      if (!s) { s = K[id] = document.createElement('span'); el.appendChild(s); }
      if (s.__m !== matn) s.textContent = s.__m = matn;
      s.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y + 'px)';
    }
    L.forEach(function (l, q) {
      var B = [], i, oxir = q === L.length - 1;
      if (l.j1 >= 0) B.push([l.i1 + 'b', Z[l.i1].joy[l.j1].z, z[l.i1].joy[l.j1].ong]);
      for (i = l.i1 + (l.j1 >= 0 ? 1 : 0); i < l.i2; i++) B.push([i + 'a', Z[i].matn, z[i].en]);
      if (l.j2 >= 0) { B.push([l.i2 + 'a', Z[l.i2].joy[l.j2].a, z[l.i2].joy[l.j2].chap]); }
      var w = B.reduce(function (s, b) { return s + b[2]; }, 0), n = B.length - 1, g = n ? (h.eni - w) / n : 0, keng = !oxir && l.r > 1;
      if (oxir) g = Math.min(g, o.e); if (g < 0) g = o.e;
      if (keng) siy++;
      var x = 0, y = q * QAT;
      B.forEach(function (b, bi) { qoy(b[0], b[1], x, y); x += b[2]; if (bi < n) { if (keng) ic.push('<i class="bosh" style="width:' + Math.max(0, g - 4).toFixed(1) + 'px;transform:translate(' + (x + 2).toFixed(1) + 'px,' + y + 'px);opacity:' + Math.min(1, .35 + l.r / 5).toFixed(2) + '"></i>'); x += g; } });
      if (l.j2 >= 0) { k++; var m = Z[l.i2].joy[l.j2].mos; if (m) mos++; if (morf) ic.push('<i class="' + (m ? 'mos' : 'kes') + '" style="transform:translate(' + x.toFixed(1) + 'px,' + y + 'px)"></i>'); }
    });
    for (var id in K) if (!bor[id]) { K[id].remove(); delete K[id]; }
    if (!el.__i) { el.__i = document.createElement('div'); el.insertBefore(el.__i, el.firstChild); }
    el.__i.innerHTML = ic.join('');
    el.style.width = h.eni + 'px'; el.style.height = L.length * QAT + 'px';
    el.setAttribute('aria-label', Z.map(function (w) { return w.matn; }).join(' '));
    son1.innerHTML = [[L.length, T('s.sat')], [siy, T('s.siy')], [morf ? mos + '<small> / ' + k + '</small>' : '<small>' + k + '</small>', T('s.mos')]].map(function (a) { return '<div><dt>' + esc(a[1]) + '</dt><dd>' + a[0] + '</dd></div>'; }).join('');
  }
  function sigim() { var b = $('juft').querySelector(h.tab === 'oddiy' ? '[data-s=oddiy] .st-qog' : '[data-s=satr] .st-qog'), s = getComputedStyle(b); return Math.floor(b.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight)) - 18; }
  function taxta() {
    var mx = Math.min(560, sigim()); $('en').max = mx; if (h.eni > mx) h.eni = mx; if (h.eni < 170) h.eni = 170;
    $('en').value = h.eni; $('enq').textContent = son(h.eni / PX, 1) + ' em';
    $('lamq').textContent = h.lam === 0 ? T('lam0') : h.lam === 7 ? T('lamx') : LAM[h.lam];
    $('en').setAttribute('aria-valuetext', $('enq').textContent); $('lam').setAttribute('aria-valuetext', $('lamq').textContent);
    var Z = sozlar(h.matn); chiz($('m1'), $('s1'), Z, h.usul); chiz($('m2'), $('s2'), Z, 'U');
    var q = $('m2').parentNode; $('tut').style.left = parseFloat(getComputedStyle(q).paddingLeft) + h.eni + 19 + 'px';
  }
  var kut = 0; function sek() { if (!kut) kut = requestAnimationFrame(function () { kut = 0; taxta(); }); }

  /* tayyor matn */
  function chiq() {
    var f = $('faqat').checked;
    $('chiq').value = h.matn.split(/(\s+)/).map(function (x) {
      if (!x.trim()) return x; var w = soz(x, h.yozuv); if (!w.r) return w.matn;
      var p = {}; w.joy.forEach(function (j) { if (!f || j.mos) p[j.p] = 1; });
      return w.old + w.r.map(function (t, i) { return (p[i] ? '\u00ad' : '') + t; }).join('') + w.orqa;
    }).join('');
  }

  /* ---------- so'zning ichi ---------- */
  var MIS = ['kitoblarimizdan', 'oʻqituvchilarimizning', 'maktabimizda', 'singil', 'mashʼal', 'silindrik', 'kelajakdagi'];
  function ichi() {
    var x = $('soz').value.trim(), o = S.oqi(x), H = $('harf'), B = $('bol'); H.innerHTML = '';
    if (!x || !HARF.test(o.k)) { B.innerHTML = '<li><span>' + esc(T('r.xato')) + '</span></li>'; return; }
    var r = S.yoz(o.k, o.b, h.yozuv), t = S.tahlil(o.k, morf), m = t.m, joy = t.joy.map(function (p, i) { return { p: p, mos: t.mos[i] }; }).filter(function (j) { return r[j.p] !== ''; });
    var ch = [0].concat(m, [o.k.length]), s = '';
    for (var i = 0; i + 1 < ch.length; i++) {
      s += '<div class="m' + (i ? ' q' : '') + '" data-n="' + (morf ? esc(i === 0 ? T('ozak') : i === 1 ? T('qosh') : '') : '') + '">';
      for (var p = ch[i]; p < ch[i + 1]; p++) { var j = joy.filter(function (a) { return a.p === p; })[0]; if (j) s += '<span class="j' + (j.mos ? ' mos' : '') + '"></span>'; s += '<span>' + esc(r[p]) + '</span>'; }
      s += '</div>';
    }
    H.style.setProperty('--q', Math.max(17, Math.min(80, PX * (H.clientWidth - 4 * ch.length) / en(r.join('')) * .97)).toFixed(1) + 'px'); H.innerHTML = s;
    B.innerHTML = (!morf ? '<li><span>' + esc(T(xato ? 'yx' : 'r.yuk')) + '</span></li>' : '') + (joy.length ? joy.map(function (j) {
      return '<li><b>' + esc(r.slice(0, j.p).join('') + '-' + r.slice(j.p).join('')) + '</b><span>' + (morf ? '<i class="' + (j.mos ? 'b-mos' : 'b-kes') + '"></i>' + esc(T(j.mos ? 'r.mos' : m.length && j.p > m[0] ? 'r.qo' : 'r.oz')) : '') + '</span></li>';
    }).join('') : '<li><span>' + esc(T('r.yoq')) + '</span></li>');
    Array.prototype.forEach.call($('mis').children, function (b) { b.setAttribute('aria-pressed', S.oqi(b.textContent).k === o.k); });
  }
  function misol() { $('mis').innerHTML = MIS.map(function (x) { return '<button type="button">' + esc(ogir(x, h.yozuv)) + '</button>'; }).join(''); }

  /* ---------- alifbo eni ---------- */
  var GAP = 'Maktab kitoblari yangi alifboda chiqadi', YN = { kirill: 'k', eski: 'e', yangi: 'y' };
  function uch() {
    var E = $('uch'), Y = ['kirill', 'eski', 'yangi'], m = Y.map(function (y) { return ogir(GAP, y); }), w = m.map(en), px = Math.min(52, PX * E.clientWidth / Math.max.apply(0, w) * .99);
    E.innerHTML = Y.map(function (y, i) { return '<div class="q"><div class="t" style="font-size:' + px.toFixed(2) + 'px">' + esc(m[i]) + '</div><div class="n">' + esc(T(YN[y])) + (i ? ' <b>' + foiz(r1(100 * (w[i] / w[0] - 1))) + '</b> ' + esc(T('shu')) : '') + '</div></div>'; }).join('');
  }
  function foiz(x) { return (x < 0 ? '−' : '+') + son(Math.abs(x), 1) + '%'; }
  function jad(id, bosh, q) { $(id).innerHTML = '<table><thead><tr>' + bosh.map(function (b) { return '<th scope="col">' + esc(b) + '</th>'; }).join('') + '</tr></thead><tbody>' + q.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>'; }
  function svg(w, he, ic, nom) { return '<svg viewBox="0 0 ' + w + ' ' + he + '" role="group" aria-label="' + esc(nom) + '">' + ic + '</svg>'; }
  function tx(x, y, s, a, k) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'start') + '"' + (k ? ' class="k"' : '') + '>' + esc(s) + '</text>'; }
  function hd(t, ic) { return '<g data-h="' + esc(t) + '" tabindex="0" role="img" aria-label="' + esc(t.replace(/\n/g, ', ')) + '">' + ic + '</g>'; }
  var RING = 'fill="var(--card)" stroke="var(--iz)" stroke-width="2.5"';
  function leg(a) { return '<div class="st-leg">' + a.map(function (x) { return '<span><i style="' + x[0] + '"></i>' + esc(x[1]) + '</span>'; }).join('') + '</div>'; }
  var LR = 'border:2.5px solid var(--iz)', LM = 'background:var(--mos)', LI = 'background:var(--iz)';
  function graf() {
    var W = Math.max(290, $('g1').clientWidth), chap = 112, X = function (v) { return chap + (v - 86) / 14 * (W - chap - 16); }, s = '', NOM = { NotoSans: 'Noto Sans', NotoSerif: 'Noto Serif', OpenSans: 'Open Sans', PTSans: 'PT Sans', PTSerif: 'PT Serif', SourceSerif4: 'Source Serif 4' };
    var q = Object.keys(R.shrift).sort(function (a, b) { return R.shrift[a][1] - R.shrift[b][1]; });
    [88, 92, 96, 100].forEach(function (v) { s += '<line x1="' + X(v) + '" x2="' + X(v) + '" y1="4" y2="' + (q.length * 32 + 4) + '" stroke="var(--chet)" stroke-width="' + (v === 100 ? 2 : 1) + '"/>' + tx(X(v), q.length * 32 + 24, String(v), 'middle'); });
    q.forEach(function (f, i) {
      var a = R.shrift[f], y = i * 32 + 20, n = NOM[f] || f;
      s += hd(n + '\n' + T('e') + ': ' + son(a[0], 1) + '\n' + T('y') + ': ' + son(a[1], 1), '<rect class="hv" x="0" y="' + (y - 16) + '" width="' + W + '" height="32" rx="8"/>' + tx(0, y + 4, n, 'start', 1) + '<line x1="' + X(a[1]) + '" x2="' + X(100) + '" y1="' + y + '" y2="' + y + '" stroke="var(--chet)" stroke-width="2"/><circle cx="' + X(a[0]) + '" cy="' + y + '" r="5.5" ' + RING + '/><circle cx="' + X(a[1]) + '" cy="' + y + '" r="6" fill="var(--mos)" stroke="var(--card)" stroke-width="2"/>');
    });
    $('g1').innerHTML = leg([[LR, T('e')], [LM, T('y')], ['width:2px;border-radius:0;background:var(--mut)', T('k') + ' = 100']]) + svg(W, q.length * 32 + 30, s, T('a.g'));
    jad('j1', [T('shr'), T('k'), T('e'), T('y')], q.map(function (f) { return [NOM[f] || f, '100', son(R.shrift[f][0], 1), son(R.shrift[f][1], 1)]; }));

    W = Math.max(270, $('g2').clientWidth); var H = 250, U = Object.keys(R.ustun), b = (W - 30) / U.length, Y = function (v) { return H - 30 - v / 60 * (H - 54); }, bw = Math.min(26, b / 3.2); s = '';
    [0, 20, 40, 60].forEach(function (v) { s += '<line x1="30" x2="' + W + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="var(--chet)"/>' + tx(22, Y(v) + 4, String(v), 'end'); });
    U.forEach(function (u, i) {
      var c = 30 + b * (i + .5), a = R.ustun[u], bar = function (x, v, f) { var y = Y(v), z = Y(0); return '<path d="M' + x + ' ' + z + 'V' + (y + 4) + 'q0-4 4-4h' + (bw - 8) + 'q4 0 4 4V' + z + 'z" fill="' + f + '"/>'; };
      s += hd(T('em', { n: u }) + '\n' + T('odd') + ': ' + son(a.B2[0], 1) + '\nSatr: ' + son(a.U[0], 1), '<rect class="hv" x="' + (c - b / 2 + 3) + '" y="0" width="' + (b - 6) + '" height="' + (H - 30) + '" rx="10"/>' + bar(c - bw - 1, a.B2[0], 'var(--iz)') + bar(c + 1, a.U[0], 'var(--mos)') + tx(c + 1 + bw / 2, Y(a.U[0]) - 7, son(Math.round(a.U[0])), 'middle', 1)) + tx(c, H - 9, T('em', { n: u }), 'middle');
    });
    $('g2').innerHTML = leg([[LI, T('odd') + ', %'], [LM, 'Satr, %']]) + svg(W, H, s, T('t.g1'));
    jad('j2', [T('ust'), T('odd') + ', %', 'Satr, %'], U.map(function (u) { return [T('em', { n: u }), son(R.ustun[u].B2[0], 1), son(R.ustun[u].U[0], 1)]; }));

    W = Math.max(270, $('g3').clientWidth); H = 274; var X3 = function (v) { return 34 + (v - 1.05) / .14 * (W - 60); }, Y3 = function (v) { return H - 48 - (v - 32) / 16 * (H - 70); }; s = '';
    [35, 40, 45].forEach(function (v) { s += '<line x1="30" x2="' + W + '" y1="' + Y3(v) + '" y2="' + Y3(v) + '" stroke="var(--chet)"/>' + tx(22, Y3(v) + 4, String(v), 'end'); });
    [1.05, 1.1, 1.15].forEach(function (v) { s += tx(X3(v), H - 26, son(v, 2), 'middle'); }); s += tx((W + 30) / 2, H - 5, T('xT'), 'middle');
    s += '<polyline fill="none" stroke="var(--mos)" stroke-width="2" stroke-linejoin="round" points="' + R.egri.map(function (e) { return X3(e[2]) + ',' + Y3(e[1]); }).join(' ') + '"/>';
    R.egri.forEach(function (e) {
      var t = e[0] === R.lam, x = X3(e[2]), y = Y3(e[1]);
      s += hd(T('kuch') + ': ' + e[0] + '\n' + T('yA') + ': ' + son(e[1], 1) + '\n' + T('xT') + ': ' + son(e[2], 2), '<circle class="hv" cx="' + x + '" cy="' + y + '" r="16"/><circle cx="' + x + '" cy="' + y + '" r="' + (t ? 8 : 5) + '" ' + (e[0] ? 'fill="var(--mos)" stroke="var(--card)" stroke-width="2"' : RING) + '/>') + (t ? tx(x + 14, y + 16, T('tan') + ': ' + e[0], 'start', 1) : e[0] === 0 ? tx(x + 10, y + 18, T('odd'), 'start', 1) : e[0] === 1600 ? tx(x - 13, y - 4, '1600', 'end') : '');
    });
    $('g3').innerHTML = leg([[LM, T('yA')]]) + svg(W, H, s, T('t.g2'));
    var u = R.usul, qat = function (n, a) { return [n, son(a[0], 1), son(a[1], 2)]; };
    jad('j3', [T('us'), T('yA'), T('xT')], [qat(T('u.b1x'), u.B1)].concat(R.egri.map(function (e) { return [e[0] ? 'Satr, ' + e[0] : T('odd'), son(e[1], 1), son(e[2], 2)]; }), [qat(T('p3'), u.B3)]));
  }
  function raqam() {
    $('raq').innerHTML = [[R.belgi, 'q1'], [R.eski_kirill, 'q2'], [R.yangi_eski[0], 'q3']].map(function (a) { return '<div><b>' + foiz(r1(a[0])) + '</b><span>' + esc(T(a[1])) + '</span></div>'; }).join('');
    var f = function (x) { return son(r1(Math.abs(x)), 1); }, HA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13l5 5L20 6"/></svg>', YQ = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>', u = R.usul;
    $('gip').innerHTML = [[1, 'h1', { a: f(R.yangi_eski[0]), b: f(R.yangi_eski[1]) }], [0, 'h2', { a: f(R.yangi_kirill[0]) }], [1, 'h3', { a: f(u.B2[0]) }], [0, 'h4', { a: f(u.U[0] - u.B2[0]), b: f(R.CI.dA[0]), c: f(R.CI.dA[1]), d: f(100 * (u.U[1] / u.B2[1] - 1)), e: f(R.ustun[32].U[0] - R.ustun[32].B2[0]) }]].map(function (g) {
      return '<li class="' + (g[0] ? 'h' : 'y') + '"><em>' + (g[0] ? HA : YQ) + esc(T(g[0] ? 'h.ha' : 'h.yoq')) + '</em><b>' + esc(T(g[1])) + '</b><span>' + esc(T(g[1] + 'n', g[2])) + '</span></li>';
    }).join('');
  }
  function hamma() { taxta(); misol(); ichi(); uch(); raqam(); graf(); chiq(); }

  /* ---------- hodisalar ---------- */
  function tanla(q, a, v) { Array.prototype.forEach.call(q.children, function (b) { b.setAttribute('aria-pressed', b.getAttribute(a) === v); }); }
  $('yozuv').onclick = function (e) { var b = e.target.closest('[data-y]'); if (!b) return; var s = S.oqi($('soz').value.trim()); h.yozuv = b.getAttribute('data-y'); tanla(this, 'data-y', h.yozuv); if (HARF.test(s.k)) $('soz').value = S.yoz(s.k, s.b, h.yozuv).join(''); taxta(); misol(); ichi(); chiq(); };
  $('tab').onclick = function (e) { var b = e.target.closest('[data-t]'); if (!b) return; h.tab = b.getAttribute('data-t'); $('juft').setAttribute('data-t', h.tab); tanla(this, 'data-t', h.tab); taxta(); };
  $('usul').onchange = function () { h.usul = this.value; taxta(); };
  $('usul').value = h.usul;
  $('en').oninput = function () { document.body.classList.add('sur'); h.eni = +this.value; sek(); };
  $('en').onchange = function () { document.body.classList.remove('sur'); };
  $('lam').oninput = function () { h.lam = +this.value; sek(); };
  var tut = $('tut'), sx = 0, s0 = 0;
  tut.onpointerdown = function (e) { sx = e.clientX; s0 = h.eni; try { tut.setPointerCapture(e.pointerId); } catch (x) { /* eski brauzer */ } tut.__f = 1; document.body.classList.add('sur'); e.preventDefault(); tut.focus({ preventScroll: true }); };
  tut.onpointermove = function (e) { if (tut.__f) { h.eni = Math.max(170, Math.min(+$('en').max, Math.round(s0 + e.clientX - sx))); sek(); } };
  tut.onpointerup = tut.onpointercancel = function () { tut.__f = 0; document.body.classList.remove('sur'); };
  tut.onkeydown = function (e) { var d = e.key === 'ArrowRight' ? 6 : e.key === 'ArrowLeft' ? -6 : 0; if (d) { e.preventDefault(); h.eni = Math.max(170, Math.min(+$('en').max, h.eni + d)); taxta(); } };
  $('qoy').onclick = function () { var v = $('matn').value.trim(); if (!v) { $('matn').focus(); $('nxab').textContent = T('bosh'); return; } $('nxab').textContent = ''; h.matn = v; taxta(); chiq(); document.querySelector('.st-taxta').scrollIntoView({ block: 'start' }); };
  $('namuna').onclick = function () { h.matn = NAMUNA; $('matn').value = ''; taxta(); chiq(); };
  $('faqat').onchange = chiq;
  $('nusxa').onclick = function () {
    var c = $('chiq'), ok = function () { $('nxab').textContent = T('nus'); }, yoq = function () { $('nxab').textContent = T('nx'); };
    function eski() { c.focus(); c.select(); try { document.execCommand('copy') ? ok() : yoq(); } catch (e) { yoq(); } }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(c.value).then(ok, eski); else eski();
  };
  $('soz').oninput = ichi;
  $('mis').onclick = function (e) { var b = e.target.closest('button'); if (b) { $('soz').value = b.textContent; ichi(); } };
  var tip = $('tip');
  function tipQ(g, x, y) { tip.textContent = g.getAttribute('data-h'); tip.hidden = false; var b = tip.getBoundingClientRect(); tip.style.left = Math.max(8, Math.min(innerWidth - b.width - 8, x + 14)) + 'px'; tip.style.top = Math.max(8, y - b.height - 12) + 'px'; }
  document.addEventListener('pointermove', function (e) { var g = e.target.closest && e.target.closest('[data-h]'); if (g) tipQ(g, e.clientX, e.clientY); else tip.hidden = true; });
  document.addEventListener('focusin', function (e) { var g = e.target.closest && e.target.closest('[data-h]'); if (g) { var b = g.getBoundingClientRect(); tipQ(g, b.left + b.width / 2, b.top); } else tip.hidden = true; });
  document.addEventListener('scroll', function () { tip.hidden = true; }, { passive: true });
  var kw = 0; addEventListener('resize', function () { if (innerWidth !== kw) { kw = innerWidth; taxta(); ichi(); uch(); graf(); } }); kw = innerWidth;
  if (window.I18N) I18N.on(hamma);

  hamma();
  if (document.fonts) document.fonts.load(PX + 'px "Satr Serif"', 'aşğқ').then(function () { enK = {}; taxta(); ichi(); uch(); });
  var sc = document.createElement('script'); sc.src = 'malumot.js'; sc.async = true;
  sc.onload = function () { morf = new S.Morf(window.SatrMalumot); window.SatrMalumot = null; taxta(); ichi(); chiq(); };
  sc.onerror = function () { xato = true; ichi(); };
  document.body.appendChild(sc);
})();
