/* Masala arenasi: algoritmni qadamma-qadam ko'rsatadigan jonli tasvirlar. (c) 2026 Hakimov B.M.
   Har masala: fn(r) -> kadrlar ro'yxati. Kadr: {m: izoh, o: [[nom, qiymat]], va bittasi: q qatorlar | v oraliqlar | b qutilar | g graf | k kataklar | z zina}
   Holatlar: h hozirgi, y mos, o eng yaxshi, x chetda, z to'siq */
(function () {
  'use strict';
  function son(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
  function roy(r, n, a, b) { return Array.from({ length: n }, function () { return son(r, a, b); }); }
  function ol(r, x) { return x[Math.floor(r() * x.length)]; }
  function kat(a, f) { return a.map(function (v, i) { return { v: v, s: f ? f(i) || '' : '' }; }); }
  var T = {};
  T['umumiy-bosh-vaqt'] = function (r) {
    var a = son(r, 0, 5), b = a + son(r, 4, 8), c = son(r, 2, 10), d = c + son(r, 3, 7), K = [], bosh = Math.max(a, c), ox = Math.min(b, d);
    function f(m, s1, s2, ch, o) { K.push({ m: m, o: o || [], v: { q: [{ a: a, b: b, n: 'Aziz', s: s1 }, { a: c, b: d, n: 'Malika', s: s2 }], c: ch, max: 18 } }); }
    f('Ikki kesma: har biri bo\'sh vaqtni bildiradi.', '', '', []);
    f('Birga boshlash uchun ikkalasi ham bo\'shagan bo\'lishi kerak: boshlanishlarning kattasi, ' + bosh + '.', c > a ? '' : 'h', c > a ? 'h' : '', [bosh], [['boshi', bosh]]);
    f('Birinchi bo\'lib kim ketsa, uchrashuv shunda tugaydi: tugashlarning kichigi, ' + ox + '.', b < d ? 'h' : '', b < d ? '' : 'h', [bosh, ox], [['boshi', bosh], ['oxiri', ox]]);
    f(ox > bosh ? 'Ayirma musbat: ' + ox + ' - ' + bosh + ' = ' + (ox - bosh) + '.' : 'Oxiri boshidan oldin (yoki teng). Umumiy vaqt yo\'q, javob 0.', ox > bosh ? 'y' : 'x', ox > bosh ? 'y' : 'x', [bosh, ox], [['javob', Math.max(0, ox - bosh)]]);
    return K;
  };
  T['ozbek-harflari'] = function (r) {
    var s = ol(r, ["choynak", "is'hoq", "o'g'il", "qishloq", "singil", "ma'no", "to'ng'ich"]), J = ['sh', 'ch', 'ng', "o'", "g'"], K = [], bor = {}, i = 0, n = 0, h = s.split('');
    function f(m, a) { K.push({ m: m, o: [['harflar', n]], q: [{ n: 'soz', c: kat(h, function (x) { return a.indexOf(x) >= 0 ? 'h' : bor[x]; }), p: i < h.length ? { i: i } : {} }] }); }
    f('So\'zni chapdan o\'qiymiz. Har o\'rinda avval ikki belgini tekshiramiz.', []);
    while (i < h.length) {
      var j = s.substr(i, 2);
      if (J.indexOf(j) >= 0) { n++; f('"' + j + '" bitta harf. Ikki belgi oldinga.', [i, i + 1]); bor[i] = bor[i + 1] = 'y'; i += 2; }
      else if (h[i] === "'") { f('Tutuq belgisi harf emas, sanamaymiz.', [i]); bor[i] = 'x'; i++; }
      else { n++; f('"' + h[i] + '" oddiy harf. Bir belgi oldinga.', [i]); bor[i] = 'y'; i++; }
    }
    f('So\'z tugadi: ' + n + ' ta harf.', []); return K;
  };
  T['eng-arzon-dokon'] = function (r) {
    var a = roy(r, 7, 2, 9), e = 0, K = []; a[5] = a[son(r, 0, 3)];
    function f(m, i) { K.push({ m: m, o: [['eng', e + 1 + '-do\'kon']], q: [{ n: 'narxlar', u: 1, c: kat(a, function (x) { return x === e ? 'o' : x === i ? 'h' : x < i ? 'x' : ''; }), p: i < a.length ? { i: i } : {} }] }); }
    f('Birinchi do\'konni eng arzoni deb turamiz.', 0);
    for (var i = 1; i < a.length; i++) {
      if (a[i] < a[e]) { e = i; f(a[i] + ' kichikroq: eng arzoni endi shu.', i); } else { f(a[i] === a[e] ? a[i] + ' teng, lekin raqami katta. Almashtirmaymiz.' : a[i] + ' katta, o\'tib ketamiz.', i); }
    }
    f('Hamma do\'kon ko\'rildi. Raqam 1 dan boshlanadi: ' + (e + 1) + '.', a.length); return K;
  };
  T['yomgirsiz-davr'] = function (r) {
    var a = Array.from({ length: 11 }, function () { return r() < .66 ? 0 : son(r, 1, 9); }), h = 0, e = 0, eo = -1, K = [];
    function f(m, i) { K.push({ m: m, o: [['hozir', h], ['eng', e]], q: [{ n: 'yogin', c: kat(a, function (x) { return x > i - h && x <= i ? 'h' : eo >= 0 && x > eo - e && x <= eo ? 'o' : x <= i ? 'x' : ''; }), p: i >= 0 && i < a.length ? { i: i } : {} }] }); }
    f('Ikki sanoq: hozirgi davr va eng uzuni.', -1);
    a.forEach(function (v, i) { if (v === 0) { h++; if (h > e) { e = h; eo = i; f('Quruq kun. Hozirgi davr rekordga yetdi: ' + e + '.', i); } else { f('Quruq kun. Hozirgi davr: ' + h + '.', i); } } else { h = 0; f(v + ' mm yomg\'ir. Hozirgi davr nolga tushadi.', i); } });
    h = 0; f('Eng uzun davr: ' + e + ' kun.', a.length); return K;
  };
  T['sugorish-jadvali'] = function (r) {
    var n = 7, I = [], d = Array(n + 2).fill(0), s = Array(n + 1).fill(''), K = [], i; for (i = 0; i < 3; i++) { var x = son(r, 1, n - 1); I.push([x, son(r, x, n), son(r, 1, 6)]); }
    function f(m, h, p, y) { K.push({ m: m, o: y || [], q: [{ n: 'farq', b: 1, c: kat(d.slice(1), function (j) { return h.indexOf(j + 1) >= 0 ? 'h' : ''; }), p: p > 0 && !y ? { i: p - 1 } : {} }, { n: 'suv', b: 1, c: kat(s.slice(1), function (j) { return y && j + 1 === p ? 'h' : s[j + 1] !== '' ? 'y' : ''; }) }] }); }
    f('Har yozuv uchun faqat ikki joy belgilanadi, oraliq to\'ldirilmaydi.', [], 0);
    I.forEach(function (o) { d[o[0]] += o[2]; d[o[1] + 1] -= o[2]; f('[' + o.join(', ') + ']: ' + o[0] + '-o\'ringa +' + o[2] + ', ' + (o[1] + 1) + '-o\'ringa -' + o[2] + '.', [o[0], o[1] + 1], 0); });
    var h = 0, e = 0; for (i = 1; i <= n; i++) { h += d[i]; s[i] = h; e = Math.max(e, h); f(i + '-uchastka: oldingi yig\'indiga ' + d[i] + ' qo\'shildi.', [i], i, [['hozir', h], ['eng', e]]); }
    f('Bitta o\'tishda hamma uchastka hisoblandi. Eng ko\'pi ' + e + ' litr.', [], 0, [['eng', e]]); return K;
  };
  T['takror-chipta'] = function (r) {
    var a = [], K = [], b = []; while (a.length < 6) { var x = son(r, 10, 40); if (a.indexOf(x) < 0) { a.push(x); } } a.splice(son(r, 3, 6), 0, a[son(r, 0, 2)]); a.push(a[1]);
    function f(m, i, z) { K.push({ m: m, o: [], q: [{ n: 'chiptalar', c: kat(a, function (j) { return j === i ? z || 'h' : j < i ? 'x' : ''; }), p: i < a.length && i >= 0 ? { i: i } : {} }, { n: 'korilgan', c: kat(b, function (j) { return z && b[j] === a[i] ? 'z' : 'y'; }), t: 1 }] }); }
    f('Ko\'rilgan raqamlar uchun bo\'sh to\'plam ochamiz.', -1);
    for (var i = 0; i < a.length; i++) { if (b.indexOf(a[i]) >= 0) { f(a[i] + ' to\'plamda bor! Birinchi takror topildi, to\'xtaymiz.', i, 'z'); break; } f(a[i] + ' hali uchramagan. To\'plamga qo\'shamiz.', i); b.push(a[i]); }
    return K;
  };
  T['yaqin-narxlar'] = function (r) {
    var a = [], K = []; while (a.length < 7) { var x = son(r, 5, 60); if (a.indexOf(x) < 0) { a.push(x); } }
    K.push({ m: 'Aralash tartibda eng yaqin ikki narx istalgan joyda bo\'lishi mumkin.', o: [], q: [{ n: 'narxlar', u: 1, c: kat(a) }] });
    a = a.slice().sort(function (x, y) { return x - y; }); var e = 1e9, eo = 0;
    K.push({ m: 'Saraladik. Endi eng yaqin ikki narx albatta yonma-yon.', o: [], q: [{ n: 's', u: 1, c: kat(a) }] });
    for (var i = 1; i < a.length; i++) { var d = a[i] - a[i - 1], y = d < e; if (y) { e = d; eo = i; } K.push({ m: a[i] + ' - ' + a[i - 1] + ' = ' + d + (y ? '. Bu hozircha eng kichigi.' : '. Kichikroq emas.'), o: [['eng', e]], q: [{ n: 's', u: 1, c: kat(a, function (j) { return j === i || j === i - 1 ? 'h' : j === eo || j === eo - 1 ? 'o' : ''; }), p: { i: i } }] }); }
    K.push({ m: 'Eng kichik farq: ' + e + '.', o: [['javob', e]], q: [{ n: 's', u: 1, c: kat(a, function (j) { return j === eo || j === eo - 1 ? 'o' : 'x'; }) }] }); return K;
  };
  T['usta-kuni'] = function (r) {
    var a = [], K = [], t = 0, n = 0; for (var i = 0; i < 7; i++) { var b = son(r, 0, 13); a.push({ a: b, b: b + son(r, 1, 6), n: '', s: '' }); }
    function f(m) { K.push({ m: m, o: [['tanlandi', n], ['bosh vaqt', t]], v: { q: a.map(function (x) { return Object.assign({}, x); }), c: t ? [t] : [], max: 19 } }); }
    f('Buyurtmalar kelgan tartibda.'); a.sort(function (x, y) { return x.b - y.b || x.a - y.a; }); f('Tugash vaqti bo\'yicha saraladik: eng erta tugaydigani tepada.');
    a.forEach(function (x) { x.s = 'h'; if (x.a >= t) { f(x.a + ' da boshlanadi, usta ' + t + ' da bo\'sh. Olamiz.'); x.s = 'y'; t = x.b; n++; } else { f(x.a + ' da boshlanadi, usta esa ' + t + ' gacha band. Tashlab ketamiz.'); x.s = 'x'; } });
    f('Jami ' + n + ' ta buyurtma. Erta tugaydigan ish keyingilarga ko\'p joy qoldiradi.'); return K;
  };
  T['ikki-tomondan-bir-xil'] = function (r) {
    var h = ol(r, ['Kiyik!', 'non, non', 'qovoq', 'Ana - ona', 'aka, uka', 'Olma, amlo']).split(''), c = 0, o = h.length - 1, B = {}, K = [];
    function f(m, z) { K.push({ m: m, o: [], q: [{ n: 'matn', c: kat(h.map(function (x) { return x === ' ' ? '\u00a0' : x; }), function (i) { return i === c || i === o ? z || 'h' : B[i]; }), p: c === o ? { 'chap, ong': c } : { chap: c, ong: o } }] }); }
    f('Bir ko\'rsatkich boshda, biri oxirda.');
    var bel = /[a-z0-9]/i;
    while (c < o) {
      if (!bel.test(h[c])) { f('Chapda harf emas, o\'tib ketamiz.'); B[c++] = 'x'; } else if (!bel.test(h[o])) { f('O\'ngda harf emas, o\'tib ketamiz.'); B[o--] = 'x'; }
      else if (h[c].toLowerCase() !== h[o].toLowerCase()) { f('"' + h[c] + '" va "' + h[o] + '" har xil. Javob: False.', 'z'); return K; }
      else { f('"' + h[c] + '" va "' + h[o] + '" bir xil. Ikkalasini ichkariga suramiz.', 'y'); B[c++] = B[o--] = 'y'; }
    }
    if (c > o) { c = o = -1; } f('Ko\'rsatkichlar uchrashdi, farq topilmadi. Javob: True.', 'y'); if (c < 0) { K[K.length - 1].q[0].p = {}; } return K;
  };
  T['olma-yashiklari'] = function (r) {
    function tar(x, y) { return x - y; } var a = roy(r, 4, 1, 20).sort(tar), b = roy(r, 5, 1, 20).sort(tar), i = 0, j = 0, n = [], K = [];
    function f(m, h) { K.push({ m: m, o: [], q: [{ n: 'a', c: kat(a, function (x) { return x < i ? 'x' : h === 'a' && x === i ? 'h' : ''; }), p: i < a.length ? { i: i } : {} }, { n: 'b', c: kat(b, function (x) { return x < j ? 'x' : h === 'b' && x === j ? 'h' : ''; }), p: j < b.length ? { j: j } : {} }, { n: 'natija', c: kat(n, function () { return 'y'; }), t: 1 }] }); }
    f('Eng yengil yashik ikki ro\'yxatdan birining boshida turibdi.');
    while (i < a.length && j < b.length) { if (a[i] <= b[j]) { f(a[i] + (a[i] === b[j] ? ' = ' : ' < ') + b[j] + ': birinchi ro\'yxatdan olamiz.', 'a'); n.push(a[i++]); } else { f(b[j] + ' < ' + a[i] + ': ikkinchi ro\'yxatdan olamiz.', 'b'); n.push(b[j++]); } }
    f((i < a.length ? 'Ikkinchi' : 'Birinchi') + ' ro\'yxat tugadi. Qolganlari allaqachon tartibda, hammasini oxiriga qo\'shamiz.'); n = n.concat(a.slice(i), b.slice(j)); i = a.length; j = b.length; f('Birlashgan ro\'yxat tayyor.'); return K;
  };
  T['ikki-sovga'] = function (r) {
    var a = roy(r, 8, 5, 60).sort(function (x, y) { return x - y; }), P = son(r, 45, 90), c = 0, o = 7, e = 0, er = [], K = [];
    function f(m, s) { K.push({ m: m, o: [['pul', P], ['eng', e]], q: [{ n: 'narxlar', u: 1, c: kat(a, function (i) { return i === c || i === o ? s || 'h' : er.indexOf(i) >= 0 ? 'o' : i < c || i > o ? 'x' : ''; }), p: c === o ? { 'chap, ong': c } : { chap: c, ong: o } }] }); }
    f('Eng arzoni va eng qimmati bilan boshlaymiz.');
    while (c < o) { var j = a[c] + a[o]; if (j <= P) { if (j > e) { e = j; er = [c, o]; } f(a[c] + ' + ' + a[o] + ' = ' + j + ': pulga yetadi. Kattaroq summa izlab chapni suramiz.', 'y'); c++; } else { f(a[c] + ' + ' + a[o] + ' = ' + j + ': puldan oshdi. O\'ngni suramiz.', 'z'); o--; } }
    f('Ko\'rsatkichlar uchrashdi. Eng katta summa: ' + e + '.', er.indexOf(c) >= 0 ? 'o' : 'x'); return K;
  };
  T['kocha-boylab-xarid'] = function (r) {
    var a = roy(r, 9, 1, 7), P = son(r, 9, 14), c = 0, j = 0, e = 0, eb = [0, -1], K = [];
    function f(m, o, z) { K.push({ m: m, o: [['pul', P], ['jami', j], ['eng', e]], q: [{ n: 'narxlar', u: 1, c: kat(a, function (i) { return i >= c && i <= o ? z || 'h' : i >= eb[0] && i <= eb[1] ? 'o' : ''; }), p: o >= 0 && o < a.length ? c === o ? { 'chap, ong': c } : c < o ? { chap: c, ong: o } : { ong: o } : {} }] }); }
    f('Oyna bo\'sh. O\'ng chegarani birma-bir suramiz.', -1);
    a.forEach(function (v, o) { j += v; f(v + ' qo\'shildi, jami ' + j + '.' + (j > P ? ' Puldan oshdi.' : ''), o, j > P ? 'z' : ''); while (j > P) { j -= a[c]; c++; f('Chapdan ' + a[c - 1] + ' chiqdi, jami ' + j + '.', o, j > P ? 'z' : ''); } if (o - c + 1 > e) { e = o - c + 1; eb = [c, o]; f('Yangi rekord: ' + e + ' ta do\'kon.', o, 'y'); } });
    c = 99; f('Eng uzun oyna: ' + e + ' ta do\'kon. Har chegara faqat oldinga yurdi.', -1); return K;
  };
  T['quti-ichida-quti'] = function (r) {
    function yas(d) { var n = d > 2 ? 0 : son(r, d ? 0 : 2, d > 1 ? 1 : 2), x = { b: [], s: '', q: '' }; while (n--) { x.b.push(yas(d + 1)); } return x; }
    var I = yas(0), K = []; function nus(x) { return { s: x.s, q: x.q, b: x.b.map(nus) }; } function f(m) { K.push({ m: m, o: [], b: nus(I) }); }
    f('Har quti ichidagilarga xuddi shu savolni beradi: "sen necha qavatsan?"');
    (function kir(x) { x.s = 'h'; if (!x.b.length) { x.q = 1; x.s = 'y'; f('Bo\'sh quti: javob darhol 1.'); return 1; } f('Quti ichiga kiramiz, ichida ' + x.b.length + ' ta quti bor.'); var e = 0; x.b.forEach(function (y) { e = Math.max(e, kir(y)); }); x.q = e + 1; x.s = 'y'; f('Ichkaridagi eng katta javob ' + e + ', o\'zi uchun 1 qo\'shamiz: ' + x.q + '.'); return x.q; })(I);
    I.s = 'o'; f('Butun quti: ' + I.q + ' qavat.'); return K;
  };
  T['eng-kam-bekat'] = function (r) {
    var P = [[60, 120], [165, 45], [165, 195], [285, 45], [285, 125], [285, 205], [405, 60], [405, 190], [505, 120]], N = 'ABCDEFGHQ', E = [[0, 1], [0, 2], [1, 3], [2, 5], [2, 4], [3, 6], [5, 7], [6, 8]], qosh = [[1, 4], [4, 6], [7, 8], [4, 7], [3, 4]]; qosh.sort(function () { return r() - .5; }); E = E.concat(qosh.slice(0, 2));
    var m = { 0: 0 }, n = [0], tay = {}, hx = -1, ye = {}, K = [];
    function f(t, d) { K.push({ m: t, o: [['navbat', n.map(function (i) { return N[i]; }).join(' ') || 'bo\'sh']], g: { t: P.map(function (p, i) { return { x: p[0], y: p[1], n: N[i], b: i in m ? m[i] : '', s: d && d.indexOf(i) >= 0 ? 'o' : i === hx ? 'h' : tay[i] ? 'x' : i in m ? 'y' : '' }; }), e: E.map(function (e, i) { return [e[0], e[1], d ? d.indexOf(e[0]) >= 0 && d.indexOf(e[1]) >= 0 && Math.abs(d.indexOf(e[0]) - d.indexOf(e[1])) === 1 ? 'o' : '' : ye[i] || '']; }) } }); }
    f('A bekatdan boshlaymiz, u 0 qadam uzoqda. Maqsad: Q.');
    var ota = {};
    while (n.length) { var x = n.shift(); hx = x; if (x === 8) { break; } var ya = []; E.forEach(function (e, i) { var y = e[0] === x ? e[1] : e[1] === x ? e[0] : -1; if (y >= 0 && !(y in m)) { m[y] = m[x] + 1; ota[y] = x; n.push(y); ye[i] = 'y'; ya.push(N[y]); } }); f(N[x] + ' navbatdan chiqdi. ' + (ya.length ? 'Yangi bekatlar: ' + ya.join(', ') + ', masofa ' + (m[x] + 1) + '.' : 'Yangi qo\'shnisi yo\'q.')); tay[x] = 1; }
    var y = [8]; while (y[0] !== 0) { y.unshift(ota[y[0]]); } f('Q ga yetdik: ' + m[8] + ' ta o\'tish. To\'lqin birinchi kelgan yo\'l eng qisqasi.', y); return K;
  };
  T['ariq-suvi'] = function (r) {
    var n = 5, u = 7, H = [], i, j, K = [], s = {}, nav = [[0, 0]], hoz = ''; for (i = 0; i < n; i++) { H.push([]); for (j = 0; j < u; j++) { H[i].push(Math.max(1, Math.min(9, 9 - i - Math.floor(j / 2) + son(r, -1, 2)))); } } H[0][0] = 9;
    function f(m) { K.push({ m: m, o: [['suv bor', Object.keys(s).length]], k: H.map(function (q, a) { return q.map(function (v, b) { return { v: v, s: a + ',' + b === hoz ? 'h' : s[a + ',' + b] ? 'y' : '' }; }); }) }); }
    s['0,0'] = 1; f('Ariq chap yuqorida ochildi. Son katak balandligi.');
    while (nav.length) { var x = nav.shift(), k = 0; hoz = x.join(); [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) { var a = x[0] + d[0], b = x[1] + d[1]; if (a >= 0 && b >= 0 && a < n && b < u && !s[a + ',' + b] && H[a][b] <= H[x[0]][x[1]]) { s[a + ',' + b] = 1; nav.push([a, b]); k++; } }); if (k || !nav.length) { f('Balandligi ' + H[x[0]][x[1]] + ' katakdan ' + (k ? k + ' ta teng yoki past qo\'shniga oqdi.' : 'suv boshqa yoqqa oqa olmaydi.')); } }
    hoz = ''; f('Suv to\'xtadi: ' + Object.keys(s).length + ' ta katak ho\'l.'); return K;
  };
  T['singan-zina'] = function (r) {
    var n = 7, sg = son(r, 2, 5), U = [1], K = [];
    function f(m, i) { K.push({ m: m, o: [], z: Array.from({ length: n + 1 }, function (_, x) { return { n: x, v: x < U.length ? U[x] : '', s: x === sg ? 'z' : x === i ? 'h' : i > 0 && i !== sg && (x === i - 1 || x === i - 2) ? 'y' : '' }; }) }); }
    f('Yerda turishning bitta usuli bor. ' + sg + '-pog\'ona singan.', 0);
    for (var i = 1; i <= n; i++) { if (i === sg) { U.push(0); f(i + '-pog\'ona singan: unga chiqish usullari 0.', i); } else { U.push(U[i - 1] + (i > 1 ? U[i - 2] : 0)); f(i === 1 ? '1-pog\'onaga faqat yerdan chiqiladi: 1 usul.' : i + '-pog\'ona: oldingi ikkitasidan, ' + U[i - 1] + ' + ' + U[i - 2] + ' = ' + U[i] + '.', i); } }
    f('Eng yuqoriga ' + U[n] + ' xil usul bilan chiqiladi.', n); return K;
  };
  T['choyxonalar'] = function (r) {
    var a = roy(r, 8, 1, 9), e = Array(8).fill(''), ot = [], K = [];
    function f(m, i, y, o) { K.push({ m: m, o: o || [], q: [{ n: 'narx', c: kat(a, function (x) { return y && y.indexOf(x) >= 0 ? 'o' : x === i ? 'h' : ''; }), p: i < 8 && i >= 0 ? { i: i } : {} }, { n: 'eng', c: kat(e, function (x) { return x === i ? 'h' : i >= 0 && x < i && x >= i - 3 && !y ? x === ot[i] ? 'o' : 'y' : ''; }) }] }); }
    f('eng[i]: aynan i-choyxonada to\'xtasak, shu paytgacha eng kam xarajat.', -1);
    for (var i = 0; i < 8; i++) { if (i < 3) { e[i] = a[i]; ot[i] = -1; f('Dastlabki uchtadan istalgani birinchi to\'xtash bo\'la oladi: ' + a[i] + '.', i); } else { var b = i - 1; [i - 2, i - 3].forEach(function (x) { if (e[x] < e[b]) { b = x; } }); ot[i] = b; e[i] = e[b] + a[i]; f('Oldingi uchta javobning eng kichigi ' + e[b] + ', bu yerdagi narx ' + a[i] + ': jami ' + e[i] + '.', i); } }
    var q = 5; [6, 7].forEach(function (x) { if (e[x] < e[q]) { q = x; } }); var y = []; for (var x = q; x >= 0; x = ot[x]) { y.push(x); } f('Oxirgi uchtadan eng arzoni ' + e[q] + '. Sariq kataklar tanlangan choyxonalar.', 99, y, [['javob', e[q]]]); return K;
  };
  /* ---------- chizish ---------- */
  function e(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function chiz(k) {
    var h = '';
    if (k.q) {
      k.q.forEach(function (q) {
        var mx = Math.max.apply(0, q.c.map(function (c) { return +c.v || 0; }).concat(1)), kor = {}; Object.keys(q.p || {}).forEach(function (n) { kor[q.p[n]] = n; });
        h += '<div class="tq' + (q.u ? ' ust' : '') + (q.t ? ' top' : '') + '"><b>' + e(q.n) + '</b><div class="tk">' + (q.c.length ? q.c.map(function (c, i) { return '<span class="' + (c.s ? 't-' + c.s : '') + '">' + (q.u ? '<i style="height:' + Math.round(10 + 78 * c.v / mx) + 'px"></i>' : '') + '<u>' + e(c.v === '' ? '\u00a0' : c.v) + '</u><small>' + (i in kor ? e(kor[i]) : '') + '</small></span>'; }).join('') : '<em>{ }</em>') + '</div></div>';
      });
    } else if (k.v) {
      h = '<div class="tv">' + k.v.q.map(function (x) { return '<div><span class="' + (x.s ? 't-' + x.s : '') + (x.n || x.b - x.a > 3 ? '' : ' tor') + '" style="left:' + x.a / k.v.max * 100 + '%;width:' + (x.b - x.a) / k.v.max * 100 + '%">' + '<b>' + (x.n ? e(x.n) : x.a + ' - ' + x.b) + '</b></span></div>'; }).join('') + k.v.c.map(function (c) { return '<i style="left:' + c / k.v.max * 100 + '%"><small>' + c + '</small></i>'; }).join('') + '</div>';
    } else if (k.b) {
      h = '<div class="tb">' + (function q(x) { return '<div class="' + (x.s ? 't-' + x.s : '') + '">' + (x.q ? '<b>' + x.q + '</b>' : '') + x.b.map(q).join('') + '</div>'; })(k.b) + '</div>';
    } else if (k.g) {
      h = '<svg class="tg" viewBox="0 0 560 250" aria-hidden="true">' + k.g.e.map(function (x) { var a = k.g.t[x[0]], b = k.g.t[x[1]]; return '<line class="' + (x[2] ? 't-' + x[2] : '') + '" x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '"/>'; }).join('') + k.g.t.map(function (t) { return '<g class="' + (t.s ? 't-' + t.s : '') + '" transform="translate(' + t.x + ' ' + t.y + ')"><circle r="21"/><text y="6">' + t.n + '</text>' + (t.b !== '' ? '<text class="ms" y="-32">' + t.b + '</text>' : '') + '</g>'; }).join('') + '</svg>';
    } else if (k.k) {
      h = '<div class="tkat" style="--u:' + k.k[0].length + '">' + k.k.map(function (q) { return q.map(function (c) { return '<span class="' + (c.s ? 't-' + c.s : '') + '">' + c.v + '</span>'; }).join(''); }).join('') + '</div>';
    } else if (k.z) {
      h = '<div class="tz">' + k.z.map(function (z, i) { return '<div class="' + (z.s ? 't-' + z.s : '') + '" style="height:' + (44 + i * 20) + 'px"><b>' + z.v + '</b><small>' + z.n + '</small></div>'; }).join('') + '</div>';
    }
    return h + '<div class="to">' + (k.o || []).map(function (x) { return '<span>' + e(x[0]) + ' <b>' + e(x[1]) + '</b></span>'; }).join('') + '</div>';
  }
  function urug(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  /* pleyer: L(kalit, qiymatlar) tarjima; qaytaradi {yop} */
  window.MA_T = T;
  window.MA_TASVIR = function (quti, id, L, urg) {
    var U = urg || 3, K, i = 0, soat = 0, TZ = [1600, 900, 450], tz = 0;
    var I = { bosh: 'M6 5v14M19 5 9 12l10 7z', old: 'M15 5 8 12l7 7', kel: 'm9 5 7 7-7 7', ij: 'M8 5v14l11-7z', pa: 'M8 5v14M16 5v14', bq: 'M4 7h3c5 0 5 10 10 10h3M4 17h3c2 0 3-1.500 4-3M13 10c1-1.700 2-3 4-3h3M17 4l3 3-3 3M17 14l3 3-3 3' };
    function ic(n) { return '<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="' + I[n] + '"/></svg>'; }
    quti.innerHTML = '<div class="tsah"></div><p class="tizoh" aria-live="polite"></p><input class="tsur" type="range" min="0" value="0" step="1"><div class="tbosh"><button type="button" class="dt" data-t="old">' + ic('old') + '</button><button type="button" class="dt asos" data-t="ij"></button><button type="button" class="dt" data-t="kel">' + ic('kel') + '</button><span class="tqad"></span><button type="button" class="tz-t" data-t="tz"></button><button type="button" class="dt" data-t="bq">' + ic('bq') + '</button></div>';
    var S = quti.querySelector('.tsah'), M = quti.querySelector('.tizoh'), R = quti.querySelector('.tsur'), Q = quti.querySelector('.tqad'); function b(n) { return quti.querySelector('[data-t=' + n + ']'); }
    function yorliq(n, k) { b(n).setAttribute('aria-label', L(k)); b(n).title = L(k); } yorliq('old', 'oldQ'); yorliq('kel', 'keyQ'); yorliq('bq', 'boshqa'); R.setAttribute('aria-label', L('tas'));
    function kor() { S.innerHTML = chiz(K[i]); M.textContent = K[i].m; R.value = i; R.style.setProperty('--f', i / (K.length - 1) * 100 + '%'); Q.textContent = (i + 1) + ' / ' + K.length; R.setAttribute('aria-valuetext', L('qadam', { i: i + 1, n: K.length })); b('old').disabled = i === 0; b('kel').disabled = i === K.length - 1; b('ij').innerHTML = ic(soat ? 'pa' : i === K.length - 1 ? 'bosh' : 'ij'); yorliq('ij', soat ? 'pauza' : i === K.length - 1 ? 'bosh' : 'ijro'); b('tz').textContent = [1, 2, 4][tz] + '×'; yorliq('tz', 'tez'); }
    function toxta() { clearInterval(soat); soat = 0; }
    function yur() { toxta(); soat = setInterval(function () { if (!quti.isConnected) { toxta(); return; } if (i >= K.length - 1) { toxta(); } else { i++; if (i >= K.length - 1) { toxta(); } } kor(); }, TZ[tz]); }
    function yangi() { toxta(); K = T[id](urug(U * 7919)); i = 0; R.max = K.length - 1; kor(); }
    quti.onclick = function (ev) { var x = ev.target.closest('[data-t]'); if (!x) { return; } var n = x.getAttribute('data-t'); if (n === 'old') { toxta(); i = Math.max(0, i - 1); } else if (n === 'kel') { toxta(); i = Math.min(K.length - 1, i + 1); } else if (n === 'ij') { if (soat) { toxta(); } else { if (i === K.length - 1) { i = 0; } yur(); } } else if (n === 'tz') { tz = (tz + 1) % 3; if (soat) { yur(); } } else if (n === 'bq') { U++; yangi(); return; } kor(); };
    R.oninput = function () { toxta(); i = +R.value; kor(); };
    yangi(); return { yop: toxta, qadam: function (n) { i = n; kor(); }, soni: function () { return K.length; } };
  };
})();
