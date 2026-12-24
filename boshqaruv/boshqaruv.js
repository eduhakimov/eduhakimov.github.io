/* /boshqaruv/ — muallif va o'qituvchilar uchun bo'limlar. Muallif shu yerda o'qituvchi huquqini beradi va oladi.
   Ruxsatni bu fayl emas, Firestore qoidasi tekshiradi (rollar va sozlama: yozish faqat muallif).
   Bazadagi matn sahifaga faqat textContent orqali chiqariladi. */
(function () {
  'use strict';
  function $(i) { return document.getElementById(i); }
  function el(t, c, m) { var e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; }
  function xabar(i, m, tur) { var e = $(i); e.textContent = m || ''; e.className = 'xb' + (tur ? ' ' + tur : ''); }
  function xato(e) { return e && e.kod === 403 ? "Baza ruxsat bermadi. Muallif hisobi bilan kirganingizni tekshiring." : "Bajarilmadi. Internetni tekshirib, qayta urinib ko'ring."; }
  var OY = ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avg', 'sen', 'okt', 'noy', 'dek'], royxat = [];
  function sana(t) { var d = new Date(t); return d.getDate() + '-' + OY[d.getMonth()] + ' ' + d.getFullYear(); }

  function eshik(h, p, b, f) {
    $('panel').hidden = true; $('eshik').hidden = false; $('e-h').textContent = h; $('e-p').textContent = p;
    var t = $('e-b'); t.hidden = !b; t.disabled = false; t.textContent = b || ''; t.onclick = f || null;
  }
  function kir() {
    var t = $('e-b'); t.disabled = true;
    SSO.signIn().catch(function () { $('e-p').textContent = "Kirib bo'lmadi. Internetni tekshirib, qayta urinib ko'ring."; }).then(function () { t.disabled = false; });
  }
  function kirish() { eshik("Muallif va o'qituvchilar uchun", 'Davom etish uchun ruxsat berilgan Google hisobi bilan kiring.', 'Google bilan kirish', kir); }

  /* ---------- rollar ---------- */
  function oqi() {
    var hammasi = [];
    function bet(tk) {
      return SSO.baza('/rollar?pageSize=300' + (tk ? '&pageToken=' + encodeURIComponent(tk) : '')).then(function (j) { hammasi = hammasi.concat(j.documents || []); return j.nextPageToken ? bet(j.nextPageToken) : null; });
    }
    return bet().then(function () {
      royxat = hammasi.map(function (d) { var f = d.fields || {}; return { e: decodeURIComponent(d.name.split('/').pop()), n: f.n && f.n.stringValue || '', t: f.t && +f.t.integerValue || 0 }; }).sort(function (a, b) { return b.t - a.t; });
      chiz();
    });
  }
  function chiz() {
    var ry = $('ry'); ry.textContent = '';
    if (!royxat.length) ry.appendChild(el('li', 'bo', "Hali o'qituvchi qo'shilmagan."));
    royxat.forEach(function (o) {
      var li = el('li'), n = el('span', 'nm'), b = el('button', 'ol', 'Olib tashlash'), t = 0;
      b.type = 'button'; b.setAttribute('aria-label', o.e + ': olib tashlash');
      n.appendChild(el('b', '', o.n || o.e)); n.appendChild(el('small', '', (o.n ? o.e + ', ' : '') + sana(o.t) + " dan o'qituvchi"));
      b.onclick = function () {   // ikki bosqich: adashib bosilsa huquq olinmasin
        if (!b.classList.contains('ha')) { b.classList.add('ha'); b.textContent = 'Ha, olinsin'; b.setAttribute('aria-label', o.e + ': huquqni olishni tasdiqlash'); t = setTimeout(function () { b.classList.remove('ha'); b.textContent = 'Olib tashlash'; }, 5000); return; }
        clearTimeout(t); b.disabled = true;
        SSO.baza('/rollar/' + encodeURIComponent(o.e), null, 'DELETE').then(function () { royxat = royxat.filter(function (x) { return x !== o; }); chiz(); xabar('rx', o.e + " endi o'qituvchi emas.", 'ok'); }, function (e) { b.disabled = false; xabar('rx', xato(e), 'xa'); });
      };
      li.appendChild(el('span', 'av', Array.from(o.n || o.e)[0].toUpperCase())); li.appendChild(n); li.appendChild(b); ry.appendChild(li);
    });
  }
  $('rf').onsubmit = function (h) {
    h.preventDefault(); var e = $('em').value.trim().toLowerCase(), n = $('is').value.trim(), b = this.querySelector('button');
    if (!/^[^@\/\s]+@[^@\/\s]+\.[^@\/\s]+$/.test(e)) { xabar('rx', "Emailni to'liq yozing, masalan: ism@gmail.com", 'xa'); $('em').focus(); return; }
    if (e === (SSO.user && SSO.user.email || '').toLowerCase()) { xabar('rx', 'Bu sizning hisobingiz: sizda hamma huquq bor.', 'xa'); return; }
    b.disabled = true; xabar('rx', 'Saqlanmoqda…');
    SSO.baza('/rollar/' + encodeURIComponent(e), { fields: { r: { stringValue: 'ustoz' }, n: { stringValue: n }, t: { integerValue: String(Date.now()) } } }, 'PATCH').then(function () {
      $('em').value = $('is').value = ''; xabar('rx', e + " endi o'qituvchi. Unga eduhakimov.github.io/boshqaruv/ manzilini yuboring.", 'ok'); return oqi().catch(function () { });
    }, function (x) { xabar('rx', xato(x), 'xa'); }).then(function () { b.disabled = false; });
  };

  /* ---------- o'qituvchi bo'limining kaliti ---------- */
  var almash = false;
  function kalitHolat(bor) { $('kh').className = bor ? 'kh bor' : 'kh'; $('kh').lastChild.textContent = bor ? 'Kalit saqlangan' : 'Kalit hali saqlanmagan'; $('kf').hidden = bor; $('ka').hidden = !bor; almash = false; if (!bor) qurilma(); }
  $('ka').onclick = function () { almash = true; this.hidden = true; $('kf').hidden = false; qurilma(); xabar('kx', ''); $('ki').focus(); };
  function qurilma() {   // shu qurilmada bo'lim havola orqali ochilgan bo'lsa, kalit tayyor turadi
    var k = ''; try { k = localStorage.getItem('lxT') || ''; } catch (e) { }
    var bor = !almash && /^[0-9a-f]{64}$/.test(k); $('ki').hidden = bor; $('kf').querySelector('button').textContent = bor ? 'Shu qurilmadagi kalitni saqlash' : 'Saqlash'; return bor ? k : '';
  }
  function kalitOqi() { return SSO.baza(':batchGet', { documents: ['projects/tez-yozish/databases/(default)/documents/sozlama/ustoz'] }).then(function (a) { kalitHolat(!!(a[0] && a[0].found)); }); }
  $('kf').onsubmit = function (h) {
    h.preventDefault(); var m = $('ki').value.trim().match(/(?:^|k=)([0-9a-f]{64})$/), k = qurilma() || m && m[1], b = this.querySelector('button');
    if (!k) { xabar('kx', "Havola to'liq emas. U #k= bilan tugaydigan uzun havola.", 'xa'); return; }
    b.disabled = true; xabar('kx', 'Saqlanmoqda…');
    SSO.baza('/sozlama/ustoz', { fields: { k: { stringValue: k }, t: { integerValue: String(Date.now()) } } }, 'PATCH').then(function () { $('ki').value = ''; kalitHolat(true); xabar('kx', "O'qituvchilar endi havolasiz kira oladi.", 'ok'); }, function (e) { xabar('kx', xato(e), 'xa'); }).then(function () { b.disabled = false; });
  };

  /* ---------- ishga tushirish ---------- */
  var navbat = 0;
  function och() {
    var n = ++navbat, u = SSO.user; if (!u) return kirish();
    SSO.rol(true).then(function (r) {
      if (n !== navbat) return;
      if (!r) return eshik("Sizga ruxsat yo'q", u.email + " hisobiga o'qituvchi huquqi berilmagan. Muallifdan so'rang yoki boshqa hisob bilan kiring.", 'Boshqa hisob bilan kirish', kir);
      var a = r === 'admin'; $('eshik').hidden = true; $('panel').hidden = false; $('adm').hidden = $('y-st').hidden = !a;
      $('sar').textContent = a ? 'Boshqaruv' : "O'qituvchi bo'limi"; $('kim').textContent = u.name + (a ? ', sayt muallifi' : ", o'qituvchi");
      if (!a) return;
      oqi().catch(function (e) { xabar('rx', xato(e), 'xa'); }); kalitOqi().catch(function (e) { xabar('kx', xato(e), 'xa'); });
    }).catch(function (e) { if (n === navbat) eshik("Ma'lumot kelmadi", e && e.kod === 403 ? 'Baza qoidasi hali yangilanmagan yoki bu hisobga ruxsat yo\'q.' : "Internetni tekshirib, qayta urinib ko'ring.", 'Qayta urinish', och); });
  }
  var k = 0, t = setInterval(function () {
    if (!window.SSO) { if (++k > 60) { clearInterval(t); eshik('Kirish xizmati yuklanmadi', 'Internetni tekshirib, sahifani yangilang.', 'Yangilash', function () { location.reload(); }); } return; }
    clearInterval(t); var oldi = null;
    SSO.onAuth(function (u) { var id = u ? u.uid : ''; if (id === oldi) return; oldi = id; if (u) och(); else { navbat++; royxat = []; $('ry').textContent = ''; kirish(); } });
    var hint = null; try { hint = localStorage.getItem('sso:hint'); } catch (e) { }
    if (SSO.user) { oldi = SSO.user.uid; och(); } else if (!hint) kirish(); else setTimeout(function () { if (!SSO.user && $('panel').hidden && $('e-b').hidden) kirish(); }, 12000);
  }, 250);
})();
