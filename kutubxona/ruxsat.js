/* Kitob o'qish zali: to'liq versiyaga ruxsat so'rash. So'rov Firestore'ga (sorov/{uid}) yoziladi, muallif /boshqaruv/ da ko'radi. Ruxsatni Firestore qoidasi tekshiradi. (c) Hakimov B.M. */
(function () {
  'use strict';
  var M = {"uz": {"h": "Hamma kitoblar kerakmi?", "p": "Bu yerda hammaga ochiq kitoblar turibdi. To'liq versiyada yana ko'p kitob, lug'at va testlar bor. U muallif ruxsat bergan odamlarga ochiladi: Google hisobingiz bilan so'rov yuboring. Muallifga ismingiz va emailingiz ko'rinadi.", "s": "Ruxsat so'rash", "k1": "So'rovingiz yuborildi", "k2": "Muallif ko'rib chiqadi. Javob shu yerda va Eduhakimov ilovasida ko'rinadi.", "r1": "So'rovingiz tasdiqlanmadi", "r2": "Bu haqda savolingiz bo'lsa, muallifga yozing.", "b1": "Sizga to'liq versiya ochiq", "b2": "Kompyuterga Eduhakimov ilovasini o'rnating va shu Google hisobi bilan kiring: kitoblarni o'sha yerdan yuklab olasiz.", "b3": "Kitoblarni ilovaning profil bo'limidan yuklab oling.", "i": "Ilovani yuklab olish", "x": "Yuborilmadi. Internetni tekshirib, qayta bosing.", "y": "Yuborilmoqda…", "m1": "Ruxsat so'rovlari", "m2": "Tashrif buyuruvchilar shu joyda ruxsat so'raydi. Bu ko'rinish faqat sizga.", "m3": "Javob kutayotgan so'rovlar: ", "m4": "So'rovlarni ochish"}, "en": {"h": "Need all the books?", "p": "The books here are open to everyone. The full version has many more books, dictionaries and tests. It opens for people the author approves: send a request with your Google account. The author sees your name and email.", "s": "Request access", "k1": "Your request was sent", "k2": "The author will review it. The answer appears here and in the Eduhakimov app.", "r1": "Your request was not approved", "r2": "If you have questions, contact the author.", "b1": "You have the full version", "b2": "Install the Eduhakimov app on your computer and sign in with this Google account to download the books.", "b3": "Download the books from the profile section of the app.", "i": "Download the app", "x": "Not sent. Check your internet and try again.", "y": "Sending…"}, "ru": {"h": "Нужны все книги?", "p": "Здесь книги, открытые для всех. В полной версии ещё много книг, словарей и тестов. Она открывается тем, кому разрешил автор: отправьте запрос через аккаунт Google. Автор увидит ваше имя и email.", "s": "Запросить доступ", "k1": "Запрос отправлен", "k2": "Автор рассмотрит его. Ответ появится здесь и в приложении Eduhakimov.", "r1": "Запрос не одобрен", "r2": "Если есть вопросы, напишите автору.", "b1": "Вам открыта полная версия", "b2": "Установите приложение Eduhakimov на компьютер и войдите с этим аккаунтом Google: книги скачиваются там.", "b3": "Скачайте книги в разделе профиля приложения.", "i": "Скачать приложение", "x": "Не отправлено. Проверьте интернет и попробуйте ещё раз.", "y": "Отправляется…"}, "zh": {"h": "需要全部图书？", "p": "此处的图书对所有人开放。完整版包含更多图书、词典和测试，仅向作者批准的用户开放。请用 Google 账号发送申请，作者会看到您的姓名和邮箱。", "s": "申请访问", "k1": "申请已发送", "k2": "作者将进行审核，结果会显示在此处和 Eduhakimov 应用中。", "r1": "申请未获批准", "r2": "如有疑问，请联系作者。", "b1": "您已获得完整版", "b2": "请在电脑上安装 Eduhakimov 应用，并用此 Google 账号登录后下载图书。", "b3": "请在应用的个人资料页下载图书。", "i": "下载应用", "x": "发送失败，请检查网络后重试。", "y": "正在发送…"}};
  var D = document, joy = D.querySelector('.kz-k'), hol = 'yoq', xato = '', band = false, kutyapti = false, kim = null; if (!joy) return;
  function T(k) { var l = (D.documentElement.lang || 'uz').slice(0, 2); return (M[l] || M.uz)[k]; }
  function el(t, c, m) { var e = D.createElement(t); if (c) e.className = c; if (m) e.textContent = m; return e; }
  var q = el('section', 'kz-rx'); q.hidden = true; joy.parentNode.insertBefore(q, joy.nextSibling);
  function chiz() {
    if (hol === 'muallif' && window.SSO && SSO.user) return;
    var h = hol, m = el('div'), p = el('p', '', T(h === 'kut' ? 'k2' : h === 'rad' ? 'r2' : h === 'bor' ? (window.EH_ILOVA ? 'b3' : 'b2') : 'p')), b = null;
    m.appendChild(el('h2', '', T(h === 'kut' ? 'k1' : h === 'rad' ? 'r1' : h === 'bor' ? 'b1' : 'h'))); m.appendChild(p); var s = el('p', 'xt', xato ? T('x') : ''); s.setAttribute('role', 'status'); m.appendChild(s);
    if (h === 'yoq') { b = el('button', 'kz-btn', T(band ? 'y' : 's')); b.type = 'button'; b.disabled = band; b.onclick = bos; }
    else if (h === 'bor' && !window.EH_ILOVA) { b = el('a', 'kz-btn', T('i')); b.href = 'https://github.com/eduhakimov/dasturlar/raw/main/eduhakimov/Eduhakimov-ornatgich.exe'; }
    q.textContent = ''; q.appendChild(m); if (b) q.appendChild(b); q.hidden = false;
  }
  function em() { return SSO.user.email.toLowerCase(); }
  function muallif() {   // muallifga: nechta so'rov kutayotgani va boshqaruvga yo'l
    hol = 'muallif'; q.textContent = ''; var m = el('div'), p = el('p', '', M.uz.m2), b = el('a', 'kz-btn', M.uz.m4); b.href = '/boshqaruv/'; m.appendChild(el('h2', '', M.uz.m1)); m.appendChild(p); var s = el('p', 'xt'); m.appendChild(s); q.appendChild(m); q.appendChild(b); q.hidden = false;
    SSO.baza('/sorov?pageSize=300').then(function (j) { s.textContent = M.uz.m3 + (j.documents || []).filter(function (d) { return d.fields && d.fields.h && d.fields.h.stringValue === 'kut'; }).length; }).catch(function () { });
  }
  function yoq404(e) { if (e && e.kod === 404) return null; throw e; }
  function tekshir() {
    if (!SSO.user) return Promise.resolve();
    if (em() === 'eduhakimov@gmail.com') { muallif(); return Promise.resolve(); }
    var u = SSO.user.uid;
    return SSO.baza('/ruxsat/' + encodeURIComponent(em())).catch(yoq404).then(function (r) { if (r) return 'bor'; return SSO.baza('/sorov/' + u).catch(yoq404).then(function (s) { return !s ? 'yoq' : s.fields.h.stringValue === 'yoq' ? 'rad' : 'kut'; }); }).then(function (h) { if (SSO.user && SSO.user.uid === u) { hol = h; chiz(); } });
  }
  function yubor() {
    if (em() === 'eduhakimov@gmail.com') { muallif(); return; }
    kutyapti = false; band = true; xato = ''; chiz();
    tekshir().then(function () {
      if (hol !== 'yoq') return;
      return SSO.baza('/sorov/' + SSO.user.uid + '?currentDocument.exists=false', { fields: { e: { stringValue: em() }, n: { stringValue: (SSO.user.name || '').slice(0, 60) }, t: { integerValue: String(Date.now()) }, h: { stringValue: 'kut' } } }, 'PATCH').then(function () { hol = 'kut'; });
    }).catch(function () { xato = '1'; }).then(function () { band = false; chiz(); });
  }
  function bos() { if (!window.SSO) return; if (SSO.user) return yubor(); kutyapti = true; xato = ''; SSO.signIn().catch(function () { kutyapti = false; xato = '1'; chiz(); }); }
  function ulan() {
    var n = 0, t = setInterval(function () {
      if (!window.SSO) { if (++n > 80) clearInterval(t); return; } clearInterval(t);
      function qara(u) { var i = u ? u.uid : ''; if (i === kim) return; kim = i; if (!u) { hol = 'yoq'; if (q.parentNode) chiz(); return; } if (kutyapti) yubor(); else tekshir().catch(function () { }); }
      SSO.onAuth(qara); qara(SSO.user);
    }, 250);
    if (!window.SSO && !D.querySelector('script[src*="sso.js"]')) { var s = D.createElement('script'); s.src = '/sso.js'; s.async = true; D.head.appendChild(s); }
  }
  function boshla() { chiz(); ulan(); new MutationObserver(function () { if (q.parentNode) chiz(); }).observe(D.documentElement, { attributes: true, attributeFilter: ['lang'] }); }
  if (window.EH_ILOVA) fetch('/shaxsiy/kitoblar.json').then(function (r) { if (!r.ok) boshla(); else q.remove(); }, boshla); else boshla();   // ilovada to'liq versiya bo'lsa, xabar kerak emas
})();
