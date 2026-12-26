/* Tinglash so'rovi. Javob faqat shu brauzerda turadi va odam o'zi yuboradi. Kalit "__" bilan boshlanadi: sso.js uni hisobga ko'chirmaydi. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, KAL = '__tinglash1';
  var XATO = ["So'z noto'g'ri aytildi", "Ohang sun'iy", "Gap oxiri noto'g'ri", "Pauza joyida emas", "Juda tez", "Juda sekin", "Shovqin yoki buzilish"];
  var PL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>', PA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
  var D, S = null, A = [new Audio(), new Audio()], hol, bosh;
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
  function chiz() {
    var q = S.reja[S.javob.length]; if (!q) return sahifa('oxir');
    sahifa('savol'); hol = { t: null, x: [{}, {}], n: [0, 0], tugadi: [0, 0] }; bosh = Date.now();
    $('son').textContent = (S.javob.length + 1) + ' / ' + S.reja.length; $('chiz').style.width = 100 * S.javob.length / S.reja.length + '%';
    $('gap').textContent = D.gap[q[0]]; $('izoh').value = ''; $('juft2').innerHTML = ''; $('key').disabled = true; $('xabar').textContent = 'Avval ikkalasini oxirigacha eshiting.';
    [0, 1].forEach(function (i) {
      var h = 'AB'[i], v = document.createElement('article'); v.className = 'ot-v';
      v.innerHTML = '<div class="ust"><button type="button" class="ot-t" aria-label="' + h + ' ovozni eshitish">' + PL + '</button><button type="button" class="ot-s" aria-pressed="false" disabled>' + h + ' tabiiyroq</button></div><div class="ot-x"><p>' + h + ' ovozda kamchilik bo\'lsa, belgilang</p><div></div></div>';
      var t = v.querySelector('.ot-t'), s = v.querySelector('.ot-s'), a = A[i], b = v.querySelector('.ot-x div');
      a.pause(); a.src = 'ovoz/' + q[i + 1] + '.mp3'; a.preload = 'auto'; a.load();
      t.onclick = function () { if (!a.paused) { a.pause(); return; } A[1 - i].pause(); a.currentTime = 0; a.play().then(function () { hol.n[i]++; }).catch(function () { $('xabar').textContent = 'Ovoz ochilmadi. Internetni tekshirib, qayta bosing.'; }); };
      a.onplay = function () { t.innerHTML = PA; }; a.onpause = function () { t.innerHTML = PL; };
      a.onended = function () { hol.tugadi[i] = 1; t.innerHTML = PL; if (hol.tugadi[0] && hol.tugadi[1]) { v.parentNode.querySelectorAll('.ot-s').forEach(function (e) { e.disabled = false; }); if (hol.t === null) $('xabar').textContent = 'Endi tabiiyrog\'ini tanlang.'; } };
      s.onclick = function () { hol.t = i; $('juft2').querySelectorAll('.ot-v').forEach(function (e, k) { e.classList.toggle('tan', k === i); e.querySelector('.ot-s').setAttribute('aria-pressed', k === i); }); $('key').disabled = false; $('xabar').textContent = ''; };
      XATO.forEach(function (m, k) { var e = document.createElement('button'); e.type = 'button'; e.textContent = m; e.setAttribute('aria-pressed', 'false'); e.onclick = function () { hol.x[i][k] = !hol.x[i][k]; e.setAttribute('aria-pressed', !!hol.x[i][k]); }; b.appendChild(e); });
      $('juft2').appendChild(v);
    });
  }
  function xatolar(o) { return Object.keys(o).filter(function (k) { return o[k]; }).map(Number); }
  $('key').onclick = function () {
    if (hol.t === null) return; A[0].pause(); A[1].pause();
    var q = S.reja[S.javob.length]; S.javob.push([q[0], q[1], q[2], hol.t, xatolar(hol.x[0]), xatolar(hol.x[1]), hol.n[0], hol.n[1], Math.round((Date.now() - bosh) / 1000), $('izoh').value.trim()]);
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
    var b = new Uint8Array(5); crypto.getRandomValues(b);
    S = { v: D.v, id: Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''), odam: { yosh: +$('yosh').value, jins: $('jins').value, joy: $('joy').value.trim(), asbob: $('asbob').value }, bosh: new Date().toISOString(), reja: tuz(), javob: [] };
    saqla(); chiz();
  });
  fetch('malumot.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
    D = d; try { S = JSON.parse(localStorage.getItem(KAL)); } catch (e) { S = null; }
    if (S && S.v === D.v) chiz(); else { S = null; sahifa('kirish'); }
  }).catch(function () { sahifa('yoq'); });
})();
