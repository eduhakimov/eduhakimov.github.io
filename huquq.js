/* Mualliflik belgisi: har sahifa oxiriga qisqa ogohlantirish, meta-teglar va litsenziya havolasi qo'shadi.
   mavzu.js orqali hamma sahifaga ulanadi. Matnni shu yerda o'zgartirsangiz, butun saytda yangilanadi.
   (c) 2026 Bahtiyorjon Hakimov. Batafsil: /huquq/ */
(function () {
  "use strict";
  if (window.__ehHuquq) { return; } window.__ehHuquq = 1;
  try { if (window.top !== window.self) { return; } } catch (e) { return; }
  var HUQUQ = "https://eduhakimov.github.io/huquq/";
  var T = {
    uz: ["© 2026 Bahtiyorjon Hakimov. Materiallar muallif mulki: tijoriy maqsadda foydalanish va ulardan daromad olish taqiqlanadi. Boshqa joyda ishlatsangiz, muallif va manbani (eduhakimov.github.io) ko'rsatish shart.", "Foydalanish shartlari"],
    en: ["© 2026 Bahtiyorjon Hakimov. These materials belong to the author: commercial use and earning income from them are prohibited. If you use them elsewhere, you must credit the author and the source (eduhakimov.github.io).", "Terms of use"],
    ru: ["© 2026 Bahtiyorjon Hakimov. Материалы принадлежат автору: коммерческое использование и получение дохода от них запрещены. При использовании в других местах обязательно указывайте автора и источник (eduhakimov.github.io).", "Условия использования"],
    zh: ["© 2026 Bahtiyorjon Hakimov。本站资料归作者所有：禁止商业使用及以此牟利。如在其他地方使用，必须注明作者和来源（eduhakimov.github.io）。", "使用条款"]
  };
  /* Har sahifa oxiridagi umumiy yo'llar: qaysi sahifada bo'lsa ham kerakli bo'limga bir bosishda o'tiladi */
  var YOL = [["/", "Bosh sahifa", "Home", "Главная", "首页"], ["/#darsliklar", "Darsliklar", "Courses", "Курсы", "课程"],
    ["/#ingliz", "Ingliz tili", "English", "Английский", "英语"], ["/qollanmalar/", "Qo'llanmalar", "Guides", "Руководства", "指南"],
    ["/haqida/", "Muallif", "Author", "Автор", "作者"], ["/xarita/", "Barcha sahifalar", "All pages", "Все страницы", "全部页面"]];
  function til() {
    var l = (document.documentElement.getAttribute("lang") || "").slice(0, 2).toLowerCase();
    if (!T[l]) { try { l = localStorage.getItem("eduhakimov.lang") || ""; } catch (e) { } }
    return T[l] ? l : "uz";
  }
  function meta(n, c) {
    if (document.querySelector('meta[name="' + n + '"]')) { return; }
    var m = document.createElement("meta"); m.name = n; m.content = c; document.head.appendChild(m);
  }
  function bosh() {
    meta("author", "Hakimov Bahtiyorjon Muzaffar o'g'li");
    meta("copyright", "(c) 2026 Hakimov B.M. Barcha huquqlar himoyalangan. Tijoriy foydalanish taqiqlanadi; muallif va manba ko'rsatilishi shart.");
    meta("rights", "All rights reserved. Non-commercial use only, with attribution to the author and source.");
    if (!document.querySelector('link[rel="license"]')) {
      var l = document.createElement("link"); l.rel = "license"; l.href = HUQUQ; document.head.appendChild(l);
    }
  }
  function qur() {
    if (document.getElementById("eh-huquq") || /^\/huquq(\/|$)/.test(location.pathname)) { return; }
    var d = document.createElement("div"); d.id = "eh-huquq";
    d.setAttribute("role", "contentinfo");
    d.style.cssText = "box-sizing:border-box;max-width:980px;margin:0 auto;text-align:center;font:12px/1.55 system-ui,-apple-system,'Segoe UI',sans-serif;color:inherit;opacity:.72;padding:18px 16px 76px;border-top:1px solid rgba(127,127,127,.25)";
    var p = document.createElement("span"), a = document.createElement("a");
    a.href = HUQUQ; a.style.cssText = "color:inherit;text-decoration:underline;margin-left:6px;white-space:nowrap";
    a.rel = "license";
    var n = document.createElement("nav"); n.id = "eh-yol";
    n.style.cssText = "display:flex;flex-wrap:wrap;justify-content:center;gap:0 6px;margin:0 0 10px";
    var ha = YOL.map(function (y) {
      var e = document.createElement("a"); e.href = "https://eduhakimov.github.io" + y[0];
      e.style.cssText = "color:inherit;text-decoration:none;font-weight:600;font-size:13.5px;padding:10px 9px"; n.appendChild(e); return e;
    });
    d.appendChild(n); d.appendChild(p); d.appendChild(a);
    function yoz() { var t = T[til()]; p.textContent = t[0]; a.textContent = t[1]; var j = { uz: 1, en: 2, ru: 3, zh: 4 }[til()]; ha.forEach(function (e, i) { e.textContent = YOL[i][j]; }); }
    yoz();
    new MutationObserver(yoz).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    var st = document.createElement("style"); st.textContent = "#eh-yol a:hover,#eh-yol a:focus-visible{text-decoration:underline!important;text-underline-offset:4px}@media print{#eh-yol{display:none!important}#eh-huquq{opacity:1;padding-bottom:8px}}"; document.head.appendChild(st);
    document.body.appendChild(d);
  }
  bosh();
  if (document.body) { qur(); } else { document.addEventListener("DOMContentLoaded", qur); }
})();
