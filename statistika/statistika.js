/* /statistika/ — foydalanish statistikasi, faqat muallif uchun.
   Ruxsatni bu fayl emas, Firestore qoidasi hal qiladi (faollik: o'qish faqat admin). Begona odamga server 403 qaytaradi.
   Bazadagi har bir matn begona yozgan bo'lishi mumkin: sahifaga faqat textContent orqali chiqariladi. */
(function () {
  'use strict';
  var DB = 'projects/tez-yozish/databases/(default)/documents', HOST = 'https://firestore.googleapis.com/v1/';
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) { try { var sn = localStorage.getItem('__ehk:sinov'); if (sn) HOST = sn.split('projects/')[0]; } catch (e) { } }
  var CHEK = 5000, SAQLASH = 90, KUN = 86400000;
  var NOM = { bosh: 'Bosh sahifa', 'lingvix-vocabulary': 'Lingvix Vocabulary', 'lingvix-listening': 'Lingvix Listening', 'lingvix-reading': 'Lingvix Reading', 'lingvix-grammar': 'Lingvix Grammar', oyd: 'OYD', '3ds-max': '3ds Max', 'cms-tizimlari': 'CMS tizimlari', 'iqtisodiyotda-akt': 'Iqtisodiyotda AKT', 'texnik-tizimlarda-at': 'Texnik tizimlarda AT', 'at-loyihalash': 'AT loyihalash', 'malumotlar-bazasi': "Ma'lumotlar bazasi", qollanmalar: "Qo'llanmalar", oyinlar: "O'yinlar", 'mashinali-oqitish': "Mashinali o'qitish", kutubxona: "O'qish zali", 'sunniy-intellekt': "Sun'iy intellekt", indesign: 'InDesign' };
  var yozuv = [], dan = null, davr = 7, soni = 50, olindi = 0, toldi = false, kimlar = [];
  try { davr = +localStorage.getItem('__ehst') || 7; } catch (e) { }
  function $(i) { return document.getElementById(i); }
  function el(t, c, m) { var e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; }
  function svg(d, c) { var n = 'http://www.w3.org/2000/svg', s = document.createElementNS(n, 'svg'), p = document.createElementNS(n, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '2'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); s.setAttribute('aria-hidden', 'true'); if (c) s.setAttribute('class', c); p.setAttribute('d', d); s.appendChild(p); return s; }
  function kun(t) { return new Date(t + 18000000).toISOString().slice(0, 10); }
  function nom(b) { return NOM[b] || (b.charAt(0).toUpperCase() + b.slice(1).replace(/-/g, ' ')); }
  function vaqt(s) { var m = Math.round(s / 60); if (s < 60) return Math.round(s) + ' soniya'; if (m < 60) return m + ' daqiqa'; return Math.floor(m / 60) + ' soat' + (m % 60 && m < 6000 ? ' ' + m % 60 + ' daq' : ''); }
  var OY = ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avg', 'sen', 'okt', 'noy', 'dek'];
  function sana(d) { return +d.slice(8) + '-' + OY[+d.slice(5, 7) - 1]; }
  function soat(t) { return new Date(t + 18000000).toISOString().slice(11, 16); }
  function qachon(t) { var f = Date.now() - t, d = kun(t), b = kun(Date.now()); if (f < 600000) return 'hozir faol'; if (d === b) return 'bugun ' + soat(t); if (d === kun(Date.now() - KUN)) return 'kecha ' + soat(t); return sana(d) + ', ' + soat(t); }

  /* ---------- eshik ---------- */
  function eshik(h, p, b, f) {
    $('panel').hidden = true; $('eshik').hidden = false; $('e-h').textContent = h; $('e-p').textContent = p;
    var t = $('e-b'); t.hidden = !b; t.disabled = false; t.textContent = b || ''; t.onclick = f || null;
  }
  function kirish() {
    eshik('Bu sahifa faqat muallif uchun', 'Davom etish uchun muallifning Google hisobi bilan kiring.', 'Google bilan kirish', function () {
      var t = this; t.disabled = true; SSO.signIn().catch(function () { $('e-p').textContent = "Kirib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring."; }).then(function () { t.disabled = false; });
    });
  }

  /* ---------- baza ---------- */
  function sorov(yol, govda) {
    return SSO.token().then(function (tk) {
      return fetch(HOST + DB + yol, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: JSON.stringify(govda) });
    }).then(function (r) { if (!r.ok) { var e = new Error('http'); e.kod = r.status; throw e; } return r.json(); });
  }
  function filtr(op, v) { return { fieldFilter: { field: { fieldPath: 'd' }, op: op, value: { stringValue: v } } }; }
  function ol(n, yangi) {
    var kerak = kun(Date.now() - (n - 1) * KUN);
    if (!yangi && dan && dan <= kerak && Date.now() - olindi < 300000) return Promise.resolve();
    return sorov(':runQuery', { structuredQuery: { from: [{ collectionId: 'faollik' }], where: filtr('GREATER_THAN_OR_EQUAL', kerak), orderBy: [{ field: { fieldPath: 'd' }, direction: 'DESCENDING' }], limit: CHEK } }).then(function (a) {
      yozuv = a.filter(function (x) { return x.document && x.document.fields; }).map(function (x) {
        var f = x.document.fields; function S(k) { return f[k] && f[k].stringValue || ''; } function N(k) { return f[k] && +f[k].integerValue || 0; }
        var b = {}; S('b').split(',').forEach(function (p) { var q = p.split(':'); if (/^[a-z0-9-]{1,40}$/.test(q[0]) && +q[1] > 0) b[q[0]] = +q[1]; });
        return { d: S('d'), k: S('u') || 'a:' + S('q'), a: !S('u'), q: S('q'), n: S('n'), s: N('s'), f: N('f'), l: Math.min(N('l'), Date.now()), b: b, p: S('p') };
      });
      toldi = yozuv.length >= CHEK; dan = kerak; olindi = Date.now();
    });
  }
  function tozala() {   // 90 kundan eski yozuvlar (kuniga bir marta tekshiriladi)
    var b = kun(Date.now()); try { if (localStorage.getItem('__ehst:t') === b) return; } catch (e) { return; }
    sorov(':runQuery', { structuredQuery: { from: [{ collectionId: 'faollik' }], select: { fields: [{ fieldPath: '__name__' }] }, where: filtr('LESS_THAN', kun(Date.now() - SAQLASH * KUN)), limit: 400 } }).then(function (a) {
      var w = a.filter(function (x) { return x.document; }).map(function (x) { return { delete: x.document.name }; });
      return w.length ? sorov(':commit', { writes: w }) : null;
    }).then(function () { try { localStorage.setItem('__ehst:t', b); } catch (e) { } }).catch(function () { });
  }

  /* ---------- hisob ---------- */
  function qosh(o, b) { Object.keys(b).forEach(function (k) { o[k] = (o[k] || 0) + b[k]; }); }
  function tartib(o) { return Object.keys(o).sort(function (a, b) { return o[b] - o[a]; }); }
  function chiz() {
    var bosh = kun(Date.now() - (davr - 1) * KUN), y = yozuv.filter(function (r) { return r.d >= bosh; }), jami = 0, bl = {}, kn = {}, od = {};
    y.forEach(function (r) {
      jami += r.s; qosh(bl, r.b); kn[r.d] = (kn[r.d] || 0) + r.s;
      var o = od[r.k] || (od[r.k] = { k: r.k, a: r.a, q: r.q, n: '', s: 0, f: r.f, l: 0, b: {}, kn: {}, p: '' });
      o.s += r.s; qosh(o.b, r.b); o.kn[r.d] = (o.kn[r.d] || 0) + r.s; o.f = Math.min(o.f, r.f); if (r.l >= o.l) { o.l = r.l; o.p = r.p; if (r.n) o.n = r.n; } if (!o.n) o.n = r.n;
    });
    kimlar = Object.keys(od).map(function (k) { var o = od[k]; o.nom = o.a ? 'Anonim ' + o.q.slice(0, 4) : o.n || 'Ismsiz foydalanuvchi'; o.bt = tartib(o.b); return o; });
    var kg = kimlar.filter(function (o) { return !o.a; }).length, hz = kimlar.filter(function (o) { return Date.now() - o.l < 600000; }).length;
    [].forEach.call(document.querySelectorAll('.seg button'), function (b) { b.setAttribute('aria-pressed', +b.dataset.k === davr ? 'true' : 'false'); });
    $('hol').textContent = 'Yangilangan: ' + soat(olindi) + (toldi ? '. Yozuv juda ko\'p: faqat oxirgi ' + CHEK + ' tasi hisoblandi.' : '');
    var kp = $('kp'); kp.textContent = '';
    [['Jami faol vaqt', vaqt(jami), davr === 1 ? 'bugun' : 'oxirgi ' + davr + ' kunda'], ['Faol odamlar', kimlar.length, hz ? hz + ' tasi hozir faol' : 'hozir hech kim faol emas'], ['Google bilan kirgan', kg, (kimlar.length - kg) + ' ta anonim qurilma'], ["O'rtacha vaqt", vaqt(kimlar.length ? jami / kimlar.length : 0), 'bir odamga']].forEach(function (x) {
      var d = el('div'), dd = el('dd', '', x[1]); d.appendChild(el('dt', '', x[0])); dd.appendChild(el('small', '', x[2])); d.appendChild(dd); kp.appendChild(d);
    });
    /* kunlar grafigi: bitta qator, eng kattasi yozilgan, qolgani ustiga borganda */
    $('grafik').hidden = davr === 1; $('ik').className = davr === 1 ? 'ik bir' : 'ik';
    if (davr > 1) {
      var i, dl = []; for (i = davr - 1; i >= 0; i--) dl.push(kun(Date.now() - i * KUN));
      ustun($('us'), $('kn'), dl, kn, vaqt, "faollik yo'q");
    }
    var ul = $('bl'), bt = tartib(bl).slice(0, 8); ul.textContent = '';
    if (!bt.length) ul.appendChild(el('li', '', 'Bu davrda faollik yo\'q.'));
    bt.forEach(function (b) { var li = el('li'), a = el('a', '', nom(b)), i = el('i'); a.href = b === 'bosh' ? '/' : '/' + b + '/'; li.appendChild(a); li.appendChild(el('span', '', vaqt(bl[b]))); i.style.setProperty('--w', bl[b] / bl[bt[0]] * 100 + '%'); li.appendChild(i); ul.appendChild(li); });
    royxat();
  }
  /* kunlik ustunlar: eng kattasi yozilgan, qolgani ustiga borganda */
  function ustun(us, nn, dl, q, yoz, yoq) {
    var n = dl.length, mx = 1, yozildi = false, qadam = n <= 7 ? 1 : 7; us.textContent = nn.textContent = '';
    dl.forEach(function (d) { mx = Math.max(mx, q[d] || 0); });
    dl.forEach(function (d, i) {
      var v = q[d] || 0, li = el('li'), b = el('i'), h = v / mx * 86, m = sana(d) + ': ' + (v ? yoz(v) : yoq);
      b.style.height = v ? Math.max(h, 1.5) + '%' : '0'; li.style.setProperty('--h', h + '%'); li.tabIndex = 0; li.setAttribute('aria-label', m); li.appendChild(b);
      if (v && v === mx && !yozildi) { yozildi = true; var t = el('b', '', yoz(v)); if (i < n * .12) { t.style.left = '0'; t.style.transform = 'none'; } else if (i > n * .85) { t.style.left = 'auto'; t.style.right = '0'; t.style.transform = 'none'; } li.appendChild(t); }
      function k() { var r = b.getBoundingClientRect(), tp = $('tp'); tp.textContent = m; tp.hidden = false; tp.style.left = Math.min(innerWidth - 90, Math.max(90, r.left + r.width / 2)) + 'px'; tp.style.top = r.top - 8 + 'px'; }
      li.onpointerenter = li.onfocus = k; li.onpointerleave = li.onblur = function () { $('tp').hidden = true; };
      us.appendChild(li); nn.appendChild(el('span', '', (n - 1 - i) % qadam === 0 ? sana(d) : ''));
    });
  }
  /* ---------- sahifalar ochilishi: GoatCounter ochiq hisoblagichi (ismsiz, 1-dekabrdan) ----------
     Har kun alohida so'raladi. O'tib ketgan kunlar o'zgarmaydi: qurilmada saqlanadi, keyingi safar faqat oxirgi ikki kun so'raladi. */
  var GC = 'https://eduhakimov.goatcounter.com/counter/TOTAL.json', GCB = '2026-12-01', gcT = 0;
  function son(a, b) { return fetch(GC + '?start=' + a + '&end=' + b).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { return +String(j.count).replace(/\D/g, '') || 0; }); }
  function ochilish(majbur) {
    if (!majbur && Date.now() - gcT < 300000) return; gcT = Date.now();
    var x = {}, dl = [], i, d, bug = kun(Date.now()), kecha = kun(Date.now() - KUN); try { x = JSON.parse(localStorage.getItem('__ehst:g')) || {}; } catch (e) { }
    for (i = 59; i >= 0; i--) { d = kun(Date.now() - i * KUN); if (d >= GCB) dl.push(d); }
    var kerak = dl.filter(function (d) { return d >= kecha || typeof x[d] !== 'number'; }), nv = kerak.slice();
    function ishchi() { var d = nv.shift(); return d ? son(d, new Date(Date.parse(d) + KUN).toISOString().slice(0, 10)).then(function (v) { x[d] = v; return ishchi(); }) : null; }
    Promise.all([ishchi(), ishchi(), ishchi()].concat(dl[0] > GCB ? son(GCB, kun(Date.now() + KUN)) : [])).then(function (a) {
      var s = {}, jm = 0; dl.forEach(function (d) { jm += x[d]; if (d < kecha) s[d] = x[d]; }); if (a.length > 3) jm = a[3];
      try { localStorage.setItem('__ehst:g', JSON.stringify(s)); } catch (e) { }
      var p = $('kt'); p.textContent = '1-dekabrdan beri jami '; p.appendChild(el('b', '', jm + ' marta')); p.appendChild(document.createTextNode(', bugun ' + x[bug] + ' marta. Bu umumiy son: kim ochgani ko\'rsatilmaydi, bir necha soat kechikishi mumkin.'));
      ustun($('us2'), $('kn2'), dl, x, function (v) { return v + ' marta'; }, 'ochilmagan');
    }).catch(function () { gcT = 0; $('kt').textContent = "Ochilishlar soni kelmadi. Yangilash tugmasini bosib, qayta urinib ko'ring."; });
  }
  function jadval(q) { var t = el('table', 'jd'); q.forEach(function (x) { var r = t.insertRow(); r.insertCell().textContent = x[0]; r.insertCell().textContent = x[1]; }); return t; }
  function royxat() {
    function t(s) { return s.toLowerCase().replace(/[‘’ʻʼ'`]/g, ''); }
    var w = t($('qi').value.trim()), tur = $('tur').value, tar = $('tar').value, ry = $('ry');
    var a = kimlar.filter(function (o) { return (!tur || (tur === 'a') === o.a) && (!w || t(o.nom + ' ' + o.bt.map(nom).join(' ')).indexOf(w) >= 0); }).sort(function (x, y) { return y[tar] - x[tar]; });
    ry.textContent = '';
    if (!a.length) ry.appendChild(el('p', 'bosh2', kimlar.length ? 'Bunday foydalanuvchi topilmadi.' : 'Bu davrda hali hech kim kirmagan.'));
    a.slice(0, soni).forEach(function (o) {
      var d = el('details'), s = el('summary'), av = el('span', o.a ? 'av an' : 'av'), n = el('span', 'nm'), hz = qachon(o.l), h = hz === 'hozir faol';
      if (o.a) av.appendChild(svg('M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2')); else av.textContent = Array.from(o.nom)[0].toUpperCase();
      n.appendChild(el('b', '', o.nom)); n.appendChild(el('small', '', o.a ? 'kirmagan' : 'Google bilan kirgan')); n.appendChild(el('small', h ? 'm hz' : 'm', hz));
      s.appendChild(av); s.appendChild(n); s.appendChild(el('span', 'tb', o.bt.slice(0, 2).map(nom).join(', '))); s.appendChild(el('span', h ? 'ox hz' : 'ox', hz)); s.appendChild(el('span', 'vq', vaqt(o.s))); s.appendChild(svg('M6 9l6 6 6-6', 'st1')); d.appendChild(s);
      d.addEventListener('toggle', function () {
        if (!d.open || d.children.length > 1) return;
        var f = el('div', 'tf'), g = el('div'), kd = Object.keys(o.kn).sort().reverse(), p = o.p; try { p = decodeURI(p); } catch (e) { }
        g.appendChild(el('h3', '', 'Kirishlar')); g.appendChild(el('p', '', 'Birinchi: ' + sana(kun(o.f)) + ', ' + soat(o.f))); g.appendChild(el('p', '', 'Oxirgi: ' + sana(kun(o.l)) + ', ' + soat(o.l))); g.appendChild(el('p', '', 'Faol kunlar: ' + kd.length)); g.appendChild(el('p', '', 'Oxirgi sahifa: ' + p)); f.appendChild(g);
        g = el('div'); g.appendChild(el('h3', '', "Bo'limlar")); g.appendChild(jadval(o.bt.slice(0, 10).map(function (b) { return [nom(b), vaqt(o.b[b])]; }))); f.appendChild(g);
        g = el('div'); g.appendChild(el('h3', '', 'Kunlar')); g.appendChild(jadval(kd.slice(0, 14).map(function (x) { return [sana(x), vaqt(o.kn[x])]; }))); f.appendChild(g); d.appendChild(f);
      });
      ry.appendChild(d);
    });
    $('yn').hidden = a.length <= soni;
  }

  /* ---------- ishga tushirish ---------- */
  var navbat = 0;
  function yangila(majbur) {
    var n = ++navbat, u = SSO.user; if (!u) return kirish();
    $('yan').classList.add('ay');
    ol(davr, majbur).then(function () { if (n !== navbat || !SSO.user) return; $('eshik').hidden = true; $('panel').hidden = false; chiz(); tozala(); ochilish(majbur); }).catch(function (e) {
      if (n !== navbat) return;
      if (e.kod === 403 || e.kod === 401) { yozuv = []; dan = null; eshik("Sizga ruxsat yo'q", 'Bu hisobga statistika ochilmagan. Sayt muallifi bo\'lsangiz, o\'z Google hisobingiz bilan kiring.', 'Boshqa hisob bilan kirish', function () { SSO.signIn().catch(function () { }); }); }
      else if (!$('panel').hidden) $('hol').textContent = "Yangilab bo'lmadi. Internetni tekshiring.";
      else eshik("Ma'lumot kelmadi", 'Internetni tekshirib, qayta urinib ko\'ring.', 'Qayta urinish', function () { yangila(true); });
    }).then(function () { if (n === navbat) $('yan').classList.remove('ay'); });
  }
  [].forEach.call(document.querySelectorAll('.seg button'), function (b) { b.onclick = function () { davr = +b.dataset.k; soni = 50; try { localStorage.setItem('__ehst', davr); } catch (e) { } yangila(); }; });
  $('yan').onclick = function () { yangila(true); };
  $('qi').oninput = $('tur').onchange = $('tar').onchange = function () { soni = 50; royxat(); };
  $('yn').onclick = function () { soni += 50; royxat(); };
  var k = 0, t = setInterval(function () {
    if (!window.SSO) { if (++k > 60) { clearInterval(t); eshik('Kirish xizmati yuklanmadi', 'Internetni tekshirib, sahifani yangilang.', 'Yangilash', function () { location.reload(); }); } return; }
    clearInterval(t); var oldi = '';
    SSO.onAuth(function (u) { var id = u ? u.uid : ''; if (id && id === oldi) return; oldi = id; if (u) yangila(true); else { yozuv = []; kimlar = []; dan = null; $('ry').textContent = ''; kirish(); } });
    var hint = null; try { hint = localStorage.getItem('sso:hint'); } catch (e) { }
    if (SSO.user) { oldi = SSO.user.uid; yangila(); } else if (!hint) kirish(); else setTimeout(function () { if (!SSO.user && $('panel').hidden && $('e-b').hidden) kirish(); }, 12000);
  }, 250);
})();
