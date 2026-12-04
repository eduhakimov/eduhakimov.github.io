/* Erta ko'rinish: sahifa chizilishidan oldin oxirgi umumiy ko'rinishni qo'yadi, shunda eski rang chaqnab ko'rinmaydi.
   <head> ichida, defer'siz ulanadi. To'liq ish eh-uy.js da; bu fayl faqat u saqlab qo'ygan uslubni qaytaradi. (c) Hakimov B.M. */
(function () {
  try {
    var L = localStorage, j = JSON.parse(L.getItem("eh.erta:" + (location.pathname.split("/")[1] || "")) || "null");
    if (!j) { return; }
    var tun = window.matchMedia && window.matchMedia("(prefers-color-scheme:dark)").matches;
    var s = [L.getItem("eduhakimov.theme") || "", L.getItem("eduhakimov.rang") || "", L.getItem("eduhakimov.korinish") || "", tun ? 1 : 0].join("|");
    if (j.s !== s) { return; }   // tanlov boshqa saytda o'zgargan: eh-uy.js yangisini qo'yadi
    var r = document.documentElement, k;
    for (k in j.a) { if (j.a[k] != null) { r.setAttribute(k, j.a[k]); } }
    var u = document.createElement("style"); u.id = "eh-erta"; u.textContent = j.c; document.head.appendChild(u);
  } catch (e) {}
})();
