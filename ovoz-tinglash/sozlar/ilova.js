/* O'zlashma so'zlar bahosi. Javob faqat shu brauzerda turadi, odam o'zi yuboradi. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); }, KAL = '__sozlar1', D, S = null, a = Ijro.yangi(), t0, xato, kutyapti = false;
  var PL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>', PA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
  function saqla() { try { localStorage.setItem(KAL, JSON.stringify(S)); } catch (e) { } }
  function sahifa(i) { ['kirish', 'ish', 'oxir', 'yoq'].forEach(function (s) { $(s).hidden = s !== i; }); }
  function tasod(n) { var u = new Uint32Array(1); crypto.getRandomValues(u); return u[0] % n; }
  function aral(r) { for (var i = r.length - 1; i > 0; i--) { var j = tasod(i + 1), t = r[i]; r[i] = r[j]; r[j] = t; } return r; }
  /* bir xil gap ketma-ket kelmasin; 12 ta yozuv oxirida yashirin takrorlanadi (o'ziga mosligi) */
  function reja() {
    var r = aral(D.ovoz.map(function (_, i) { return i; })), i, j, k;
    for (i = 1; i < r.length; i++) if (D.ovoz[r[i]][0] === D.ovoz[r[i - 1]][0]) for (j = 0; j < r.length; j++) {
      k = D.ovoz[r[j]][0]; if (k === D.ovoz[r[i]][0]) continue;
      if ([j - 1, j + 1].some(function (x) { return r[x] !== undefined && D.ovoz[r[x]][0] === D.ovoz[r[i]][0]; }) || [i - 1, i + 1].some(function (x) { return x !== j && r[x] !== undefined && D.ovoz[r[x]][0] === k; })) continue;
      k = r[i]; r[i] = r[j]; r[j] = k; break;
    }
    return r.concat(r.slice(10, 22));
  }
  function chiz() {
    var n = S.javob.length, o; if (n >= S.reja.length) { sahifa('oxir'); return; }
    sahifa('ish'); o = D.ovoz[S.reja[n]]; xato = {}; t0 = Date.now();
    $('son').textContent = (n + 1) + ' / ' + S.reja.length; $('chiz').style.width = 100 * n / S.reja.length + '%'; $('gap').innerHTML = ''; $('key').classList.add('kut'); $('xabar').textContent = 'Avval oxirigacha eshiting.';
    D.gap[o[0]].forEach(function (w) {
      var e; if (w[1] < 0) e = document.createTextNode(w[0]); else {
        e = document.createElement('button'); e.type = 'button'; e.textContent = w[0]; e.setAttribute('aria-pressed', 'false');
        e.onclick = function () { xato[w[1]] = !xato[w[1]]; e.setAttribute('aria-pressed', !!xato[w[1]]); };
      } $('gap').appendChild(e); $('gap').appendChild(document.createTextNode(' '));
    });
    var tb = $('ijro'), yo = $('yol'), xt = false; yo.style.width = 0;
    a.qoy('../ovoz/' + o[1] + '.mp3', {
      holat: function (h) { xt = h === 'xato'; tb.classList.toggle('yuk', h === 'yuk'); tb.innerHTML = h === 'chalyapti' ? PA : PL; if (h === 'yuk') $('xabar').textContent = 'Yuklanmoqda…'; else if (xt) $('xabar').textContent = 'Ovoz ochilmadi. Internetni tekshirib, qayta bosing.'; else if (!a.tugadi) $('xabar').textContent = 'Avval oxirigacha eshiting.'; if (h === 'tayyor' && kutyapti) { kutyapti = false; a.chal(); } },
      vaqt: function (f) { yo.style.width = 100 * f + '%'; },
      eshitildi: function () { $('key').classList.remove('kut'); $('xabar').textContent = "Xato bo'lmasa, keyingisiga o'ting."; }
    });
    tb.onclick = function () { tb.classList.remove('chaqir'); if (xt) a.qayta(); else a.chal(); };
    if (S.reja[n + 1] !== undefined) Ijro.yukla('../ovoz/' + D.ovoz[S.reja[n + 1]][1] + '.mp3');
  }
  $('key').onclick = function () {
    if (!a.tugadi) { $('xabar').textContent = 'Avval gapni oxirigacha eshiting.'; $('ijro').classList.remove('chaqir'); void $('ijro').offsetWidth; $('ijro').classList.add('chaqir'); return; }
    a.toxta(); S.javob.push([S.reja[S.javob.length], Object.keys(xato).filter(function (k) { return xato[k]; }).map(Number), a.n, Math.round((Date.now() - t0) / 1000)]);
    if (S.javob.length === S.reja.length) S.tugadi = new Date().toISOString(); saqla(); kutyapti = false; chiz();
    if (!$('ish').hidden) { if (a.bor) a.chal(); else kutyapti = true; }
  };
  function kod() { var s = ''; new TextEncoder().encode(JSON.stringify({ tur: 'soz', v: D.v, id: S.id, odam: S.odam, bosh: S.bosh, tugadi: S.tugadi, javob: S.javob })).forEach(function (x) { s += String.fromCharCode(x); }); return btoa(s); }
  $('nusxa').onclick = function () {
    var k = $('kod'); k.value = kod(); k.hidden = false; k.focus(); k.select();
    var ok = function () { $('yx').textContent = "Nusxalandi. Telegramda havolani yuborgan odamga qo'yib yuboring."; }, qol = function () { var r = false; try { r = document.execCommand('copy'); } catch (e) { } if (r) ok(); else $('yx').textContent = "Yuqoridagi matnni o'zingiz belgilab nusxalang va yuboring."; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(k.value).then(ok, qol); else qol();
  };
  $('yubor').onclick = function () {
    var f = new File([kod()], 'sozlar-' + S.id + '.txt', { type: 'text/plain' }), nus = function () { if (matchMedia('(pointer: coarse)').matches) { $('nusxa').click(); return; } var l = document.createElement('a'); l.href = URL.createObjectURL(f); l.download = f.name; l.click(); $('yx').textContent = '«' + f.name + "» fayli saqlandi. Uni Telegramda jo'nating."; };
    if (navigator.canShare && navigator.canShare({ files: [f] })) navigator.share({ files: [f] }).then(function () { $('yx').textContent = 'Yuborildi. Rahmat!'; }).catch(function (e) { if (e.name !== 'AbortError') nus(); }); else nus();
  };
  $('rozi').addEventListener('submit', function (e) {
    e.preventDefault(); var y = +$('yosh').value, x = !y ? 'Yoshingizni yozing.' : y < 18 ? 'Faqat 18 yoshdan kattalar qatnashadi.' : y > 99 ? "Yoshingizni to'g'ri yozing." : !$('kasb').value.trim() ? 'Kasbingizni yozing.' : !$('asbob').value ? 'Hozir nimada eshitayotganingizni tanlang.' : !$('roz').checked ? 'Rozilik katagini belgilang.' : '';
    $('fx').textContent = x || (D ? '' : 'Yuklanmoqda. Bir soniyadan keyin qayta bosing.'); if (x || !D) return;
    S = { v: D.v, id: Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(5)), function (q) { return ('0' + q.toString(16)).slice(-2); }).join(''), odam: { yosh: y, kasb: $('kasb').value.trim(), asbob: $('asbob').value }, bosh: new Date().toISOString(), reja: reja(), javob: [] };
    saqla(); chiz(); scrollTo(0, 0);
  });
  fetch('malumot.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (d) {
    D = d; try { S = JSON.parse(localStorage.getItem(KAL)); } catch (e) { S = null; }
    if (S && S.v === D.v) chiz(); else { S = null; sahifa('kirish'); }
  }).catch(function () { sahifa('yoq'); });
})();
