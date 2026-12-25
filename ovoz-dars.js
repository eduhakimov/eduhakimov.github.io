/*! Ovozli dars pleyeri. (c) Hakimov Bahtiyorjon Muzaffar o'g'li, 2026.
 * Ishlatish: <div data-ovoz="../audio/m1"></div> -> ../audio/m1.mp3 va ../audio/m1.json
 * data-joylar='{"2":"#mezonlar h2"}': audio bo'limi raqami -> sahifadagi sarlavha; yoniga tinglash tugmasi qo'yiladi.
 * MP3 faqat "Tinglash" bosilganda yuklanadi. JSON ni "Ustoz ovozi/ustoz/saytga.py" yasaydi. */
(function () {
  "use strict";
  if (window.EHOvoz) { window.EHOvoz(); return; }
  var CSS = ".ov,.ov-m,.ov-bt{--ova:var(--accent,var(--a,#8b7cff));--ovb:var(--accent-2,var(--b,#5ee6d0));--ovt:var(--text,var(--ink,#eceef6));--ovm:var(--text-2,var(--mut,#b4b9cc));--ovl:var(--line,rgba(255,255,255,.12))}.ov{position:relative;box-sizing:border-box;margin:22px 0;padding:20px;border:1px solid var(--ovl);border-radius:20px;background:linear-gradient(135deg,color-mix(in srgb,var(--ova) 14%,transparent),color-mix(in srgb,var(--ovb) 7%,transparent) 60%,transparent),var(--surface,var(--card,rgba(255,255,255,.045)));color:var(--ovt)}" +
    ".ov *{box-sizing:border-box}.ov button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}.ov button:focus-visible,.ov input:focus-visible,.ov-m button:focus-visible{outline:2px solid var(--ova);outline-offset:3px}" +
    ".ov-b{display:flex;align-items:center;gap:16px}.ov-p,.ov-m button{flex:none;display:grid;place-items:center;border:0;border-radius:50%;background:linear-gradient(135deg,var(--ova),var(--ovb));color:#080a12!important;padding:0}.ov-p{width:60px;height:60px;transition:transform .18s}.ov-p:hover{transform:scale(1.05)}.ov-p:active{transform:scale(.96)}.ov-p svg,.ov-m svg{width:26px;height:26px;fill:currentColor;display:block}" +
    ".ov .ov-2,.ov-m .ov-2{display:none}.ov.on .ov-1,.ov-m.on .ov-1{display:none}.ov.on .ov-2,.ov-m.on .ov-2{display:block}.ov-n{min-width:0;display:grid;gap:3px}.ov-n b{font-size:18px;line-height:1.3}.ov-n span{font-size:14px;line-height:1.4;color:var(--ovm)}" +
    ".ov-s{position:relative;margin-top:14px}.ov-s input{-webkit-appearance:none;appearance:none;display:block;width:100%;height:32px;margin:0;background:none;cursor:pointer;position:relative;z-index:1}" +
    ".ov-s input::-webkit-slider-runnable-track{height:6px;border-radius:6px;background:linear-gradient(90deg,var(--ova),var(--ovb)) 0/var(--f,0%) 100% no-repeat,var(--ovl)}.ov-s input::-moz-range-track{height:6px;border-radius:6px;background:linear-gradient(90deg,var(--ova),var(--ovb)) 0/var(--f,0%) 100% no-repeat,var(--ovl)}" +
    ".ov-s input::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;margin-top:-6px;border-radius:50%;background:var(--ovt);border:0}.ov-s input::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:var(--ovt);border:0}" +
    ".ov-f{display:flex;flex-wrap:wrap;align-items:center;gap:8px}.ov-v{font-variant-numeric:tabular-nums;font-size:14px;color:var(--ovm);margin-right:auto}.ov-f button{min-height:44px;min-width:52px;padding:0 14px;border:1px solid var(--ovl);border-radius:999px;background:transparent;font-size:14px;font-weight:600;font-variant-numeric:tabular-nums}.ov-f button:hover,.ov-f button[aria-expanded=true]{border-color:var(--ova);background:color-mix(in srgb,var(--ova) 14%,transparent)}" +
    ".ov-g{margin:14px 0 0;min-height:4.8em;font-size:17px;line-height:1.6;color:var(--ovm)}.ov-g span{cursor:pointer;border-radius:5px;transition:color .15s}.ov-g span.b{color:var(--ovt)}.ov-g span.h{color:var(--ovt);background:color-mix(in srgb,var(--ova) 32%,transparent);box-shadow:0 0 0 2px color-mix(in srgb,var(--ova) 32%,transparent)}" +
    ".ov ol.ov-r{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:2px;max-height:320px;overflow:auto;scrollbar-width:thin;scrollbar-color:var(--ovl) transparent}.ov ol.ov-r li{margin:0;padding:0}.ov ol.ov-r li:before{content:none}.ov-r button{display:flex;gap:14px;width:100%;min-height:44px;align-items:center;text-align:left;padding:8px 12px;border:0;border-radius:12px;background:transparent;font-size:15px;line-height:1.4}.ov-r button:hover{background:color-mix(in srgb,var(--ova) 10%,transparent)}.ov-r button[aria-current=true]{background:color-mix(in srgb,var(--ova) 20%,transparent);font-weight:600}.ov-r i{font-style:normal;flex:none;width:44px;color:var(--ovm);font-variant-numeric:tabular-nums;font-size:13px}" +
    ".ov-g span.x,.ov-e span.x{text-decoration:underline wavy var(--ova) 2px;text-underline-offset:5px}.ov-e{margin:14px 0 0;padding:14px 16px;border:1px solid var(--ovl);border-radius:16px;font-size:17px;line-height:1.9}.ov-e p{margin:0 0 8px}.ov-e .ov-et{font-size:15px;line-height:1.5;color:var(--ovm)}.ov-e button.w{all:unset;cursor:pointer;display:inline!important;min-height:0!important;padding:3px 2px!important;border-radius:6px}.ov-e button.w:hover{background:color-mix(in srgb,var(--ova) 26%,transparent)}.ov-e button.w:focus-visible{outline:2px solid var(--ova);outline-offset:1px}.ov-e button.w.x{text-decoration:underline wavy var(--ova) 2px;text-underline-offset:5px}.ov-e .ov-ep{min-height:44px;padding:0 14px;border:1px solid var(--ovl);border-radius:999px;background:transparent;font-size:14px;font-weight:600}" +
    ".ov-i{margin:12px 0 0;font-size:13px;line-height:1.5;color:var(--ovm)}.ov-x{margin:12px 0 0;font-size:14px;color:var(--ovt)}.ov [hidden],.ov-m[hidden]{display:none!important}" +
    ".ov-m{position:fixed;z-index:60;left:50%;bottom:calc(16px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);display:flex;align-items:center;gap:10px;padding:6px 16px 6px 6px;border-radius:999px;border:1px solid var(--ovl);background:var(--bg-2,var(--bg,#11141f));color:var(--ovt);box-shadow:0 10px 30px rgba(0,0,0,.35);font-size:14px;font-variant-numeric:tabular-nums}.ov-m button{width:44px;height:44px;cursor:pointer}.ov-m svg{width:20px;height:20px}.ov-m a{color:inherit;text-decoration:none;min-height:44px;display:flex;align-items:center}" +
    ".ov-bt{display:inline-flex;align-items:center;gap:9px;min-height:44px;margin:10px 0 12px;padding:5px 16px 5px 6px;border:1px solid var(--ovl);border-radius:999px;background:color-mix(in srgb,var(--ova) 9%,transparent);color:var(--ovt);font:600 14px/1.2 inherit;font-family:inherit;font-variant-numeric:tabular-nums;cursor:pointer;-webkit-tap-highlight-color:transparent}.ov-bt:hover,.ov-bt.on{border-color:var(--ova)}.ov-bt.on{background:color-mix(in srgb,var(--ova) 22%,transparent)}.ov-bt:focus-visible{outline:2px solid var(--ova);outline-offset:3px}.ov-bt i{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,var(--ova),var(--ovb));color:#080a12}.ov-bt svg{width:16px;height:16px;fill:currentColor;display:block}.ov-bt .ov-2,.ov-bt.on .ov-1{display:none}.ov-bt.on .ov-2{display:block}summary .ov-bt{margin:8px 0 0}.ov-m .ov-nm{display:block;max-width:min(46vw,260px);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}@media print{.ov-bt{display:none!important}}" +
    "@media(max-width:520px){.ov{padding:16px}.ov-n b{font-size:16px}.ov-f button{min-width:48px;padding:0 11px}.ov-v{flex-basis:100%}.ov-g{font-size:16px;min-height:6.4em}}@media(prefers-reduced-motion:reduce){.ov *{transition:none!important}}@media print{.ov,.ov-m{display:none!important}}";
  var IK = "<svg class='ov-1' viewBox='0 0 24 24' aria-hidden='true'><path d='M8 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8A.8.8 0 0 0 8 5.2z'/></svg><svg class='ov-2' viewBox='0 0 24 24' aria-hidden='true'><rect x='6' y='5' width='4.4' height='14' rx='1.4'/><rect x='13.6' y='5' width='4.4' height='14' rx='1.4'/></svg>";
  var TEZ = [1, 1.25, 1.5, 0.85];
  function vaqt(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + ("0" + s % 60).slice(-2); }
  function ol(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function saqla(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  function el(t, c, m) { var e = document.createElement(t); if (c) { e.className = c; } if (m != null) { e.textContent = m; } return e; }

  function yasa(joy) {
    var asos = joy.getAttribute("data-ovoz"), KAL = "eh-ovoz:" + new URL(asos, location.href).pathname, D = null, hozir = -1, tezI = 0, surish = false, oxirgi = 0;
    joy.className = "ov"; joy.setAttribute("role", "region"); joy.setAttribute("aria-label", "Ovozli dars");
    joy.innerHTML = "<div class='ov-b'><button type='button' class='ov-p' aria-label='Tinglash'>" + IK + "</button><div class='ov-n'><b></b><span></span></div></div>" +
      "<div class='ov-s'><input type='range' min='0' max='1000' value='0' step='1' aria-label='Dars vaqti'></div>" +
      "<div class='ov-f'><span class='ov-v'>0:00</span><button type='button' data-s='-15' aria-label='15 soniya orqaga'>−15</button><button type='button' data-s='15' aria-label='15 soniya oldinga'>+15</button><button type='button' class='ov-z'></button><button type='button' class='ov-l' aria-expanded='false'>Bo‘limlar</button><button type='button' class='ov-k' hidden></button><button type='button' class='ov-xb' aria-expanded='false' hidden>Xato aytildimi?</button></div>" +
      "<p class='ov-x' role='alert' hidden></p><p class='ov-g' hidden></p><div class='ov-e' role='group' aria-label='Xato aytilgan so‘zni belgilash' hidden></div><ol class='ov-r' hidden></ol><p class='ov-i'>Ovoz muallifning o‘z ovozidan sun’iy intellekt yordamida yaratilgan.</p>";
    function q(s) { return joy.querySelector(s); }
    var a = new Audio(), P = q(".ov-p"), R = q("input"), V = q(".ov-v"), Z = q(".ov-z"), L = q(".ov-l"), G = q(".ov-g"), O = q(".ov-r"), X = q(".ov-x"), K = q(".ov-k"), XB = q(".ov-xb"), E = q(".ov-e"), XJ = [], xSon = 3, xOxir = 0, J = null, TB = {}, bolim = -1, qolSurdi = 0;
    try { J = JSON.parse(joy.getAttribute("data-joylar")); } catch (e) { J = null; }
    var ketma = ol("eh-ovoz-ketma") !== "0";
    q(".ov-n b").textContent = joy.getAttribute("data-nom") || "Darsni ustoz ovozida tinglang";
    a.preload = "none"; a.src = asos + ".mp3";
    var M = el("div", "ov-m"); M.hidden = true; M.innerHTML = "<button type='button' aria-label='Pauza'>" + IK + "</button><a href='#'></a>";
    document.body.appendChild(M);
    var MA = M.querySelector("a"), MT = el("span"), MN = el("span", "ov-nm"); MA.appendChild(MT); if (J) { MT.style.marginRight = "10px"; MA.appendChild(MN); }
    function davom() { return isFinite(a.duration) && a.duration ? a.duration : (D ? D.davom : 0); }

    function gapQoy(i) {
      hozir = i; G.textContent = "";
      if (i < 0) { return; }
      D.gap[i][1].split(" ").forEach(function (s, j) {
        var w = el("span", "", s); w.setAttribute("data-t", D.gap[i][2][j]); w.x = XJ.indexOf(i + ":" + j) >= 0 ? " x" : ""; G.appendChild(w); G.appendChild(document.createTextNode(" "));
      });
      G.hidden = false;
    }
    function yangila() {
      var t = a.currentTime, d = davom(), f = d ? t / d : 0;
      if (!surish) { R.value = Math.round(f * 1000); }
      R.style.setProperty("--f", (R.value / 10) + "%"); R.setAttribute("aria-valuetext", vaqt(t) + " / " + vaqt(d));
      V.textContent = vaqt(t) + " / " + vaqt(d); MT.textContent = vaqt(t) + " / " + vaqt(d);
      if (!D) { return; }
      var i = -1, g = D.gap, k; for (k = 0; k < g.length && g[k][0] <= t + 0.05; k++) { i = k; }
      if (i !== hozir && (t > 0 || !a.paused)) { gapQoy(i); }
      var w = G.children, c = -1; for (k = 0; k < w.length; k++) { if (+w[k].getAttribute("data-t") / 100 <= t + 0.03) { c = k; } }
      for (k = 0; k < w.length; k++) { w[k].className = (k < c ? "b" : k === c ? "h" : "") + (w[k].x || ""); }
      var b = 0; for (k = 0; k < D.bob.length; k++) { if (D.bob[k][0] <= t + 0.05) { b = k; } }
      if (b !== bolim) { bolimQoy(b, t); }
      for (k = 0; k < O.children.length; k++) { O.children[k].firstChild.setAttribute("aria-current", k === b ? "true" : "false"); }
      if (Math.abs(t - oxirgi) > 4) { oxirgi = t; saqla(KAL, t.toFixed(1)); }
    }
    // ===== Xato aytilgan so'zni belgilash: oxirgi gaplar chiqadi, so'z bosiladi, xabar xato-xabari.js orqali muallifga boradi =====
    function xatoChiz() {
      E.textContent = ""; var bosh = Math.max(0, xOxir - xSon + 1), i;
      E.appendChild(el("p", "ov-et", "Noto‘g‘ri aytilgan so‘zni bosing."));
      for (i = bosh; i <= xOxir; i++) { E.appendChild(xatoGap(i)); }
      if (bosh > 0) { var o = el("button", "ov-ep", "Oldinroqdagi gaplar"); o.type = "button"; o.addEventListener("click", function () { xSon += 4; xatoChiz(); }); E.appendChild(o); }
    }
    function xatoGap(i) {
      var p = el("p"), g = D.gap[i], s = g[1].split(" ");
      s.forEach(function (z, j) {
        var b = el("button", "w" + (XJ.indexOf(i + ":" + j) >= 0 ? " x" : ""), z), m = z.replace(/^[«"“(]+|[.,!?;:»"”)…]+$/g, "") || z; b.type = "button";
        b.addEventListener("click", function () {
          if (!window.EHXato) { X.textContent = "Xabar oynasi hali yuklanmadi. Bir necha soniyadan keyin qayta bosing."; X.hidden = false; return; }
          X.hidden = true;
          var a1 = s.slice(0, j).join(" "), z1 = s.slice(j + 1).join(" ");
          window.EHXato({ m: m, a: a1 ? a1.slice(-200) + " " : "", z: z.slice(z.indexOf(m) + m.length) + (z1 ? " " + z1.slice(0, 200) : ""), v: vaqt(g[2][j] / 100), ok: function () {
            XJ.push(i + ":" + j); saqla(KAL + ":x", JSON.stringify(XJ.slice(-300))); b.className = "w x"; if (hozir === i) { gapQoy(i); G.hidden = !E.hidden; yangila(); }
          } });
        });
        p.appendChild(b); p.appendChild(document.createTextNode(" "));
      });
      return p;
    }
    function xatoYop() { E.hidden = true; XB.setAttribute("aria-expanded", "false"); XB.textContent = "Xato aytildimi?"; G.hidden = hozir < 0; }
    // ===== Sahifa bo'limlari yonidagi tugmalar =====
    function bolimQoy(b, t) {
      var ozi = !a.paused && bolim >= 0 && b === bolim + 1 && t - D.bob[b][0] < 1.5; // o'zi keyingisiga o'tdi
      bolim = b; MN.textContent = D.bob[b][1]; belgila();
      if (!J || !ozi || !J[b]) { return; }
      var n = document.querySelector(J[b]); if (!n) { return; }
      var d = n.closest("details"); if (d) { d.open = true; }
      if (Date.now() - qolSurdi > 6000) { korsat(d || n); } // o'quvchi hozir o'zi varaqlayotgan bo'lsa, joyidan qo'zg'atmaymiz
    }
    function korsat(n) {
      var bl = n.closest("section[id]");
      if (bl && !bl.offsetParent && getComputedStyle(bl).display === "none") { location.hash = bl.id; return; } // bittadan bo'lim ko'rsatadigan sahifa
      var r = n.getBoundingClientRect(); if (r.top < 140 || r.top > innerHeight * 0.55) { scrollTo({ top: r.top + scrollY - 150, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); } }
    function belgila() {
      Object.keys(TB).forEach(function (b) { var on = !a.paused && +b === bolim; TB[b].classList.toggle("on", on); TB[b].setAttribute("aria-pressed", String(on)); });
    }
    function tugmalar() {
      Object.keys(J).forEach(function (b) {
        if (!D.bob[b] || (TB[b] && TB[b].isConnected)) { return; }
        var n = document.querySelector(J[b]); if (!n) { return; }
        var t = el("button", "ov-bt"), oxir = D.bob[+b + 1] ? D.bob[+b + 1][0] : D.davom; t.type = "button";
        t.innerHTML = "<i>" + IK + "</i>"; t.appendChild(el("span", "", "")); t.davom = " · " + vaqt(oxir - D.bob[b][0]);
        t.setAttribute("aria-label", "Tinglash: " + D.bob[b][1]);
        t.addEventListener("click", function (e) {
          e.preventDefault(); e.stopPropagation();
          if (+b === bolim && a.currentTime > 0) { almash(); return; }
          P.dispatchEvent(new Event("eh-boshlandi")); var d = n.closest("details"); if (d) { d.open = true; }
          bolim = -1; ot(D.bob[b][0]); ijro();
        });
        var ich = n.tagName === "DETAILS" ? n.querySelector("summary .who") : n;
        (ich || n).insertAdjacentElement("afterend", t); TB[b] = t;
      });
      var l = { en: "Listen (Uzbek)", ru: "Слушать (узб.)", zh: "收听（乌兹别克语）" }[document.documentElement.lang.slice(0, 2)] || "Tinglash";
      Object.keys(TB).forEach(function (b) { var x = TB[b].lastChild; if (x.textContent !== l + TB[b].davom) { x.textContent = l + TB[b].davom; } });
      belgila();
    }
    function ketmaQoy() { K.textContent = ketma ? "Ketma-ket: ha" : "Ketma-ket: yo‘q"; K.setAttribute("aria-pressed", String(ketma)); K.title = ketma ? "Bo‘lim tugasa, keyingisi o‘zi boshlanadi" : "Har bo‘lim oxirida to‘xtaydi"; }
    function tik() {
      // "ketma-ket" o'chiq bo'lsa, bo'lim oxirida to'xtaydi va keyingisining boshida turadi
      var k = J && D && !ketma && !a.paused && bolim >= 0 && D.bob[bolim + 1];
      if (k && a.currentTime >= k[0] - 0.12 && a.currentTime < k[0] + 1.5) { a.pause(); ot(k[0]); return; }
      yangila();
    }
    function sur() { tik(); if (!a.paused) { requestAnimationFrame(sur); } }
    function ot(t) { var d = davom(); t = Math.max(0, Math.min(d ? d - 0.3 : t, t)); if (a.readyState) { a.currentTime = t; yangila(); } else { a.addEventListener("loadedmetadata", function () { a.currentTime = t; yangila(); }, { once: true }); if (a.paused) { a.preload = "metadata"; a.load(); } } }
    function ijro() { X.hidden = true; a.playbackRate = TEZ[tezI]; var p = a.play(); if (p) { p.catch(function (e) { if (e.name !== "AbortError") { xato(); } }); } }
    function xato() { X.textContent = "Audio yuklanmadi. Internetni tekshirib, qayta bosing."; X.hidden = false; }
    function almash() { if (a.paused) { if (a.error) { a.load(); } ijro(); } else { a.pause(); } }
    function tezlik() { Z.textContent = String(TEZ[tezI]).replace(".", ",") + "×"; Z.setAttribute("aria-label", "Tezlik: " + Z.textContent); a.playbackRate = TEZ[tezI]; }
    function mini() {
      M.hidden = a.paused || korinadi;
      if (M.hidden) { return; }
      // pastda turgan panel (kurs paneli, qidiruv satri) ustiga tushmasin: egallagan joyidan yuqoriga chiqadi
      var past = 16, w = M.offsetWidth / 2, h = M.offsetHeight, n, x, e, r;
      M.style.pointerEvents = "none";
      for (n = 0; n < 4; n++) {
        r = null;
        [-w, 0, w].forEach(function (dx) {
          [6, h / 2, h - 2].forEach(function (dy) {
            e = document.elementFromPoint(innerWidth / 2 + dx, innerHeight - past - dy);
            for (x = e; x && x !== document.body && x !== document.documentElement; x = x.parentElement) {
              if (getComputedStyle(x).position === "fixed") { var q = x.getBoundingClientRect(); if (q.height < innerHeight / 3 && (r === null || q.top < r)) { r = q.top; } break; }
            }
          });
        });
        if (r === null) { break; }
        past = Math.round(innerHeight - r + 10);
      }
      M.style.pointerEvents = ""; M.style.bottom = past + "px";
    }

    tezI = Math.max(0, TEZ.indexOf(parseFloat(ol("eh-ovoz-tez")))); tezlik();
    var korinadi = true;
    P.addEventListener("click", almash); M.querySelector("button").addEventListener("click", almash);
    MA.setAttribute("aria-label", "Pleyerga qaytish");
    MA.addEventListener("click", function (e) { e.preventDefault(); joy.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); });
    [].forEach.call(joy.querySelectorAll("[data-s]"), function (b) { b.addEventListener("click", function () { ot(a.currentTime + parseFloat(b.getAttribute("data-s"))); }); });
    Z.addEventListener("click", function () { tezI = (tezI + 1) % TEZ.length; saqla("eh-ovoz-tez", TEZ[tezI]); tezlik(); });
    L.addEventListener("click", function () { O.hidden = !O.hidden; L.setAttribute("aria-expanded", String(!O.hidden)); });
    XB.addEventListener("click", function () {
      if (!E.hidden) { xatoYop(); return; }
      a.pause(); xSon = 3; xOxir = Math.max(0, hozir); xatoChiz(); E.hidden = false; XB.setAttribute("aria-expanded", "true"); XB.textContent = "Belgilashni yopish"; G.hidden = true;
      E.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
    });
    R.addEventListener("input", function () { surish = true; R.style.setProperty("--f", (R.value / 10) + "%"); V.textContent = vaqt(R.value / 1000 * davom()) + " / " + vaqt(davom()); });
    R.addEventListener("change", function () { surish = false; ot(R.value / 1000 * davom()); });
    G.addEventListener("click", function (e) { var t = e.target.getAttribute("data-t"); if (t) { ot(t / 100); } });
    a.addEventListener("play", function () {
      xatoYop();
      [].forEach.call(document.querySelectorAll("audio,video"), function (m) { m.pause(); });
      joy.classList.add("on"); M.classList.add("on"); P.setAttribute("aria-label", "Pauza"); mini(); belgila(); sur();
      if ("mediaSession" in navigator && window.MediaMetadata) {
        navigator.mediaSession.metadata = new MediaMetadata({ title: D ? D.nom : document.title, artist: "Hakimov Bahtiyorjon", album: "Eduhakimov" });
        [["play", ijro], ["pause", function () { a.pause(); }], ["seekbackward", function () { ot(a.currentTime - 15); }], ["seekforward", function () { ot(a.currentTime + 15); }]].forEach(function (x) { try { navigator.mediaSession.setActionHandler(x[0], x[1]); } catch (e) { } });
      }
    });
    a.addEventListener("pause", function () { joy.classList.remove("on"); M.classList.remove("on"); P.setAttribute("aria-label", "Tinglash"); saqla(KAL, a.currentTime.toFixed(1)); mini(); belgila(); });
    a.addEventListener("ended", function () { saqla(KAL, "0"); oxirgi = 0; a.currentTime = 0; yangila(); });
    a.addEventListener("error", xato);
    a.addEventListener("timeupdate", tik); // ekran o'chiq yoki oyna yashirin bo'lsa ham bo'limlar almashadi
    setInterval(function () { if (!M.hidden) { mini(); } }, 1000);
    // sahifadagi boshqa audio boshlansa, bu to'xtaydi
    document.addEventListener("play", function (e) { if (e.target !== a) { a.pause(); } }, true);
    if (window.IntersectionObserver) { new IntersectionObserver(function (r) { korinadi = r[r.length - 1].isIntersecting; mini(); }).observe(joy); }

    fetch(asos + ".json").then(function (r) { if (!r.ok) { throw 0; } return r.json(); }).then(function (d) {
      D = d; XB.hidden = false; try { XJ = JSON.parse(ol(KAL + ":x")) || []; } catch (e) { XJ = []; }
      var izoh = "Muallif: Hakimov B.M. · " + Math.round(d.davom / 60) + " daqiqa · o‘zbekcha", N = q(".ov-n span"); N.textContent = izoh;
      d.bob.forEach(function (b) { var li = el("li"), t = el("button"); t.type = "button"; t.appendChild(el("i", "", vaqt(b[0]))); t.appendChild(el("span", "", b[1])); t.addEventListener("click", function () { ot(b[0]); ijro(); }); li.appendChild(t); O.appendChild(li); });
      if (J) {
        tugmalar(); K.hidden = false; ketmaQoy();
        K.addEventListener("click", function () { ketma = !ketma; saqla("eh-ovoz-ketma", ketma ? "1" : "0"); ketmaQoy(); });
        ["wheel", "touchmove", "keydown"].forEach(function (h) { addEventListener(h, function () { qolSurdi = Date.now(); }, { passive: true }); });
        setInterval(tugmalar, 1500); // til almashsa, sahifa kartalarni qayta chizadi
      }
      var s = parseFloat(ol(KAL)); yangila();
      if (s > 10 && s < d.davom - 10) { N.textContent = izoh + " · " + vaqt(s) + " dan davom etadi"; var dv = function () { P.removeEventListener("click", dv); P.removeEventListener("eh-boshlandi", dv2); N.textContent = izoh; if (a.currentTime < 1) { ot(s); } }, dv2 = function () { P.removeEventListener("click", dv); N.textContent = izoh; }; P.addEventListener("click", dv); P.addEventListener("eh-boshlandi", dv2); }
    }).catch(function () { L.hidden = true; });
  }
  window.EHOvoz = function () { [].forEach.call(document.querySelectorAll("[data-ovoz]:not(.ov)"), yasa); };
  function boshla() { var s = el("style"); s.textContent = CSS; document.head.appendChild(s); window.EHOvoz(); }
  if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", boshla); } else { boshla(); }
})();
