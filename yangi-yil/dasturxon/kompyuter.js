/* Kompyuter zallari: har kim o'z stolini band qilib, tepadan ko'rinishda kompyuterini yig'adi.
   yurak/pc~{stol}~{yig'ma}/{uid}: kimning stoli va unda nima bor (qismlar.js: PQ.yoz). Har kishida bitta stol.
   yurak/pl~{uid}/{yoqtirgan}: yig'maga bosilgan yurakcha. Firebase qoidasi o'zgarmaydi. */
(function () {
  'use strict';
  var B = Bayram, esc = B.esc, D = window.DX, $ = function (i) { return document.getElementById(i); }, YU = {}, S = {}, KU = {}, birinchi = true, band = false, SON = 50, CHEK = 40;
  function ism(u) { return u === D.men ? 'Siz' : (D.mehmon[u] || {}).ism || 'Mehmon'; }
  function meniki() { return Object.keys(S).find(function (n) { return S[n].u === D.men; }); }
  function yoqdi(u) { return Object.keys(YU['pl~' + u] || {}).filter(function (z) { return D.mehmon[z] && z !== u; }); }
  function zal(n) { return n <= 25 ? 'kz1' : 'kz2'; }
  function hovli() { return (D.info || {}).fon === 'hovli'; }

  /* tayyor to'plamlar: [qism, x, y, burilish (15 gradusdan), kattalik (10 = asl), rang] */
  var q = function (l) { return l.map(function (a) { return { k: a[0], x: a[1], y: a[2], r: a[3] || 0, s: a[4] === undefined ? 10 : a[4], c: a[5] === undefined ? PQ.M[a[0]][6] : a[5] }; }); };
  var TOP = [
    ['O\'yinchi', { st: 2, sl: 0, sc: 9, nr: 12, q: q([['c3', 360, 16], ['g2', 370, 280], ['e3', 360, 88, 0, 10, 9], ['k4', 300, 278], ['s1', 500, 280], ['b1', 690, 140], ['q1', 90, 130, 23], ['b3', 100, 300, 1, 10, 9], ['i3', 628, 330]]) }],
    ['Shinam', { st: 4, sl: 1, sc: 2, nr: 2, q: q([['c1', 380, 26], ['n1', 370, 190, 0, 11, 1], ['g4', 540, 270, 0, 9], ['s2', 540, 262, 0, 10, 2], ['z3', 90, 250, 23, 10, 11], ['z8', 80, 90], ['c5', 200, 120], ['i2', 225, 300, 0, 10, 2], ['q2', 670, 130], ['zb', 660, 300, 1, 10, 2], ['z4', 175, 250, 1, 7]]) }],
    ['Dasturchi', { st: 0, sl: 2, sc: 10, nr: 5, q: q([['g1', 390, 275, 0, 10, 5], ['e1', 345, 88, 0, 10, 0], ['e4', 585, 92, 1, 10, 0], ['k2', 330, 275, 0, 10, 0], ['s2', 490, 278, 0, 10, 0], ['z1', 70, 80, 0, 10], ['i2', 160, 285, 2], ['za', 90, 180, 1], ['zc', 680, 290], ['q1', 690, 140, 1, 9]]) }],
    ['Strimer', { st: 3, sl: 0, sc: 3, nr: 3, q: q([['c3', 380, 14, 0, 10, 3], ['g2', 380, 285, 0, 10, 3], ['e2', 300, 88, 0, 10, 3], ['e4', 540, 92, 1, 10, 0], ['k5', 320, 285, 0, 10, 1], ['s1', 490, 285, 0, 10, 1], ['q4', 130, 180, 2, 11, 3], ['q2', 90, 310, 23, 9, 3], ['b2', 690, 90], ['c6', 690, 230, 0, 9], ['i7', 660, 335, 0, 9]]) }],
    ['Bayram', { st: 1, sl: 1, sc: 9, nr: 7, q: q([['c1', 380, 24, 0, 10, 0], ['e2', 380, 92, 0, 10, 6], ['k3', 340, 275, 0, 10, 9], ['s2', 470, 278, 0, 10, 1], ['z6', 80, 90, 0, 11], ['z7', 150, 160, 1, 9], ['z7', 60, 190, 23, 8, 6], ['i1', 640, 290, 0, 10], ['i6', 150, 310, 0, 10], ['c5', 690, 110], ['c5', 640, 160, 0, 7, 7]]) }],
    ['Oddiy', { st: 0, sl: 2, sc: 0, nr: 0, q: q([['n1', 380, 200, 0, 11], ['s2', 540, 250, 0, 10, 10], ['zb', 160, 220, 23], ['i4', 640, 190]]) }]
  ];
  function nusxa(b) { return JSON.parse(JSON.stringify(b)); }

  function oqi() {
    var s = {}, eski = S; Object.keys(YU).sort().forEach(function (k) { var a = /^pc~(\d{1,2})~([0-9a-z]+)$/.exec(k), n = a && +a[1]; if (!a || n < 1 || n > SON) return; Object.keys(YU[k] || {}).sort().forEach(function (u) { if (!D.mehmon[u] || ((D.cheklov[u] || {}).b && u !== D.men) || !PQ.oqi(a[2])) return; if (!s[n] || u < s[n].u) s[n] = { u: u, m: a[2], k: k }; }); });
    /* bir kishining ikkita stoli ko'rinmasin (ikki qurilmadan yozilgan bo'lsa) */
    var bor = {}; Object.keys(s).forEach(function (n) { if (bor[s[n].u]) delete s[n]; else bor[s[n].u] = 1; }); S = s;
    if (!birinchi) Object.keys(s).forEach(function (n) { if (s[n].u !== D.men && !Object.keys(eski).some(function (e) { return eski[e].u === s[n].u; })) Um.xabar(ism(s[n].u) + ' kompyuter yig\'yapti: ' + n + '-stol', 4500); });
    birinchi = false; chiz(); if (/^kz/.test((D.maydonHoz || String)()) && D.ochiq() === 'maydon') D.yonChiz(); if (Y && Y.kor) korChiz();
  }
  /* yig'ma bir marta rasmga aylantiriladi: telefon har harakatda qayta chizmaydi */
  var navbat = [], ishla = false;
  function rasmga(m, img) { if (KU[m]) { img.src = KU[m]; return; } navbat.push([m, img]); if (!ishla) keyingi(); }
  function keyingi() {
    var z = navbat.shift(); if (!z) { ishla = false; return; } ishla = true; if (KU[z[0]]) { z[1].src = KU[z[0]]; return keyingi(); } var b = PQ.oqi(z[0]), i = new Image(), u = URL.createObjectURL(new Blob([PQ.svg(b)], { type: 'image/svg+xml' }));
    i.onload = function () { var c = document.createElement('canvas'), k = document.documentElement.classList.contains('yengil') ? 1 : 1.5; c.width = 820 * k; c.height = 660 * k; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); c.toBlob(function (bl) { URL.revokeObjectURL(u); KU[z[0]] = URL.createObjectURL(bl); z[1].src = KU[z[0]]; setTimeout(keyingi, 30); }, 'image/webp', .9); };
    i.onerror = function () { URL.revokeObjectURL(u); keyingi(); }; i.src = u;
  }
  function chiz() {
    var e = $('pcq'); if (!e) { e = document.createElement('div'); e.id = 'pcq'; $('olam').insertBefore(e, $('taxta')); } if (!hovli()) { e.innerHTML = ''; e.dataset.k = ''; return; }
    var J = Zamin.stollar(D.uzun()), k = J[0].join() + '|' + Object.keys(S).map(function (n) { return n + S[n].m + S[n].u + yoqdi(S[n].u).length + (D.mehmon[S[n].u] || {}).ism; }).join(); if (e.dataset.k === k) return; e.dataset.k = k;
    J.forEach(function (j, i) {
      var n = i + 1, z = S[n], p = $('pc-' + n); if (!p) { p = document.createElement('div'); p.id = 'pc-' + n; p.className = 'pc'; p.dataset.mj = 'pc' + n; e.appendChild(p); } p.style.left = j[0] - 30 + 'px'; p.style.top = j[1] - 30 + 'px'; var h = z ? z.m + z.u + yoqdi(z.u).length + (D.mehmon[z.u] || {}).ism : ''; if (p.dataset.h === h && p.firstChild) return; p.dataset.h = h; p.classList.toggle('bosh', !z);
      if (!z) { p.innerHTML = '<i>+</i>'; return; } var im = p.querySelector('img') || document.createElement('img'); im.alt = ''; im.draggable = false; p.innerHTML = ''; p.appendChild(im); rasmga(z.m, im); var t = document.createElement('div'), l = yoqdi(z.u).length; t.className = 'mjt sp eg'; t.style.cssText = 'left:410px;top:20px;--wn:820'; t.textContent = (z.u === D.men ? 'Sizning kompyuteringiz' : (D.mehmon[z.u] || {}).ism) + (l ? '  ♥ ' + l : ''); p.appendChild(t);
    });
    var ishda = {}; Object.keys(S).forEach(function (n) { ishda[S[n].m] = 1; }); Object.keys(KU).forEach(function (m) { if (!ishda[m]) { URL.revokeObjectURL(KU[m]); delete KU[m]; } });
  }
  D.pcRoyxat = function () { return S; };
  D.pcSurildi = function () { chiz(); };

  function boshStol(z) { var a = z === 'kz2' ? [26, 50] : [1, 25], i; for (i = a[0]; i <= a[1]; i++) if (!S[i]) return i; for (i = 1; i <= SON; i++) if (!S[i]) return i; return 0; }
  function saqla(n, b, otir) {
    var o = {}; Object.keys(YU).forEach(function (k) { if (k.indexOf('pc~') === 0 && YU[k][D.men]) o[D.P + '/yurak/' + k + '/' + D.men] = null; }); if (b) o[D.P + '/yurak/pc~' + n + '~' + PQ.yoz(b) + '/' + D.men] = true;
    return B.yangila(o).then(function () { if (b && otir) return D.zalga(zal(n), Zamin.stollar(D.uzun())[n - 1]); });
  }
  function qarat(n) { var j = Zamin.stollar(D.uzun())[n - 1], tor = innerWidth < 760, s = Math.min(1.1, (innerWidth - 40) / 1000, (innerHeight - (tor ? 260 : 230)) / 760); D.uch(j[0] + 380, j[1] + 310, s); }

  /* xaritadagi stol bosildi */
  D.pcBos = function (n) {
    var z = S[n], m = meniki(); if (z) return z.u === D.men ? yig(n) : kor(n);
    if (!m) return yig(n);
    if (band) return; band = true; saqla(n, PQ.oqi(S[m].m), 1).then(function () { Um.xabar('Kompyuteringiz ' + n + '-stolga ko\'chdi'); qarat(n); }, D.xato).then(function () { band = false; });
  };
  D.kompyuter = function () { if (!hovli()) return Um.xabar('Kompyuter zallari "Hovli" ko\'rinishida bor.'); var m = meniki(), n = +m || boshStol(); if (!n) return Um.xabar('Hamma stol band.'); yig(n); };

  /* ---------- yig'ish oynasi ---------- */
  var Y = null, bol = 'tayyor';
  var IK = { chap: 'M9 7H4V2M4.500 7A8 8 0 1 1 4 14', ong: 'M15 7h5V2M19.500 7A8 8 0 1 0 20 14', kop: 'M8 8h12v12H8zM4 16V4h12', old: 'M12 19V5M6 11l6-6 6 6', ol: 'M4 6.500h16M9 6.500V4h6v2.500M6 6.500L7 21h10l1-14.500' };
  function ik(k) { return '<svg viewBox="0 0 24 24" class="svg"><path d="' + IK[k] + '"/></svg>'; }
  function oyna(h) { yop(1); var e = document.createElement('div'); e.id = 'pcy'; e.setAttribute('role', 'dialog'); e.setAttribute('aria-modal', 'true'); e.innerHTML = h; document.body.appendChild(e); return e; }
  function yop(jim) { var e = $('pcy'); if (e) e.remove(); if (!jim) Y = null; }
  function yig(n) {
    var bor = S[n] && S[n].u === D.men; D.yonYop(); $('kat').hidden = true; D.dok(); Y = { n: n, b: bor ? PQ.oqi(S[n].m) : nusxa(TOP[0][1]), t: -1, tar: [], bosh: bor ? S[n].m : '' }; if (!bor) bol = 'tayyor';
    var e = oyna('<header><div><h2>Kompyuter yig\'ish</h2><small>' + n + '-stol. Qismni bosing, keyin surib joylashtiring.</small></div><button type="button" class="tg k" data-a="orqa" title="Orqaga qaytarish" aria-label="Orqaga qaytarish">' + ik('chap') + '</button><button type="button" class="tg a" data-a="tayyor">Tayyor</button><button type="button" class="yop" data-a="yop" aria-label="Yopish">×</button></header><div class="kz-pm"><div class="kz-ps"><svg id="pcs" viewBox="' + PQ.VB + '"></svg><div id="pct" hidden></div></div><div class="kz-pp"><div class="kz-pb"></div><div class="kz-pl"></div></div></div>');
    e.onclick = bos; e.querySelector('.kz-ps').addEventListener('pointerdown', bosildi); sahna(); royxat();
  }
  function belgila() { Y.tar.push(PQ.yoz(Y.b)); if (Y.tar.length > 60) Y.tar.shift(); }
  function sahna() {
    var s = $('pcs'), b = Y.b; s.innerHTML = PQ.ich(b) + '<g id="pcr"></g>'; ramka();
  }
  function ramka() {
    var r = $('pcr'), z = Y.b.q[Y.t], t = $('pct'); if (!r) return; if (!z) { r.innerHTML = ''; t.hidden = true; return; } var M = PQ.M[z.k], o = PQ.olch(z), w = M[3] * o + 14, h = M[4] * o + 14;
    r.innerHTML = '<g transform="translate(' + z.x + ' ' + z.y + ') rotate(' + z.r * 15 + ')"><rect x="' + -w / 2 + '" y="' + -h / 2 + '" width="' + w + '" height="' + h + '" rx="8" fill="none" stroke="#f6b93b" stroke-width="3" stroke-dasharray="9 6" pointer-events="none"/><circle class="tut" cx="' + w / 2 + '" cy="' + h / 2 + '" r="' + (matchMedia('(pointer:coarse)').matches ? 22 : 13) + '" fill="#f6b93b" stroke="#fff" stroke-width="4"/></g>';
    var k = Y.t + z.k + z.c; if (t.dataset.k === k && !t.hidden) return; t.dataset.k = k; t.hidden = false; t.innerHTML = '<div>' + [['chap', 'Chapga burish'], ['ong', 'O\'ngga burish'], ['-', 'Kichikroq'], ['+', 'Kattaroq'], ['old', 'Ustiga chiqarish'], ['kop', 'Nusxalash'], ['ol', 'Olib tashlash']].map(function (a) { return '<button type="button" data-q="' + a[0] + '" title="' + a[1] + '" aria-label="' + a[1] + '">' + (IK[a[0]] ? ik(a[0]) : a[0] === '-' ? '−' : '+') + '</button>'; }).join('') + '</div><div class="kz-pr">' + PQ.RANG.map(function (c, i) { return '<button type="button" data-r="' + i + '" class="' + (i === z.c ? 'on' : '') + '" style="background:' + c + '" title="' + PQ.RNOM[i] + '" aria-label="' + PQ.RNOM[i] + '"></button>'; }).join('') + '</div>';
  }
  function royxat() {
    var e = $('pcy'), b = Y.b, h; e.querySelector('.kz-pb').innerHTML = PQ.B.map(function (g) { return '<button type="button" data-g="' + g[0] + '" class="' + (g[0] === bol ? 'on' : '') + '">' + g[1] + '</button>'; }).join('');
    var rang = function (n, v, bir) { return '<div class="kz-pr">' + (bir ? '<button type="button" data-' + n + '="0" class="yq' + (v === 0 ? ' on' : '') + '" title="Nur yo\'q" aria-label="Nur yo\'q"></button><button type="button" data-' + n + '="12" class="km' + (v === 12 ? ' on' : '') + '" title="Kamalak" aria-label="Kamalak"></button>' : '') + PQ.RANG.map(function (c, i) { if (bir && !i) return ''; return '<button type="button" data-' + n + '="' + i + '" class="' + (v === i ? 'on' : '') + '" style="background:' + c + '" title="' + PQ.RNOM[i] + '" aria-label="' + PQ.RNOM[i] + '"></button>'; }).join('') + '</div>'; };
    if (bol === 'tayyor') h = '<div class="kz-pt">' + TOP.map(function (t, i) { return '<button type="button" data-tp="' + i + '"><img alt="">' + t[0] + '</button>'; }).join('') + '</div><button type="button" class="tg" data-a="bosh" style="width:100%;margin-top:10px">Stolni bo\'shatib, noldan yig\'ish</button>' + (meniki() ? '<button type="button" class="tg" data-a="ket" style="width:100%;margin-top:8px">Stolni butunlay bo\'shatish</button>' : '');
    else if (bol === 'stol') h = '<span class="yz">Stol</span><div class="kz-pc3">' + PQ.STOL.map(function (s, i) { return '<button type="button" data-st="' + i + '" class="' + (i === b.st ? 'on' : '') + '"><i style="background:' + s[1] + '"></i>' + s[0] + '</button>'; }).join('') + '</div><span class="yz">Stul</span><div class="kz-pc3">' + PQ.STUL.map(function (s, i) { return '<button type="button" data-sl="' + i + '" class="' + (i === b.sl ? 'on' : '') + '">' + s + '</button>'; }).join('') + '</div><span class="yz">Stul rangi</span>' + rang('sc', b.sc) + '<span class="yz">Stol ortidagi nur</span>' + rang('nr', b.nr, 1);
    else h = '<div class="kz-pq">' + PQ.Q.filter(function (z) { return z[2] === bol; }).map(function (z) { return '<button type="button" data-k="' + z[0] + '">' + PQ.rasm(z[0]) + '<span>' + z[1] + '</span></button>'; }).join('') + '</div>';
    e.querySelector('.kz-pl').innerHTML = h; if (bol === 'tayyor') [].forEach.call(e.querySelectorAll('.kz-pt img'), function (im, i) { rasmga(PQ.yoz(TOP[i][1]), im); });
  }
  function bos(e) {
    var b = e.target.closest('button'), z = Y.b.q[Y.t]; if (!b || band) return; var d = b.dataset;
    if (d.a === 'yop') { if (Y.tar.length && Y.bosh !== PQ.yoz(Y.b) && !Y.sor) { Y.sor = 1; return Um.xabar('O\'zgarishlar saqlanmaydi. Saqlash uchun "Tayyor", chiqish uchun yana bir marta bosing.', 5000); } return yop(); }
    if (d.a === 'orqa') { var m = Y.tar.pop(); if (!m) return Um.xabar('Qaytaradigan narsa yo\'q'); Y.b = PQ.oqi(m); Y.t = -1; sahna(); return bol === 'stol' && royxat(); }
    if (d.a === 'tayyor') { var n = Y.n, ol = S[n]; if (ol && ol.u !== D.men) { n = boshStol(zal(n)); if (!n) return Um.xabar('Hamma stol band.'); } band = true; b.disabled = true; return saqla(n, Y.b, 1).then(function () { yop(); qarat(n); Um.xabar(n === +(Y || {}).n || !ol || ol.u === D.men ? 'Kompyuteringiz tayyor, hamma ko\'ryapti' : 'U stol band bo\'lib qoldi, kompyuteringiz ' + n + '-stolga qo\'yildi', 4500); }, function (x) { b.disabled = false; D.xato(x); }).then(function () { band = false; }); }
    if (d.a === 'ket') { if (!Y.sor2) { Y.sor2 = 1; b.textContent = 'Rostdan bo\'shatilsinmi? Yana bosing'; return; } band = true; return saqla(0, null).then(function () { yop(); Um.xabar('Stol bo\'shatildi'); }, D.xato).then(function () { band = false; }); }
    if (d.g) { bol = d.g; royxat(); $('pcy').querySelector('.kz-pl').scrollTop = 0; return; }
    if (d.a === 'bosh') { belgila(); Y.b.q = []; Y.t = -1; return sahna(); }
    if (d.tp) { belgila(); Y.b = nusxa(TOP[+d.tp][1]); Y.t = -1; return sahna(); }
    if (d.st || d.sl || d.sc || d.nr) { belgila(); ['st', 'sl', 'sc', 'nr'].forEach(function (k) { if (d[k]) Y.b[k] = +d[k]; }); sahna(); return royxat(); }
    if (d.k) { if (Y.b.q.length >= CHEK) return Um.xabar('Bir stolga ' + CHEK + ' ta narsa sig\'adi.'); belgila(); var M = PQ.M[d.k], x = M[5][0], y = M[5][1], i = 0; while (i++ < 8 && Y.b.q.some(function (o) { return Math.hypot(o.x - x, o.y - y) < 26 && PQ.M[o.k][2] === M[2]; })) { x = Math.min(720, x + 34); y = Math.min(360, y + 22); } var yn = { k: d.k, x: x, y: y, r: 0, s: 10, c: M[6] }; if (/^g/.test(d.k)) { Y.b.q.unshift(yn); Y.t = 0; } else { Y.b.q.push(yn); Y.t = Y.b.q.length - 1; } return sahna(); }
    if (!z) return; belgila(); if (d.r) z.c = +d.r; if (d.q === 'chap') z.r = (z.r + 23) % 24; if (d.q === 'ong') z.r = (z.r + 1) % 24; if (d.q === '-') z.s = Math.max(2, z.s - 1); if (d.q === '+') z.s = Math.min(28, z.s + 1);
    if (d.q === 'old') { Y.b.q.splice(Y.t, 1); Y.b.q.push(z); Y.t = Y.b.q.length - 1; } if (d.q === 'kop') { if (Y.b.q.length >= CHEK) return Um.xabar('Bir stolga ' + CHEK + ' ta narsa sig\'adi.'); Y.b.q.push(Object.assign({}, z, { x: Math.min(740, z.x + 30), y: Math.min(390, z.y + 24) })); Y.t = Y.b.q.length - 1; } if (d.q === 'ol') { Y.b.q.splice(Y.t, 1); Y.t = -1; } sahna();
  }
  function bosildi(e) {
    if (e.target.closest('#pct') || e.button) return; var s = $('pcs'), mt = s.getScreenCTM().inverse(), nq = function (z) { var p = new DOMPoint(z.clientX, z.clientY).matrixTransform(mt); return [p.x, p.y]; }, p = nq(e), tut = e.target.classList && e.target.classList.contains('tut'), g = e.target.closest('[data-i]'), z, bd = 0, y0, q0; if (!tut) { Y.t = g ? +g.dataset.i : -1; ramka(); } z = Y.b.q[Y.t]; if (!z) return; e.preventDefault(); y0 = PQ.yoz(Y.b); q0 = Object.assign({}, z); var ps = e.currentTarget; ps.setPointerCapture(e.pointerId);
    var yur = function (v) {
      if (v.pointerId !== e.pointerId) return; var a = nq(v); if (!bd && Math.hypot(v.clientX - e.clientX, v.clientY - e.clientY) < 4) return; bd = 1;
      if (tut) { var M = PQ.M[z.k], b0 = Math.atan2(M[4], M[3]), r = Math.hypot(a[0] - z.x, a[1] - z.y), o = r / (Math.hypot(M[3], M[4]) / 2); z.s = Math.max(2, Math.min(28, Math.round((o - .4) / .06))); z.r = ((Math.round((Math.atan2(a[1] - z.y, a[0] - z.x) - b0) / (Math.PI / 12)) % 24) + 24) % 24; }
      else { z.x = Math.round(Math.max(0, Math.min(760, q0.x + a[0] - p[0]))); z.y = Math.round(Math.max(0, Math.min(400, q0.y + a[1] - p[1]))); }
      var el = s.querySelector('[data-i="' + Y.t + '"]'); if (el) el.setAttribute('transform', 'translate(' + z.x + ' ' + z.y + ') rotate(' + z.r * 15 + ') scale(' + PQ.olch(z).toFixed(2) + ')'); ramka();
    }, qoy = function (v) { if (v.pointerId !== e.pointerId) return; ps.removeEventListener('pointermove', yur); ps.removeEventListener('pointerup', qoy); ps.removeEventListener('pointercancel', qoy); if (bd && Y) Y.tar.push(y0); };
    ps.addEventListener('pointermove', yur); ps.addEventListener('pointerup', qoy); ps.addEventListener('pointercancel', qoy);
  }
  addEventListener('keydown', function (e) {
    if (!Y || !$('pcy')) return; e.stopImmediatePropagation(); var z = !Y.kor && Y.b.q[Y.t]; if (e.key === 'Escape') { if (z) { Y.t = -1; return ramka(); } if (Y.kor) return yop(); return $('pcy').querySelector('[data-a=yop]').click(); } if (Y.kor) return;
    if ((e.ctrlKey || e.metaKey) && e.code === 'KeyZ') { e.preventDefault(); return $('pcy').querySelector('[data-a=orqa]').click(); } if (!z) return; var d = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key];
    if (d) { e.preventDefault(); belgila(); z.x = Math.max(0, Math.min(760, z.x + d[0])); z.y = Math.max(0, Math.min(400, z.y + d[1])); sahna(); } if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); belgila(); Y.b.q.splice(Y.t, 1); Y.t = -1; sahna(); }
  }, true);

  /* ---------- birovning kompyuterini ko'rish ---------- */
  function kor(n) { D.yonYop(); $('kat').hidden = true; D.dok(); Y = { n: n, kor: 1 }; var e = oyna('<header><div><h2></h2><small>' + n + '-stol</small></div><button type="button" class="yop" data-a="yop" aria-label="Yopish">×</button></header><div class="kz-pk"><svg viewBox="' + PQ.VB + '"></svg></div><footer><button type="button" class="tg a" data-a="yoq"></button><button type="button" class="tg" data-a="meniki">' + (meniki() ? 'O\'zimnikini ochish' : 'Men ham yig\'aman') + '</button></footer>'); e.classList.add('kor'); e.onclick = function (v) { var b = v.target.closest('button'), z = Y && S[Y.n]; if (v.target === e) return yop(); if (!b) return; if (b.dataset.a === 'yop') return yop(); if (b.dataset.a === 'meniki') { yop(); return D.kompyuter(); } if (!z || band) return; band = true; B.qoy(D.P + '/yurak/pl~' + z.u + '/' + D.men, yoqdi(z.u).indexOf(D.men) >= 0 ? null : true).catch(D.xato).then(function () { band = false; }); }; korChiz(); }
  function korChiz() { var e = $('pcy'), z = S[Y.n]; if (!e) return; if (!z) return yop(); if (e.dataset.m !== z.m) { e.dataset.m = z.m; e.querySelector('svg').innerHTML = PQ.ich(PQ.oqi(z.m)); } var l = yoqdi(z.u), m = l.indexOf(D.men) >= 0, b = e.querySelector('[data-a=yoq]'); e.querySelector('h2').textContent = ism(z.u) + (z.u === D.men ? 'ning kompyuteringiz' : 'ning kompyuteri'); b.textContent = (m ? '♥ Yoqdi' : '♡ Yoqdi') + (l.length ? ', ' + l.length : ''); b.title = l.map(ism).join(', '); b.classList.toggle('on', m); }

  /* yon oynadagi zal bo'limi */
  D.tur.zal = {
    html: function (j) {
      var l = Object.keys(S).sort(function (a, b) { return yoqdi(S[b].u).length - yoqdi(S[a].u).length || a - b; }), m = meniki();
      return '<button type="button" class="tg a" data-pc="men" style="width:100%;margin-bottom:12px">' + (m ? 'Kompyuterimni o\'zgartirish' : 'Kompyuter yig\'ish') + '</button><p>Stolni band qilib, ekran, klaviatura, chiroq va bezaklarni o\'zingiz joylashtirasiz. ' + (SON - l.length) + ' ta stol bo\'sh.</p>' + (l.length ? '<span class="yz">Yig\'ilgan kompyuterlar, ' + l.length + '</span>' + l.map(function (n) { var y = yoqdi(S[n].u).length; return '<div class="qt"><div><b>' + esc(ism(S[n].u)) + '</b><small>' + n + '-stol' + (y ? ', ♥ ' + y : '') + '</small></div><button type="button" class="kich z" data-pc="' + n + '">Ko\'rish</button></div>'; }).join('') : '<p>Birinchi bo\'lib siz yig\'ing.</p>');
    },
    bos: function (d) { if (!d.pc) return false; if (d.pc === 'men') D.kompyuter(); else { qarat(+d.pc); var z = S[d.pc]; if (z) z.u === D.men ? yig(+d.pc) : kor(+d.pc); } return true; }
  };
  D.boshla.push(function () { B.och(D.P + '/yurak', function (v) { YU = v || {}; oqi(); }); });
  D.tugat.push(function () { yop(); });
})();
