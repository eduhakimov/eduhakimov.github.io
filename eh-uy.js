/* Yagona "Bosh sahifa" tugmasi: barcha saytlar va ilovalarda bir xil ko'rinish va joy. (c) Hakimov B.M.
   Manba: eduhakimov.uz/eh-uy.js. Bitta fayl: o'zgartirsangiz, hamma saytda birdan yangilanadi. */
if (location.protocol === "http:" && /(^|\.)eduhakimov\.uz$/.test(location.hostname)) { location.replace("https:" + location.href.slice(5)); }
(function () {
  "use strict";
  if (window.__ehUy) { return; } window.__ehUy = 1;
  try { if (window.top !== window.self) { return; } } catch (e) { return; }
  /* Umumiy kenglik: hamma saytda mazmun eni 1140px (1180 va ikki yondan 20). Kurslarning o'z CSS idagi o'lchamini bosib o'tadi.
     Alohida ilova uchun selektor kerak bo'lsa, shu ro'yxatga qo'shing. To'liq ekranli sahnalar (bobur-izidan, naqsh-ustasi) kirmaydi. */
  (function () {
    var K = { savodxonlik: ".w,.topbar,.ix,.shell,.lnavs,.foot", "tez-yozish": ".top .in,main,.credit", "grammatika-metro": ".top>.wrap,main>.wrap,footer .wrap", word: ".w,footer.pg",
      "lingvix-vocabulary": "#app", "lingvix-listening": "#app", testlar: ".wrap", qollanmalar: "main:not(.wrap),.w,footer.pg", "bobur-izidan": "", "naqsh-ustasi": "", "kompyuter-ustasi-3d": "", "servis-laboratoriya": "", oyinlar: "" };
    var d = location.pathname.split("/")[1] || "", q = d in K ? K[d] : ".layout,.wrap:not(.wrap .wrap):not(header .wrap),body>.ix,main.ix";
    if (!q) { return; }
    var st = document.createElement("style"); st.id = "eh-kenglik";
    st.textContent = "@media (min-width:1000px){" + q.split(",").map(function (x) { return "html body " + x; }).join(",") + "{max-width:1180px!important;padding-left:20px!important;padding-right:20px!important;box-sizing:border-box!important}" + (d === "lingvix-vocabulary" ? "#app .tnav-item{padding-left:8px;padding-right:8px}" : "") + "}";
    (document.head || document.documentElement).appendChild(st);
  })();
  var H = location.hostname, P = location.pathname.replace(/index\.html$/, "");
  var UY = "https://eduhakimov.uz/";
  var ASOSIY = (H === "eduhakimov.github.io" || H === "eduhakimov.uz") && (P === "/" || P === "");
  /* Kirishlar soni (GoatCounter ochiq hisoblagichi): sahifa oxirida kichik yozuv. Ruxsat berilmagan bo'lsa, ko'rinmaydi. */
  var SON = { uz: ["Sahifa ko'rilishi", "Barcha saytlar"], en: ["Page views", "All sites"], ru: ["Просмотров страницы", "Все сайты"], zh: ["本页浏览", "全站"] };
  function hisob() {
    if (document.getElementById("eh-hisob") || !window.fetch) { return; }
    var API = "https://eduhakimov.goatcounter.com/counter/";
    function ol(y) { return fetch(API + y + ".json").then(function (r) { if (!r.ok && r.status !== 404) { throw 0; } return r.json(); }).then(function (d) { return d.count; }); }
    Promise.all([ol(encodeURIComponent(ASOSIY ? "/" : location.pathname)), ol("TOTAL")]).then(function (v) {
      if (window.ehPastki) { window.ehPastki.qator(function () { var L = SON[til()]; return (v[0] !== "0" ? L[0] + ": " + v[0] + " · " : "") + L[1] + ": " + v[1]; }); return; }
      var L = SON[til()];
      var d = document.createElement("div"); d.id = "eh-hisob";
      d.style.cssText = "text-align:center;font:600 13.5px/1.4 system-ui,sans-serif;opacity:.85;padding:10px 12px 70px";
      d.textContent = (v[0] !== "0" ? L[0] + ": " + v[0] + " · " : "") + L[1] + ": " + v[1];   // hali sanalmagan sahifa 404 va 0 qaytaradi
      document.body.appendChild(d);
    }).catch(function () { });
  }
  if (document.readyState === "complete") { setTimeout(hisob, 1200); } else { window.addEventListener("load", function () { setTimeout(hisob, 1200); }); }
  var M = {
    uz: ["Bosh sahifa", "Muallif sayti: eduhakimov.uz"],
    en: ["Home", "Author's site: eduhakimov.uz"],
    ru: ["На главную", "Сайт автора: eduhakimov.uz"],
    zh: ["首页", "作者网站：eduhakimov.uz"]
  };
  function til() {   // yozuvlar ochiq turgan sahifaning tilida
    var l = (document.documentElement.getAttribute("lang") || "").slice(0, 2).toLowerCase();
    if (!M[l]) { try { l = localStorage.getItem("eduhakimov.lang") || ""; } catch (e) { } }
    return M[l] ? l : "uz";
  }
  // asosiy sahifaning o'zida uy tugmasi kerak emas (M va til() dan keyin tursin: ular hisob() ga ham kerak)
  if (ASOSIY) { return; }
  function qur() {
    if (document.getElementById("eh-uy")) { return; }
    var st = document.createElement("style");
    st.textContent =
      ".eh-mualliflik,.ks-mual a{display:none!important}" +   // eski "© 2026 ... Bosh sahifa" yozuvi o'rniga
      "#eh-uy{position:fixed;left:var(--eh-sol,14px);bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:2147483000;box-sizing:border-box;display:inline-flex;align-items:center;gap:0;height:40px;min-width:40px;padding:0;border-radius:999px;" +
      "border:1px solid rgba(255,255,255,.28);background:rgba(20,22,26,.78);color:#fff;text-decoration:none;font:600 13px/1 system-ui,-apple-system,'Segoe UI',sans-serif;" +
      "box-shadow:0 4px 16px rgba(0,0,0,.28);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);overflow:hidden;transition:bottom .2s,background .2s,border-color .2s;-webkit-tap-highlight-color:transparent}" +
      "#eh-uy svg{width:19px;height:19px;flex:none;margin:0 9.5px}" +
      "#eh-uy span{max-width:0;opacity:0;white-space:nowrap;transition:max-width .25s,opacity .2s,margin .25s}" +
      "#eh-uy:hover,#eh-uy:focus-visible{background:rgba(20,22,26,.94);border-color:#ff8a4c;outline:none}" +
      "#eh-uy:hover span,#eh-uy:focus-visible span{max-width:140px;opacity:1;margin-right:14px}" +
      /* kurslar va Lingvix sarlavhasidagi kichik tugmalar: ko'rinishi o'zgarmaydi, bosiladigan joyi 44x44 px */
      "@media (max-width:1080px),(pointer:coarse){:where(header,.topbar,.top,.ix-top) :where(.icon-btn){position:relative}:is(header,.topbar,.top,.ix-top) .icon-btn::after{content:'';position:absolute;left:50%;top:50%;width:44px;height:44px;transform:translate(-50%,-50%);border-radius:inherit}}" +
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
      a.style.transition = "none";   // aks holda o'lchov tugmaning eski joyini qaytaradi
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
      void a.offsetHeight; a.style.transition = "";
      window.dispatchEvent(new Event("eh-uy-joy"));   // ko'rinish tugmasi ham ergashadi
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

/* Umumiy ko'rinish va til: bitta tanlov hamma saytga ta'sir qiladi. (c) Hakimov B.M.
   Hech narsa tanlanmagan bo'lsa, sahifaga tegilmaydi. Kalitlar: eduhakimov.theme (light|dark), eduhakimov.rang,
   eduhakimov.korinish (JSON: col, rad, fon, rf), eduhakimov.lang (uz|en|ru|zh). */
(function () {
  "use strict";
  if (window.__ehKor) { return; } window.__ehKor = 1;
  try { if (window.top !== window.self) { return; } } catch (e) { return; }
  var OZI = /\/lingvix-(listening|reading)\//.test(location.pathname);   // bu ikkisi tanlovni o'zi qo'llaydi: bu yerdan faqat panel va xabar (eh-korinish)
  var ILOVA = /\/(test-master|lingvix|lingvix-vocabulary)\//.test(location.pathname);   // test ilovalari: mavzu va til o'z sozlamasida saqlanadi
  var YORUG = /^(paper|sky|lavender)$/;
  function sozlama() { try { return ILOVA && typeof settings === "object" ? settings : null; } catch (e) { return null; } }
  var root = document.documentElement, TILLAR = ["uz", "en", "ru", "zh"];
  var K = { mavzu: "eduhakimov.theme", rang: "eduhakimov.rang", kor: "eduhakimov.korinish", til: "eduhakimov.lang", darslik: "eduhakimov:til", oz: "eduhakimov.oz" };
  function ol(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function qoy(k, v) { try { if (v) { localStorage.setItem(k, v); } else { localStorage.removeItem(k); } } catch (e) { } }
  function kor() { try { return JSON.parse(ol(K.kor)) || {}; } catch (e) { return {}; } }
  function korQoy(k, v) { var o = kor(); if (v) { o[k] = v; } else { delete o[k]; } var s = JSON.stringify(o); qoy(K.kor, s === "{}" ? "" : s); }
  function asosiy() { return !!document.querySelector("link[href*='dizayn.css']"); }

  /* ---------- Mavzu, rang, burchak, orqa fon, shrift ---------- */
  // [yorug' a, yorug' b, qorong'i a, qorong'i b]
  var R = { olov: ["#ff5b1f", "#ff8b3d", "#ff6a2b", "#ff9a4d"], kok: ["#2563eb", "#3b82f6", "#3b82f6", "#60a5fa"], yashil: ["#059669", "#10b981", "#10b981", "#34d399"],
    binafsha: ["#7c3aed", "#8b5cf6", "#8b5cf6", "#a78bfa"], qizil: ["#dc2626", "#ef4444", "#ef4444", "#f87171"], oltin: ["#d97706", "#f59e0b", "#f59e0b", "#fbbf24"], pushti: ["#db2777", "#ec4899", "#ec4899", "#f472b6"] };
  var F = { literata: ["Literata", "Literata:opsz,wght@7..72,400;7..72,600"], merri: ["Merriweather", "Merriweather:wght@400;700"], lora: ["Lora", "Lora:wght@400;600"],
    atk: ["Atkinson Hyperlegible", "Atkinson+Hyperlegible:wght@400;700"], lexend: ["Lexend", "Lexend:wght@400;600"], sans: ["Manrope", "Manrope:wght@400;600;700"] };
  function rgb(h) { var n = parseInt(h.slice(1), 16); return (n >> 16) + "," + ((n >> 8) & 255) + "," + (n & 255); }
  function ranglar(sel, a, b) {
    return sel + "," + sel + " body{--accent:" + a + "!important;--accent-2:" + b + "!important;--accent-rgb:" + rgb(a) + "!important;--acc:" + a + "!important;--acc2:" + b +
      "!important;--acct:" + a + "!important;--glow:rgba(" + rgb(a) + ",.2)!important" +
      (ILOVA ? ";--primary:" + a + "!important;--primary-deep:color-mix(in srgb," + a + " 78%,#000)!important;--primary-glow:rgba(" + rgb(a) + ",.3)!important;--teal:" + b +
        "!important;--teal-deep:color-mix(in srgb," + b + " 76%,#000)!important;--header-logo-a:" + a + "!important;--header-logo-b:" + b + "!important" : "") + "}";
  }
  var asl = root.getAttribute("data-theme");               // saytning o'z holati (standartga qaytish uchun)
  function uslubdaMavzu() {
    var re = /\[data-theme=.?(dark|light)/;
    return [].some.call(document.styleSheets, function (sh) {
      if (sh.ownerNode && /^eh-/.test(sh.ownerNode.id || "")) { return false; }
      try { return [].some.call(sh.cssRules, function (r) { return re.test(r.cssText); }); } catch (e) { return false; }
    });
  }
  function mavzuBor() { return OZI || ILOVA || asosiy() || asl === "light" || asl === "dark" || uslubdaMavzu(); }
  // sahifada qaysi sozlamalar ishlaydi: panelda faqat shular ko'rsatiladi
  function imkon() {
    var o = uslub.disabled; if (uslub.sheet) { uslub.disabled = true; }
    var a = getComputedStyle(root), g = getComputedStyle(document.body);
    function bor(n) { return n.some(function (v) { return (g.getPropertyValue(v) || a.getPropertyValue(v)).trim() !== ""; }); }
    var x = OZI ? { mavzu: true, rang: true, rad: true, rf: true, fon: true } : { mavzu: mavzuBor(), rang: bor(["--accent", "--acc", "--primary"]), rad: bor(["--radius", "--r", "--r-lg", "--radius-lg"]), rf: ILOVA || bor(["--f-body", "--fb", "--font"]) || /serif|sans|mono|["']/i.test(g.getPropertyValue("--body")),
      fon: true };
    // sayt ranglari faqat fon va matn rangi juft bo'lsa olinadi, aks holda matn ko'rinmay qolishi mumkin
    x.rangli = [["--card", "--fg"], ["--card", "--ink"], ["--bg-2", "--text"], ["--card-bg", "--text"]].some(function (j) { return bor([j[0]]) && bor([j[1]]); });
    if (uslub.sheet) { uslub.disabled = o; }
    return x;
  }
  var uslub = document.createElement("style"); uslub.id = "eh-korinish";
  /* Bir xil dizayn: darsliklar oilasiga (--bg, --text, --surface) asosiy saytning ranglari, foni va shrifti standart qilib beriladi.
     Eski holat: _arxiv/korinish-2026-12-04/QAYTARISH.md */
  var oila = null, tizim = window.matchMedia ? window.matchMedia("(prefers-color-scheme:dark)") : null;
  function darslik() {
    if (ILOVA || asosiy()) { return false; }
    if (!oila && document.body) {
      var o = uslub.disabled; if (uslub.sheet) { uslub.disabled = true; }
      var g = getComputedStyle(document.body);
      var bor = function (n) { return n.every(function (v) { return g.getPropertyValue(v).trim() !== ""; }); };
      oila = bor(["--bg", "--text", "--surface", "--accent"]) ? "fan" : bor(["--bg", "--bg2", "--ink", "--glass"]) ? "savod" : bor(["--bg", "--fg", "--mut", "--acc", "--line", "--card"]) ? "mund" : null;   // savod: savodxonlik darslari
      if (uslub.sheet) { uslub.disabled = o; }
    }
    return !!oila;
  }
  var A = "var(--acc,var(--accent,var(--primary,#ff5b1f)))", CH = "rgba(127,127,127,.09)";
  function nur(x, y, o, rang, f) { return "radial-gradient(" + o + " at " + x + " " + y + ",color-mix(in srgb," + (rang || A) + " " + f + "%,transparent),transparent 62%)"; }
  function tor(q) { return "linear-gradient(" + CH + " 1px,transparent 1px) 0 0/" + q + " " + q + ",linear-gradient(90deg," + CH + " 1px,transparent 1px) 0 0/" + q + " " + q; }
  var FON = {
    aura: nur("85%", "-10%", "900px 600px", "", 22) + "," + nur("-10%", "40%", "700px 500px", "", 18) + "," + tor("64px"),
    tong: "linear-gradient(180deg,color-mix(in srgb," + A + " 24%,transparent),transparent 58%)," + nur("50%", "108%", "1100px 460px", "", 16),
    shafaq: nur("8%", "6%", "720px 520px", "", 24) + "," + nur("94%", "30%", "640px 540px", "color-mix(in srgb," + A + " 45%,#3b82f6)", 22) + "," + nur("40%", "104%", "820px 520px", "color-mix(in srgb," + A + " 50%,#ec4899)", 20),
    katak: tor("28px") + "," + nur("50%", "-12%", "900px 420px", "", 14),
    nuqta: "radial-gradient(rgba(127,127,127,.3) 1px,transparent 1.4px) 0 0/22px 22px," + nur("88%", "-8%", "760px 480px", "", 14),
    toza: "none"
  };
  function fonCss(s, n) {
    return s + " body{background-image:none!important}" + s + " body::before{content:''!important;display:block!important;position:fixed!important;inset:0!important;width:auto!important;height:auto!important;margin:0!important;border:0!important;border-radius:0!important;transform:none!important;animation:none!important;-webkit-mask:none!important;mask:none!important;z-index:-1!important;pointer-events:none!important;opacity:1!important;filter:none!important;background:" +
      FON[n] + "!important}" + s + " body::after{display:none!important}";
  }
  function birXil(k, r) {
    var s = "html[data-eh-bir]", d = s + "[data-theme=dark]";
    function v(sel, m) { return sel + "," + sel + " body{" + m.split(";").map(function (x) { return x + "!important"; }).join(";") + "}"; }
    var css = v(s, "--bg:#f4f2ee;--bg-2:#ebe8e2;--text:#131313;--text-2:#3d3b37;--muted:#5d5a55;--surface:#ffffff;--surface-2:#faf9f6;--line:rgba(19,19,19,.10);--line-2:rgba(19,19,19,.16)") +
      v(d, "--bg:#0a0a0c;--bg-2:#111114;--text:#f3f1ed;--text-2:#c9c5bd;--muted:#9d998f;--surface:#141418;--surface-2:#18181d;--line:rgba(255,255,255,.08);--line-2:rgba(255,255,255,.14)");
    if (!k.col && !R[r]) { css += v(s, "--accent:#c2410c;--accent-2:#ff5b1f;--accent-rgb:194,65,12") + v(d, "--accent:#ff6a2b;--accent-2:#ff9a4d;--accent-rgb:255,106,43"); }
    if (!k.rad) { css += v(s, "--radius:20px;--radius-sm:14px;--r:20px;--r2:14px"); }
    if (!F[k.rf]) {
      css += v(s, "--f-body:Manrope,system-ui,sans-serif;--fb:Manrope,system-ui,sans-serif;--f-display:Unbounded,Manrope,system-ui,sans-serif");
      if (!document.getElementById("eh-f-bir")) {
        var l = document.createElement("link"); l.id = "eh-f-bir"; l.rel = "stylesheet"; l.href = "https://eduhakimov.uz/fonts/fonts.css"; document.head.appendChild(l);
      }
    }
    if (oila === "savod") {   // boshqa nomdagi o'zgaruvchilar va o'z fon qatlami (.atmo); modul ranglari o'rniga umumiy rang
      css += v(s, "--bg2:#ebe8e2;--ink:#131313;--muted:#5d5a55;--faint:#8a867f;--glass:rgba(255,255,255,.72);--glass2:rgba(255,255,255,.94);--line2:rgba(19,19,19,.18);--acc-ink:#fff") +
        v(d, "--bg2:#111114;--ink:#f3f1ed;--muted:#9d998f;--faint:#6b675f;--glass:rgba(255,255,255,.04);--glass2:rgba(255,255,255,.07);--line2:rgba(255,255,255,.14);--acc-ink:#140a05") +
        s + " .atmo{display:none!important}";
      if (!k.col && !R[r]) { css += v(s, "--acc:#c2410c;--acc2:#9a3412;--glow:rgba(255,91,31,.16)") + v(d, "--acc:#ff6a2b;--acc2:#ff9a4d;--glow:rgba(255,106,43,.26)"); }
      if (!k.rad) { css += v(s, "--r-lg:20px;--r-md:14px;--r-sm:11px"); }
      if (!F[k.rf]) { css += v(s, "--font:Manrope,system-ui,sans-serif;--display:Unbounded,Manrope,system-ui,sans-serif"); }
    }
    if (oila === "mund") {   // kurs mundarijasi sahifasi (--fg, --card, --line): asosiy sayt ranglari va shrifti
      css += v(s, "--fg:#131313;--mut:#5d5a55;--line:rgba(19,19,19,.12);--card:#ffffff") + v(d, "--fg:#f3f1ed;--mut:#9d998f;--line:rgba(255,255,255,.10);--card:#141418");
      if (!k.col && !R[r]) { css += v(s, "--acc:#c2410c") + v(d, "--acc:#ff6a2b"); }
      if (!F[k.rf]) { css += s + " body{font-family:Manrope,system-ui,sans-serif!important}" + s + " h1," + s + " h2," + s + " h3{font-family:Unbounded,Manrope,system-ui,sans-serif!important;letter-spacing:-.01em}"; }
    }
    css += s + " body{background-color:var(--bg)!important;color:var(--" + (oila === "savod" ? "ink" : oila === "mund" ? "fg" : "text") + ")}";
    if (!FON[k.fon]) { css += fonCss(s, "aura"); }
    return css;
  }
  /* Ilovalar (Lingvix, Grammatika Metro): o'z dizayni standart bo'lib qoladi; umumiy kun/tun tanlansa, asosiy sayt palitrasi beriladi. */
  var iOila;
  function ilovaOila() {
    if (iOila === undefined && document.body) {
      var o = uslub.disabled; if (uslub.sheet) { uslub.disabled = true; }
      var g = getComputedStyle(document.body);
      var bor = function (n) { return n.every(function (v) { return g.getPropertyValue(v).trim() !== ""; }); };
      iOila = ILOVA ? "lx" : bor(["--bg", "--card", "--soft", "--ink", "--mut", "--rule"]) ? "metro" : null;
      if (uslub.sheet) { uslub.disabled = o; }
    }
    return iOila || null;
  }
  function ilovaCss(io, t, k, r) {
    var s = "html[data-eh-ilova]", tun = t === "dark", css;
    function v(m) { return s + "," + s + " body{" + m.split(";").map(function (x) { return x + "!important"; }).join(";") + "}"; }
    if (io === "lx") {
      css = v(tun ? "--bg-grad:linear-gradient(#0a0a0c,#0a0a0c);--surface:rgba(255,255,255,.045);--surface-hi:rgba(255,255,255,.09);--border:rgba(255,255,255,.10);--border-hi:rgba(255,255,255,.22);--text:#f3f1ed;--text-dim:#9d998f;--text-dim2:#6b675f;--card-bg:#141418;--card-border:rgba(255,255,255,.12)"
        : "--bg-grad:linear-gradient(#f4f2ee,#f4f2ee);--surface:rgba(19,19,19,.045);--surface-hi:rgba(19,19,19,.09);--border:rgba(19,19,19,.12);--border-hi:rgba(19,19,19,.28);--text:#131313;--text-dim:#5d5a55;--text-dim2:#8a867f;--card-bg:#ffffff;--card-border:rgba(19,19,19,.14)");
      if (!k.col && !R[r]) { css += ranglar(s, R.olov[tun ? 2 : 0], R.olov[tun ? 3 : 1]); }
      if (!F[k.rf]) {
        css += v("--font-body:Manrope,system-ui,sans-serif;--font-display:Manrope,system-ui,sans-serif");
      }
    } else {
      css = v(tun ? "--bg:#0a0a0c;--card:#141418;--soft:#1d1d23;--ink:#f3f1ed;--mut:#9d998f;--rule:rgba(255,255,255,.14)"
        : "--bg:#f4f2ee;--card:#ffffff;--soft:#ebe8e2;--ink:#131313;--mut:#5d5a55;--rule:rgba(19,19,19,.16)");
      if (!k.col && !R[r]) { css += v("--acc:" + (tun ? "#ff6a2b" : "#ff5b1f")); }
      css += v("--onacc:" + (tun ? "#140a05" : "#ffffff"));
      if (!F[k.rf]) { css += v("--body:Manrope,system-ui,sans-serif;--disp:Unbounded,Manrope,system-ui,sans-serif"); }
    }
    if (!F[k.rf] && !document.getElementById("eh-f-bir")) { var l = document.createElement("link"); l.id = "eh-f-bir"; l.rel = "stylesheet"; l.href = "https://eduhakimov.uz/fonts/fonts.css"; document.head.appendChild(l); }
    return css;
  }
  // ilovalarda fon rangi body'ning o'zida qoladi, naqsh uning ustidagi qatlamga chiziladi
  function qatlam(n) {
    return n === "toza" ? "" : "html body::before{content:''!important;display:block!important;position:fixed!important;inset:0!important;z-index:-1!important;pointer-events:none!important;background:" + FON[n] + "!important}";
  }
  var qoygan = null;
  function qolla() {
    var t = ol(K.mavzu), k = kor(), r = ol(K.rang), css = "";
    if (OZI) { window.dispatchEvent(new Event("eh-korinish")); return; }
    var io = darslik() || asosiy() ? null : ilovaOila(), te = (t === "light" || t === "dark") ? t : (tizim && tizim.matches ? "dark" : "light");
    if (ILOVA) {   // ilovaning o'z mavzusi o'zgartirilmaydi: yorug'ligi mos kelmasa, ustidan mosi qo'yiladi
      var o = sozlama(), oz = o ? o.theme : asl;
      var m = YORUG.test(oz) !== (te === "light") ? (te === "dark" ? (/test-master/.test(location.pathname) ? "night" : "ocean") : (/test-master/.test(location.pathname) ? "paper" : "sky")) : oz;
      if (m && root.getAttribute("data-theme") !== m) { root.setAttribute("data-theme", m); }
    } else if (mavzuBor()) {
      var kerak = (t === "light" || t === "dark") ? t : (asosiy() ? null : darslik() || io ? te : asl);
      qoygan = kerak;
      if (root.getAttribute("data-theme") !== kerak) {
        if (kerak) { root.setAttribute("data-theme", kerak); } else { root.removeAttribute("data-theme"); }
        if (oila === "savod") { setTimeout(function () { window.dispatchEvent(new Event("resize")); }, 60); }   // chizmalar yangi rangda qayta chiziladi
      }
    }
    if (darslik()) { root.setAttribute("data-eh-bir", "1"); css += birXil(k, r); }
    var ibir = !!io;
    if (ibir) { root.setAttribute("data-eh-ilova", te); css += ilovaCss(io, te, k, r); } else { root.removeAttribute("data-eh-ilova"); }
    var s = "html[data-eh-rang]", qora = s + "[data-theme=dark]";
    if (k.col && /^#[0-9a-f]{6}$/i.test(k.col)) { css += ranglar(s, k.col, "color-mix(in srgb," + k.col + " 70%,#fff)"); }
    else if (R[r] && !(asosiy() && r !== "olov")) {
      var p = R[r], tn = te === "dark";
      css += ILOVA ? ranglar(s, p[tn ? 2 : 0], p[tn ? 3 : 1]) : ranglar(s, p[0], p[1]) + ranglar(qora, p[2], p[3]);
      if (!ILOVA && asl === null) { css += "@media (prefers-color-scheme:dark){" + ranglar(s + ":not([data-theme=light])", p[2], p[3]) + "}"; }
    }
    if (k.col || R[r]) { root.setAttribute("data-eh-rang", "1"); } else { root.removeAttribute("data-eh-rang"); }
    if (asosiy()) { if (R[r]) { root.setAttribute("data-rang", r); } else { root.removeAttribute("data-rang"); } }
    if (k.rad) {
      var q = k.rad === "yumaloq" ? ["22px", "16px"] : k.rad === "orta" ? ["10px", "8px"] : ["0px", "0px"];
      css += "html,html body{--r-lg:" + q[0] + "!important;--r-md:" + q[1] + "!important;--r-sm:" + q[1] + "!important;--radius:" + q[0] + "!important;--radius-sm:" + q[1] + "!important;--r:" + q[0] + "!important;--r2:" + q[1] + "!important;--radius-lg:" + q[0] + "!important;--radius-md:" + q[1] + "!important}";
    }
    if (ILOVA) { if (FON[k.fon] || ibir) { css += qatlam(FON[k.fon] ? k.fon : "aura"); } }
    else if (FON[k.fon]) { css += fonCss("html", k.fon); }
    else if (ibir) { css += fonCss("html", "aura"); }
    if (F[k.rf]) {
      var f = "'" + F[k.rf][0] + "',Georgia,serif";
      css += "html,html body{--font:" + f + "!important;--f-body:" + f + "!important;--fb:" + f + "!important;--body:" + f + "!important;--font-body:" + f + "!important" + (ILOVA ? ";font-family:" + f + "!important" : "") + "}";
      if (!document.getElementById("eh-f-" + k.rf)) {
        var l = document.createElement("link"); l.id = "eh-f-" + k.rf; l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=" + F[k.rf][1] + "&display=swap"; document.head.appendChild(l);
      }
    }
    if (uslub.textContent !== css) { uslub.textContent = css; }
    if (css && !uslub.parentNode) { document.head.appendChild(uslub); }
    // keyingi ochilish uchun saqlanadi: eh-erta.js uni sahifa chizilishidan oldin qo'yadi (eski rang chaqnamaydi)
    if (ibir) {
      try {
        var at = {}; ["data-theme", "data-eh-ilova", "data-eh-rang"].forEach(function (n) { at[n] = root.getAttribute(n); });
        localStorage.setItem("eh.erta:" + (location.pathname.split("/")[1] || ""), JSON.stringify({ s: [t, r, ol(K.kor), tizim && tizim.matches ? 1 : 0].join("|"), c: css, a: at }));
      } catch (e) {}
    }
    var erta = document.getElementById("eh-erta"); if (erta) { erta.parentNode.removeChild(erta); }
  }
  // saytning o'z kun/tun tugmasi bosilsa: umumiy tanlov bo'lsa, u ham yangilanadi
  var bosildi = 0;   // foydalanuvchi oxirgi marta bosgan payt
  ["click", "keydown"].forEach(function (n) { document.addEventListener(n, function () { bosildi = Date.now(); }, true); });
  new MutationObserver(function () {
    if (OZI) { return; }
    if (ILOVA) { qolla(); return; }
    var v = root.getAttribute("data-theme"), t = ol(K.mavzu);
    if (v === qoygan) { return; }
    var qolda = Date.now() - bosildi < 1000;   // saytning o'z tugmasi: tanlov hamma saytga yoziladi
    if (!t && !qolda) { asl = v; } else if ((v === "light" || v === "dark") && v !== t && (qolda || t)) { qoy(K.mavzu, v); qolla(); belgila(); }
  }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  // asosiy saytning o'z rang tanlagichi bosilsa, "o'z rangim" bekor bo'ladi
  document.addEventListener("click", function (e) { if (e.target.closest && e.target.closest(".rang-p button")) { korQoy("col", ""); setTimeout(function () { qolla(); belgila(); }, 0); } }, true);
  // ilova ichida mavzu tanlansa, umumiy kun/tun tanlovi ham shunga moslanadi
  document.addEventListener("click", function (e) {
    if (!ILOVA || !e.target.closest || !e.target.closest(".swatch-item,.swatch")) { return; }
    setTimeout(function () { var o = sozlama(); if (o && ol(K.mavzu)) { qoy(K.mavzu, YORUG.test(o.theme) ? "light" : "dark"); qolla(); belgila(); } }, 150);
  }, true);
  qolla();
  if (tizim && tizim.addEventListener) { tizim.addEventListener("change", function () { qolla(); }); }
  window.addEventListener("storage", function (e) { if (e.key === K.mavzu || e.key === K.rang || e.key === K.kor || e.key === K.oz || e.key === null) { qolla(); belgila(); } });

  /* ---------- Doimiy kun/tun tugmasi ----------
     Sahifada o'z kun/tun tugmasi ([data-tema]) bo'lmasa, tepada o'ngda alohida tugma chiqadi (menyuga kirmasdan topiladi).
     Sahifa o'z tugmasini .eh-kt sinfi bilan qo'ysa, o'sha ishlatiladi. */
  function qorongi() {
    var c = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g) || [];
    if (c.length >= 3 && (c.length < 4 || +c[3] > 0.5)) { return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) < 128; }
    c = getComputedStyle(root).backgroundColor.match(/[\d.]+/g) || [];
    if (c.length >= 3 && (c.length < 4 || +c[3] > 0.5)) { return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) < 128; }
    var th = root.getAttribute("data-theme");
    if (th === "dark" || th === "light") { return th === "dark"; }
    return th ? !YORUG.test(th) && !/^(light|day)$/.test(th) : !!(tizim && tizim.matches);
  }
  function kunTun() {
    if (document.querySelector("[data-tema]") || document.getElementById("eh-kt")) { return; }
    try { if (!imkon().mavzu) { return; } } catch (e) { return; }
    var b = document.querySelector(".eh-kt"), suzma = !b;
    var MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/></svg>';
    var SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    var st = document.createElement("style");
    st.textContent = ".eh-kt svg{width:1.15em;height:1.15em;vertical-align:-.2em}";
    document.head.appendChild(st);
    if (suzma) {
      st = document.createElement("style");
      st.textContent = "#eh-kt{position:fixed;top:12px;right:14px;z-index:2147482990;width:40px;height:40px;padding:0;display:grid;place-items:center;border-radius:999px;border:1px solid rgba(127,127,127,.45);background:rgba(127,127,127,.2);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:inherit;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.2)}#eh-kt:hover,#eh-kt:focus-visible{border-color:#ff8a4c;outline:none}#eh-kt svg{width:19px;height:19px}@media(max-width:700px){#eh-kt{top:68px;right:10px;width:36px;height:36px}}#eh-kt::after{content:'';position:absolute;left:50%;top:50%;width:44px;height:44px;transform:translate(-50%,-50%);border-radius:50%}";
      document.head.appendChild(st);
      b = document.createElement("button"); b.type = "button"; b.id = "eh-kt"; document.body.appendChild(b);
      /* Tugma sahifaning yopishqoq sarlavhasi bilan tekislanadi: keng ekranda sarlavha o'rtasida, tor ekranda sarlavhadan 8px pastda. */
      var tekisla = function () {
        var hs = document.querySelectorAll("header,.top,.topbar,nav"), h = null, i, r, p;
        for (i = 0; i < hs.length; i++) {
          r = hs[i].getBoundingClientRect(); p = getComputedStyle(hs[i]).position;
          if (r.top <= 2 && r.height > 30 && r.height < 130 && r.width > innerWidth * 0.5 && (p === "sticky" || p === "fixed")) { h = r; break; }
        }
        b.style.top = h ? Math.round(innerWidth <= 700 ? h.bottom + 8 : (h.height - b.offsetHeight) / 2) + "px" : "";
        /* sarlavhadagi biror tugma ustiga tushsa, uning ostiga suriladi */
        var tg = document.querySelectorAll("button,a,.icon-btn,[role=button]"), k, q, t, tegdi;
        for (k = 0; k < 4; k++) {
          p = b.getBoundingClientRect(); tegdi = false;
          for (i = 0; i < tg.length && !tegdi; i++) {
            if (tg[i] === b || (tg[i].id || "").indexOf("eh-") === 0) { continue; }
            q = tg[i].getBoundingClientRect(); t = q.top + scrollY;
            if (!q.width || q.height > 80 || q.width > 240 || t > 200 || getComputedStyle(tg[i]).visibility === "hidden") { continue; }
            if (q.left < p.right + 2 && q.right > p.left - 2 && t < p.bottom + 2 && t + q.height > p.top - 2) { b.style.top = Math.round(t + q.height + 8) + "px"; tegdi = true; }
          }
          if (!tegdi) { break; }
        }
      };
      tekisla(); window.addEventListener("resize", tekisla); window.addEventListener("load", tekisla);
      setTimeout(tekisla, 600); setTimeout(tekisla, 2000);
    }
    function yangila() {
      var t = qorongi(), w = window.I18N && window.I18N.t, s = t ? (w ? w("tema.light", null, "Yorug' rejim") : "Yorug' rejim") : (w ? w("tema.dark", null, "Qorong'i rejim") : "Qorong'i rejim");
      b.innerHTML = t ? SUN : MOON; b.setAttribute("aria-label", s); b.title = s;
    }
    b.addEventListener("click", function (e) {
      e.stopPropagation(); bosildi = Date.now();
      qoy(K.mavzu, qorongi() ? "light" : "dark"); qolla(); belgila();
      setTimeout(yangila, 60); setTimeout(yangila, 400);
    });
    yangila();
    new MutationObserver(function () { setTimeout(yangila, 30); }).observe(root, { attributes: true, attributeFilter: ["data-theme", "data-eh-ilova"] });
    if (tizim && tizim.addEventListener) { tizim.addEventListener("change", function () { setTimeout(yangila, 30); }); }
    window.addEventListener("storage", function () { setTimeout(yangila, 60); });
  }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", kunTun); } else { kunTun(); }

  /* ---------- Til ---------- */
  function sahifaTili() { var l = (root.getAttribute("lang") || "").slice(0, 2).toLowerCase(); return TILLAR.indexOf(l) >= 0 ? l : "uz"; }
  function havola(l) { return document.querySelector(".ks-panel .ks-til:not(.ks-dt) a[hreflang='" + l + "']"); }   // darsliklarning til tugmalari
  function boshqaTil(l) {   // shu sahifaning boshqa tildagi nusxasiga o'tish
    var a = havola(l); if (!a || l === sahifaTili()) { return false; }
    var u = new URL(a.getAttribute("href"), location.href); u.search = location.search; u.hash = location.hash;
    if (u.pathname === location.pathname) { return false; }
    // tarjimasi yo'q sahifada 404 ga olib bormaslik uchun avval borligi tekshiriladi
    fetch(u.href, { method: "HEAD" }).then(function (r) { if (r.ok) { location.replace(u.href); } else { yoz(); } }).catch(function () { });
    return true;
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest(".ks-panel .ks-til a[hreflang]") : null;
    if (a) { qoy(K.til, a.getAttribute("hreflang")); qoy(K.darslik, a.getAttribute("hreflang")); }
  }, true);
  function tilMosla() {
    var l = ol(K.til);
    if (!l && TILLAR.indexOf(ol(K.darslik)) >= 0) { l = ol(K.darslik); qoy(K.til, l); }   // darslikda avval tanlangan til
    if (TILLAR.indexOf(l) < 0) { return; }
    qoy(K.darslik, l);
    boshqaTil(l);
  }
  function ilovaTil(l) {
    if (OZI) { return; }   // ilovaning o'z til almashtirgichi orqali (tarjimasi: uz, ru, en)
    var o = sozlama();
    if (o && /^(uz|ru|en)$/.test(l) && o.lang !== l && typeof setLang === "function") { setLang(l); }
    if (o) { root.setAttribute("lang", o.lang); }
  }
  document.addEventListener("click", function (e) {
    if (!ILOVA || !e.target.closest || !e.target.closest(".lang-btn")) { return; }
    setTimeout(function () { var o = sozlama(); if (o) { qoy(K.til, o.lang); qoy(K.darslik, o.lang); root.setAttribute("lang", o.lang); } }, 150);
  }, true);
  /* ---------- Panel ---------- */
  var L = {
    uz: { nom: "Ko'rinish", mavzu: "Kun va tun", rang: "Tematik rang", oz: "O'z rangim", rad: "Burchaklar", fon: "Orqa fon", rf: "Matn shrifti", std: "Standart", light: "Kunduzgi", dark: "Tungi",
      olov: "Olovrang", kok: "Ko'k", yashil: "Yashil", binafsha: "Binafsha", qizil: "Qizil", oltin: "Oltin", pushti: "Pushti", yumaloq: "Yumaloq", orta: "O'rtacha", tugri: "To'g'ri", toza: "Toza", nuqta: "Nuqta",
      avto: "Avto", aura: "Aura", tong: "Tong", shafaq: "Shafaq", katak: "Katak", qayt: "Standartga qaytarish", izoh: "Tanlov hamma saytlarda amal qiladi.", },
    en: { nom: "Appearance", mavzu: "Day and night", rang: "Theme colour", oz: "Custom colour", rad: "Corners", fon: "Background", rf: "Text font", std: "Default", light: "Light", dark: "Dark",
      olov: "Orange", kok: "Blue", yashil: "Green", binafsha: "Violet", qizil: "Red", oltin: "Gold", pushti: "Pink", yumaloq: "Round", orta: "Medium", tugri: "Square", toza: "Plain", nuqta: "Dots",
      avto: "Auto", aura: "Aura", tong: "Dawn", shafaq: "Aurora", katak: "Grid", qayt: "Reset to default", izoh: "Your choice applies to all sites.", },
    ru: { nom: "Вид", mavzu: "День и ночь", rang: "Тема цвета", oz: "Свой цвет", rad: "Углы", fon: "Фон", rf: "Шрифт текста", std: "Стандарт", light: "Дневная", dark: "Ночная",
      olov: "Оранжевый", kok: "Синий", yashil: "Зелёный", binafsha: "Фиолетовый", qizil: "Красный", oltin: "Золотой", pushti: "Розовый", yumaloq: "Круглые", orta: "Средние", tugri: "Прямые", toza: "Чистый", nuqta: "Точки",
      avto: "Авто", aura: "Аура", tong: "Заря", shafaq: "Сияние", katak: "Сетка", qayt: "Вернуть по умолчанию", izoh: "Выбор действует на всех сайтах.", },
    zh: { nom: "外观", mavzu: "日夜模式", rang: "主题色", oz: "自定义颜色", rad: "圆角", fon: "背景", rf: "正文字体", std: "默认", light: "浅色", dark: "深色",
      olov: "橙色", kok: "蓝色", yashil: "绿色", binafsha: "紫色", qizil: "红色", oltin: "金色", pushti: "粉色", yumaloq: "大圆角", orta: "中等", tugri: "直角", toza: "纯色", nuqta: "点阵",
      avto: "自动", aura: "光晕", tong: "晨光", shafaq: "极光", katak: "网格", qayt: "恢复默认", izoh: "您的选择适用于所有网站。", }
  };
  var tugma, panel;
  function T() { return L[sahifaTili()]; }
  function guruh(nom, kalit, qiymatlar) {
    return "<div class='g'><b>" + nom + "</b><div>" + qiymatlar.map(function (v) {
      return "<button type='button' data-k='" + kalit + "' data-v='" + v[0] + "'" + (v[2] ? " style='--c:" + v[2] + "' class='d' aria-label=\"" + v[1] + "\" title=\"" + v[1] + "\">" : ">" + v[1]) + "</button>";
    }).join("") + "</div></div>";
  }
  function fonlar(t) {
    return "<div class='g'><b>" + t.fon + "</b><div class='f'>" + Object.keys(FON).map(function (f) {
      return "<button type='button' data-k='fon' data-v='" + f + "'><i style='background:" + (f === "toza" ? "transparent" : FON[f].replace(/\d+px \d+px at/g, "90px 60px at").replace(/(64|28)px (64|28)px/g, "14px 14px").replace(/22px 22px/g, "9px 9px")) + "'></i>" + t[f] + "</button>";
    }).join("") + "</div></div>";
  }
  function yoz() {
    if (!panel) { return; }
    var t = T(), x = imkon();
    tugma.hidden = !(x.mavzu || x.rang || x.rad || x.fon || x.rf);
    [panel, tugma, document.getElementById("eh-uy")].forEach(function (e) { if (e) { e.classList.toggle("eh-ss", x.rangli); } });
    tugma.setAttribute("aria-label", t.nom); tugma.title = t.nom;
    panel.setAttribute("aria-label", t.nom);
    panel.innerHTML = "<p>" + t.izoh + "</p>" +
      (x.mavzu ? guruh(t.mavzu, "mavzu", [["", t.avto], ["light", t.light], ["dark", t.dark]]) : "") +
      (x.rang ? guruh(t.rang, "rang", Object.keys(R).filter(function (r) { return r !== "qizil"; }).map(function (r) { return [r, t[r], R[r][0]]; })) +
        "<div class='g'><b>" + t.oz + "</b><div><input type='color' aria-label=\"" + t.oz + "\" value='" + (kor().col || "#ff5b1f") + "'></div></div>" : "") +
      (x.fon ? fonlar(t) : "") +
      (x.rad ? guruh(t.rad, "rad", [["", t.std], ["yumaloq", t.yumaloq], ["orta", t.orta], ["tugri", t.tugri]]) : "") +
      (x.rf ? guruh(t.rf, "rf", [["", t.std]].concat(Object.keys(F).map(function (f) { return [f, F[f][0]]; }))) : "") +
      "<button type='button' class='q' data-k='qayt'>" + t.qayt + "</button>";
    var rangTanla = panel.querySelector("input");
    if (rangTanla) { rangTanla.addEventListener("change", function () { korQoy("col", this.value); qolla(); belgila(); }); }
    belgila();
  }
  function belgila() {
    if (!panel) { return; }
    var k = kor(), bir = OZI || darslik() || asosiy() || root.hasAttribute("data-eh-ilova"), bor = { mavzu: ol(K.mavzu), rang: k.col ? null : (ol(K.rang) || (bir ? "olov" : "")), rad: k.rad || "", fon: k.fon || (bir ? "aura" : ""), rf: k.rf || "" };
    [].forEach.call(panel.querySelectorAll("button[data-v]"), function (b) { b.setAttribute("aria-pressed", bor[b.getAttribute("data-k")] === b.getAttribute("data-v") ? "true" : "false"); });
  }
  function bos(e) {
    e.stopPropagation();
    var b = e.target.closest("button[data-k]"); if (!b) { return; }
    var k = b.getAttribute("data-k"), v = b.getAttribute("data-v") || "";
    if (k === "mavzu") { qoy(K.mavzu, v); }
    else if (k === "rang") { qoy(K.rang, v); korQoy("col", ""); }
    else if (k === "qayt") { [K.mavzu, K.rang, K.kor, K.oz].forEach(function (x) { qoy(x, ""); }); qolla(); yoz(); return; }
    else { korQoy(k, v); }
    qolla(); belgila();
  }
  function qur() {
    var st = document.createElement("style");
    st.textContent =
      "#eh-kor{position:fixed;left:var(--eh-sol,14px);z-index:2147483000;width:40px;height:40px;padding:0;border-radius:999px;border:1px solid rgba(255,255,255,.28);background:rgba(20,22,26,.78);color:#fff;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.28)}" +
      "#eh-kor:hover,#eh-kor:focus-visible{border-color:#ff8a4c;outline:none}#eh-kor svg{width:19px;height:19px;vertical-align:middle}" +
      "#eh-kp{position:fixed;left:var(--eh-sol,14px);z-index:2147483002;width:min(330px,calc(100vw - 28px));overflow:auto;box-sizing:border-box;padding:14px;border-radius:16px;border:1px solid rgba(255,255,255,.18);background:#16181d;color:#f2f3f5;font:13px/1.4 system-ui,-apple-system,'Segoe UI',sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.45);text-align:left}" +
      "#eh-kp[hidden]{display:none}#eh-kp p{margin:0 0 10px;opacity:.7;font-size:12px}#eh-kp .g{margin:0 0 10px}#eh-kp .g b{display:block;margin:0 0 5px;font-size:12px;opacity:.8}#eh-kp .g div{display:flex;flex-wrap:wrap;gap:5px}" +
      "#eh-kp button{font:inherit;color:inherit;cursor:pointer;margin:0;padding:6px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.18);background:transparent}" +
      "#eh-kp button[aria-pressed=true]{border-color:#ff8a4c;background:rgba(255,138,76,.22)}" +
      "#eh-kp button.d{width:28px;height:28px;padding:0;border-radius:999px;background:var(--c);border:2px solid transparent}#eh-kp button.d[aria-pressed=true]{background:var(--c);border-color:#fff}" +
      "#eh-kp input{width:52px;height:30px;padding:0;border:0;background:none;cursor:pointer}#eh-kp .q{width:100%}" +
      "#eh-kp.eh-ss,#eh-kor.eh-ss,html #eh-uy.eh-ss{background:var(--card,var(--bg-2,var(--card-bg,#16181d)));color:var(--fg,var(--ink,var(--text,#f2f3f5)));border-color:var(--line2,var(--line,var(--rule,var(--border,rgba(127,127,127,.4)))))}" +
      "html #eh-uy.eh-ss:hover,html #eh-uy.eh-ss:focus-visible{background:var(--card,var(--bg-2,var(--card-bg,#16181d)))}#eh-kor[hidden]{display:none}" +
      "#eh-kp.eh-ss button{border-color:var(--line2,var(--line,var(--rule,var(--border,rgba(127,127,127,.4)))))}" +
      "#eh-kp button[aria-pressed=true],#eh-kor:hover,html #eh-uy:hover{border-color:var(--acc,var(--accent,var(--primary,#ff8a4c)))}" +
      "#eh-kp button[aria-pressed=true]{background:color-mix(in srgb,var(--acc,var(--accent,var(--primary,#ff8a4c))) 20%,transparent)}" +
      "#eh-kp button.d[aria-pressed=true]{background:var(--c);border-color:currentColor}" +
      "#eh-kp .g div.f{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}#eh-kp .f button{display:flex;flex-direction:column;gap:4px;align-items:stretch;padding:4px;font-size:11.5px;text-align:center}#eh-kp .f i{display:block;height:38px;border-radius:6px;border:1px solid rgba(127,127,127,.25)}" +
      "#eh-kp .g b{text-transform:uppercase;letter-spacing:.06em;font-size:11px}#eh-kp button:focus-visible{outline:2px solid currentColor;outline-offset:2px}" +
      ".ks-panel .ks-til a[aria-current]{background:var(--acc,var(--accent,#1f5fa8))!important;color:var(--acc-ink,#fff)!important}" +
      "@media print{#eh-kor,#eh-kp{display:none!important}}";
    document.head.appendChild(st);
    tugma = document.createElement("button"); tugma.type = "button"; tugma.id = "eh-kor"; tugma.setAttribute("aria-expanded", "false");
    tugma.innerHTML = "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' aria-hidden='true'><path d='M4 7h10M18 7h2M4 17h2M10 17h10'/><circle cx='16' cy='7' r='2'/><circle cx='8' cy='17' r='2'/></svg>";
    panel = document.createElement("div"); panel.id = "eh-kp"; panel.hidden = true; panel.setAttribute("role", "dialog");
    document.body.appendChild(tugma); document.body.appendChild(panel);
    function joy() {   // "Bosh sahifa" tugmasining ustida turadi
      var uy = document.getElementById("eh-uy"), p = 14;
      if (uy) { p = Math.round(innerHeight - uy.getBoundingClientRect().top) + 8; }
      tugma.style.bottom = p + "px"; panel.style.bottom = (p + 48) + "px"; panel.style.maxHeight = "calc(100vh - " + (p + 62) + "px)";
    }
    function yop(o) { panel.hidden = !o; tugma.setAttribute("aria-expanded", o ? "true" : "false"); if (o) { yoz(); joy(); } }
    tugma.addEventListener("click", function (e) { e.stopPropagation(); yop(panel.hidden); });
    panel.addEventListener("click", bos);
    panel.addEventListener("keydown", function (e) { e.stopPropagation(); if (e.key === "Escape") { yop(false); tugma.focus(); } });
    document.addEventListener("click", function () { yop(false); });
    window.addEventListener("resize", joy);
    window.addEventListener("eh-uy-joy", joy);
    [700, 1200, 2400].forEach(function (ms) { setTimeout(joy, ms); });
    document.addEventListener("click", function () { setTimeout(joy, 500); }, true);
    yoz(); joy(); tilMosla();
    new MutationObserver(yoz).observe(root, { attributes: true, attributeFilter: ["lang"] });
    window.addEventListener("load", yoz); setTimeout(yoz, 1500);
    // ilova o'z sozlamalarini keyinroq o'qiydi: shundan so'ng umumiy tanlov qo'llanadi
    if (ILOVA) { [400, 1500].forEach(function (ms) { setTimeout(function () { qolla(); ilovaTil(ol(K.til)); }, ms); }); }
  }
  function boshla() { setTimeout(qur, 0); }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", boshla); } else { boshla(); }
})();

/* To'rt fasl fon animatsiyasi: alohida faylda, hamma saytga shu yerdan ulanadi. */
(function () {
  if (window.__ehFaslYuk) { return; } window.__ehFaslYuk = 1;
  try { if (window.top !== window.self) { return; } } catch (e) { return; }
  var s = document.createElement("script"); s.src = (location.protocol==="file:"?"https://eduhakimov.uz":"")+"/eh-fasl.js"; s.defer = true; document.head.appendChild(s);
})();

/* yagona kirish (Google) va progressni bulutga saqlash: sso.js */
(function () {
  if (window.SSO || window.__ehSsoYuk) { return; } window.__ehSsoYuk = 1;
  try { if (window.top !== window.self) { return; } } catch (e) { return; }
  var s = document.createElement("script"); s.src = (location.protocol==="file:"?"https://eduhakimov.uz":"")+"/sso.js"; s.async = true; document.head.appendChild(s);
})();

/* yagona pastki qism: huquq.js (mavzu.js ham ulaydi, ikki marta chizilmaydi) */
(function () {
  if (window.__ehHuquq) { return; }
  try { if (window.top !== window.self) { return; } } catch (e) { return; }
  var s = document.createElement("script"); s.src = (location.protocol==="file:"?"https://eduhakimov.uz":"")+"/huquq.js"; s.async = true; document.head.appendChild(s);
})();

/* foydalanish vaqti hisobi va kirish eslatmasi: kuzatuv.js (tushuntirish: /maxfiylik/) */
(function () {
  if (window.__ehKuz || window.__ehKuzYuk) { return; } window.__ehKuzYuk = 1;
  try { if (window.top !== window.self) { return; } } catch (e) { return; }
  var s = document.createElement("script"); s.src = (location.protocol==="file:"?"https://eduhakimov.uz":"")+"/kuzatuv.js"; s.async = true; document.head.appendChild(s);
})();

/* matndagi xato haqida xabar (belgilab, Ctrl+Enter): xato-xabari.js */
(function () {
  if (window.__ehXato || window.__ehXatoYuk) { return; } window.__ehXatoYuk = 1;
  try { if (window.top !== window.self) { return; } } catch (e) { return; }
  var s = document.createElement("script"); s.src = (location.protocol==="file:"?"https://eduhakimov.uz":"")+"/xato-xabari.js"; s.async = true; document.head.appendChild(s);
})();


/* Tor ekranda suzuvchi tugmalar (kirish, bosh sahifa, ko'rinish, fasl) chetga yig'iladi: sahifa mazmuni ustiga tushmaydi.
   Faqat chetda kichik tutqich turadi; bosilsa tugmalar chiqadi, boshqa joy bosilsa yana yig'iladi.
   Joylashuv --eh-sol (chap masofa) orqali boshqariladi: uchala fayl ham shu o'zgaruvchidan foydalanadi. */
(function () {
  if (window.__ehYig) { return; } window.__ehYig = 1;
  var Q = window.matchMedia("(max-width:1340px)"), root = document.documentElement, tut = null, ochiq = false;
  var ID = ["eh-uy", "eh-kor", "eh-fasl", "eh-kp", "eh-fp", "eh-sso-ui", "eh-yig"];
  var st = document.createElement("style");
  st.textContent = "html.eh-yig-y #eh-uy,html.eh-yig-y #eh-kor,html.eh-yig-y #eh-fasl,html.eh-yig-y #eh-kp,html.eh-yig-y #eh-fp{visibility:hidden}" +
    "#eh-yig{position:fixed;left:0;z-index:2147483000;width:26px;height:52px;padding:0;display:grid;place-items:center;border:1px solid rgba(255,255,255,.28);border-left:0;border-radius:0 14px 14px 0;background:rgba(20,22,26,.78);color:#fff;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.28)}" +
    "#eh-yig[hidden]{display:none}#eh-yig svg{width:14px;height:14px}#eh-yig:focus-visible{outline:2px solid #ff8a4c;outline-offset:2px}@media print{#eh-yig{display:none!important}}";
  document.head.appendChild(st);
  function joy() {
    if (!tut) { return; }
    var uy = document.getElementById("eh-uy");
    tut.style.bottom = (uy ? getComputedStyle(uy).bottom : "14px");
  }
  function qo() {
    var yop = Q.matches && !ochiq;
    root.style.setProperty("--eh-sol", Q.matches && !ochiq ? "-120px" : "14px");
    root.classList.toggle("eh-yig-y", yop);
    if (tut) { tut.hidden = !Q.matches || ochiq; tut.setAttribute("aria-expanded", ochiq ? "true" : "false"); }
    joy(); window.dispatchEvent(new Event("eh-uy-joy"));
  }
  function qur() {
    tut = document.createElement("button"); tut.type = "button"; tut.id = "eh-yig"; tut.setAttribute("aria-label", "Tugmalar");
    tut.innerHTML = "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M9 5l7 7-7 7'/></svg>";
    tut.addEventListener("click", function (e) { e.stopPropagation(); ochiq = true; qo(); });
    document.body.appendChild(tut);
    document.addEventListener("click", function (e) {
      if (!ochiq) { return; }
      var yol = e.composedPath ? e.composedPath() : [];
      for (var i = 0; i < yol.length; i++) { if (yol[i].id && ID.indexOf(yol[i].id) >= 0) { return; } }
      ochiq = false; setTimeout(qo, 0);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && ochiq && Q.matches) { ochiq = false; qo(); } });
    window.addEventListener("eh-uy-joy", joy);
    if (Q.addEventListener) { Q.addEventListener("change", function () { ochiq = false; qo(); }); }
    qo(); [600, 1500, 3000].forEach(function (ms) { setTimeout(qo, ms); });
  }
  qo();   // darhol: tugmalar yig'ilgan holda paydo bo'ladi (sakramaydi)
  if (document.body) { qur(); } else { document.addEventListener("DOMContentLoaded", qur); }
})();
;(function(){var s=document.createElement('script');s.src=(location.protocol==="file:"?"https://eduhakimov.uz":"")+"/himoya.js";document.head.appendChild(s);})(); /* kontent himoyasi */
/* Internetsiz ochilish: xizmat ishchisi (sw.js) saytning har sahifasidan ro'yxatdan o'tadi, faqat bosh sahifadan emas */
(function () {
  if (!/^eduhakimov\.(github\.io|uz)$/.test(location.hostname) || !("serviceWorker" in navigator)) { return; }
  function yoz() { navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(function () { }); }
  if (document.readyState === "complete") { yoz(); } else { window.addEventListener("load", yoz); }
})();

/* Yangi domen (eduhakimov.uz). Kurslarning o'z hisoblagichi faqat github.io da ishlaydi, shuning uchun yangi manzilda shu yer ulaydi.
   KOCHDI: domen ulangan kuni true qilinadi. O'z sw.js i bor bo'limlar (tez-yozish, lingvix) eski manzilda keshdan ochilsa ham, natijalar shu orqali ko'chadi. */
(function () {
  var KOCHDI = true, H = location.hostname;
  try { if (window.top !== window.self) { return; } } catch (e) { return; }
  function ula(u, f) { var s = document.createElement("script"); s.async = true; s.src = u; if (f) { f(s); } document.head.appendChild(s); }
  if (KOCHDI && H === "eduhakimov.github.io") { ula("https://eduhakimov.github.io/kochish.js"); return; }
  if (H !== "eduhakimov.uz") { return; }
  function gc() { if (!document.querySelector("script[data-goatcounter]")) { ula("https://gc.zgo.at/count.js", function (s) { s.setAttribute("data-goatcounter", "https://eduhakimov.goatcounter.com/count"); }); } }
  if (document.readyState === "complete") { gc(); } else { window.addEventListener("load", gc); }
})();
