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
  // To'plam bir necha faylga bo'lingan. Har faylda `hammasi` bor: to'plamda bo'lishi shart nomlar. Fayllarni birga ham, birma-bir ham yuklash mumkin
  $('tp-i').onchange = function () {
    var fs = [].slice.call(this.files), i = this, yigma = {}, ham = null, yomon = 0, hajm = 0; fayl = null; $('tp-b').hidden = true; if (!fs.length) return; xabar("Fayl o'qilmoqda…");
    ketma(fs, function (f) {
      return f.text().then(function (s) {
        var j = null; try { j = JSON.parse(s); } catch (e) { }
        var k = j && j.tur === 'yopiq-toplam' && j.b && Array.isArray(j.hammasi) ? Object.keys(j.b) : [], izi = k.length ? j.hammasi.join() : '';
        if (!k.length || j.hammasi.indexOf('royxat') < 0 || (ham && ham.join() !== izi) || !k.every(function (x) { return /^[a-z0-9-]{1,60}$/.test(x) && j.hammasi.indexOf(x) >= 0 && typeof j.b[x] === 'string' && j.b[x].length <= 1200000; })) { yomon++; return; }
        ham = j.hammasi; hajm += s.length; k.forEach(function (x) { yigma[x] = j.b[x]; });
      });
    }).then(function () {
      if (yomon || !ham) { xabar("Bu fayl mos emas. yuklash_TOPLAM_ICHKI bilan boshlanadigan fayllarni tanlang.", 'xa'); return; }
      fayl = { b: yigma, hammasi: ham }; xabar(Object.keys(yigma).length + " ta bo'lak, " + (hajm * .75 / 1048576).toFixed(1) + ' MB.'); $('tp-b').textContent = 'Serverga yuklash'; $('tp-b').hidden = false;
    }).catch(function () { xabar("Fayl o'qilmadi. Qayta tanlang.", 'xa'); }).then(function () { i.value = ''; });
  };
  $('tp-b').onclick = function () {   // avval bo'laklar; ro'yxat faqat hammasi serverda bo'lgach yoziladi, eskilari undan keyin o'chadi
    var b = fayl.b, ham = fayl.hammasi, l = Object.keys(b).filter(function (k) { return k !== 'royxat'; }), n = 0; band(true);
    function yoz(k) { return takror(function () { return SSO.baza('/quti/' + k + '?mask.fieldPaths=t', { fields: { b: { bytesValue: b[k] }, t: { integerValue: String(Date.now()) } } }, 'PATCH'); }, 3); }
    oqi().then(function () {
      return ketma(l, function (k) { return (bor[k] ? Promise.resolve() : yoz(k)).then(function () { xabar('Yuklanmoqda: ' + (++n) + ' / ' + l.length); }); });
    }).then(oqi).then(function () {
      var yoq = ham.filter(function (k) { return k !== 'royxat' && !bor[k]; }).length;
      if (yoq || !b.royxat) { xabar(yoq ? "Yuklandi. Yana " + yoq + " ta bo'lak qoldi, keyingi faylni tanlang." : "Bo'laklar joyida. Endi oxirgi faylni tanlang.", 'ok'); return; }
      return yoz('royxat').then(function () { return ketma(Object.keys(bor).filter(function (k) { return ham.indexOf(k) < 0; }), function (k) { return takror(function () { return SSO.baza('/quti/' + k, null, 'DELETE'); }, 3); }); }).then(oqi).then(function () { xabar("To'plam yuklandi. U o'qish zalida faqat sizga ko'rinadi.", 'ok'); });
    }).then(function () { fayl = null; $('tp-b').hidden = true; }).catch(function (e) { xabar(xato(e), 'xa'); }).then(function () { band(false); });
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
