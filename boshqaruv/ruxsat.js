/* /boshqaruv/ — to'liq versiyaga so'rovlar: muallif ruxsat beradi, rad etadi yoki qaytarib oladi.
   Ruxsatni Firestore qoidasi tekshiradi (ruxsat, sorov: yozish faqat muallif). Qoida qo'yilmagan bo'lsa bo'lim ko'rinmaydi. Bazadagi matn faqat textContent orqali chiqadi. */
(function () {
  'use strict';
  function $(i) { return document.getElementById(i); }
  function el(t, c, m) { var e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; }
  function xabar(m, t) { $('tv-x').textContent = m || ''; $('tv-x').className = 'xb' + (t ? ' ' + t : ''); }
  function xato(e) { return e && e.kod === 403 ? 'Baza ruxsat bermadi. Muallif hisobi bilan kirganingizni tekshiring.' : "Bajarilmadi. Internetni tekshirib, qayta urinib ko'ring."; }
  var DOCS = 'projects/tez-yozish/databases/(default)/documents', OY = ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avg', 'sen', 'okt', 'noy', 'dek'];
  function sana(t) { var d = new Date(t); return d.getDate() + '-' + OY[d.getMonth()] + ' ' + d.getFullYear(); }
  function m(f) { return f && f.stringValue || ''; }
  function hammasi(k) { var h = []; function bet(tk) { return SSO.baza('/' + k + '?pageSize=300' + (tk ? '&pageToken=' + encodeURIComponent(tk) : '')).then(function (j) { h = h.concat(j.documents || []); return j.nextPageToken ? bet(j.nextPageToken) : h; }); } return bet(); }
  function ruxYoz(e, n) { return { update: { name: DOCS + '/ruxsat/' + e, fields: { n: { stringValue: (n || '').slice(0, 60) }, t: { integerValue: String(Date.now()) } } } }; }
  function tugma(m, asosiy, savol, f) {   // savol bo'lsa ikki bosqich
    var b = el('button', asosiy ? 'tu' : 'ol', m), t = 0; b.type = 'button';
    b.onclick = function () { if (savol && !b.classList.contains('ha')) { b.classList.add('ha'); b.textContent = savol; t = setTimeout(function () { b.classList.remove('ha'); b.textContent = m; }, 5000); return; } clearTimeout(t); b.disabled = true; f().then(oqi).catch(function (e) { b.disabled = false; xabar(xato(e), 'xa'); }); };
    return b;
  }
  function qator(ism, izoh, tugmalar) { var li = el('li'), n = el('span', 'nm'), g = el('span', 'tv-g'); n.appendChild(el('b', '', ism)); n.appendChild(el('small', '', izoh)); tugmalar.forEach(function (b) { b.setAttribute('aria-label', ism + ': ' + b.textContent); g.appendChild(b); }); li.appendChild(el('span', 'av', Array.from(ism)[0].toUpperCase())); li.appendChild(n); li.appendChild(g); return li; }
  function oqi() {
    return Promise.all([hammasi('sorov'), hammasi('ruxsat')]).then(function (a) {
      var s = a[0].map(function (d) { var f = d.fields || {}; return { u: d.name.split('/').pop(), e: m(f.e), n: m(f.n), h: m(f.h), t: f.t && +f.t.integerValue || 0 }; }).sort(function (x, y) { return (x.h === 'yoq') - (y.h === 'yoq') || y.t - x.t; });
      var r = a[1].map(function (d) { var f = d.fields || {}; return { e: decodeURIComponent(d.name.split('/').pop()), n: m(f.n), t: f.t && +f.t.integerValue || 0 }; }).sort(function (x, y) { return y.t - x.t; });
      var us = $('tv-s'), ur = $('tv-r'), kut = s.filter(function (o) { return o.h === 'kut'; }).length; us.textContent = ur.textContent = '';
      $('tv-n').textContent = kut ? kut + " ta yangi so'rov" : "So'rovlar"; if (!s.length) us.appendChild(el('li', 'bo', "Hozircha so'rov yo'q.")); if (!r.length) ur.appendChild(el('li', 'bo', 'Hali hech kimga ruxsat berilmagan.'));
      s.forEach(function (o) {
        var rad = o.h === 'yoq', t = [tugma('Ruxsat berish', !rad, '', function () { return SSO.baza(':commit', { writes: [ruxYoz(o.e, o.n), { 'delete': DOCS + '/sorov/' + o.u }] }).then(function () { xabar(o.e + ": ruxsat berildi. Ilovasida yuklab olish tugmasi chiqadi.", 'ok'); }); })];
        t.push(rad ? tugma("Qayta so'rashiga ruxsat", false, '', function () { return SSO.baza('/sorov/' + o.u, null, 'DELETE').then(function () { xabar(o.e + " endi qayta so'rov yubora oladi.", 'ok'); }); }) : tugma('Rad etish', false, '', function () { return SSO.baza('/sorov/' + o.u + '?updateMask.fieldPaths=h&currentDocument.exists=true', { fields: { h: { stringValue: 'yoq' } } }, 'PATCH').then(function () { xabar(o.e + ': rad etildi.', 'ok'); }); }));
        var li = qator(o.n || o.e, (o.n ? o.e + ', ' : '') + sana(o.t) + (rad ? '. Rad etilgan' : ''), t); if (rad) li.className = 'be'; us.appendChild(li);
      });
      r.forEach(function (o) { ur.appendChild(qator(o.n || o.e, (o.n ? o.e + ', ' : '') + sana(o.t) + ' dan', [tugma('Olib tashlash', false, 'Ha, olinsin', function () { return SSO.baza('/ruxsat/' + encodeURIComponent(o.e), null, 'DELETE').then(function () { xabar(o.e + ": ruxsat olindi. Ilovasi internetga ulanganda kitoblar o'chadi.", 'ok'); }); })])); });
    });
  }
  $('tv-f').onsubmit = function (h) {
    h.preventDefault(); var e = $('tv-e').value.trim().toLowerCase(), b = this.querySelector('button');
    if (!/^[^@\/\s]+@[^@\/\s]+\.[^@\/\s]+$/.test(e)) { xabar("Emailni to'liq yozing, masalan: ism@gmail.com", 'xa'); $('tv-e').focus(); return; }
    b.disabled = true; SSO.baza(':commit', { writes: [ruxYoz(e, '')] }).then(function () { $('tv-e').value = ''; xabar(e + ': ruxsat berildi. U ilovaga shu Google hisobi bilan kirsin.', 'ok'); return oqi(); }).catch(function (x) { xabar(xato(x), 'xa'); }).then(function () { b.disabled = false; });
  };
  var kimdi = null, n = 0, t = setInterval(function () {
    if (!window.SSO) { if (++n > 60) clearInterval(t); return; } clearInterval(t);
    function qara(u) { var id = u ? u.uid : ''; if (id === kimdi) return; kimdi = id; $('tv').hidden = true; $('tv-s').textContent = $('tv-r').textContent = ''; xabar(''); if (u) SSO.rol().then(function (r) { if (r === 'admin') return oqi().then(function () { $('tv').hidden = false; }); }).catch(function (e) { if (e.kod !== 403) { $('tv').hidden = false; xabar(xato(e), 'xa'); } }); }
    SSO.onAuth(qara); qara(SSO.user);
  }, 250);
})();
