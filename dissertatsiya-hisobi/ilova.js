/* Dissertatsiya hisobi: ekran. Sahifa muallif Google hisobi bilan kirgandagina ochiladi (rolni ../sso.js aniqlaydi).
   Bu faqat ko'rinishni yopadi: sahifa kodi statik saytda ochiq, shuning uchun unda hech qanday haqiqiy ma'lumot yo'q.
   KALIT "__" bilan boshlanadi: sso.js bunday kalitni bulutga ko'chirmaydi, kiritilgan jadvallar qurilmada qoladi. */
(function () {
  'use strict';
  var TH = window.TH, H = TH.H, A = TH.A, N = H.N, D = document, KALIT = '__dissertatsiya-hisobi', MAKS = { obj: 60, mez: 20 };
  var HA, asl = null, R = null, tab = 'obj', gt = 'song', orqa = [], ochiq = false, oxirgi = null;
  TH.lang = 'uz';
  function $(i) { return D.getElementById(i); }
  function x(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function tq(s) { return TH.tutuq(s); }
  function nus(o) { return JSON.parse(JSON.stringify(o)); }

  /* ---------- saqlash ---------- */
  function shakl(o) { /* begona yoki eski faylni tartibga keltirish */
    var y = H.yangi(); if (!o || typeof o !== 'object') return null; if (!Array.isArray(o.obj) || !Array.isArray(o.mez)) return null;
    function m(v, n) { return String(v === null || v === undefined || typeof v === 'object' ? '' : v).slice(0, n); } function k(a, n) { a = Array.isArray(a) ? a : []; var r = []; for (var i = 0; i < n; i++) r.push(m(a[i], 120)); return r; }
    ['mavzu', 'metodika', 'bolim', 'kim', 'yu', 'or'].forEach(function (z) { if (o[z] !== undefined) y[z] = m(o[z], 300); }); y.xom = m(o.xom, 2e6); y.usul = o.usul === 'xom' ? 'xom' : 'jadval'; y.namuna = o.namuna === true;
    y.obj = o.obj.slice(0, MAKS.obj).map(function (r) { return { q: k(r && r.q, 9), k: k(r && r.k, 12) }; }); y.mez = o.mez.slice(0, MAKS.mez).map(function (r) { return { nom: m(r && r.nom, 120), k: k(r && r.k, 12) }; });
    if (!y.obj.length) y.obj.push(H.qatorObj()); if (!y.mez.length) y.mez.push(H.qatorMez()); return y;
  }
  function saqla() { if (HA.namuna) return; try { localStorage.setItem(KALIT, JSON.stringify(HA)); } catch (e) { hol("Brauzer ma'lumotni saqlay olmadi. «Nusxa saqlash» tugmasidan foydalaning."); } }
  function ol() { try { return shakl(JSON.parse(localStorage.getItem(KALIT) || 'null')); } catch (e) { return null; } }
  function iz() { orqa.push({ h: nus(HA), a: asl && nus(asl) }); if (orqa.length > 30) orqa.shift(); $('qayt').disabled = false; }
  function hol(s, id) { $(id || 'hol').textContent = tq(s); }
  function bormi() { var h = nus(HA), b = nus(H.yangi()); delete h.v; delete b.v; h.usul = b.usul; return JSON.stringify(h) !== JSON.stringify(b); }

  /* o'ylab topilgan namuna, hech kimning tajribasi emas */
  function namuna() {
    var s = function (a) { return a.map(String); }, y = H.yangi(); y.namuna = true; y.mavzu = 'Namuna mavzu'; y.metodika = 'Namuna metodikasi';
    y.obj = [[['1-muassasa', 'M1', "1-yo'nalish", '2-kurs', '', '15', '', '201-guruh', ''], [6, 12, 11, 13, 13, 5, 7, 8, 11, 12, 12, 10]], [['', '', '', '', '', '', '15', '202-guruh', ''], null], [['', '', '', '3-kurs', '', '15', '', '301-guruh', ''], null], [['', '', '', '', '', '', '15', '302-guruh', ''], null], [['2-muassasa', 'M2', "2-yo'nalish", '2-kurs', '', '16', '15', '', '31'], [6, 13, 12, 13, 14, 6, 6, 8, 12, 12, 12, 10]], [['', '', '', '3-kurs', '', '16', '15', '', '31'], null], [['3-muassasa', 'M3', "3-yo'nalish", '3-kurs', '', '28', '28', '', '56'], [6, 11, 11, 12, 11, 5, 6, 7, 10, 11, 12, 10]]].map(function (r) { return { q: r[0], k: r[1] ? s(r[1]) : H.bosh12() }; });
    y.mez = [['Motivatsion', [20, 38, 35, 38, 35, 14, 20, 24, 33, 35, 35, 29]], ['Kognitiv', [18, 36, 33, 37, 39, 17, 19, 23, 32, 34, 37, 31]], ['Faoliyatli', [16, 34, 34, 39, 40, 17, 18, 22, 34, 36, 36, 30]]].map(function (r) { return { nom: r[0], k: s(r[1]) }; }); return y;
  }

  /* ---------- daftar ---------- */
  var TB = [['obj', 1, 'Obyektlar'], ['mez', 2, 'Mezonlar'], ['kes', 3, 'Muassasalar']];
  function bl() { return H.kes(HA.bolim) || '3.2'; }
  function tablar() { $('tab').innerHTML = TB.map(function (t) { return '<button type="button" role="tab" id="t-' + t[0] + '" aria-controls="jad" aria-selected="' + (t[0] === tab) + '" tabindex="' + (t[0] === tab ? 0 : -1) + '" data-k="' + t[0] + '"><b>' + x(bl() + '.' + t[1]) + '</b>' + t[2] + '</button>'; }).join(''); }
  function kir(j, i, c, v, nom) { return '<input data-j="' + j + '" data-i="' + i + '" data-c="' + c + '" value="' + x(v) + '" aria-label="' + x(nom) + '" autocomplete="off" spellcheck="false" maxlength="120"' + (j === 'obj' && (c < 4 || c === 7) || c < 0 ? '' : ' inputmode="numeric"') + '>'; }
  var GN = ['Tajriba guruhi', 'Nazorat guruhi'], DN = ['yuqori', "o'rta", 'quyi'], BN = ["tajriba avvali", "tajriba so'ngi"];
  function bosh12(sar, och) { return '<thead><tr><th class="n1" rowspan="3">' + sar + '</th><th class="g" colspan="6"><i style="--c:var(--g1)"></i>Tajriba guruhi</th><th class="g s1" colspan="6"><i style="--c:var(--g2)"></i>Nazorat guruhi</th>' + (och ? '<th rowspan="3"></th>' : '') + '</tr><tr>' + [0, 1].map(function (g) { return DN.map(function (d, i) { return '<th colspan="2"' + (g && !i ? ' class="s1"' : '') + '>' + H.bir(d) + '</th>'; }).join(''); }).join('') + '</tr><tr>' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<th' + (i === 3 ? ' class="s1"' : '') + ' title="Tajriba avvali">avval</th><th title="Tajriba so\'ngi">so\'ng</th>'; }).join('') + '</tr></thead>'; }
  function k12(j, i, k, nom, oqi) { return k.map(function (v, c) { var cl = (c % 2 ? c < 6 ? 'sg' : 'sn' : '') + (c === 6 ? ' s1' : ''); return oqi ? '<td class="o ' + cl + '">' + x(v) + '</td>' : '<td class="' + cl + '">' + kir(j, i, c, v, nom + ', ' + GN[c > 5 ? 1 : 0] + ', ' + DN[(c % 6) >> 1] + ', ' + BN[c % 2]) + '</td>'; }).join(''); }
  function och(j, i) { return '<td><button type="button" class="och" data-och="' + j + '" data-i="' + i + '" aria-label="' + (i + 1) + '-qatorni o\'chirish">×</button></td>'; }
  /* obyektlar jadvali: ko'rinish tartibi ma'lumotdagi tartibdan farq qiladi */
  var yangiM = -1; /* hali bo'sh turgan yangi muassasa qatori */
  var OT = [0, 1, 2, 3, 7, 4, 8, 5, 6], ON = ['Muassasa', 'Qisqartma', "Yo'nalish", 'Kurs', 'Guruhlar soni', 'Tajriba', 'Nazorat', 'Guruh', 'Talabalar soni'];
  function obyektlar(ob, xm) {
    var ox = {}, tb = function (i) { return H.bosh(ob[i].q) && H.bosh(ob[i].k); }; R.M.forEach(function (m, a) { var o = (a + 1 < R.M.length ? R.M[a + 1].i : ob.length) - 1; if (yangiM > m.i && yangiM <= o && tb(yangiM)) o = yangiM - 1; ox[o] = m.i; });
    return '<table class="ob"><thead><tr>' + OT.map(function (c) { return '<th class="' + (c ? c === 5 || c === 6 ? 'g' : '' : 'n1') + '">' + (c === 5 || c === 6 ? '<i style="--c:var(--g' + (c - 4) + ')"></i>' : '') + ON[c] + '</th>'; }).join('') + (xm ? '' : '<th></th>') + '</tr></thead><tbody>' + ob.map(function (r, i) {
      return '<tr>' + OT.map(function (c) { var cl = !c ? 'n1 m' : c < 4 || c === 7 ? 'm' : c === 5 ? 'sg' : c === 6 ? 'sn' : ''; return xm ? '<td class="' + (c ? 'o ' : '') + cl + '">' + (c ? x(r.q[c]) : '<span>' + x(r.q[c]) + '</span>') + '</td>' : '<td class="' + cl + '">' + kir('obj', i, c, r.q[c], (i + 1) + '-qator, ' + ON[c]) + '</td>'; }).join('') + (xm ? '' : och('obj', i)) + '</tr>' + (ox[i] === undefined ? '' : '<tr class="jm" data-jm="' + ox[i] + '"><td class="n1" colspan="5">Jami</td><td></td><td></td><td></td><td></td>' + (xm ? '' : '<td></td>') + '</tr>');
    }).join('') + '</tbody><tfoot><tr id="jam"></tr></tfoot></table>';
  }
  /* yozilmagan katakda xira yozuv: yuqoridan olingan nom yoki dastur hisoblagan son (qiymat emas) */
  function golatlar(J) {
    var P = {}; function qo(i, c, a) { P[i + '.' + c] = a === null || a === undefined || a !== a ? '' : String(a); }
    R.M.forEach(function (m) { var yo = ''; m.qt.forEach(function (b, bi) { yo = b.yon || yo; b.qa.forEach(function (z, k) { if (z.i !== m.i) qo(z.i, 0, m.qis); if (bi || k) { if (yo) qo(z.i, 2, yo); } if (k) qo(z.i, 3, b.kurs); var u = b.umum && !k, n = u ? b.n : z.n; qo(z.i, 4, u ? b.g : z.g); qo(z.i, 5, n[0]); qo(z.i, 6, n[1]); qo(z.i, 8, H.bor(n[0]) && H.bor(n[1]) ? n[0] + n[1] : null); }); }); });
    [].forEach.call(J.querySelectorAll('input[data-j="obj"]'), function (t) { t.placeholder = P[t.dataset.i + '.' + t.dataset.c] || ''; });
  }
  function tuzilma() { return JSON.stringify(R.M.map(function (m) { return [m.i, m.qt.map(function (b) { return b.qa.length; })]; })); }
  function daftar() { /* jadval qayta chizilganda yozilayotgan katak va kursor joyida qoladi */
    var f = D.activeElement, e = f && f.dataset && f.dataset.j ? [f.dataset.j, f.dataset.i, f.dataset.c, f.selectionStart, f.selectionEnd] : null; daftar0();
    if (e) { var t = $('jad').querySelector('input[data-j="' + e[0] + '"][data-i="' + e[1] + '"][data-c="' + e[2] + '"]'); if (t) { t.focus({ preventScroll: true }); t.setSelectionRange(e[3], e[4]); } }
  }
  function daftar0() {
    var xm = HA.usul === 'xom', s = '', J = $('jad'), sl = J.scrollLeft; tablar(); $('xom').hidden = !xm; $('exc').hidden = false; $('xl').textContent = xm ? 'Faylni ochish' : 'Excel fayldan olish'; [].forEach.call($('usul').children, function (b) { var t = b.dataset.v === HA.usul; b.setAttribute('aria-checked', t); b.tabIndex = t ? 0 : -1; });
    var ob = xm ? R.xom.obj : HA.obj, mz = xm ? R.xom.mez : HA.mez;
    if (xm && !ob.length) s = '<p class="bosh">Baholar kiritilgach, jadvallarni dastur yig\'adi.</p>';
    else if (tab === 'obj') s = obyektlar(ob, xm);
    else if (tab === 'mez') s = '<table>' + bosh12('Mezon', !xm) + '<tbody>' + mz.map(function (r, i) { return '<tr><td class="n1 m">' + (xm ? '<span>' + x(r.nom) + '</span>' : kir('mez', i, -1, r.nom, (i + 1) + '-mezon nomi')) + '</td>' + k12('mez', i, r.k, r.nom || (i + 1) + '-mezon', xm) + (xm ? '' : och('mez', i)) + '</tr>'; }).join('') + '</tbody><tfoot><tr id="jam"></tr></tfoot></table>';
    else s = R.M.length ? '<table>' + bosh12('Muassasa') + '<tbody>' + R.M.map(function (m) { return '<tr><td class="n1"><span>' + x(m.qis || (m.i + 1) + '-qator') + '</span></td>' + k12('kes', m.i, (xm ? R.xom.obj : HA.obj)[m.i].k, m.qis || (m.i + 1) + '-qator', xm) + '</tr>'; }).join('') + '</tbody><tfoot><tr id="jam"></tr></tfoot></table>' : '<p class="bosh">Avval muassasalarni ' + x(bl()) + '.1-jadvalga yozing.</p>';
    J.innerHTML = s; J.scrollLeft = sl;
    $('tag').innerHTML = xm || tab === 'kes' ? '' : tab === 'mez' ? '<button type="button" class="th-k" data-q="mez">Mezon qo\'shish</button>' : [['muas', 'Muassasa'], ['kurs', 'Kurs'], ['gur', 'Guruh']].map(function (z) { return '<button type="button" class="th-k" data-q="' + z[0] + '">' + z[1] + ' qo\'shish</button>'; }).join(''); $('tag').hidden = !$('tag').innerHTML;
    $('tagi').textContent = tq(xm ? "Jadvallarni dastur baholardan o'zi yig'di." : tab === 'obj' ? "Sonni guruhlar bo'yicha yoki kursga umumiy yozing. Kurs va guruh turgan qatoringizdagi muassasaga qo'shiladi." : tab === 'mez' ? "Har mezonda uch daraja yig'indisi guruhdagi odamlar soniga teng bo'lishi kerak. Excel'dan nusxalab qo'yish mumkin (Ctrl+V)." : "Bu jadval jami mezonlar o'rtachasiga teng bo'lishi kerak. Keyingi hisob shu jamidan chiqadi."); belgila();
  }
  /* faqat jami qator va xato belgilari: yozish paytida jadval qayta chizilmaydi */
  function belgila() {
    var J = $('jad'), q = $('jam'); function y(v) { return H.bor(v) ? A.butun(v) : '—'; }
    if (q) q.innerHTML = tab === 'obj' ? '<td class="n1">Umumiy jami</td><td colspan="4"></td>' + [R.gur, R.jam, R.n[0], R.n[1]].map(function (a) { return '<td>' + y(a) + '</td>'; }).join('') + (HA.usul === 'xom' ? '' : '<td></td>') : '<td class="n1">' + (tab === 'mez' ? HA.usul === 'xom' ? 'Umumiy daraja' : "O'rtacha" : 'Jami') + '</td>' + (tab === 'mez' ? HA.usul === 'xom' && R.xom.umum || R.O : R.J).map(function (v, i) { return '<td' + (i === 6 ? ' class="s1"' : '') + '>' + y(v) + '</td>'; }).join('') + (tab === 'mez' && HA.usul !== 'xom' ? '<td></td>' : '');
    if (tab === 'obj') { [].forEach.call(J.querySelectorAll('[data-jm]'), function (t) { var m = R.M.filter(function (z) { return z.i === +t.dataset.jm; })[0]; if (m) [m.g, m.j, m.n[0], m.n[1]].forEach(function (a, c) { t.children[c + 1].textContent = y(a); }); }); if (HA.usul !== 'xom') golatlar(J); }
    [].forEach.call(J.querySelectorAll('td.x'), function (t) { t.classList.remove('x'); });
    R.tek.forEach(function (t) { if (t.tur === 'xato' && t.joy) { var e = kat(t.joy); if (e) e.parentNode.classList.add('x'); } });
  }
  function kat(j) { return $('jad').querySelector('input[data-j="' + j[0] + '"][data-i="' + j[1] + '"][data-c="' + (j[0] === 'mez' && j[2] === 0 && !HA.mez[j[1]].nom ? 0 : j[2]) + '"]'); }

  function qoy(j, i, c, v) { v = String(v).slice(0, 120); if (j === 'obj') HA.obj[i].q[c] = v; else if (j === 'mez') { if (c < 0) HA.mez[i].nom = v; else HA.mez[i].k[c] = v; } else HA.obj[i].k[c] = v; }
  /* matritsani (Excel'dan) jadvalga joylash. Chapdan o'ngga, bosilgan katakdan boshlab. */
  function joyla(m, j, i, c) {
    iz(); var n = 0, tash = 0, ch = j === 'obj' ? 9 : 12, ob = j === 'obj', c0 = ob ? OT.indexOf(c) : c, sat = j === 'kes' ? R.M.map(function (z) { return z.i; }) : null, i0 = sat ? sat.indexOf(i) : i;
    m.forEach(function (q, a) { var i1 = i0 + a; if (sat) { if (i1 >= sat.length) { tash++; return; } i1 = sat[i1]; } else { var L = HA[j]; while (L.length <= i1 && L.length < MAKS[j]) L.push(j === 'obj' ? H.qatorObj() : H.qatorMez()); if (i1 >= L.length) { tash++; return; } } q.forEach(function (v, b) { var c1 = c0 + b; if (c1 >= ch) return; if (ob) c1 = OT[c1]; v = String(v === null || v === undefined ? '' : v).trim(); if (/^[+-]?\d+[.,]\d+(e[+-]?\d+)?$/i.test(v)) { var s = A.katak(v); if (Math.abs(s - Math.round(s)) < 1e-9) v = String(Math.round(s)); } qoy(j, i1, c1, v); n++; }); });
    hamma(); hol(n + " ta katak qo'yildi." + (tash ? ' ' + tash + ' ta qator sig\'madi: avval muassasalarni kiriting.' : ''));
  }
  $('jad').addEventListener('input', function (e) { var t = e.target; if (!t.dataset.j) return; qoy(t.dataset.j, +t.dataset.i, +t.dataset.c, t.value); kechik(); });
  $('jad').addEventListener('focusin', function (e) { var t = e.target; if (!t.dataset.j) return; oxirgi = [t.dataset.j, +t.dataset.i, +t.dataset.c]; t.select(); });
  $('jad').addEventListener('change', function (e) { if (e.target.dataset.j === 'obj' && +e.target.dataset.c < 2) { R = H.hisobla(HA); } });
  $('jad').addEventListener('paste', function (e) { var t = e.target, s = (e.clipboardData || window.clipboardData).getData('text'); if (!t.dataset.j || !/[\t\n]/.test(s.replace(/\r?\n$/, ''))) return; e.preventDefault(); joyla(s.replace(/\r/g, '').replace(/\n$/, '').split('\n').map(function (q) { return q.split('\t'); }), t.dataset.j, +t.dataset.i, +t.dataset.c); });
  $('jad').addEventListener('keydown', function (e) {
    var t = e.target; if (!t.dataset.j) return; var d = { ArrowDown: 1, Enter: 1, ArrowUp: -1 }[e.key], a; if (e.key === 'Enter' && e.shiftKey) d = -1;
    if (d) { a = [].slice.call($('jad').querySelectorAll('input[data-c="' + t.dataset.c + '"]')); var i = a.indexOf(t) + d; e.preventDefault(); if (a[i]) a[i].focus(); return; }
    d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; var hd = t.selectionStart === 0 && t.selectionEnd === t.value.length; if (!hd && (d > 0 ? t.selectionStart !== t.value.length : t.selectionEnd !== 0)) return;
    a = [].slice.call(t.closest('tr').querySelectorAll('input')); i = a.indexOf(t) + d; if (a[i]) { e.preventDefault(); a[i].focus(); }
  });
  $('jad').addEventListener('click', function (e) {
    var b = e.target.closest('[data-och]'); if (!b) return; var j = b.dataset.och, i = +b.dataset.i, L = HA[j]; iz();
    if (j === 'obj') { var r = L[i], k = L[i + 1]; if ((r.q[0] || r.q[1]) && k && !k.q[0] && !k.q[1]) { k.q[0] = r.q[0]; k.q[1] = r.q[1]; k.k = r.k; } if (k && !k.q[2] && !k.q[3] && k.q[7]) { k.q[2] = r.q[2]; k.q[3] = r.q[3]; } else if (k && !k.q[2] && k.q[0] === r.q[0]) k.q[2] = r.q[2]; }
    L.splice(i, 1); if (!L.length) L.push(j === 'obj' ? H.qatorObj() : H.qatorMez()); hamma(); hol("Qator o'chirildi. «Qaytarish» tugmasi bilan tiklash mumkin.");
  });
  $('tag').addEventListener('click', function (e) {
    var k = e.target.dataset.q; if (!k) return; var L = HA[tab]; if (L.length >= MAKS[tab]) return hol("Bundan ortiq qator qo'shib bo'lmaydi."); iz();
    if (k === 'mez') { L.push(H.qatorMez()); hamma(); return katga('mez', L.length - 1, -1); }
    /* kurs va guruh oxirgi bosilgan katakdagi muassasaga (kursga) qo'shiladi */
    var o = oxirgi && oxirgi[0] === 'obj' && oxirgi[1] < L.length ? oxirgi[1] : L.length - 1, M = R.M.filter(function (m) { return m.i <= o; }).pop(), n = L.length, c = 0;
    if (k !== 'muas' && M) { var B = M.qt.filter(function (b) { return b.i <= o; }).pop() || M.qt[0], son = function (b) { return b.qa[b.qa.length - 1].i; }; n = (k === 'kurs' ? son(M.qt[M.qt.length - 1]) : son(B)) + 1; c = k === 'kurs' ? 3 : 7;
      if (k === 'gur' && !B.gr.length && !B.umum && !L[B.i].q.slice(4).some(function (z) { return String(z).trim(); })) { hol('Guruh nomini shu qatorga yozing, keyingisini yana «Guruh qo\'shish» bilan oching.'); orqa.pop(); return katga('obj', B.i, 7); } }
    L.splice(n, 0, H.qatorObj()); yangiM = c ? yangiM >= n ? yangiM + 1 : yangiM : n; hamma(); katga('obj', n, c);
  });
  function katga(j, i, c) { var t = $('jad').querySelector('input[data-j="' + j + '"][data-i="' + i + '"][data-c="' + c + '"]'); if (t) t.focus(); }
  function tabga(k) { tab = k; daftar(); $('jad').scrollLeft = 0; $('jad').scrollTop = 0; }
  $('tab').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (b) { tabga(b.dataset.k); $('t-' + tab).focus({ preventScroll: true }); } });
  function strelka(el) { el.addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; var a = [].slice.call(el.children), i = (a.indexOf(e.target) + d + a.length) % a.length; e.preventDefault(); a[i].click(); el.children[i].focus({ preventScroll: true }); }); }
  strelka($('tab')); strelka($('gtab')); strelka($('usul'));
  $('usul').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (!b || b.dataset.v === HA.usul) return; HA.usul = b.dataset.v; hamma(); });
  ['mavzu', 'metodika', 'bolim', 'kim', 'xom', 'yu', 'or'].forEach(function (k) { $('f-' + k).addEventListener('input', function () { HA[k] = this.value; kechik(/^(xom|yu|or|bolim)$/.test(k)); }); });
  $('sarl').onclick = function () { nusxala(["Muassasa", "Yo'nalish", 'Kurs', 'Guruh', 'Turi', 'Motivatsion avvali', "Motivatsion so'ngi", 'Kognitiv avvali', "Kognitiv so'ngi"].join('\t'), "Sarlavhalar nusxalandi, Excel'ga qo'ying va mezon nomlarini almashtiring."); };
  async function nusxala(s, m) { try { await navigator.clipboard.writeText(s); hol(m); } catch (e) { hol('Brauzer nusxalashga ruxsat bermadi.'); } }

  /* ---------- Excel oynasi ---------- */
  var XV = [], xv = 0, x1 = null, x2 = null;
  function tanla() { $('xlI').value = ''; $('xlI').click(); }
  $('dlb').onclick = tanla; $('xl').onclick = function () { if (XV.length && HA.usul !== 'xom') { x1 = x2 = null; varaq(); $('dl').showModal(); } else tanla(); };
  $('xlI').onchange = async function () {
    var f = this.files[0]; if (!f) return; if (f.size > 3e7) return hol('Fayl juda katta.'); if ($('dl').open) $('dl').close();
    try { XV = /\.xlsx$/i.test(f.name) ? await TH.O.xlsx(await f.arrayBuffer(), true) : [{ nom: f.name, q: TH.O.matnQator(await f.text()).q }]; } catch (e) { return hol("Fayl o'qilmadi. Excel'da .xlsx qilib saqlab, qayta urinib ko'ring."); }
    XV = XV.filter(function (v) { return v.q.some(function (q) { return q.some(Boolean); }); }); if (!XV.length) return hol("Faylda ma'lumot topilmadi.");
    if (HA.usul === 'xom') { var v = XV.filter(function (z) { return H.ustunlar((z.q.filter(function (q) { return q.some(Boolean); })[0] || [])).some(function (u) { return u.r === 'baho'; }); })[0] || XV[0]; iz(); var Q = v.q.filter(function (q) { return q.some(Boolean); }), ism = H.ustunlar(Q[0]).map(function (u) { return u.r === 'ism'; }); HA.xom = Q.map(function (q) { return q.filter(function (_, i) { return !ism[i]; }).map(function (c) { return String(c).replace(/[\t\n\r]+/g, ' '); }).join('\t'); }).join('\n'); hamma(); XV = []; return hol('«' + v.nom + '» varag\'i olindi.' + (ism.some(Boolean) ? ' Ismlar ustuni saqlanmadi.' : '')); }
    xv = 0; x1 = x2 = null; varaq(); $('dl').showModal();
  };
  function harf(i) { var s = ''; i++; while (i) { s = String.fromCharCode(65 + (i - 1) % 26) + s; i = Math.floor((i - 1) / 26); } return s; }
  function nishon() { var o = oxirgi && oxirgi[0] === tab ? oxirgi : null; if (tab === 'kes') return R.M.length ? o && R.M.some(function (m) { return m.i === o[1]; }) ? o : ['kes', R.M[0].i, 0] : null; return o && o[1] < HA[tab].length ? o : [tab, 0, tab === 'mez' ? -1 : 0]; }
  function nishonNomi(n) { var t = TB.filter(function (z) { return z[0] === n[0]; })[0], c = n[2]; return bl() + '.' + t[1] + '-jadval, ' + (n[0] === 'kes' ? R.M.filter(function (m) { return m.i === n[1]; })[0].qis : (n[1] + 1) + '-qator') + ', ' + (n[0] === 'obj' ? ON[c].toLowerCase() : c < 0 ? 'mezon nomi' : GN[c > 5 ? 1 : 0].toLowerCase() + ' ' + DN[(c % 6) >> 1] + ' ' + (c % 2 ? "so'ngi" : 'avvali')) + ' katagidan'; }
  function varaq() {
    $('dlt').innerHTML = XV.map(function (v, i) { return '<button type="button" role="tab" aria-selected="' + (i === xv) + '" data-i="' + i + '">' + x(v.nom || i + 1) + '</button>'; }).join('');
    var q = XV[xv].q.slice(0, 400), K = Math.min(60, Math.max.apply(null, q.map(function (r) { return r.length; }).concat([1]))), n = nishon();
    $('dlj').innerHTML = '<table><thead><tr><th></th>' + Array.apply(null, { length: K }).map(function (_, i) { return '<th>' + harf(i) + '</th>'; }).join('') + '</tr></thead><tbody>' + q.map(function (r, i) { var s = '<tr><th>' + (i + 1) + '</th>'; for (var j = 0; j < K; j++) { var v = r[j] === undefined ? '' : String(r[j]); if (/^-?\d+\.\d{4,}/.test(v)) v = String(+(+v).toFixed(3)); s += '<td data-a="' + i + '" data-b="' + j + '">' + x(v) + '</td>'; } return s + '</tr>'; }).join('') + '</tbody></table>';
    $('dli').textContent = tq(n ? "Kerakli sonlarning birinchi va oxirgi katagini bosing. Ular shu yerga tushadi: " + nishonNomi(n) + "." : "Avval muassasalarni kiriting, keyin bu jadvalni to'ldiring."); belgi();
  }
  function belgi() { var bor = x1 && x2, a = bor && [Math.min(x1[0], x2[0]), Math.max(x1[0], x2[0]), Math.min(x1[1], x2[1]), Math.max(x1[1], x2[1])]; [].forEach.call($('dlj').querySelectorAll('td'), function (t) { var i = +t.dataset.a, j = +t.dataset.b; t.classList.toggle('t', bor ? i >= a[0] && i <= a[1] && j >= a[2] && j <= a[3] : !!x1 && i === x1[0] && j === x1[1]); }); $('dlq').disabled = !x1 || !nishon(); $('dls').textContent = tq(bor ? (a[1] - a[0] + 1) + ' qator, ' + (a[3] - a[2] + 1) + ' ustun tanlandi.' : x1 ? 'Endi oxirgi katakni bosing.' : ''); }
  $('dlt').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (!b) return; xv = +b.dataset.i; x1 = x2 = null; varaq(); });
  $('dlj').addEventListener('click', function (e) { var t = e.target.closest('td'); if (!t) return; var k = [+t.dataset.a, +t.dataset.b]; if (!x1 || x2) { x1 = k; x2 = null; } else x2 = k; belgi(); });
  $('dly').onclick = function () { $('dl').close(); };
  $('dlq').onclick = function () { var n = nishon(), b = x2 || x1; if (!x1 || !n) return; var a = [Math.min(x1[0], b[0]), Math.max(x1[0], b[0]), Math.min(x1[1], b[1]), Math.max(x1[1], b[1])], m = []; for (var i = a[0]; i <= a[1]; i++) { var r = []; for (var j = a[2]; j <= a[3]; j++) { var v = XV[xv].q[i][j]; r.push(v === undefined ? '' : v); } m.push(r); } $('dl').close(); joyla(m, n[0], n[1], n[2]); };

  /* ---------- tekshiruv ---------- */
  var IK = { xato: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>', ogoh: '<path d="M12 4 2.8 20h18.4zM12 10v4.5M12 17.2v.1"/>', info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.1"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>' }, XX = { bosh: "Baholar hali kiritilmagan.", muas: "«Muassasa» ustuni topilmadi.", tur: "«Turi» ustuni topilmadi (Tajriba yoki Nazorat).", baho: "Bir mezonning avvali va so'ngi ustunlari topilmadi.", chegara: "Yuqori va o'rta daraja chegaralarini yozing. Yuqorisi kattaroq bo'lsin.", qator: "Birorta ham to'liq qator topilmadi." };
  function svg(k) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + IK[k] + '</svg>'; }
  function tekshiruv() {
    var T = R.tek.slice(); if (R.xom && R.xom.xato) T.unshift({ tur: 'info', m: tq(XX[R.xom.xato]) }); else if (!R.M.length && !R.Q.length) T = [{ tur: 'info', m: "Muassasalar va sonlarni kiriting. Jamilar shu yerda tekshirib boriladi." }];
    var ko = T.length > 14 ? T.length - 13 : 0; $('tek').innerHTML = T.slice(0, ko ? 13 : 14).map(function (t, i) { var b = t.joy && t.joy.length > 1 && HA.usul !== 'xom'; return '<li class="' + t.tur + '"><' + (b ? 'button type="button" data-i="' + i + '"' : 'div') + '>' + svg(t.tur) + '<span>' + x(t.m) + '</span></' + (b ? 'button' : 'div') + '></li>'; }).join('') + (ko ? '<li class="info"><div>' + svg('info') + '<span>Yana ' + ko + ' ta. Avval yuqoridagilarni tuzating.</span></div></li>' : '');
    $('tek').onclick = function (e) { var b = e.target.closest('[data-i]'); if (!b) return; borish(T[+b.dataset.i].joy); };
    var h = $('xomh'); h.className = !R.xom || R.xom.xato ? R.xom && R.xom.xato !== 'bosh' ? 'x' : '' : 'ok'; h.textContent = R.xom ? tq(R.xom.xato ? R.xom.xato === 'bosh' ? '' : XX[R.xom.xato] : R.xom.olindi + ' / ' + R.xom.jami + ' qator olindi, ' + R.xom.mez.length + ' ta mezon: ' + R.xom.mez.map(function (m) { return m.nom; }).join(', ') + '.') : '';
  }

  /* ---------- diagramma va sonlar ---------- */
  function mavzu() { var t = D.documentElement.getAttribute('data-theme'); return t === 'light' || t === 'dark' ? t : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
  var GT = [['avval', 'Tajriba avvali'], ['song', "Tajriba so'ngi"], ['oraliq', 'Oraliqlar']];
  function gbor(k) { return k === 'avval' ? !!R.bosq[0] : k === 'song' ? !!R.bosq[1] : !!(R.bosq[0] || R.bosq[1]); }
  function diagramma() {
    $('gtab').innerHTML = GT.map(function (t) { return '<button type="button" role="tab" aria-controls="ch" aria-selected="' + (t[0] === gt) + '" tabindex="' + (t[0] === gt ? 0 : -1) + '" data-k="' + t[0] + '">' + tq(t[1]) + '</button>'; }).join('');
    var b = gbor(gt); $('ch').innerHTML = b ? TH.R(gt, R, { w: Math.max(320, Math.min(720, $('ch').clientWidth - 12 || 640)), mavzu: mavzu() }).svg : '<p>' + tq("Bu bosqich sonlari to'liq kiritilmagan.") + '</p>'; [].forEach.call(D.querySelectorAll('[data-ol]'), function (z) { z.disabled = !b; });
  }
  $('gtab').addEventListener('click', function (e) { var b = e.target.closest('[data-k]'); if (!b) return; gt = b.dataset.k; diagramma(); $('gtab').querySelector('[aria-selected=true]').focus({ preventScroll: true }); });
  function sonlar() {
    var a = R.bosq[0], b = R.bosq[1]; if (!a && !b) { $('son').innerHTML = '<p class="bosh">' + tq("Mezonlar jadvali to'lgach, natija shu yerda chiqadi.") + '</p>'; return; }
    function q(n, f, cl) { return '<tr' + (cl ? ' class="b"' : '') + '><th scope="row">' + n + '</th>' + [a, b].map(function (z) { return '<td>' + (z ? f(z) : '—') + '</td>'; }).join('') + '</tr>'; }
    function qr(h, p) { return '<small' + (h ? ' class="ha"' : '') + '>' + (h ? 'ahamiyatli' : 'ahamiyatli emas') + ', p ' + x(A.pson(p, .05)) + '</small>'; }
    $('son').innerHTML = '<table><thead><tr><th></th><th scope="col">avval</th><th scope="col">' + tq("so'ng") + '</th></tr></thead><tbody>' +
      q('Styudent T', function (z) { return z.T === null ? '—' : N(z.T, 3) + qr(z.ta, z.pt); }, 1) + q('Pirson χ²', function (z) { return z.q === null ? '—' : N(z.q, 3) + qr(z.qa, z.pq); }, 1) +
      q('Kritik t, r', function (z) { return N(z.tk, 3) + '; ' + z.r; }) + q('Tajriba, X', function (z) { return N(z.x.X, 3) + ' <i>(' + N(z.x.f, 1) + '%)</i>'; }) + q('Nazorat, Y', function (z) { return N(z.y.X, 3) + ' <i>(' + N(z.y.f, 1) + '%)</i>'; }) + q('Variatsiya Cx, Cy', function (z) { return N(z.x.C, 2) + '; ' + N(z.y.C, 2) + '%'; }) + q('Samaradorlik', function (z) { return N(z.sam, 3); }) + q('Bilish darajasi', function (z) { return N(z.bil, 3); }) + '</tbody></table>';
  }
  function borish(j) { tabga(j[0]); var k = kat(j); if (k) { k.focus(); k.scrollIntoView({ block: 'center', inline: 'center' }); } }
  function hujjat() {
    var km = $('kam'); km.hidden = !R.kam; if (R.kam) { km.innerHTML = '<div><b>' + tq("Hozircha jadvallar chiqdi. Formulalar, hisob qadamlari va xulosa uchun yana son kerak.") + '</b><p>' + x(tq(R.kam.m)) + '</p></div>' + (R.kam.joy && R.kam.joy.length > 1 ? '<button type="button" class="th-k">' + tq("O'sha joyga o'tish") + '</button>' : ''); var kb = km.querySelector('button'); if (kb) kb.onclick = function () { borish(R.kam.joy); }; }
    var v = $('varaq'), bl = TH.B(R); v.className = 'th-varaq dh-varaq' + (HA.namuna ? ' nm' : ''); v.innerHTML = TH.W.html(bl, function (k) { return TH.R(k, R, { w: 640, mavzu: 'qogoz' }).svg; });
    var xl = H.xulosa(R).map(tq); $('xul').innerHTML = xl.length ? xl.map(function (s) { return '<p>' + x(s) + '</p>'; }).join('') : '<p style="color:var(--mut)">' + tq("Tajriba so'ngi sonlari to'liq kiritilgach chiqadi.") + '</p>';
    $('word').disabled = HA.namuna || !R.tayyor; hol(HA.namuna ? 'Namuna Word faylga chiqmaydi.' : R.xato ? 'Avval tekshiruvdagi xatolarni tuzating: ' + R.xato + ' ta.' : !R.tayyor ? "Buning uchun respondentlar soni va tajriba so'ngi sonlari to'liq bo'lishi kerak." : '', 'whol');
  }

  /* ---------- fayllar ---------- */
  function yukla(b, nom) { var a = D.createElement('a'); a.href = URL.createObjectURL(b); a.download = nom; D.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 20000); }
  function png(z, m) { return new Promise(function (ok, yoq) { var i = new Image(); i.onload = function () { var c = D.createElement('canvas'); c.width = z.w * m; c.height = z.h * m; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); c.toBlob(function (b) { b ? ok(b) : yoq(new Error('png')); }, 'image/png'); }; i.onerror = function () { yoq(new Error('svg')); }; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(z.svg); }); }
  D.querySelector('.dh-gr .th-gi').addEventListener('click', async function (e) { var t = e.target.dataset.ol; if (!t || !gbor(gt)) return; var z = TH.R(gt, R, { w: 720, mavzu: 'qogoz' }), n = (HA.namuna ? 'Namuna, ' : '') + GT.filter(function (g) { return g[0] === gt; })[0][1].replace("'", '‘') + '.' + t; try { yukla(t === 'svg' ? new Blob([z.svg], { type: 'image/svg+xml' }) : await png(z, 3), n); } catch (x9) { hol('Diagramma chiqmadi, sahifani yangilang.'); } });
  $('word').onclick = async function () {
    if (this.disabled || this.getAttribute('aria-busy') === 'true') return; var b = this; b.setAttribute('aria-busy', 'true'); hol('Tayyorlanmoqda…', 'whol'); clearTimeout(kt); R = H.hisobla(HA);
    try { var ra = {}, ks = ['song', 'oraliq'].concat(R.bosq[0] ? ['avval'] : []); for (var i = 0; i < ks.length; i++) { var z = TH.R(ks[i], R, { w: 680, mavzu: 'qogoz' }); ra[ks[i]] = { png: new Uint8Array(await (await png(z, 2.5)).arrayBuffer()), w: z.w, h: z.h }; } var n = bl() + '-bo‘lim hisobi.docx'; yukla(new Blob([TH.W.word(R, ra)], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }), n); hol(n + ' tayyor.', 'whol'); } catch (e) { hol("Fayl yig'ilmadi, sahifani yangilang.", 'whol'); if (window.console) console.error(e); }
    b.removeAttribute('aria-busy');
  };
  $('saq').onclick = function () { if (HA.namuna) return hol('Namunaning nusxasi saqlanmaydi.'); var s = new Date(), i2 = function (n) { return (n < 10 ? '0' : '') + n; }; yukla(new Blob([JSON.stringify(Object.assign({ dastur: 'dissertatsiya-hisobi' }, HA), null, 1)], { type: 'application/json' }), 'Dissertatsiya hisobi ' + s.getFullYear() + '-' + i2(s.getMonth() + 1) + '-' + i2(s.getDate()) + '.json'); hol('Nusxa yuklandi.'); };
  $('och').onclick = function () { $('ochI').value = ''; $('ochI').click(); };
  $('ochI').onchange = async function () { var f = this.files[0], y = null; if (!f) return; try { if (f.size < 2e7) { var o = JSON.parse(await f.text()); if (o && o.dastur === 'dissertatsiya-hisobi') y = shakl(o); } } catch (e) { /* noto'g'ri fayl */ } if (!y) return hol('Bu fayl dasturning nusxasi emas.'); iz(); asl = null; HA = y; maydon(); hamma(); hol('Nusxa ochildi.'); };
  $('namq').onclick = function () { iz(); if (!HA.namuna) asl = nus(HA); HA = namuna(); tab = 'obj'; maydon(); hamma(); hol(''); };
  $('ozim').onclick = function () { iz(); HA = asl || ol() || H.yangi(); asl = null; maydon(); hamma(); hol(''); };
  $('qayt').onclick = function () { var o = orqa.pop(); this.disabled = !orqa.length; if (!o) return; HA = o.h; asl = o.a; maydon(); hamma(); hol('Qaytarildi.'); };
  $('toza').onclick = function () { if (HA.namuna) return $('ozim').click(); if (!bormi()) return; iz(); var u = HA.usul; HA = H.yangi(); HA.usul = u; maydon(); hamma(); hol('Tozalandi. «Qaytarish» tugmasi bilan tiklash mumkin.'); };

  /* ---------- rejalash ---------- */
  function reja() { var v = ['f', 's', 'q', 'y'].map(function (k) { return A.katak($('r-' + k).value); }), z = v.every(H.bor) && v[1] > 0 && v[0] ? H.reja(v[0], v[1], v[2] / 100, v[3] / 100) : null; $('rn').innerHTML = !z ? '<p>' + tq("To'rtala katakka son yozing. Ehtimol 5 bilan 100 orasida bo'lsin.") + '</p>' : z.ko ? '<p>' + tq("Farq juda kichik, buning uchun 200 000 dan ortiq odam kerak.") + '</p>' : '<b>' + z.j + '</b><strong>' + tq("nafar har bir guruhga, jami " + 2 * z.j) + '</strong><p>' + tq((z.j > z.n ? 'Oxirigacha har guruhda ' + z.n + ' nafar qolsa yetadi. ' : '') + "Ikki tomonlama Styudent mezoni, 0,05 daraja.") + '</p>'; }
  ['f', 's', 'q', 'y'].forEach(function (k) { $('r-' + k).addEventListener('input', reja); });

  /* ---------- yangilash ---------- */
  var kt = 0, kd = false; function kechik(d) { kd = kd || !!d; clearTimeout(kt); kt = setTimeout(function () { var m = tuzilma(); R = H.hisobla(HA); if (kd || tab !== 'mez' && m !== tuzilma()) daftar(); else belgila(); kd = false; qolgan(); saqla(); }, 120); }
  function qolgan() { tekshiruv(); diagramma(); sonlar(); hujjat(); $('nam').hidden = !HA.namuna; $('namq').hidden = HA.namuna; }
  function hamma() { clearTimeout(kt); R = H.hisobla(HA); daftar(); qolgan(); saqla(); }
  function maydon() { ['mavzu', 'metodika', 'bolim', 'kim', 'xom', 'yu', 'or'].forEach(function (k) { $('f-' + k).value = HA[k]; }); }
  window.addEventListener('pagehide', function () { if (ochiq && HA) saqla(); });
  var ow = 0; window.addEventListener('resize', function () { if (!ochiq || ow === innerWidth) return; ow = innerWidth; diagramma(); });
  function qayta() { if (ochiq) diagramma(); } try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', qayta); } catch (e) { /* eski brauzer */ } new MutationObserver(qayta).observe(D.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  /* ---------- eshik ---------- */
  function yop(h, p, b, f) { if (ochiq) { clearTimeout(kt); saqla(); } ochiq = false; HA = asl = null; orqa = []; XV = []; ['jad', 'tek', 'son', 'ch', 'varaq', 'xul', 'dlj'].forEach(function (i) { $(i).innerHTML = ''; }); ['mavzu', 'metodika', 'xom'].forEach(function (k) { $('f-' + k).value = ''; }); if ($('dl').open) $('dl').close(); $('panel').hidden = true; $('eshik').hidden = false; $('e-h').textContent = tq(h); $('e-p').textContent = tq(p); var t = $('e-b'); t.hidden = !b; t.disabled = false; t.textContent = b || ''; t.onclick = f || null; }
  function kirit() { var t = $('e-b'); t.disabled = true; SSO.signIn().catch(function () { $('e-p').textContent = tq("Kirib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring."); }).then(function () { t.disabled = false; }); }
  function kirish() { yop('Bu sahifa faqat muallif uchun', 'Davom etish uchun muallifning Google hisobi bilan kiring.', 'Google bilan kirish', kirit); }
  function ochish() { if (ochiq) return; HA = ol() || H.yangi(); HA.namuna = false; ochiq = true; $('eshik').hidden = true; $('panel').hidden = false; ow = innerWidth; maydon(); hamma(); reja(); }
  function holat(u) { if (!u) return kirish(); SSO.rol().then(function (r) { if (!SSO.user || SSO.user.uid !== u.uid) return; if (r === 'admin') ochish(); else yop("Sizga ruxsat yo'q", "Bu sahifa faqat sayt muallifiga ochiladi.", 'Boshqa hisob bilan kirish', kirit); }).catch(function () { yop("Ruxsat tekshirilmadi", "Internetni tekshirib, qayta urinib ko'ring.", 'Qayta urinish', function () { holat(SSO.user); }); }); }
  var k = 0, t = setInterval(function () {
    if (!window.SSO) { if (++k > 60) { clearInterval(t); yop('Kirish xizmati yuklanmadi', 'Internetni tekshirib, sahifani yangilang.', 'Yangilash', function () { location.reload(); }); } return; }
    clearInterval(t); SSO.onAuth(holat); var ish = null; try { ish = localStorage.getItem('sso:hint'); } catch (e) { /* yopiq rejim */ }
    if (SSO.user) holat(SSO.user); else if (!ish) kirish(); else setTimeout(function () { if (!SSO.user && !ochiq && $('e-b').hidden) kirish(); }, 12000);
  }, 200);
})();
