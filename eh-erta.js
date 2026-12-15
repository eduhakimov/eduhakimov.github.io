/* Erta ko'rinish: sahifa chizilishidan oldin umumiy ko'rinishni qo'yadi, shunda eski rang chaqnab ko'rinmaydi.
   <head> ichida, defer'siz ulanadi. To'liq ish eh-uy.js da: bu fayl u saqlab qo'ygan uslubni qaytaradi,
   saqlangani bo'lmasa (birinchi ochilish yoki tanlov boshqa saytda o'zgargan) asosiy ranglarni o'zi qo'yadi. (c) Hakimov B.M. */
(function () {
  try {
    var L = localStorage, seg = location.pathname.split("/")[1] || "", r = document.documentElement, k, css = "";
    var mavzu = L.getItem("eduhakimov.theme") || "", rang = L.getItem("eduhakimov.rang") || "", kor = L.getItem("eduhakimov.korinish") || "";
    var tizim = !!(window.matchMedia && window.matchMedia("(prefers-color-scheme:dark)").matches);
    var j = JSON.parse(L.getItem("eh.erta:" + seg) || "null");
    if (j && j.s === [mavzu, rang, kor, tizim ? 1 : 0].join("|")) {
      for (k in j.a) { if (j.a[k] != null) { r.setAttribute(k, j.a[k]); } }
      css = j.c;
    } else {
      var tun = mavzu === "dark" || (mavzu !== "light" && tizim), s = "html[data-eh-ilova],html[data-eh-ilova] body{";
      var col = ""; try { col = (JSON.parse(kor) || {}).col || ""; } catch (e) {}
      // [yorug' a, yorug' b, qorong'i a, qorong'i b]; eh-uy.js dagi R bilan bir xil: u yerda o'zgarsa, shu yerda ham
      var R = { olov: ["#ff5b1f", "#ff8b3d", "#ff6a2b", "#ff9a4d"], kok: ["#2563eb", "#3b82f6", "#3b82f6", "#60a5fa"], yashil: ["#059669", "#10b981", "#10b981", "#34d399"],
        binafsha: ["#7c3aed", "#8b5cf6", "#8b5cf6", "#a78bfa"], qizil: ["#dc2626", "#ef4444", "#ef4444", "#f87171"], oltin: ["#d97706", "#f59e0b", "#f59e0b", "#fbbf24"], pushti: ["#db2777", "#ec4899", "#ec4899", "#f472b6"] };
      var p = R[rang || "olov"], ozi = /^#[0-9a-f]{6}$/i.test(col);
      var a = ozi ? col : p ? p[tun ? 2 : 0] : "", b = ozi ? "color-mix(in srgb," + col + " 70%,#fff)" : p ? p[tun ? 3 : 1] : "";
      function v(m) { return s + m.split(";").map(function (x) { return x + "!important"; }).join(";") + "}"; }
      if (seg === "lingvix" || seg === "lingvix-vocabulary" || seg === "test-master") {
        css = v(tun ? "--bg-grad:linear-gradient(#0a0a0c,#0a0a0c);--surface:rgba(255,255,255,.045);--surface-hi:rgba(255,255,255,.09);--border:rgba(255,255,255,.10);--border-hi:rgba(255,255,255,.22);--text:#f3f1ed;--text-dim:#9d998f;--text-dim2:#6b675f;--card-bg:#141418;--card-border:rgba(255,255,255,.12)"
          : "--bg-grad:linear-gradient(#f4f2ee,#f4f2ee);--surface:rgba(19,19,19,.045);--surface-hi:rgba(19,19,19,.09);--border:rgba(19,19,19,.12);--border-hi:rgba(19,19,19,.28);--text:#131313;--text-dim:#5d5a55;--text-dim2:#8a867f;--card-bg:#ffffff;--card-border:rgba(19,19,19,.14)");
        if (a) { css += v("--primary:" + a + ";--primary-deep:color-mix(in srgb," + a + " 78%,#000);--teal:" + b + ";--teal-deep:color-mix(in srgb," + b + " 76%,#000);--header-logo-a:" + a + ";--header-logo-b:" + b + ";--accent:" + a + ";--acc:" + a); }
      } else if (seg === "grammatika-metro") {
        css = v(tun ? "--bg:#0a0a0c;--card:#141418;--soft:#1d1d23;--ink:#f3f1ed;--mut:#9d998f;--rule:rgba(255,255,255,.14);--onacc:#140a05"
          : "--bg:#f4f2ee;--card:#ffffff;--soft:#ebe8e2;--ink:#131313;--mut:#5d5a55;--rule:rgba(19,19,19,.16);--onacc:#ffffff");
        if (a) { css += v("--acc:" + a); }
        r.setAttribute("data-theme", tun ? "dark" : "light");
      } else { return; }
      r.setAttribute("data-eh-ilova", tun ? "dark" : "light");
    }
    var u = document.createElement("style"); u.id = "eh-erta"; u.textContent = css; document.head.appendChild(u);
  } catch (e) {}
})();
