/* Hujjat haqidagi sahifalar o'zbekcha. Boshqa til tanlansa, shu hujjatning tarjima qilingan ustaxonasi taklif qilinadi. */
(function () {
  var N = { en: 'Open this document in English', ru: '\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u044d\u0442\u043e\u0442 \u0434\u043e\u043a\u0443\u043c\u0435\u043d\u0442 \u043d\u0430 \u0440\u0443\u0441\u0441\u043a\u043e\u043c', zh: '\u7528\u4e2d\u6587\u6253\u5f00\u6b64\u6587\u4ef6' };
  var p = document.getElementById('til'); if (!p || !window.I18N) return;
  function kor() {
    var l = window.I18N.lang(), a = p.firstElementChild; p.hidden = !N[l]; if (!N[l]) return;
    a.textContent = N[l]; a.lang = l; a.href = '../?lang=' + l + a.href.slice(a.href.indexOf('#'));
  }
  kor(); window.I18N.on(kor);
})();
