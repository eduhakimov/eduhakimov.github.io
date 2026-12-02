/* Sayt bo'ylab qidiruv: pastdagi doimiy qator. (c) Hakimov B.M. Ko'rsatkich: _manba/qidiruv_qurish.py */
(function () {
  "use strict";
  if (window.__qidiruv) { return; } window.__qidiruv = 1;
  var asos = (document.currentScript && document.currentScript.src || "/qidiruv/qidiruv.js").replace(/qidiruv\.js.*$/, "");
  var M = {
    uz: { qator: "Qidirish: darslik, dars, loyiha…", yop: "Yopish", kam: "Kamida 2 ta harf yozing.", yuk: "Yuklanmoqda…", yoq: "Topilmadi.", xato: "Ko‘rsatkich yuklanmadi. Internetni tekshiring.", g: ["Darsliklar", "Darslar", "Ishlar va loyihalar"] },
    en: { qator: "Search: courses, lessons, projects…", yop: "Close", kam: "Type at least 2 letters.", yuk: "Loading…", yoq: "Nothing found.", xato: "Could not load the index.", g: ["Courses", "Lessons", "Projects"] },
    ru: { qator: "Поиск: учебники, уроки, проекты…", yop: "Закрыть", kam: "Введите минимум 2 буквы.", yuk: "Загрузка…", yoq: "Ничего не найдено.", xato: "Не удалось загрузить указатель.", g: ["Учебники", "Уроки", "Проекты"] },
    zh: { qator: "搜索：课程、课时、项目…", yop: "关闭", kam: "请至少输入 2 个字符。", yuk: "加载中…", yoq: "没有结果。", xato: "无法加载索引。", g: ["课程", "课时", "项目"] }
  };
  var data = {}, bar, over;
  function til() {
    var m = location.search.match(/[?&]lang=(uz|en|ru|zh)/i), l = m && m[1];
    if (!l) { try { l = localStorage.getItem("eduhakimov.lang"); } catch (e) { } }
    return M[l] ? l : "uz";
  }
  function norm(s) { return String(s || "").toLowerCase().replace(/[’‘ʻʼ`´]/g, "'"); }
  function qochir(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function chiz() {
    var l = til(), T = M[l], q = norm(over.querySelector("input").value).trim(), out = over.querySelector(".sq-res");
    if (q.length < 2) { out.innerHTML = "<p>" + T.kam + "</p>"; return; }
    if (!data[l]) { out.innerHTML = "<p>" + T.yuk + "</p>"; return; }
    var sozlar = q.split(/\s+/), topildi = [[], [], []];
    data[l].forEach(function (y) {
      var nom = norm(y[1]), hammasi = nom + " " + norm(y[2]);
      if (!sozlar.every(function (w) { return hammasi.indexOf(w) >= 0; })) { return; }
      var ball = nom.indexOf(q) === 0 ? 3 : nom.indexOf(q) >= 0 ? 2 : sozlar.every(function (w) { return nom.indexOf(w) >= 0; }) ? 1 : 0;
      topildi[y[0]].push([ball, y]);
    });
    var h = "";
    topildi.forEach(function (r, g) {
      if (!r.length) { return; }
      r.sort(function (a, b) { return b[0] - a[0]; });
      h += "<h4>" + T.g[g] + " · " + r.length + "</h4>" + r.slice(0, g === 1 ? 40 : 15).map(function (x) {
        var y = x[1], tash = /^https?:/.test(y[3]);
        return "<a href='" + qochir(y[3]) + "'" + (tash ? " target='_blank' rel='noopener'" : "") + "><b>" + qochir(y[1]) + "</b><small>" + qochir(y[2]) + "</small></a>";
      }).join("");
    });
    out.innerHTML = h || "<p>" + T.yoq + "</p>";
  }
  function yukla() {
    var l = til();
    if (data[l]) { return; }
    fetch(asos + l + ".json").then(function (r) { if (!r.ok) { throw 0; } return r.json(); })
      .then(function (d) { data[l] = d; if (over) { chiz(); } })
      .catch(function () { if (over) { over.querySelector(".sq-res").innerHTML = "<p>" + M[l].xato + "</p>"; } });
  }
  function yop() { if (over) { over.remove(); over = null; document.documentElement.style.overflow = ""; bar.focus({ preventScroll: true }); } }
  function och() {
    if (over) { return; }
    var T = M[til()];
    over = document.createElement("div"); over.className = "sq-over";
    over.innerHTML = "<div class='sq-box' role='dialog' aria-modal='true'><div class='sq-top'><input type='search' autocomplete='off' placeholder='" + T.qator + "' aria-label='" + T.qator + "'><button type='button'>" + T.yop + "</button></div><div class='sq-res'></div></div>";
    over.addEventListener("click", function (e) { if (e.target === over) { yop(); } });
    over.querySelector("button").addEventListener("click", yop);
    over.querySelector("input").addEventListener("input", chiz);
    document.body.appendChild(over); document.documentElement.style.overflow = "hidden";
    over.querySelector("input").focus(); chiz(); yukla();
  }
  function yozuvlar() { var T = M[til()]; bar.querySelector("span").textContent = T.qator.split(":")[0].split("：")[0].replace(/…$/, ""); bar.setAttribute("aria-label", T.qator); }
  function qur() {
    var st = document.createElement("style");
    st.textContent =
      ".sq-hbtn{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 14px;margin-right:10px;border-radius:999px;border:1px solid var(--line,rgba(255,255,255,.2));background:var(--surface,rgba(255,255,255,.06));color:inherit;font:600 14px/1 system-ui,sans-serif;cursor:pointer;white-space:nowrap}" +
      ".sq-hbtn:hover,.sq-hbtn:focus-visible{border-color:#ff8a4c}.sq-hbtn svg{width:17px;height:17px;flex:none}.sq-hbtn kbd{border:1px solid rgba(127,127,127,.4);border-radius:6px;padding:1px 7px;font:600 11px monospace;opacity:.7}" +
      "@media (max-width:900px){.sq-hbtn span{display:none}.sq-hbtn{padding:0 11px}.sq-hbtn kbd{display:none}}" +
      ".sq-bar{position:fixed;z-index:900;left:50%;transform:translateX(-50%);bottom:calc(14px + env(safe-area-inset-bottom,0px));width:min(560px,calc(100% - 28px));display:flex;align-items:center;gap:10px;padding:12px 18px;border-radius:999px;border:1px solid rgba(255,138,76,.55);background:#17171c;color:#f2efe9;font:600 15px/1.2 system-ui,sans-serif;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.35);text-align:left}" +
      ".sq-bar svg{width:18px;height:18px;flex:none}.sq-bar span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:.78}.sq-bar kbd{border:1px solid rgba(255,255,255,.25);border-radius:6px;padding:1px 8px;font:600 12px monospace;opacity:.7}" +
      "@media (hover:none){.sq-bar kbd,.sq-hbtn kbd{display:none}}" +
      ".sq-over{position:fixed;inset:0;z-index:100000;background:rgba(6,6,10,.76);display:flex;justify-content:center;align-items:flex-start;padding:6vh 12px 12px}" +
      ".sq-box{width:min(720px,100%);max-height:86vh;overflow:auto;background:#17171c;color:#f2efe9;border:1px solid rgba(255,255,255,.16);border-radius:18px;padding:0 16px 16px;font:15px/1.45 system-ui,sans-serif}" +
      ".sq-top{position:sticky;top:0;display:flex;gap:8px;padding:16px 0 10px;background:#17171c}.sq-top input{flex:1;min-width:0;padding:11px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:#0f0f13;color:inherit;font:inherit}.sq-top button{border-radius:12px;border:1px solid rgba(255,255,255,.2);background:transparent;color:inherit;font:600 14px system-ui,sans-serif;padding:0 14px;cursor:pointer}" +
      ".sq-res h4{margin:16px 4px 6px;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#ff9d66}.sq-res p{opacity:.7;margin:14px 4px}.sq-res a{display:block;padding:9px 10px;border-radius:10px;color:inherit;text-decoration:none}.sq-res a:hover,.sq-res a:focus-visible{background:rgba(255,138,76,.14)}.sq-res b{display:block;font-weight:600}.sq-res small{display:block;opacity:.6;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}";
    document.head.appendChild(st);
    var joy = document.querySelector("header .tr") || document.querySelector("header.top .wrap");
    bar = document.createElement("button"); bar.type = "button";
    bar.innerHTML = "<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' aria-hidden='true'><circle cx='11' cy='11' r='7'/><path d='m21 21-4.3-4.3'/></svg><span></span><kbd>/</kbd>";
    bar.addEventListener("click", och);
    if (joy) {   // sarlavhada, til tugmalaridan oldin: sahifa bilan birga yurmaydi, hech narsani to'smaydi
      bar.className = "sq-hbtn"; joy.insertBefore(bar, joy.firstChild);
    } else {     // sarlavhasi yo'q sahifa: pastdagi qator
      bar.className = "sq-bar"; document.body.appendChild(bar); document.body.style.paddingBottom = "78px";
    }
    yozuvlar();
    new MutationObserver(yozuvlar).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    document.addEventListener("keydown", function (e) {
      var t = e.target || {}, yozyapti = /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName || "") || t.isContentEditable;
      if (e.key === "Escape") { yop(); }
      else if ((e.key === "/" && !yozyapti && !e.ctrlKey && !e.metaKey) || ((e.ctrlKey || e.metaKey) && (e.key || "").toLowerCase() === "k")) { e.preventDefault(); och(); }
    });
  }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", qur); } else { qur(); }
})();
