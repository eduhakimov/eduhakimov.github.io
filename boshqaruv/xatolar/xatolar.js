/* /boshqaruv/xatolar/ — o'quvchilar yuborgan xato xabarlari (xato-xabari.js yozadi). Ruxsatni Firestore qoidasi tekshiradi: faqat muallif.
   Xabar begona odamdan keladi: matn faqat textContent orqali chiqariladi, havola faqat shu saytga ochiladi. */
(function () {
  'use strict';
  function $(i) { return document.getElementById(i); }
  function el(t, c, m) { var e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; }
  var TIL = { uz: "o'zbekcha", en: 'inglizcha', ru: 'ruscha', zh: 'xitoycha' }, son = 0;
  var OVOZ = [];   // ovozli darsdagi belgilar: dasturga yoki Claude'ga nusxalash uchun
  function vaqt(t) { var d = new Date(t + 18000000).toISOString(); return d.slice(8, 10) + '.' + d.slice(5, 7) + '.' + d.slice(0, 4) + ', ' + d.slice(11, 16); }
  function sanoq() { $('iz').textContent = son ? son + " ta xabar. Tuzatganingizdan keyin ro'yxatdan olib tashlang." : "Yangi xabar yo'q. O'quvchi matnni belgilab, Ctrl+Enter bossa, xabari shu yerda chiqadi."; }
  function chiz(h) {
    var f = h.fields || {}, S = function (k) { return f[k] && f[k].stringValue || ''; }, li = el('li'), ch = el('div'), m = S('m'), a = S('a'), j = a.indexOf(m), p = S('p');
    if (m) { var q = el('p', 'ma'); q.appendChild(document.createTextNode(j > 0 ? a.slice(0, j) : '')); q.appendChild(el('mark', '', m)); q.appendChild(document.createTextNode(j >= 0 ? a.slice(j + m.length) : '')); ch.appendChild(q); }
    if (S('i')) ch.appendChild(el('p', 'iz', (m ? 'Izoh: ' : '') + S('i')));
    if (/^\[Ovoz /.test(S('i'))) OVOZ.push(p + ' | ' + S('i') + ' | so\'z: ' + m + ' | gap: ' + a);
    var me = el('p', 'me', (TIL[S('l')] || S('l')) + ', ' + vaqt(f.t && +f.t.integerValue || 0) + '. '), u = null;
    try { u = new URL(p, location.origin); } catch (e) { }
    if (u && u.origin === location.origin && /^\//.test(p)) { if (m) u.searchParams.set('top', m.slice(0, 60)); var ha = el('a', '', S('n') || p); ha.href = u.href; ha.target = '_blank'; ha.rel = 'noopener'; me.appendChild(ha); }
    ch.appendChild(me); li.appendChild(ch);
    var b = el('button', 'ol', 'Olib tashlash'), t = 0; b.type = 'button';
    b.onclick = function () {
      if (!b.dataset.ha) { b.dataset.ha = 1; b.textContent = "Ha, o'chirilsin"; t = setTimeout(function () { delete b.dataset.ha; b.textContent = 'Olib tashlash'; }, 5000); return; }
      clearTimeout(t); b.disabled = true;
      SSO.baza('/xatolar/' + h.name.split('/').pop(), null, 'DELETE').then(function () { li.remove(); son--; sanoq(); $('xb').textContent = ''; }, function () { b.disabled = false; $('xb').textContent = "O'chmadi. Internetni tekshirib, qayta urinib ko'ring."; });
    };
    li.appendChild(b); $('ro').appendChild(li);
  }
  function och() {
    $('kr').hidden = true; $('iz').textContent = 'Yuklanmoqda…';
    SSO.baza(':runQuery', { structuredQuery: { from: [{ collectionId: 'xatolar' }], orderBy: [{ field: { fieldPath: 't' }, direction: 'DESCENDING' }], limit: 200 } }).then(function (a) {
      var h = a.filter(function (x) { return x.document; }).map(function (x) { return x.document; }); $('ro').textContent = ''; son = h.length; OVOZ = []; h.forEach(chiz); sanoq(); $('nu').hidden = !OVOZ.length; $('nu').textContent = 'Ovoz xatolarini nusxalash (' + OVOZ.length + ')';
      try { localStorage.setItem('__ehxa', JSON.stringify({ v: Date.now(), k: h.length ? +h[0].fields.t.integerValue : 0 })); } catch (e) { }
    }).catch(function (e) { $('iz').textContent = e && e.kod === 403 ? "Baza ruxsat bermadi. Bu sahifa faqat muallif uchun, qoida ham konsolda nashr qilingan bo'lishi kerak." : "Ma'lumot kelmadi. Internetni tekshirib, sahifani yangilang."; });
  }
  function kirish() { $('ro').textContent = ''; $('iz').textContent = 'Bu sahifa faqat sayt muallifi uchun. Google hisobingiz bilan kiring.'; $('kr').hidden = false; }
  $('nu').onclick = function () { navigator.clipboard.writeText(OVOZ.join('\n')).then(function () { $('xb').textContent = "Nusxalandi. «Matnni o'qitish» dasturidagi izoh joyiga qo'yib, yuboring."; }, function () { $('xb').textContent = "Nusxa olinmadi. Qayta bosing."; }); };
  $('kr').onclick = function () { SSO.signIn().catch(function () { $('iz').textContent = "Kirib bo'lmadi. Qayta urinib ko'ring."; }); };
  var n = 0, t = setInterval(function () {
    if (!window.SSO || !SSO.baza) { if (++n > 60) { clearInterval(t); $('iz').textContent = 'Kirish xizmati yuklanmadi. Sahifani yangilang.'; } return; }
    clearInterval(t); var oldi = null; function k(u) { var i = u ? u.uid : ''; if (i === oldi) return; oldi = i; if (u) och(); else kirish(); }
    SSO.onAuth(k); if (SSO.user) k(SSO.user); else { var hint = null; try { hint = localStorage.getItem('sso:hint'); } catch (e) { } setTimeout(function () { if (oldi === null) k(null); }, hint ? 12000 : 0); }
  }, 250);
})();
