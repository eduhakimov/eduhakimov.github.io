/* Tinglash so'rovi. Javob faqat shu brauzerda turadi va odam o'zi yuboradi. Kalit "__" bilan boshlanadi: sso.js uni hisobga ko'chirmaydi. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, KAL = '__tinglash1';
  var XATO = ["So'z noto'g'ri aytildi", "Ohang sun'iy", "Gap oxiri noto'g'ri", "Pauza joyida emas", "Juda tez", "Juda sekin", "Shovqin yoki buzilish"];
  var PL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>', PA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
  var D, S = null, A = [Ijro.yangi(), Ijro.yangi()], hol, bosh, kutyapti = false;
  function saqla() { try { localStorage.setItem(KAL, JSON.stringify(S)); } catch (e) { } }
  function tasod(n) { var u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] % n; }
  function aral(r) { r = r.slice(); for (var i = r.length - 1; i > 0; i--) { var j = tasod(i + 1), t = r[i]; r[i] = r[j]; r[j] = t; } return r; }
  function sahifa(i) { ['kirish', 'savol', 'oxir', 'yoq'].forEach(function (s) { $(s).hidden = s !== i; }); scrollTo(0, 0); }

  /* D.guruh: [{son, juft: [[gap raqami, fayl, fayl], ...]}]: har guruhdan kerakli son, bitta gap bir odamga bir martadan ko'p tushmaydi */
  function tuz() {
    var r = [], bor = {};
    D.guruh.forEach(function (g) {
      var n = 0; aral(g.juft).forEach(function (j) { if (n < g.son && !bor[j[0]]) { bor[j[0]] = 1; n++; r.push(tasod(2) ? [j[0], j[2], j[1]] : j); } });
    });
    return aral(r);
  }
  function manba(f) { return 'ovoz/' + f + '.mp3'; }
  function ayt(m, i) {                                             /* xabar va qaysi tugmani bosish kerakligi */
    $('xabar').textContent = m; if (i === undefined) return;
    var t = $('juft2').querySelectorAll('.ot-t')[i]; t.classList.remove('chaqir'); void t.offsetWidth; t.classList.add('chaqir'); t.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }
  function yetmaydi() { return !A[0].tugadi ? 0 : !A[1].tugadi ? 1 : -1; }
  function korsat() {
    var y = yetmaydi(); $('juft2').querySelectorAll('.ot-s').forEach(function (e) { e.classList.toggle('kut', y >= 0); }); $('key').classList.toggle('kut', y >= 0 || hol.t === null);
    if (hol.t === null) $('xabar').textContent = y < 0 ? "Endi tabiiyrog'ini tanlang." : 'AB'[y] + ' ovozni oxirigacha eshiting.';
  }
  function chiz() {
    var n = S.javob.length, q = S.reja[n], k = S.reja[n + 1]; if (!q) return sahifa('oxir');
    sahifa('savol'); hol = { t: null, x: [{}, {}] }; bosh = Date.now();
    $('son').textContent = (n + 1) + ' / ' + S.reja.length; $('chiz').style.width = 100 * n / S.reja.length + '%';
    $('gap').textContent = D.gap[q[0]]; $('izoh').value = ''; $('juft2').innerHTML = '';
    [0, 1].forEach(function (i) {
      var h = 'AB'[i], v = document.createElement('article'); v.className = 'ot-v';
      v.innerHTML = '<div class="ust"><button type="button" class="ot-t" aria-label="' + h + ' ovozni eshitish">' + PL + '</button><button type="button" class="ot-s" aria-pressed="false">' + h + ' tabiiyroq</button></div><div class="ot-yo"><i></i></div><p class="ot-h" role="status"></p><div class="ot-x"><p>' + h + ' ovozda kamchilik bo\'lsa, belgilang</p><div></div></div>';
      $('juft2').appendChild(v);
      var t = v.querySelector('.ot-t'), s = v.querySelector('.ot-s'), b = v.querySelector('.ot-x div'), yo = v.querySelector('.ot-yo i'), ho = v.querySelector('.ot-h'), xato = false;
      t.onclick = function () { t.classList.remove('chaqir'); if (xato) { xato = false; A[i].qayta(); return; } A[1 - i].toxta(); A[i].chal(); };
      s.onclick = function () {
        var y = yetmaydi(); if (y >= 0) return ayt('Avval ' + 'AB'[y] + ' ovozni oxirigacha eshiting, keyin tanlaysiz.', y);
        hol.t = i; $('juft2').querySelectorAll('.ot-v').forEach(function (e, m) { e.classList.toggle('tan', m === i); e.querySelector('.ot-s').setAttribute('aria-pressed', m === i); }); korsat(); $('xabar').textContent = h + ' tanlandi.';
      };
      XATO.forEach(function (m, x) { var e = document.createElement('button'); e.type = 'button'; e.textContent = m; e.setAttribute('aria-pressed', 'false'); e.onclick = function () { hol.x[i][x] = !hol.x[i][x]; e.setAttribute('aria-pressed', !!hol.x[i][x]); }; b.appendChild(e); });
      A[i].qoy(manba(q[i + 1]), {
        holat: function (nom) {
          xato = nom === 'xato'; t.classList.toggle('yuk', nom === 'yuk'); t.innerHTML = nom === 'chalyapti' ? PA : PL;
          ho.textContent = nom === 'yuk' ? 'Yuklanmoqda…' : xato ? 'Ovoz ochilmadi. Internetni tekshirib, tugmani qayta bosing.' : A[i].tugadi ? '✓ Eshitildi' : nom === 'turibdi' ? "To'xtadi. Bossangiz, shu joyidan davom etadi." : '';
          var e = v.querySelector('.ot-ot'); if (xato && !e && n < S.reja.length - 1) { e = document.createElement('button'); e.type = 'button'; e.className = 'ot-ot'; e.textContent = 'Bu savolni oxiriga qoldirish'; e.onclick = function () { S.reja.push(S.reja.splice(S.javob.length, 1)[0]); saqla(); chiz(); }; ho.after(e); } else if (!xato && e) e.remove();
        },
        vaqt: function (f) { yo.style.width = 100 * f + '%'; },
        eshitildi: function () { ho.textContent = '✓ Eshitildi'; yo.style.width = '100%'; korsat(); }
      });
    });
    korsat(); if (k) { Ijro.yukla(manba(k[1])); Ijro.yukla(manba(k[2])); }
  }
  function xatolar(o) { return Object.keys(o).filter(function (k) { return o[k]; }).map(Number); }
  $('key').onclick = function () {
    var y = yetmaydi(); if (y >= 0) return ayt('Avval ' + 'AB'[y] + ' ovozni oxirigacha eshiting.', y);
    if (hol.t === null) { $('juft2').scrollIntoView({ block: 'start', behavior: 'smooth' }); return ayt("Qaysi biri tabiiyroq? «A tabiiyroq» yoki «B tabiiyroq»ni bosing."); }
    A[0].toxta(); A[1].toxta();
    var q = S.reja[S.javob.length]; S.javob.push([q[0], q[1], q[2], hol.t, xatolar(hol.x[0]), xatolar(hol.x[1]), A[0].n, A[1].n, Math.round((Date.now() - bosh) / 1000), $('izoh').value.trim()]);
    if (S.javob.length === S.reja.length) S.tugadi = new Date().toISOString();
    saqla(); chiz();
  };
  function kod() {
    var o = { v: D.v, id: S.id, odam: S.odam, bosh: S.bosh, tugadi: S.tugadi, javob: S.javob, umumiy: $('umumiy').value.trim(), tanish: $('tanish').value }, b = new TextEncoder().encode(JSON.stringify(o)), s = '';
    b.forEach(function (x) { s += String.fromCharCode(x); }); return btoa(s);
  }
  function tanishmi() { if ($('tanish').value) return true; $('yx').textContent = 'Avval «Bu ovoz egasini taniysizmi?» savoliga javob bering.'; $('tanish').focus(); return false; }
  $('yubor').onclick = function () {
    if (!tanishmi()) return;
    var f = new File([kod()], 'javob-' + S.id + '.txt', { type: 'text/plain' }), nus = function () {
      if (matchMedia('(pointer: coarse)').matches) { $('nusxa').click(); return; }      /* telefonda, ilova ichidagi brauzerda fayl saqlanmaydi */
      var a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); $('yx').textContent = '«' + f.name + '» fayli saqlandi. Uni Telegramda havolani yuborgan odamga jo\'nating.';
    };
    if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f] }).then(function () { $('yx').textContent = 'Yuborildi. Rahmat!'; }).catch(function (e) { if (e.name !== 'AbortError') nus(); }); else nus();
  };
  $('nusxa').onclick = function () {
    if (!tanishmi()) return;
    var k = $('kod'); k.value = kod(); k.hidden = false; k.focus(); k.select();
    var ok = function () { $('yx').textContent = "Nusxalandi. Telegramda havolani yuborgan odamga qo'yib yuboring."; }, qol = function () { var r = false; try { r = document.execCommand('copy'); } catch (e) { } if (r) ok(); else $('yx').textContent = "Yuqoridagi matnni o'zingiz belgilab nusxalang va yuboring."; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(k.value).then(ok, qol); else qol();
  };
  $('rozi').addEventListener('submit', function (e) {
    e.preventDefault();
    var y = +$('yosh').value, x = !y ? 'Yoshingizni yozing.' : y < 18 ? "So'rovda faqat 18 yoshdan kattalar qatnashadi." : y > 99 ? "Yoshingizni to'g'ri yozing." : !$('joy').value.trim() ? "Qaysi viloyatda katta bo'lganingizni yozing." : !$('asbob').value ? 'Hozir nimada eshitayotganingizni tanlang.' : !this.querySelector('[type=checkbox]').checked ? 'Rozilik katagini belgilang.' : '';
    $('fx').textContent = x; if (x) return;
    if (!D) { kutyapti = true; $('fx').textContent = 'Yuklanmoqda, bir soniya…'; return; }
    var b = new Uint8Array(5); crypto.getRandomValues(b);
    S = { v: D.v, id: Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''), odam: { yosh: +$('yosh').value, jins: $('jins').value, joy: $('joy').value.trim(), asbob: $('asbob').value }, bosh: new Date().toISOString(), reja: tuz(), javob: [] };
    saqla(); chiz();
  });
  function ol() {
    fetch('malumot.json').then(function (r) { if (r.status === 404) { sahifa('yoq'); return null; } if (!r.ok) throw 0; return r.json(); }).then(function (d) {
      if (!d) return; D = d; try { S = JSON.parse(localStorage.getItem(KAL)); } catch (e) { S = null; }
      if (S && S.v === D.v) return chiz();
      S = null; $('fx').textContent = ''; if (kutyapti) $('rozi').querySelector('[type=submit]').click();
    }).catch(function () { $('fx').textContent = 'Internet sekin. Qayta urinib ko\'ryapmiz…'; setTimeout(ol, 4000); });
  }
  ol();
})();
