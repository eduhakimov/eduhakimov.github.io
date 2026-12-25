/* eduhakimov.github.io — rasm ko'rgich.
   Rasmga olib boradigan har qanday havola (<a href="...webp|png|jpg">) sahifa ichida ochiladi: oldingi/keyingi, pastki tasma,
   kattalashtirish, yopish. Yonma-yon turgan havolalar bitta to'plam bo'ladi, sahifaga hech narsa yozish shart emas.
   mavzu.js uni birinchi bosishda o'zi yuklaydi. */
(function () {
  'use strict';
  if (window.EH_KORGICH) return;
  var D = document, W = window, SEL = 'a[href$=".webp" i],a[href$=".png" i],a[href$=".jpg" i],a[href$=".jpeg" i]';
  var T = {
    uz: ['Rasm ko\'rgich', 'Yopish', 'Oldingi rasm', 'Keyingi rasm', 'Kattalashtirish', 'Asl holiga', 'Rasm yuklanmadi. Internetni tekshirib, qayta oching.', '-rasm'],
    en: ['Image viewer', 'Close', 'Previous image', 'Next image', 'Zoom in', 'Fit to screen', 'The image did not load. Check your connection and open it again.', ''],
    ru: ['Просмотр изображений', 'Закрыть', 'Предыдущее', 'Следующее', 'Увеличить', 'По размеру экрана', 'Изображение не загрузилось. Проверьте интернет и откройте снова.', ''],
    zh: ['图片查看器', '关闭', '上一张', '下一张', '放大', '适应屏幕', '图片未能加载。请检查网络后重新打开。', '']
  };
  function t(i) { return (T[(D.documentElement.lang || 'uz').slice(0, 2)] || T.uz)[i]; }
  function bel(d) { return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  var CHAP = 'M15 5l-7 7 7 7', ONG = 'M9 5l7 7-7 7', X = 'M6 6l12 12M18 6L6 18', KAT = 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4M11 8v6M8 11h6', KICH = 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4M8 11h6';

  var st = D.createElement('style');
  st.textContent =
    '#ehk{--a:var(--acc,#ff7a2f);position:fixed;inset:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;overflow:hidden;color:#f3f4f8;font:600 15px/1.4 Manrope,system-ui,sans-serif;background:radial-gradient(90% 70% at 50% 0,#1d2130 0,#0c0d13 62%,#08090d 100%)}' +
    '#ehk[open]{display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;animation:ehk .22s ease-out}#ehk::backdrop{background:#08090d}@keyframes ehk{from{opacity:0}}' +
    '#ehk *{letter-spacing:0;text-transform:none}#ehk button{font:inherit;color:#f3f4f8;border:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent}#ehk button:focus-visible{outline:2px solid var(--a);outline-offset:3px}' +
    '#ehk .kb{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12);transition:background .15s}#ehk .kb:hover{background:rgba(255,255,255,.18)}' +
    '#ehk .kt{display:flex;align-items:center;gap:10px;padding:12px 18px}#ehk .kn{flex:1;color:#f3f4f8;font-size:15px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#ehk .ks{flex:none;font-size:15px;color:#a9adbb;font-variant-numeric:tabular-nums;margin-right:6px}' +
    '#ehk .km{position:relative;min-height:0;overflow:hidden;touch-action:pan-y}#ehk .kq{position:absolute;inset:0;display:grid;place-items:center;padding:4px 84px;overflow:hidden}' +
    '#ehk .kq img{display:block;max-width:100%;max-height:100%;min-width:0;min-height:0;object-fit:contain;border-radius:12px;cursor:zoom-in;box-shadow:0 30px 80px -30px #000;user-select:none;-webkit-user-drag:none;animation:ehk .2s ease-out}' +
    '#ehk.kat .kq{display:block;overflow:auto;padding:0 18px 18px;touch-action:auto}#ehk.kat .kq img{max-width:none;max-height:none;margin:auto;cursor:zoom-out}#ehk.kat .km{touch-action:auto}#ehk.kat .ko{display:none}' +
    '#ehk .ko{position:absolute;top:50%;transform:translateY(-50%);z-index:1;width:54px;height:54px;background:rgba(18,20,28,.78)}#ehk .ko.chp{left:18px}#ehk .ko.ong{right:18px}' +
    '#ehk .kl{display:flex;gap:10px;overflow-x:auto;padding:14px 18px 18px;scrollbar-width:thin;scrollbar-color:#3a3e4d transparent}#ehk .kl::before,#ehk .kl::after{content:"";margin:auto}' +
    '#ehk .kl button{flex:none;width:104px;height:64px;padding:0;border-radius:10px;overflow:hidden;background:#161923;opacity:.5;transition:opacity .15s}#ehk .kl button:hover{opacity:.85}#ehk .kl [aria-current]{opacity:1;box-shadow:0 0 0 2px #0c0d13,0 0 0 4px var(--a)}#ehk .kl img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}' +
    '#ehk .kx{max-width:34ch;text-align:center;color:#c9ccd6}#ehk.bir .ko,#ehk.bir .kl,#ehk.bir .ks{display:none}' +
    '@media(max-width:700px){#ehk .kt{padding:10px 12px}#ehk .kq{padding:0 10px}#ehk .ko{top:auto;bottom:10px;transform:none;width:48px;height:48px}#ehk .ko.chp{left:12px}#ehk .ko.ong{right:12px}#ehk .kl{padding:10px 12px 14px;gap:8px}#ehk .kl button{width:76px;height:48px}}' +
    '@media(prefers-reduced-motion:reduce){#ehk,#ehk *{animation:none!important;transition:none!important}}';
  D.head.appendChild(st);

  var o, q, l = [], n = 0, tarix = false, kel = null, eski = '';
  function el(s) { return o.querySelector(s); }
  function qur() {
    o = D.createElement('dialog'); o.id = 'ehk';
    o.innerHTML = '<div class="kt"><span class="kn"></span><span class="ks" aria-live="polite"></span><button type="button" class="kb kz"></button><button type="button" class="kb ky">' + bel(X) + '</button></div>' +
      '<div class="km"><button type="button" class="kb ko chp">' + bel(CHAP) + '</button><div class="kq"></div><button type="button" class="kb ko ong">' + bel(ONG) + '</button></div><div class="kl"></div>';
    D.body.appendChild(o); q = el('.kq');
    el('.ky').onclick = yop; el('.chp').onclick = function () { bor(n - 1); }; el('.ong').onclick = function () { bor(n + 1); };
    el('.kz').onclick = function () { zum(!o.classList.contains('kat')); };
    q.onclick = function (e) { if (e.target.tagName === 'IMG') zum(!o.classList.contains('kat'), e); else if (!o.classList.contains('kat')) yop(); };
    o.addEventListener('cancel', function (e) { e.preventDefault(); yop(); });
    o.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft' && !o.classList.contains('kat')) { e.preventDefault(); bor(n - 1); }
      else if (e.key === 'ArrowRight' && !o.classList.contains('kat')) { e.preventDefault(); bor(n + 1); }
      else if (e.key === 'Home') { e.preventDefault(); bor(0); } else if (e.key === 'End') { e.preventDefault(); bor(l.length - 1); }
      e.stopPropagation();
    });
    /* barmoq bilan surish */
    var x0 = null, y0 = 0, m = el('.km');
    m.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 && !o.classList.contains('kat') ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
    m.addEventListener('touchend', function (e) {
      if (x0 === null) return; var c = e.changedTouches[0], dx = c.clientX - x0, dy = c.clientY - y0; x0 = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) bor(n + (dx < 0 ? 1 : -1));
    }, { passive: true });
    W.addEventListener('popstate', function () { if (tarix) { tarix = false; berkit(); } });
  }
  function yozuv() {
    o.setAttribute('aria-label', t(0)); el('.ky').setAttribute('aria-label', t(1)); el('.ky').title = t(1);
    [['.chp', 2], ['.ong', 3]].forEach(function (z) { el(z[0]).setAttribute('aria-label', t(z[1])); el(z[0]).title = t(z[1]); });
  }
  function zum(ha, e) {
    var i = q.querySelector('img'); if (!i) return;
    var r = i.getBoundingClientRect(), fx = e ? (e.clientX - r.left) / r.width : .5, fy = e ? (e.clientY - r.top) / r.height : 0;
    o.classList.toggle('kat', ha);
    i.style.width = ha ? Math.round(Math.max(i.naturalWidth, r.width * 1.8)) + 'px' : '';
    if (ha) { q.scrollLeft = fx * i.offsetWidth - q.clientWidth / 2; q.scrollTop = fy * i.offsetHeight - q.clientHeight / 2; }
    var b = el('.kz'); b.innerHTML = bel(ha ? KICH : KAT); b.setAttribute('aria-label', t(ha ? 5 : 4)); b.title = t(ha ? 5 : 4);
  }
  function oldin(i) { if (l.length > 1) new Image().src = l[(i + l.length) % l.length].src; }
  function bor(i) {
    n = (i + l.length) % l.length; var z = l[n], g = new Image();
    q.textContent = ''; g.alt = z.alt; g.decoding = 'async'; g.draggable = false;
    g.onerror = function () { var p = D.createElement('p'); p.className = 'kx'; p.textContent = t(6); q.textContent = ''; q.appendChild(p); };
    g.src = z.src; q.appendChild(g); zum(false);
    el('.kn').textContent = z.alt; el('.ks').textContent = (n + 1) + ' / ' + l.length;
    [].forEach.call(el('.kl').children, function (b, k) {
      if (k === n) { b.setAttribute('aria-current', 'true'); var L = el('.kl'); L.scrollLeft = b.offsetLeft - (L.clientWidth - b.offsetWidth) / 2; } else b.removeAttribute('aria-current');
    });
    oldin(n + 1); oldin(n - 1);
  }
  function berkit() { if (o.open) o.close(); q.textContent = ''; D.documentElement.style.overflow = eski; if (kel) kel.focus({ preventScroll: true }); }
  function yop() { if (tarix) history.back(); else berkit(); }   /* brauzerning "Orqaga" tugmasi ham faqat ko'rgichni yopadi */
  function och(a) {
    if (!o) qur();
    var quti = a.closest('.shots') || a.parentNode, h = [].slice.call(quti.querySelectorAll(SEL)); if (h.indexOf(a) < 0) h = [a];
    l = h.map(function (x) { var i = x.querySelector('img'); return { src: x.href, kich: i ? i.currentSrc || i.src : x.href, alt: (i && i.alt) || x.textContent.trim() || D.title }; });
    kel = a; o.classList.toggle('bir', l.length < 2); yozuv();
    var L = el('.kl'); L.textContent = '';
    l.forEach(function (z, k) { var b = D.createElement('button'), i = new Image(); b.type = 'button'; b.setAttribute('aria-label', (k + 1) + (t(7) || ' / ' + l.length)); i.alt = ''; i.src = z.kich; b.appendChild(i); b.onclick = function () { bor(k); }; L.appendChild(b); });
    eski = D.documentElement.style.overflow; D.documentElement.style.overflow = 'hidden';
    o.showModal(); try { history.pushState({ ehk: 1 }, ''); tarix = true; } catch (e) { tarix = false; }
    bor(h.indexOf(a)); el('.ky').focus({ preventScroll: true });
  }
  W.EH_KORGICH = och;
})();
