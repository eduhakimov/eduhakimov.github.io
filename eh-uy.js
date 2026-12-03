/* Yagona "Bosh sahifa" tugmasi: barcha saytlar va ilovalarda bir xil ko'rinish va joy. (c) Hakimov B.M.
   Manba: eduhakimov.github.io/eh-uy.js. Bitta fayl: o'zgartirsangiz, hamma saytda birdan yangilanadi. */
(function () {
  "use strict";
  if (window.__ehUy) { return; } window.__ehUy = 1;
  try { if (window.top !== window.self) { return; } } catch (e) { return; }
  var H = location.hostname, P = location.pathname.replace(/index\.html$/, "");
  var UY = "https://eduhakimov.github.io/";
  var ASOSIY = H === "eduhakimov.github.io" && (P === "/" || P === "");
  /* Kirishlar soni (GoatCounter ochiq hisoblagichi): sahifa oxirida kichik yozuv. Ruxsat berilmagan bo'lsa, ko'rinmaydi. */
  function hisob() {
    if (document.getElementById("eh-hisob") || !window.fetch) { return; }
    var API = "https://eduhakimov.goatcounter.com/counter/";
    function ol(y) { return fetch(API + y + ".json").then(function (r) { if (!r.ok) { throw 0; } return r.json(); }).then(function (d) { return d.count; }); }
    Promise.all([ol(encodeURIComponent(ASOSIY ? "/" : location.pathname)), ol("TOTAL")]).then(function (v) {
      var L = { uz: ["Sahifa ko'rilishi", "Barcha saytlar"], en: ["Page views", "All sites"], ru: ["Просмотров страницы", "Все сайты"], zh: ["本页浏览", "全站"] }[til()];
      var d = document.createElement("div"); d.id = "eh-hisob";
      d.style.cssText = "text-align:center;font:12px/1.4 system-ui,sans-serif;opacity:.6;padding:10px 12px 70px";
      d.textContent = L[0] + ": " + v[0] + " · " + L[1] + ": " + v[1];
      document.body.appendChild(d);
    }).catch(function () { });
  }
  if (document.readyState === "complete") { setTimeout(hisob, 1200); } else { window.addEventListener("load", function () { setTimeout(hisob, 1200); }); }
  // asosiy sahifaning o'zida uy tugmasi kerak emas
  if (ASOSIY) { return; }
  var M = {
    uz: ["Bosh sahifa", "Muallif sayti: eduhakimov.github.io"],
    en: ["Home", "Author's site: eduhakimov.github.io"],
    ru: ["На главную", "Сайт автора: eduhakimov.github.io"],
    zh: ["首页", "作者网站：eduhakimov.github.io"]
  };
  function til() {
    var l = "";
    try { l = localStorage.getItem("eduhakimov.lang") || ""; } catch (e) { }
    if (!M[l]) { l = (document.documentElement.getAttribute("lang") || "").slice(0, 2).toLowerCase(); }
    return M[l] ? l : "uz";
  }
  function qur() {
    if (document.getElementById("eh-uy")) { return; }
    var st = document.createElement("style");
    st.textContent =
      ".eh-mualliflik{display:none!important}" +   // eski "© 2026 ... Bosh sahifa" yozuvi o'rniga
      "#eh-uy{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:2147483000;display:inline-flex;align-items:center;gap:0;height:40px;min-width:40px;padding:0;border-radius:999px;" +
      "border:1px solid rgba(255,255,255,.28);background:rgba(20,22,26,.78);color:#fff;text-decoration:none;font:600 13px/1 system-ui,-apple-system,'Segoe UI',sans-serif;" +
      "box-shadow:0 4px 16px rgba(0,0,0,.28);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);overflow:hidden;transition:bottom .2s,background .2s,border-color .2s;-webkit-tap-highlight-color:transparent}" +
      "#eh-uy svg{width:19px;height:19px;flex:none;margin:0 10.5px}" +
      "#eh-uy span{max-width:0;opacity:0;white-space:nowrap;transition:max-width .25s,opacity .2s,margin .25s}" +
      "#eh-uy:hover,#eh-uy:focus-visible{background:rgba(20,22,26,.94);border-color:#ff8a4c;outline:none}" +
      "#eh-uy:hover span,#eh-uy:focus-visible span{max-width:140px;opacity:1;margin-right:14px}" +
      "@media print{#eh-uy{display:none!important}}";
    document.head.appendChild(st);
    var a = document.createElement("a");
    a.id = "eh-uy"; a.href = UY; a.rel = "author";
    a.innerHTML = "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M3 11.5 12 4l9 7.5'/><path d='M5.5 10v9.5h13V10'/><path d='M10 19.5v-5h4v5'/></svg><span></span>";
    function yoz() { var t = M[til()]; a.querySelector("span").textContent = t[0]; a.setAttribute("aria-label", t[0]); a.title = "© 2026 Hakimov B.M. · " + t[1]; }
    yoz();
    new MutationObserver(yoz).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    document.body.appendChild(a);
    // pastki chap burchakda boshqa qotirilgan element (pastki menyu, pleyer) bo'lsa, ustiga chiqib turadi
    function joy() {
      a.style.bottom = "";
      var ko = 0;
      for (var k = 0; k < 5; k++) {   // har safar bitta to'siqdan yuqoriga ko'tariladi, bo'sh joy topilguncha
        var r = a.getBoundingClientRect(), x = r.left + r.width / 2, ys = [r.top + 4, r.top + r.height / 2, r.bottom - 4], top = 0;
        for (var j = 0; j < ys.length; j++) {
          var els = document.elementsFromPoint ? document.elementsFromPoint(x, ys[j]) : [];
          for (var i = 0; i < els.length; i++) {
            var e = els[i];
            if (e === a || a.contains(e) || e === document.body || e === document.documentElement) { continue; }
            var c = getComputedStyle(e);
            if (c.position === "fixed" || c.position === "sticky") {
              var b = e.getBoundingClientRect();
              if (b.bottom >= r.top && b.height < innerHeight * 0.5) { top = Math.max(top, innerHeight - b.top); }
            }
          }
        }
        if (!top) { break; }
        ko = top + 10; a.style.bottom = ko + "px";
      }
    }
    var t0; function kech() { clearTimeout(t0); t0 = setTimeout(joy, 250); }
    window.addEventListener("resize", kech); window.addEventListener("load", kech);
    setTimeout(joy, 600); setTimeout(joy, 2000);
    document.addEventListener("click", kech, true);
  }
  if (document.body) { qur(); } else { document.addEventListener("DOMContentLoaded", qur); }
})();

/* Qidiruvdan kelganda (?top=so'z) o'sha joyni topib, ajratib ko'rsatadi. (c) Hakimov B.M. */
(function () {
  if (window.__ehTop) { return; } window.__ehTop = 1;
  var q = new URLSearchParams(location.search).get("top"); if (!q) { return; }
  function norm(t) { return String(t).toLowerCase().replace(/[’‘ʻʼ`´]/g, "'"); }
  var ws = norm(q).split(/\s+/).filter(Boolean), urinish = 0;
  function qidir(w) {
    var it = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = it.nextNode())) {
      var p = n.parentElement; if (!p || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(p.tagName) || !p.getClientRects().length) { continue; }
      var k = norm(n.nodeValue).indexOf(w); if (k >= 0) { return [n, k]; }
    }
  }
  function yur() {
    var r = qidir(ws.join(" ")) || qidir(ws[0]);
    if (!r) { if (++urinish < 15) { setTimeout(yur, 400); } return; }
    var g = document.createRange(); g.setStart(r[0], r[1]); g.setEnd(r[0], Math.min(r[0].nodeValue.length, r[1] + (qidir(ws.join(" ")) ? ws.join(" ").length : ws[0].length)));
    var m = document.createElement("mark"); m.style.cssText = "background:#ffd166;color:#111;border-radius:3px;box-shadow:0 0 0 4px rgba(255,209,102,.45)";
    g.surroundContents(m); m.scrollIntoView({ block: "center" });
    setTimeout(function () { m.scrollIntoView({ block: "center" }); }, 700);
  }
  if (document.readyState === "complete") { setTimeout(yur, 300); } else { window.addEventListener("load", function () { setTimeout(yur, 300); }); }
})();
