/* eduhakimov.uz — foydalanish vaqti hisobi va "Google bilan kirish" eslatmasi. (c) Hakimov B.M.
   eh-uy.js orqali hamma saytga ulanadi. Odamlar uchun tushuntirish: /maxfiylik/ ; natija: /statistika/ (faqat muallif).

   Nima sanaladi: sahifa ko'rinib turgan VA oxirgi 90 soniyada harakat bo'lgan (yoki video/audio ijro etilayotgan) vaqt.
   Nima yoziladi (Firestore faollik/{kun}_{qurilma}_{a|uid}): kun, tasodifiy qurilma raqami, kirgan bo'lsa uid va ism,
   jami soniya, birinchi/oxirgi vaqt, bo'limlar bo'yicha soniya, oxirgi sahifa manzili (so'rov qismisiz).
   Yozilmaydi: email, IP, qidiruv so'zlari, yozilgan matnlar.

   Kvota: hisob localStorage'da yig'iladi, bulutga ~5 daqiqada bir marta MUTLAQ qiymat yoziladi (o'qish yo'q, qayta yuborish xavfsiz).
   Kirmaganlarga Firebase SDK yuklanmaydi: oddiy fetch. Tarmoq yo'q bo'lsa jim turadi va keyingi safar yuboradi.
   "__" bilan boshlanadigan kalitlarni sso.js bulutga ko'chirmaydi. */
(function () {
  'use strict';
  if (window.__ehKuz) return; window.__ehKuz = 1;
  try { if (window.top !== window.self) return; } catch (e) { return; }
  var FAQAT = !!(document.currentScript && document.currentScript.hasAttribute('data-faqat-hisob'));   // qobiqsiz sahifa (kitob o'qigich): faqat hisob, yozuv va eslatmasiz
  var MAHALLIY = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  if (!MAHALLIY && !/^eduhakimov\.(github\.io|uz)$/.test(location.hostname)) return;
  if (/bot|crawl|spider|slurp|lighthouse|headless/i.test(navigator.userAgent) && !MAHALLIY) return;

  var KEY = '__ehk', OFF = '__ehk:off', QADAM = 5000, HARAKATSIZ = 90000, YOZISH = 300000, YOPISH = 120000, KUTISH = 3600000;
  var FAOL_KUN = 60;            // kun "faol" sanalishi uchun kamida shuncha soniya
  var XABAR = 2;                // xabar matni yangilansa oshiriladi: avvalgisini yopganlar ham yangisini bir marta ko'radi
  var KEYIN = [3, 7, 30];       // "Keyinroq" bosilgach necha kun jim turadi (1-, 2-, 3- va keyingi safar)
  var API = 'https://firestore.googleapis.com/v1/projects/tez-yozish/databases/(default)/documents', KALIT = 'AIzaSyBmRa4x8RlKfgkxCEF96f3ryeZOHPeInRU';
  if (MAHALLIY) { API = ''; try { API = localStorage.getItem('__ehk:sinov') || ''; } catch (e) { } }   // mahalliy sinov jonli bazaga yozmaydi
  var PATH = location.pathname, HISOBSIZ = /^\/(statistika|maxfiylik|ovozla|ovoz-(?:berish|tinglash))(\/|$)/.test(PATH);

  /* ---------- qurilmadagi holat ---------- */
  function ol(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function yangiId() {
    var a = new Uint8Array(12), s = ''; (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach(function (_, i) { a[i] = Math.random() * 256; });
    a.forEach(function (x) { s += ('0' + x.toString(16)).slice(-2); }); return s;
  }
  function oqi() { var o; try { o = JSON.parse(ol(KEY) || 'null'); } catch (e) { } if (!o || typeof o !== 'object' || !/^[0-9a-f]{24}$/.test(o.d)) o = { d: yangiId(), n: 0 }; if (!o.q) o.q = {}; return o; }
  function yoz(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); return true; } catch (e) { return false; } }
  function kun(t) { return new Date(t + 18000000).toISOString().slice(0, 10); }   // Toshkent vaqti (UTC+5)
  function ochiq() { return ol(OFF) !== '1'; }

  /* ---------- kim ---------- */
  var token = null, tokenT = 0;
  function kim(o) {
    var u = window.SSO && window.SSO.user;
    if (u) return { u: u.uid, n: u.name && u.name !== (u.email || '').split('@')[0] ? String(u.name).slice(0, 60) : '' };
    return ol('sso:hint') && o.u ? { u: o.u, n: o.un || '' } : { u: '', n: '' };   // SDK hali yuklanmagan: oxirgi kirgan odam
  }
  function tokenOl() {
    if (!window.SSO || !SSO.user || !SSO.token) { token = null; return Promise.resolve(null); }
    if (token && Date.now() - tokenT < 2400000) return Promise.resolve(token);
    return SSO.token().then(function (t) { token = t; tokenT = Date.now(); return t; }).catch(function () { return null; });
  }

  /* ---------- faol vaqt ---------- */
  var harakat = Date.now(), oxirgi = Date.now(), bolim = (PATH.split('/')[1] || '');
  if (!bolim || /\./.test(bolim)) bolim = 'bosh';
  bolim = bolim.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40) || 'bosh';
  ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'touchmove', 'scroll'].forEach(function (n) {
    window.addEventListener(n, function (e) { if (e.isTrusted) harakat = Date.now(); }, { passive: true, capture: true });
  });
  function ijro() { return [].some.call(document.querySelectorAll('video,audio'), function (m) { return !m.paused && !m.ended && !m.muted && m.readyState > 2; }); }
  function faol(t) { return document.visibilityState === 'visible' && (t - harakat < HARAKATSIZ || ijro()); }

  var sanoq = 0;
  function qadam() {
    var t = Date.now(), dan = oxirgi; oxirgi = t;
    if (++sanoq % 12 === 0) yubor();   // harakat to'xtagan bo'lsa ham qolgan qismi ketadi
    if (HISOBSIZ || !ochiq() || !faol(t)) return;
    var o = oqi();
    var d = Math.min(t - Math.max(dan, o.c || 0), QADAM * 2);   // uxlab qolgan kompyuter va ikki oyna ikki marta sanalmaydi
    if (d <= 0) return;
    var k = kim(o), id = kun(t) + '_' + o.d + '_' + (k.u || 'a'), r = o.q[id] || (o.q[id] = { s: 0, f: t, b: {}, y: 0, w: 0 });
    o.c = t; r.s += d / 1000; r.l = t; r.p = PATH.slice(0, 160); r.u = k.u; if (k.n) r.n = k.n;
    r.b[bolim] = (r.b[bolim] || 0) + d / 1000;
    var bugun = kun(t);
    if (o.dk !== bugun) { o.dk = bugun; o.ds = 0; }
    var old = o.ds; o.ds += d / 1000; if (old < FAOL_KUN && o.ds >= FAOL_KUN) o.n = (o.n || 0) + 1;
    yoz(o);
    if (r.s >= 20 && !r.w) yubor();
  }

  /* ---------- bulutga ---------- */
  function hujjat(id, r) {
    var b = Object.keys(r.b).sort(function (x, y) { return r.b[y] - r.b[x]; }).slice(0, 25).map(function (k) { return k + ':' + Math.round(r.b[k]); }).join(',');
    function S(v) { return { stringValue: v }; } function N(v) { return { integerValue: String(Math.round(v)) }; }
    return { writes: [{ update: { name: API.replace(/^.*?\/v1\//, '') + '/faollik/' + id, fields: { d: S(id.slice(0, 10)), q: S(id.slice(11, 35)), u: S(r.u || ''), n: S(r.u ? r.n || '' : ''), s: N(Math.min(r.s, 86400)), f: N(r.f), l: N(r.l), b: S(b), p: S(r.p) } } }] };
  }
  /* Yuborilmagan yozuvlar jo'natiladi; anonim yozuv token'siz, kirgan odamniki faqat o'z token'i bilan */
  function yubor(yopilish) {
    if (!API || !window.fetch || !ochiq() || navigator.onLine === false) return;
    var t = Date.now(), o = oqi(), u = window.SSO && SSO.user, bugun = kun(t), chek = kun(t - 172800000), ozgar = false;
    if (o.r > t) return;
    function ket(id, r, tk) {
      var s = r.s, h = { 'Content-Type': 'text/plain' }; if (tk) h.Authorization = 'Bearer ' + tk;
      fetch(API + ':commit?key=' + KALIT, { method: 'POST', keepalive: true, credentials: 'omit', headers: h, body: JSON.stringify(hujjat(id, r)) }).then(function (x) {
        var z = oqi();
        if (x.ok) { if (z.q[id]) z.q[id].y = Math.max(z.q[id].y, s); } else z.r = Date.now() + KUTISH;   // rad etildi: bir soat bezovta qilmaymiz
        yoz(z);
      }).catch(function () { /* tarmoq yo'q: keyingi safar */ });
    }
    Object.keys(o.q).forEach(function (id) {
      var r = o.q[id];
      if (id.slice(0, 10) < chek || (id.slice(0, 10) < bugun && r.s - r.y < 1)) { delete o.q[id]; ozgar = true; return; }
      if (r.s < 10 || r.s - r.y < 5 || t - r.w < (id.slice(0, 10) < bugun ? 60000 : yopilish ? YOPISH : YOZISH)) return;
      if (r.u && (!u || u.uid !== r.u)) return;
      if (yopilish && r.u && !token) return;
      r.w = t; ozgar = true;
      if (!r.u) ket(id, r); else if (yopilish) ket(id, r, token); else tokenOl().then(function (tk) { if (tk) ket(id, r, tk); });
    });
    if (ozgar) yoz(o);
  }

  setInterval(qadam, QADAM);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') { yubor(true); } else { oxirgi = Date.now(); } });
  window.addEventListener('pagehide', function () { yubor(true); });
  setTimeout(yubor, 8000);   // oldingi safardan qolganlar

  function ulan() {   // sso.js keyinroq yuklanadi
    if (!window.SSO) return false;
    SSO.onAuth(function (u) {
      var o = oqi(); token = null;
      if (u) { var k = kim(o); o.u = u.uid; o.un = k.n; yop(); } else { delete o.u; delete o.un; }
      yoz(o); if (u) tokenOl();
    });
    return true;
  }
  if (!ulan()) { var uk = 0, ut = setInterval(function () { if (ulan() || ++uk > 60) clearInterval(ut); }, 500); }

  /* ---------- matnlar ---------- */
  var T = {
    uz: { h: 'Google bilan kirib qo\'ying', p: 'Hozir saytda anonim ko\'rinyapsiz. Endi hammadan Google bilan kirishni so\'raymiz:', a: ['natijalaringiz o\'z hisobingizda saqlanadi', 'telefon yoki boshqa kompyuterda davom etasiz', 'faolligingiz ismingiz bilan hisoblanadi, uni faqat sayt muallifi ko\'radi'], g: 'Google bilan kirish', k: 'Keyinroq', x: 'Yopish', m: 'Nima yig\'iladi?', q: 'Foydalanish vaqti hisoblanadi', z: 'Kirib bo\'lmadi. Internetni tekshirib, qayta urinib ko\'ring.' },
    en: { h: 'Please sign in with Google', p: 'You currently appear as anonymous on this site. We now ask everyone to sign in with Google:', a: ['your results are saved to your own account', 'you can continue on a phone or another computer', 'your activity is counted under your name, and only the site author sees it'], g: 'Sign in with Google', k: 'Later', x: 'Close', m: 'What is collected?', q: 'Usage time is counted', z: 'Sign-in failed. Check your internet connection and try again.' },
    ru: { h: 'Войдите через Google', p: 'Сейчас вы на сайте анонимны. Теперь мы просим всех входить через Google:', a: ['результаты сохранятся в вашем аккаунте', 'можно продолжить на телефоне или другом компьютере', 'активность учитывается под вашим именем, её видит только автор сайта'], g: 'Войти через Google', k: 'Позже', x: 'Закрыть', m: 'Что собирается?', q: 'Время использования учитывается', z: 'Войти не удалось. Проверьте интернет и попробуйте ещё раз.' },
    zh: { h: '请使用 Google 登录', p: '您目前以匿名身份浏览本站。现在我们请所有用户使用 Google 登录：', a: ['学习成绩保存在您自己的账号中', '可在手机或其他电脑上继续', '学习活动会以您的姓名统计，仅网站作者可见'], g: '使用 Google 登录', k: '以后再说', x: '关闭', m: '收集哪些信息？', q: '本站统计使用时长', z: '登录失败，请检查网络后重试。' }
  };
  function til() { var l = (document.documentElement.lang || '').slice(0, 2).toLowerCase(); if (!T[l]) l = ol('eduhakimov.lang'); return T[l] ? l : 'uz'; }
  var MAX = 'https://eduhakimov.uz/maxfiylik/'; if (MAHALLIY) MAX = '/maxfiylik/';

  /* ---------- sahifa oxiridagi ochiq yozuv ---------- */
  function izoh() {
    if (document.getElementById('eh-max') || HISOBSIZ) return;
    if (window.ehPastki) { window.ehPastki.qator(function () { var t = T[til()]; return t.q + (til() === 'zh' ? '。' : '. ') + t.m; }, MAX); return; }
    var d = document.getElementById('eh-huquq') || document.getElementById('eh-hisob'), a = document.createElement('a'), s = document.createElement('span');
    if (!d) { d = document.createElement('div'); d.style.cssText = 'text-align:center;font:12px/1.4 system-ui,sans-serif;opacity:.7;padding:10px 12px 70px'; document.body.appendChild(d); }
    s.id = 'eh-max'; s.style.cssText = 'display:block;margin-top:6px'; a.href = MAX; a.style.cssText = 'color:inherit;text-decoration:underline;display:inline-block;padding:8px 4px'; s.appendChild(a); d.appendChild(s);
    function y() { var t = T[til()]; a.textContent = t.q + (til() === 'zh' ? '。' : '. ') + t.m; } y();
    new MutationObserver(y).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  function yuklangach(f, ms) { if (document.readyState === 'complete') setTimeout(f, ms); else window.addEventListener('load', function () { setTimeout(f, ms); }); }
  if (!FAQAT) yuklangach(izoh, 2600);

  /* ---------- eslatma ---------- */
  /* To'liq ekranli o'yin, sahna va test ilovalarida umuman chiqmaydi */
  var JIM = /^\/(statistika|boshqaruv|maxfiylik|testlar|test-master|tez-yozish|afsun-arena|bobur-izidan|naqsh-ustasi|tirik-andijon|kompyuter-ustasi-3d|servis-laboratoriya|hujjat-ustasi|ovoz-berish|ovoz-tinglash|ovozla)(\/|$)/;
  var karta = null;
  function kerak() {
    if (JIM.test(PATH) || (window.SSO && SSO.user) || ol('sso:hint')) return false;
    var o = oqi(); return o.xv !== XABAR || !(o.z > Date.now());   // kirmagan har kimga
  }
  function band() {   // odam yozyapti, tinglayapti yoki oyna ochiq: xalaqit bermaymiz
    var a = document.activeElement;
    return document.visibilityState !== 'visible' || window.TAKLIF || document.fullscreenElement || document.pointerLockElement || ijro() || document.querySelector('dialog[open],[aria-modal="true"]') ||
      (a && (/^(INPUT|TEXTAREA|SELECT|IFRAME)$/.test(a.tagName) || a.isContentEditable));
  }
  function urin(n) { if (!kerak()) return; if (!window.SSO || !SSO.signIn || band()) { if (n < 6) setTimeout(function () { urin(n + 1); }, 20000); return; } korsat(); }
  if (!FAQAT) yuklangach(function () { urin(0); }, 1500);
  function yop(keyin) {
    if (keyin) { var o = oqi(), i = o.xv === XABAR ? o.zn || 0 : 0; o.xv = XABAR; o.z = Date.now() + KEYIN[Math.min(i, KEYIN.length - 1)] * 86400000; o.zn = i + 1; yoz(o); }
    if (karta) { karta.remove(); karta = null; }
  }
  function korsat() {
    if (karta || !document.body) return;
    var R = document.documentElement, h = document.createElement('div'); karta = h; h.id = 'eh-eslat';
    var r = h.attachShadow({ mode: 'open' });
    var G = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.1 5.3-4.5 7l7.1 5.5c4.2-3.9 7.1-9.6 7.1-17z"/><path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.1-5.5c-2 1.4-4.6 2.3-8.8 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
    var OK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    r.innerHTML = '<style>:host{all:initial;position:fixed;right:16px;bottom:16px;z-index:2147482990;width:372px;max-width:calc(100vw - 32px);--bg:linear-gradient(160deg,#1d1d24,#131317 60%);--fg:#f3f1ed;--mut:#b3aea4;--ln:rgba(255,255,255,.13);--a:#ff6a2b;--a2:#ff9a4d;--at:#ff9a63;--bt:#1a0c05}' +
      ':host(.yo){--bg:linear-gradient(160deg,#fff,#faf6f1 60%);--fg:#131313;--mut:#57534d;--ln:rgba(19,19,19,.14);--at:#b93a08}' +
      '*{box-sizing:border-box;margin:0;font-family:Manrope,system-ui,-apple-system,"Segoe UI",Roboto,"PingFang SC","Microsoft YaHei",sans-serif}' +
      '.k{position:relative;padding:20px;border:1px solid var(--ln);border-radius:22px;background:var(--bg);color:var(--fg);box-shadow:0 24px 60px -18px rgba(0,0,0,.55);animation:k .35s ease-out}@keyframes k{from{opacity:0;transform:translateY(14px)}}' +
      'h2{font-size:18px;line-height:1.3;font-weight:800;letter-spacing:-.01em;padding-right:36px;text-wrap:balance}p{margin-top:8px;color:var(--mut);font-size:14.5px;line-height:1.5}ul{list-style:none;padding:0;margin:12px 0 16px;display:grid;gap:8px}li{display:flex;gap:10px;font-size:14.5px;line-height:1.4;font-weight:600}li svg{flex:none;width:18px;height:18px;margin-top:1px;color:var(--at)}' +
      '.t{display:flex;gap:8px;flex-wrap:wrap}button{cursor:pointer;border:0;font-size:14.5px;font-weight:700;line-height:1.2}.g{flex:1 1 190px;min-height:46px;display:flex;align-items:center;justify-content:center;gap:10px;padding:6px 16px 6px 8px;border-radius:999px;background:linear-gradient(135deg,var(--a),var(--a2));color:var(--bt)}.g i{display:grid;place-items:center;width:32px;height:32px;flex:none;border-radius:50%;background:#fff}.g svg{width:17px;height:17px}.g[disabled]{opacity:.6}' +
      '.l{flex:1 0 auto;min-height:46px;padding:6px 16px;border-radius:999px;background:transparent;color:var(--fg);box-shadow:inset 0 0 0 1px var(--ln)}.g:hover{filter:brightness(1.06)}.l:hover{box-shadow:inset 0 0 0 1px var(--a)}' +
      '.x{position:absolute;right:8px;top:8px;width:44px;height:44px;border-radius:50%;background:none;color:var(--mut);display:grid;place-items:center}.x svg{width:18px;height:18px}.x:hover{color:var(--fg)}' +
      '.m{display:inline-block;margin-top:8px;padding:8px 0;color:var(--mut);font-size:13px}.e{color:var(--at)}.e:empty{display:none}:focus-visible{outline:2px solid var(--a);outline-offset:3px}' +
      '@media(max-width:560px){:host{right:12px;left:32px;bottom:12px;width:auto;max-width:none}.k{padding:14px 16px 8px}h2{font-size:17px}ul{gap:5px;margin:8px 0 12px}li{font-size:14px;line-height:1.35}.g{flex:1 1 150px;padding-right:12px;gap:8px}.l{padding:6px 14px}.m{margin-top:2px}}@media(prefers-reduced-motion:reduce){.k{animation:none}}@media print{:host{display:none}}</style>' +
      '<section class="k" role="region" aria-labelledby="h"><button class="x" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h2 id="h"></h2><p class="s"></p><ul></ul><div class="t"><button class="g" type="button"><i>' + G + '</i><span></span></button><button class="l" type="button"></button></div><p class="e" role="alert"></p><a class="m" target="_blank" rel="noopener"></a></section>';
    function $(s) { return r.querySelector(s); }
    function matn() {
      var t = T[til()]; $('h2').textContent = t.h; $('.s').textContent = t.p; $('.g span').textContent = t.g; $('.l').textContent = t.k; $('.x').setAttribute('aria-label', t.x); $('.m').textContent = t.m; $('.m').href = MAX;
      $('ul').innerHTML = t.a.map(function () { return '<li>' + OK + '<span></span></li>'; }).join(''); [].forEach.call(r.querySelectorAll('li span'), function (s, i) { s.textContent = t.a[i]; });
      var yo = !!(window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches), q = R.getAttribute('data-theme');
      if (q === 'light') yo = true; else if (q === 'dark') yo = false;
      else [R, document.body].forEach(function (e) {   // ilovalarning o'z mavzu nomlari bor: haqiqiy fon rangiga qaraymiz
        var c = (getComputedStyle(e).backgroundColor.match(/[\d.]+/g) || []).map(Number);
        if (c.length >= 3 && (c.length < 4 || c[3] > .5)) yo = c[0] * .3 + c[1] * .59 + c[2] * .11 > 140;
      });
      h.classList.toggle('yo', yo);
    }
    matn(); new MutationObserver(matn).observe(R, { attributes: true, attributeFilter: ['lang', 'data-theme'] });
    $('.x').onclick = $('.l').onclick = function () { yop(true); };
    $('.g').onclick = function () {
      var b = this; b.disabled = true; $('.e').textContent = '';
      SSO.signIn().catch(function () { $('.e').textContent = T[til()].z; }).then(function () { b.disabled = false; });
    };
    h.addEventListener('keydown', function (e) { if (e.key === 'Escape') yop(true); });
    document.body.appendChild(h);
    function joy() {   // pastda qotirilgan panel (kurs menyusi, pleyer) bo'lsa, uning ustiga chiqadi
      if (karta !== h) { window.removeEventListener('resize', joy); return; }
      h.style.bottom = '';
      var r = h.getBoundingClientRect(), eng = 0;
      [.1, .3, .5, .7, .9].forEach(function (q) {
        document.elementsFromPoint(r.left + r.width * q, r.bottom - 8).concat(document.elementsFromPoint(r.left + r.width * q, r.bottom - 34)).forEach(function (e) {
          for (; e && e !== document.body && e !== R; e = e.parentElement) {
            if (e === h || !/^(fixed|sticky)$/.test(getComputedStyle(e).position)) continue;
            var b = e.getBoundingClientRect(); if (b.height < 140 && getComputedStyle(e).pointerEvents !== 'none') eng = Math.max(eng, innerHeight - b.top);
          }
        });
      });
      if (eng && eng < innerHeight * .4) h.style.bottom = eng + 10 + 'px';
    }
    /* Lingvix mashqlarida: odam mashqqa qo'l urishi bilan kartochka o'zi ketadi va bir kun qaytmaydi */
    if (/^\/lingvix/.test(PATH)) document.addEventListener('pointerdown', function f(e) {
      if (karta === h && e.composedPath().indexOf(h) >= 0) return;
      document.removeEventListener('pointerdown', f, true); if (karta !== h) return;
      var o = oqi(); if (o.xv !== XABAR) { o.xv = XABAR; o.zn = 0; } o.z = Date.now() + 86400000; yoz(o); yop();
    }, true);
    joy(); setTimeout(joy, 1500); window.addEventListener('resize', joy);
  }

  /* /maxfiylik/ sahifasi uchun */
  window.EH_KUZATUV = {
    get yoqiq() { return ochiq(); },
    qoy: function (v) { try { if (v) localStorage.removeItem(OFF); else { localStorage.setItem(OFF, '1'); var o = oqi(); o.q = {}; yoz(o); } } catch (e) { } }
  };
})();
