/* eduhakimov.github.io — kontent himoyasi (hamma saytlarga shu bitta fayl ulanadi).
   Yopiq: nusxalash, o'ng tugma, sudrab olish, sahifani saqlash va chop etish, dars PDF va media fayllarini yuklash, nusxa tugmalari.
   Ochiq: o'qish, matnni belgilash, yozish, o'zi yozgan matnni nusxalash, "Natijani nusxalash", amaliy ish fayllari.
   Skrinshot tugmalari bosilganda sahifa yopiladi. Brauzer tashqi dastur yoki telefon skrinshotini to'liq to'xtata olmaydi. */
(function () {
  'use strict';
  if (window.EH_HIMOYA || document.querySelector('script[src*="office.js"]')) return;
  window.EH_HIMOYA = 1;
  var D = document, R = D.documentElement, last = null, lastT = 0, meta = false, tt;
  var T = {
    uz: ['Nusxalash yopiq. Shu saytning o\'zida o\'qing va belgilang.', 'Sahifa yopildi', 'Skrinshot va ekran yozuvi cheklangan. Davom etish uchun bosing.'],
    en: ['Copying is off. Read and mark up right here on the site.', 'Page hidden', 'Screenshots and screen recording are restricted. Click to continue.'],
    ru: ['Копирование отключено. Читайте и делайте пометки прямо на сайте.', 'Страница скрыта', 'Скриншоты и запись экрана ограничены. Нажмите, чтобы продолжить.'],
    zh: ['已禁止复制。请直接在本站阅读和标注。', '页面已隐藏', '本站限制截图和录屏。点击继续。']
  };
  function t(i) { return (T[(R.lang || 'uz').slice(0, 2)] || T.uz)[i]; }
  function yoz(e) { /* foydalanuvchi o'zi yozayotgan joymi */
    e = e && e.nodeType === 3 ? e.parentNode : e; if (!e || !e.closest) return false;
    var f = e.closest('input,textarea'); return f ? !f.readOnly : !!e.isContentEditable;
  }
  function natija() { /* talaba o'z natijasini topshirmoqda */
    return last && Date.now() - lastT < 3000 && !!last.closest('[data-copy]') && /natija|result|результат|结果/i.test(last.closest('[data-copy]').textContent);
  }
  function xabar() {
    var x = D.getElementById('eh-hx'); if (!x) { x = D.createElement('div'); x.id = 'eh-hx'; x.setAttribute('role', 'status'); (D.querySelector('dialog[open]') || D.body).appendChild(x); }
    x.textContent = t(0); x.className = 'on'; clearTimeout(tt); tt = setTimeout(function () { x.remove(); }, 2400);
  }
  var st = D.createElement('style');
  st.textContent = '#eh-hx{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483646;max-width:min(92vw,440px);padding:13px 20px;border-radius:14px;background:linear-gradient(135deg,#23252e,#14151b);color:#fff;font:600 15px/1.4 Manrope,system-ui,sans-serif;text-align:center;box-shadow:0 18px 40px -12px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.1)}' +
    '#eh-yp{position:fixed;inset:0;z-index:2147483647;width:100vw;height:100vh;max-width:none;max-height:none;margin:0;border:0;display:none;place-content:center;gap:10px;padding:24px;background:radial-gradient(circle at 50% 35%,#2b1a12,#0c0d12 60%);color:#fff;font:500 16px/1.5 Manrope,system-ui,sans-serif;text-align:center;cursor:pointer}#eh-yp[open]{display:grid}#eh-yp b{font-size:26px;font-weight:800}#eh-yp span{color:#b9bcc8;max-width:36ch}' +
    'img,video,canvas{-webkit-touch-callout:none}a.ks-pdf,.eh-yoq{display:none!important}@media print{html:not(.eh-chop) body{display:none!important}}';
  (D.head || R).appendChild(st);
  function yop() {
    if (!D.body) return; var y = D.getElementById('eh-yp');
    if (!y) { y = D.createElement('dialog'); y.id = 'eh-yp'; y.innerHTML = '<b></b><span></span>'; y.addEventListener('click', function () { y.close(); }); D.body.appendChild(y); }
    y.firstChild.textContent = t(1); y.lastChild.textContent = t(2); if (!y.open) { try { y.showModal(); } catch (e) { y.setAttribute('open', ''); } }
  }
  /* nusxalash */
  ['copy', 'cut'].forEach(function (n) { window.addEventListener(n, function (e) { if (yoz(e.target) || natija()) return; e.preventDefault(); if (String(window.getSelection() || '')) xabar(); }, true); });
  window.addEventListener('dragstart', function (e) { var g = e.target; if (yoz(g) || (g.closest && g.closest('[draggable="true"]'))) return; e.preventDefault(); }, true);
  var tegish = false; window.addEventListener('pointerdown', function (e) { tegish = e.pointerType === 'touch'; }, true);
  /* barmoq bilan matn tanlash (belgilash) ishlashi uchun sensorli ekranda faqat rasm, video va havola menyusi yopiladi */
  window.addEventListener('contextmenu', function (e) { var g = e.target; if (yoz(g) || (tegish && !(g.closest && g.closest('img,video,canvas,a')))) return; e.preventDefault(); }, true);
  window.addEventListener('click', function (e) { last = e.target && e.target.closest ? e.target : null; lastT = Date.now(); }, true);
  var C = navigator.clipboard, w = C && C.writeText && C.writeText.bind(C);
  if (w) try {
    C.writeText = function (s) { if (natija() || yoz(D.activeElement) || /^[^\s@]+@[^\s@]+$/.test(s)) return w(s); xabar(); return Promise.reject(new Error('nusxalash yopiq')); };
    C.write = function () { xabar(); return Promise.reject(new Error('nusxalash yopiq')); };
  } catch (e) { /* eski brauzer */ }
  /* klavishlar: saqlash, chop etish, manba, skrinshot. Sahifadagi mashqlar tugmani baribir ko'radi. */
  window.addEventListener('keydown', function (e) {
    var k = (e.key || '').toLowerCase(), c = e.ctrlKey || e.metaKey;
    if (k === 'meta' || k === 'os') meta = true;
    if ((e.metaKey || meta) && (k === 'shift' || k === 'alt' || (e.shiftKey && /^[s345]$/.test(k)))) yop();
    if (k === 'f12' || (c && !e.altKey && /^[spu]$/.test(k)) || (c && e.shiftKey && /^[ijc]$/.test(k))) e.preventDefault();
  }, true);
  window.addEventListener('keyup', function (e) {
    var k = (e.key || '').toLowerCase();
    if (k === 'printscreen') { yop(); if (w) w(' ').catch(function () {}); }
    if (k === 'meta' || k === 'os') setTimeout(function () { meta = false; }, 400);
  }, true);
  window.addEventListener('blur', function () { if (meta) yop(); meta = false; });
  /* chop etish: faqat sahifaning o'z tugmasi orqali */
  var pr = window.print; window.print = function () { R.classList.add('eh-chop'); try { pr.call(window); } finally { setTimeout(function () { R.classList.remove('eh-chop'); }, 1000); } };
  /* yuklab olish havolalari va nusxa tugmalari */
  var M = /\.(pdf|epub|djvu|mp3|m4a|mp4|webm|jpe?g|png|webp)(\?|#|$)/i;
  function toza(r) {
    r.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href'); if (/^(blob|data|#)/.test(h)) return;
      if (a.origin === location.origin && (/\.(pdf|epub|djvu)(\?|#|$)/i.test(h) || (a.hasAttribute('download') && (M.test(h) || a.matches('.dl'))))) a.classList.add('eh-yoq');
    });
    r.querySelectorAll('button').forEach(function (b) { if (/(^|\s)([\w-]*-cp|cp|l\d+-copy)(\s|$)/.test(b.className) || b.getAttribute('data-a') === 'nusxa' || (b.hasAttribute('data-copy') && !/natija|result|результат|结果/i.test(b.textContent))) b.classList.add('eh-yoq'); });
    r.querySelectorAll('video,audio').forEach(function (v) { v.setAttribute('controlslist', 'nodownload'); if (v.tagName === 'VIDEO') v.disablePictureInPicture = true; });
  }
  function bosh() { toza(D); var q = 0; new MutationObserver(function () { if (!q) q = setTimeout(function () { q = 0; toza(D); }, 200); }).observe(D.body, { childList: true, subtree: true }); }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', bosh); else bosh();
})();
