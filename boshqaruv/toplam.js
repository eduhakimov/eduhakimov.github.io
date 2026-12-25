/* /boshqaruv/ — muallifning yopiq to'plami: fayldan bazaga yuklash va o'chirish. O'qiydigan joy: kutubxona/quti.js.
   Ruxsatni Firestore qoidasi tekshiradi (quti: o'qish ham, yozish ham faqat muallif). Qoida qo'yilmagan bo'lsa bo'lim ko'rinmaydi. */
(function () {
  'use strict';
  function $(i) { return document.getElementById(i); }
  function xabar(m, t) { $('tp-x').textContent = m || ''; $('tp-x').className = 'xb' + (t ? ' ' + t : ''); }
  function xato(e) { return e && e.kod === 403 ? 'Baza ruxsat bermadi. Muallif hisobi bilan kirganingizni tekshiring.' : 'Internet uzildi. Tugmani qayta bosing, qolgan joyidan davom etadi.'; }
  var fayl = null, bor = {};
  function oqi() {   // faqat nomlari so'raladi, ichi yuklab olinmaydi
    var h = {};
    function bet(tk) { return SSO.baza('/quti?pageSize=300&mask.fieldPaths=t' + (tk ? '&pageToken=' + encodeURIComponent(tk) : '')).then(function (j) { (j.documents || []).forEach(function (d) { h[d.name.split('/').pop()] = 1; }); return j.nextPageToken ? bet(j.nextPageToken) : null; }); }
    return bet().then(function () { bor = h; var n = Object.keys(h).length; $('tp-h').textContent = h.royxat ? "To'plam serverda turibdi: " + n + " ta bo'lak." : n ? "To'plam oxirigacha yuklanmagan. Yuklashni takrorlang." : "Serverda hali to'plam yo'q."; $('tp-o').hidden = !n; });
  }
  function ketma(l, f) { return l.reduce(function (p, x) { return p.then(function () { return f(x); }); }, Promise.resolve()); }
  function takror(f, n) { return f().catch(function (e) { if (n < 1 || (e && e.kod && e.kod < 500 && e.kod !== 429)) throw e; return new Promise(function (r) { setTimeout(r, 1500); }).then(function () { return takror(f, n - 1); }); }); }
  function band(x) { $('tp-b').disabled = $('tp-o').disabled = $('tp-i').disabled = x; }
  $('tp-i').onchange = function () {
    var f = this.files[0], i = this; fayl = null; $('tp-b').hidden = true; if (!f) return; xabar("Fayl o'qilmoqda…");
    f.text().then(function (s) {
      var j = null; try { j = JSON.parse(s); } catch (e) { }
      var k = j && j.tur === 'yopiq-toplam' && j.b ? Object.keys(j.b) : [];
      if (k.indexOf('royxat') < 0 || !k.every(function (x) { return /^[a-z0-9-]{1,60}$/.test(x) && typeof j.b[x] === 'string' && j.b[x].length <= 1200000; })) { xabar('Bu fayl mos emas. yuklash_TOPLAM_ICHKI.json faylini tanlang.', 'xa'); return; }
      fayl = j.b; xabar(k.length + " ta bo'lak, " + (s.length * .75 / 1048576).toFixed(1) + ' MB.'); $('tp-b').textContent = 'Serverga yuklash'; $('tp-b').hidden = false;
    }).then(function () { i.value = ''; });
  };
  $('tp-b').onclick = function () {   // avval bo'laklar, oxirida ro'yxat: yarim yuklangan to'plam hech qachon ko'rinmaydi
    var b = fayl, hammasi = Object.keys(b).filter(function (k) { return k !== 'royxat'; }), n = 0; band(true);
    function yoz(k) { return takror(function () { return SSO.baza('/quti/' + k + '?mask.fieldPaths=t', { fields: { b: { bytesValue: b[k] }, t: { integerValue: String(Date.now()) } } }, 'PATCH'); }, 3); }
    oqi().then(function () {
      return ketma(hammasi, function (k) { return (bor[k] ? Promise.resolve() : yoz(k)).then(function () { xabar('Yuklanmoqda: ' + (++n) + ' / ' + (hammasi.length + 1)); }); });
    }).then(function () { return yoz('royxat'); }).then(function () {
      return ketma(Object.keys(bor).filter(function (k) { return !b[k]; }), function (k) { return takror(function () { return SSO.baza('/quti/' + k, null, 'DELETE'); }, 3); });
    }).then(oqi).then(function () { fayl = null; $('tp-b').hidden = true; xabar("To'plam yuklandi. U o'qish zalida faqat sizga ko'rinadi.", 'ok'); }).catch(function (e) { xabar(xato(e), 'xa'); }).then(function () { band(false); });
  };
  $('tp-o').onclick = function () {
    var b = this; if (!b.classList.contains('ha')) { b.classList.add('ha'); b.textContent = "Ha, to'plam o'chirilsin"; b.t = setTimeout(function () { b.classList.remove('ha'); b.textContent = "Serverdan o'chirish"; }, 5000); return; }
    clearTimeout(b.t); b.classList.remove('ha'); b.textContent = "Serverdan o'chirish"; band(true);
    oqi().then(function () { return ketma(Object.keys(bor).sort(function (x) { return x === 'royxat' ? -1 : 0; }), function (k) { return takror(function () { return SSO.baza('/quti/' + k, null, 'DELETE'); }, 3); }); }).then(oqi).then(function () { xabar("To'plam serverdan o'chirildi.", 'ok'); }).catch(function (e) { xabar(xato(e), 'xa'); }).then(function () { band(false); });
  };
  var kimdi = null, n = 0, t = setInterval(function () {
    if (!window.SSO) { if (++n > 60) clearInterval(t); return; }
    clearInterval(t);
    function qara(u) { var id = u ? u.uid : ''; if (id === kimdi) return; kimdi = id; fayl = null; $('tp').hidden = $('tp-b').hidden = true; xabar(''); if (u) SSO.rol().then(function (r) { if (r === 'admin') return oqi().then(function () { $('tp').hidden = false; }); }).catch(function (e) { if (e.kod !== 403) { $('tp').hidden = false; xabar(xato(e), 'xa'); } }); }
    SSO.onAuth(qara); qara(SSO.user);
  }, 250);
})();
