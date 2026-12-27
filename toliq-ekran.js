/* Testda to'la ekran. Windows ilovasida test boshlanganda o'zi ochiladi, test tugagach o'zi yopiladi;
   test tepasidagi tugma bilan istalgan payt yoqib-o'chiriladi. Ilova oxirgi tanlovni eslab qoladi:
   tugma bilan chiqilsa, keyingi testlarda o'zi ochilmaydi. Esc faqat shu safar yopadi.
   Brauzerda o'zi ochilmaydi, faqat tugmasi bor. (c) 2026 Hakimov B.M. */
(function () {
  'use strict';
  var D = document, H = D.documentElement, KALIT = 'eduhakimov.toliq-ekran';
  if (window.top !== window || !H.requestFullscreen || !D.fullscreenEnabled) return;
  var ILOVA = !!window.EH_ILOVA, oldin = false, biz = false;
  var M = {
    uz: ["To'la ekran", "To'la ekrandan chiqish"], en: ['Full screen', 'Exit full screen'],
    ru: ['Во весь экран', 'Выйти из полного экрана'], zh: ['全屏', '退出全屏']
  };
  var BELGI = ['M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', 'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5'];

  function til() {
    var t = ''; try { t = localStorage.getItem('eduhakimov.lang') || ''; } catch (e) {}
    return M[t] || M[(H.lang || '').slice(0, 2)] || M.uz;
  }
  function yoqiq() { try { return localStorage.getItem(KALIT) !== '0'; } catch (e) { return true; } }
  function esla(x) { try { localStorage.setItem(KALIT, x ? '1' : '0'); } catch (e) {} }
  function korinadi(id) { var e = D.getElementById(id); return !!e && !e.classList.contains('hidden'); }
  function testda() {
    var c = D.body.classList;
    return c.contains('no-scroll') || c.contains('lsn-docked') || korinadi('quiz') || korinadi('fcards');
  }
  function och() { biz = true; H.requestFullscreen({ navigationUI: 'hide' }).catch(function () { biz = false; }); }
  function yop() { biz = false; if (D.fullscreenElement === H) D.exitFullscreen().catch(function () {}); }

  function chiz(b) {
    var t = D.fullscreenElement === H ? 1 : 0, s = til()[t];
    if (b.dataset.h === t + s) return;
    b.dataset.h = t + s; b.title = s; b.setAttribute('aria-label', s);
    b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + BELGI[t] + '"/></svg>';
  }
  function tugma() {
    D.querySelectorAll('.exam-head,.lsn-head,#quiz .qtop .row,#fcards .qtop .row').forEach(function (j) {
      var b = j.querySelector('.eh-toliq');
      if (!b) {
        b = D.createElement('button'); b.type = 'button';
        b.className = 'eh-toliq ' + (j.matches('.exam-head') ? 'pause-btn' : j.matches('.lsn-head') ? 'icon-btn' : 'btn ghost');
        b.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;flex:none';
        b.addEventListener('click', function () {
          var ochiq = D.fullscreenElement === H; if (ILOVA) esla(!ochiq);
          if (ochiq) yop(); else och(); b.blur();
        });
        j.appendChild(b);
      }
      chiz(b);
    });
  }
  function qara() {
    var h = testda();
    if (h && !oldin && ILOVA && yoqiq() && !D.fullscreenElement) och();
    if (!h && oldin && biz) yop();
    oldin = h; if (h) tugma();
  }
  var kut = 0;
  function rejala() { if (!kut) { kut = 1; Promise.resolve().then(function () { kut = 0; qara(); }); } }
  function bosh() {
    new MutationObserver(rejala).observe(D.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
    D.addEventListener('fullscreenchange', function () { if (!D.fullscreenElement) biz = false; tugma(); });
    qara();
  }
  if (D.body) bosh(); else D.addEventListener('DOMContentLoaded', bosh);
})();
