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
      $('em').value = $('is').value = ''; xabar('rx', e + " endi o'qituvchi. Unga eduhakimov.github.io/lingvix-listening/oqituvchi/ manzilini yuboring.", 'ok'); return oqi().catch(function () { });
    }, function (x) { xabar('rx', xato(x), 'xa'); }).then(function () { b.disabled = false; });
  };

  /* ---------- o'qituvchi bo'limini yoqish: kalit bazada bo'lmasa, shu qurilmadan yoki fayldan olinadi ---------- */
  function yoq(k) {
    xabar('kx', 'Yoqilmoqda…');
    return SSO.baza('/sozlama/ustoz', { fields: { k: { stringValue: k }, t: { integerValue: String(Date.now()) } } }, 'PATCH').then(function () { $('ks').hidden = true; xabar('rx', "Listening bo'limi yoqildi. Endi faqat o'qituvchi emailini qo'shasiz.", 'ok'); });
  }
  function kalitOqi() {
    return SSO.baza(':batchGet', { documents: ['projects/tez-yozish/databases/(default)/documents/sozlama/ustoz'] }).then(function (a) {
      if (a[0] && a[0].found) { $('ks').hidden = true; return; }
      $('ks').hidden = false; var k = ''; try { k = localStorage.getItem('lxT') || ''; } catch (e) { }
      if (/^[0-9a-f]{64}$/.test(k)) return yoq(k);
    });
  }
  $('ki').onchange = function () {
    var f = this.files[0], i = this; if (!f) return;
    (f.size > 20000 ? Promise.resolve('') : f.text()).then(function (s) {
      var m = s.match(/k=([0-9a-f]{64})(?![0-9a-f])/); if (!m) { xabar('kx', "Bu fayl mos emas. lingvix-oqituvchi-kalit.txt faylini tanlang.", 'xa'); return; }
      return yoq(m[1]);
    }).catch(function (e) { xabar('kx', xato(e), 'xa'); }).then(function () { i.value = ''; });
  };

  /* ---------- Dars jadvali: kod, yozuvlarni yuklash, bog'lanishlar ----------
     Qoida: Saytlar/dars-jadvali-qoidasi.txt. Yozuvlar ro'yxatini muallif ham ko'chirib ololmaydi, faqat bog'lanishlar ko'rinadi */
  var DOCS = 'projects/tez-yozish/databases/(default)/documents', yuk = [];
  function matn(f) { return f && f.stringValue || ''; }
  function boglar() {
    var h = [];
    function bet(tk) { return SSO.baza('/ustozbog?pageSize=300' + (tk ? '&pageToken=' + encodeURIComponent(tk) : '')).then(function (j) { h = h.concat(j.documents || []); return j.nextPageToken ? bet(j.nextPageToken) : null; }); }
    return bet().then(function () {
      var ul = $('dr'); ul.textContent = '';
      h = h.map(function (d) { var f = d.fields || {}; return { u: d.name.split('/').pop(), i: matn(f.i), h: matn(f.h), e: matn(f.e), n: matn(f.n), t: f.t && +f.t.integerValue || 0 }; }).sort(function (a, b) { return b.t - a.t; });
      if (!h.length) ul.appendChild(el('li', 'bo', "Hali hech kim bog'lanmagan."));
      h.forEach(function (o) {
        var ok = o.h === 'ok', li = el('li', ok ? '' : 'be'), n = el('span', 'nm'), b = el('button', 'ol', ok ? 'Bekor qilish' : 'Blokdan chiqarish'), t = 0, asl = b.textContent, ism = o.i.replace(/-/g, ' ').toUpperCase(); b.type = 'button'; b.setAttribute('aria-label', ism + ': ' + asl);
        n.appendChild(el('b', '', ism)); n.appendChild(el('small', '', (o.n ? o.n + ', ' : '') + o.e + ', ' + sana(o.t) + (ok ? '' : '. Bekor qilingan')));
        b.onclick = function () {
          if (!b.classList.contains('ha')) { b.classList.add('ha'); b.textContent = 'Ha, tasdiqlayman'; t = setTimeout(function () { b.classList.remove('ha'); b.textContent = asl; }, 5000); return; }
          clearTimeout(t); b.disabled = true;
          (ok ? SSO.baza(':commit', { writes: [{ update: { name: DOCS + '/ustozbog/' + o.u, fields: { h: { stringValue: 'bekor' } } }, updateMask: { fieldPaths: ['h'] }, currentDocument: { exists: true } }, { 'delete': DOCS + '/ustozegasi/' + o.i }] }) : SSO.baza('/ustozbog/' + o.u, null, 'DELETE')).then(function () {
            xabar('dx', ok ? "Bekor qilindi. Bu hisob endi darslarni ocholmaydi, nom esa haqiqiy egasi uchun bo'shadi." : "Blokdan chiqarildi. Bu hisob qayta bog'lana oladi.", 'ok'); return boglar();
          }).catch(function (e) { b.disabled = false; xabar('dx', xato(e), 'xa'); });
        };
        li.appendChild(el('span', 'av', (ism[0] || '?'))); li.appendChild(n); li.appendChild(b); ul.appendChild(li);
      });
    });
  }
  function kodHolat() {
    return SSO.baza('/sozlama/adu').then(function (d) { var k = matn(d.fields.k); return k; }, function (e) { if (e.kod === 404) return ''; throw e; }).then(function (k) {
      $('dh').textContent = !k ? "Kod hali qo'yilmagan, shuning uchun baza hammaga yopiq." : "Hozirgi kod: " + k + '. ' + (k.length < 6 ? "Bu qisqa kod: uni topish oson. Faqat o'qituvchilarga beriladigan uzunroq kod xavfsizroq." : "Almashtirsangiz, oldin bog'langanlar ishlayveradi.");
    });
  }
  $('df').onsubmit = function (h) {
    h.preventDefault(); var k = $('dc').value.trim(), b = this.querySelector('button');
    if (!/^[0-9A-Za-z-]{3,40}$/.test(k)) { xabar('dy', "Kod 3 tadan 40 tagacha belgi: lotin harfi, raqam yoki chiziqcha.", 'xa'); $('dc').focus(); return; }
    b.disabled = true; SSO.baza('/sozlama/adu', { fields: { k: { stringValue: k }, t: { integerValue: String(Date.now()) } } }, 'PATCH').then(function () { $('dc').value = ''; xabar('dy', 'Kod saqlandi.', 'ok'); return kodHolat(); }).catch(function (e) { xabar('dy', xato(e), 'xa'); }).then(function () { b.disabled = false; });
  };
  $('di').onchange = function () {
    var f = this.files[0], i = this; yuk = []; $('db').hidden = $('do').hidden = true; if (!f) return;
    f.text().then(function (s) {
      var j = null; try { j = JSON.parse(s); } catch (e) { }
      var l = j && j.tur === 'dars-jadvali-ustoz' && Array.isArray(j.yozuvlar) ? j.yozuvlar : [];
      if (!l.length || !l.every(function (x) { return /^[a-z0-9-]{3,80}$/.test(x.id) && ['n', 'f', 's', 'd', 'e'].every(function (k) { return typeof x[k] === 'string'; }); })) { xabar('dz', 'Bu fayl mos emas. yuklash_HAMMASI_ICHKI.json faylini tanlang.', 'xa'); return; }
      yuk = l; xabar('dz', l.length + " ta yozuv: " + l.slice(0, 5).map(function (x) { return x.n + (x.e ? ' (' + x.e + ')' : ' (email belgilanmagan)'); }).join(', ') + (l.length > 5 ? ' va boshqalar' : '')); $('db').textContent = 'Serverga yuklash: ' + l.length + ' ta'; $('do').textContent = "Serverdan o'chirish: " + l.length + ' ta'; $('db').hidden = $('do').hidden = false;
    }).then(function () { i.value = ''; });
  };
  function bolib(b, yoz, matni, oxiri) {   // 50 tadan bitta amalda: yarim yozilgan yozuv qolmaydi
    var l = yuk.slice(), n = 0; $('db').disabled = $('do').disabled = true;
    (function keyingi() {
      if (n >= l.length) return Promise.resolve();
      var q = l.slice(n, n + 50);
      return SSO.baza(':commit', { writes: q.map(yoz) }).then(function () { n += q.length; if (l.length > 1) xabar('dz', matni + ': ' + n + ' / ' + l.length); return keyingi(); });
    })().then(function () { yuk = []; $('db').hidden = $('do').hidden = true; xabar('dz', n + ' ta yozuv ' + oxiri + '.', 'ok'); }, function (e) { xabar('dz', n + ' tasi ' + oxiri + '. ' + xato(e) + " Tugmani qayta bosing, davom etadi.", 'xa'); }).then(function () { $('db').disabled = $('do').disabled = false; });
  }
  $('db').onclick = function () {
    bolib(this, function (x) { var q = {}; ['n', 'f', 's', 'd', 'e'].forEach(function (k) { q[k] = { stringValue: x[k] }; }); q.t = { integerValue: String(Date.now()) }; return { update: { name: DOCS + '/ustozdars/' + x.id, fields: q } }; }, 'Yuklanmoqda', 'yuklandi');
  };
  $('do').onclick = function () {
    var b = this, asl = "Serverdan o'chirish: " + yuk.length + ' ta';
    if (!b.classList.contains('ha')) { b.classList.add('ha'); b.textContent = "Ha, " + yuk.length + " tasi o'chirilsin"; b.t = setTimeout(function () { b.classList.remove('ha'); b.textContent = asl; }, 5000); return; }
    clearTimeout(b.t); b.classList.remove('ha'); b.textContent = asl;
    bolib(b, function (x) { return { 'delete': DOCS + '/ustozdars/' + x.id }; }, "O'chirilmoqda", "serverdan o'chirildi");
  };
  function djOch() {   // qoida hali konsolga qo'yilmagan bo'lsa bo'lim ko'rinmaydi
    return kodHolat().then(function () { $('dj').hidden = $('dk').hidden = false; return boglar(); }).catch(function (e) { if (e.kod !== 403) { $('dj').hidden = false; xabar('dx', xato(e), 'xa'); } });
  }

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
      oqi().catch(function (e) { xabar('rx', xato(e), 'xa'); }); kalitOqi().catch(function (e) { xabar('kx', xato(e), 'xa'); }); djOch();
    }).catch(function (e) { if (n === navbat) eshik("Ma'lumot kelmadi", e && e.kod === 403 ? 'Baza qoidasi hali yangilanmagan yoki bu hisobga ruxsat yo\'q.' : "Internetni tekshirib, qayta urinib ko'ring.", 'Qayta urinish', och); });
  }
  var k = 0, t = setInterval(function () {
    if (!window.SSO) { if (++k > 60) { clearInterval(t); eshik('Kirish xizmati yuklanmadi', 'Internetni tekshirib, sahifani yangilang.', 'Yangilash', function () { location.reload(); }); } return; }
    clearInterval(t); var oldi = null;
    SSO.onAuth(function (u) { var id = u ? u.uid : ''; if (id === oldi) return; oldi = id; if (u) och(); else { navbat++; royxat = []; yuk = []; $('ry').textContent = $('dr').textContent = $('dh').textContent = $('dz').textContent = ''; $('dj').hidden = $('dk').hidden = $('db').hidden = true; kirish(); } });
    var hint = null; try { hint = localStorage.getItem('sso:hint'); } catch (e) { }
    if (SSO.user) { oldi = SSO.user.uid; och(); } else if (!hint) kirish(); else setTimeout(function () { if (!SSO.user && $('panel').hidden && $('e-b').hidden) kirish(); }, 12000);
  }, 250);
})();
