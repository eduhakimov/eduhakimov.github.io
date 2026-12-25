/* eduhakimov.github.io — matndagi xato haqida muallifga xabar berish. (c) Hakimov B.M.
   eh-uy.js orqali hamma saytga ulanadi. Kompyuterda: matnni belgilab, Ctrl+Enter. Telefonda: belgilangach chiqadigan tugma.
   Sahifa oxirida qisqa eslatma ham turadi (bosilsa, oyna belgilanmagan holda ochiladi).
   Yoziladi (Firestore xatolar/{id}): sahifa manzili va nomi, belgilangan matn, uning atrofi, izoh, til, vaqt. Ism, email va qurilma raqami yozilmaydi.
   O'qiydi: faqat muallif, /boshqaruv/xatolar/. Qoida nusxasi: Saytlar/xato-xabari-qoidasi.txt. Baza qabul qilmasa, xabar pochta orqali taklif qilinadi. */
(function () {
  'use strict';
  if (window.__ehXato) return; window.__ehXato = 1;
  try { if (window.top !== window.self) return; } catch (e) { return; }
  var D = document, R = D.documentElement, PATH = location.pathname;
  if (/^\/(boshqaruv|statistika)(\/|$)/.test(PATH)) return;
  var MAHALLIY = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  var DOCS = 'projects/tez-yozish/databases/(default)/documents', API = 'https://firestore.googleapis.com/v1/' + DOCS, KALIT = 'AIzaSyBmRa4x8RlKfgkxCEF96f3ryeZOHPeInRU';
  if (MAHALLIY) { API = ''; try { API = localStorage.getItem('__ehk:sinov') || ''; } catch (e) { } }   // mahalliy sinov jonli bazaga yozmaydi
  var MUALLIF = 'eduhakimov@gmail.com', KEY = '__ehx', KUNIGA = 20, ENG = 300;
  /* To'liq ekranli sahna va o'yinlar: eslatma va tugma chiqmaydi. Test sahifalari: tugma chiqmaydi, u belgilash asbobiga xalaqit beradi */
  var SAHNA = /^\/(afsun-arena|bobur-izidan|naqsh-ustasi|tirik-andijon|kompyuter-ustasi-3d|servis-laboratoriya|tez-yozish)(\/|$)/;
  var TEST = /^\/(testlar|test-master|lingvix-listening|lingvix-reading)(\/|$)/;

  var T = {
    uz: { oh: "Bu so'zda qanday xato bor?", oa: "Xato aytilgan", oy: "Xato yozilgan", oi: "To'g'ri yozilishi (ixtiyoriy)", op: "Muallifga shu so'z, gap va sahifa manzili boradi. Ismingiz yuborilmaydi.", b: 'Matnda xato yoki tushunarsiz joy bormi?', k: 'Uni belgilab, Ctrl+Enter bosing', m: "Uni belgilang va chiqqan tugmani bosing", y: 'yoki shu yerga yozing', t: 'Xato haqida xabar', h: 'Xato haqida xabar berish', s: 'Belgilangan joy', i: "Qanday bo'lishi kerak? (ixtiyoriy)", i2: 'Xato qayerda va nimada?', g: 'Yuborish', w: 'Yuborilmoqda…', c: 'Bekor qilish', x: 'Yopish', p: 'Muallifga shu matn, izohingiz va sahifa manzili boradi. Ismingiz yuborilmaydi.', ok: 'Rahmat! Xabaringiz muallifga yetib bordi.', bosh: "Xatoni bir-ikki so'z bilan yozing.", net: "Yuborilmadi. Internetni tekshirib, qayta urinib ko'ring.", em: "Xabar to'g'ridan to'g'ri bormadi. Uni pochta orqali yuborsangiz bo'ladi, matni tayyor.", gm: 'Gmail orqali', po: 'Pochta ilovasida', kop: "Bugun ko'p xabar yubordingiz, rahmat. Ertaga davom ettirsangiz bo'ladi.", mav: 'Saytdagi xato', ya: 'ta yangi xato xabari', oc: "Ko'rish" },
    en: { oh: "What is wrong with this word?", oa: "Mispronounced", oy: "Misspelled", oi: "Correct spelling (optional)", op: "The author receives this word, the sentence and the page address. Your name is not sent.", b: 'Spotted a mistake or an unclear translation?', k: 'Select it and press Ctrl+Enter', m: 'Select it and tap the button that appears', y: 'or write here', t: 'Report a mistake', h: 'Report a mistake', s: 'Selected text', i: 'How should it read? (optional)', i2: 'Where is the mistake, and what is wrong?', g: 'Send', w: 'Sending…', c: 'Cancel', x: 'Close', p: 'The author receives this text, your comment and the page address. Your name is not sent.', ok: 'Thank you! Your report has reached the author.', bosh: 'Please describe the mistake in a word or two.', net: 'Not sent. Check your internet connection and try again.', em: 'The report could not be sent directly. You can send it by email; the text is ready.', gm: 'Use Gmail', po: 'Use mail app', kop: 'You have sent many reports today, thank you. You can continue tomorrow.', mav: 'Mistake on the site', ya: 'new mistake reports', oc: 'View' },
    ru: { oh: "Какая ошибка в этом слове?", oa: "Неверно произнесено", oy: "Неверно написано", oi: "Правильное написание (необязательно)", op: "Автор получит это слово, предложение и адрес страницы. Ваше имя не отправляется.", b: 'Заметили ошибку или неясный перевод?', k: 'Выделите текст и нажмите Ctrl+Enter', m: 'Выделите текст и нажмите появившуюся кнопку', y: 'или напишите здесь', t: 'Сообщить об ошибке', h: 'Сообщить об ошибке', s: 'Выделенный текст', i: 'Как должно быть? (необязательно)', i2: 'Где ошибка и в чём она?', g: 'Отправить', w: 'Отправляется…', c: 'Отмена', x: 'Закрыть', p: 'Автор получит этот текст, ваш комментарий и адрес страницы. Ваше имя не отправляется.', ok: 'Спасибо! Сообщение дошло до автора.', bosh: 'Опишите ошибку хотя бы парой слов.', net: 'Не отправлено. Проверьте интернет и попробуйте ещё раз.', em: 'Отправить напрямую не удалось. Можно отправить по почте, текст уже готов.', gm: 'Через Gmail', po: 'В почтовой программе', kop: 'Сегодня вы отправили много сообщений, спасибо. Продолжить можно завтра.', mav: 'Ошибка на сайте', ya: 'новых сообщений об ошибках', oc: 'Открыть' },
    zh: { oh: "这个词有什么问题？", oa: "读错了", oy: "写错了", oi: "正确写法（可选）", op: "作者会收到这个词、所在句子和页面地址，不会收到您的姓名。", b: '发现错误或翻译不清楚的地方？', k: '选中文字并按 Ctrl+Enter', m: '选中文字，然后点按出现的按钮', y: '或在此填写', t: '报告错误', h: '报告错误', s: '选中的文字', i: '应该怎么写？（可选）', i2: '错误在哪里？是什么问题？', g: '发送', w: '正在发送…', c: '取消', x: '关闭', p: '作者会收到这段文字、您的说明和页面地址，不会收到您的姓名。', ok: '谢谢！您的反馈已送达作者。', bosh: '请简单说明错误。', net: '未能发送。请检查网络后重试。', em: '无法直接发送。您可以用电子邮件发送，内容已准备好。', gm: '用 Gmail 发送', po: '用邮件应用发送', kop: '您今天已发送很多反馈，谢谢。明天可以继续。', mav: '网站错误', ya: '条新的错误反馈', oc: '查看' }
  };
  function ol(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function til() { var l = (R.lang || '').slice(0, 2).toLowerCase(); if (!T[l]) l = ol('eduhakimov.lang'); return T[l] ? l : 'uz'; }
  function L() { return T[til()]; }
  function el(t, c, m) { var e = D.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; return e; }
  function toza(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function kes(s, n) { return Array.from(s).slice(0, n).join(''); }
  function dark() {   // sahifa foni qorong'imi: hamma kursda data-theme yo'q
    var a = R.getAttribute('data-theme'); if (a === 'light' || a === 'dark') return a === 'dark';
    var c = (getComputedStyle(D.body).backgroundColor.match(/[\d.]+/g) || []).map(Number);
    return !(c.length >= 3 && c[3] !== 0 && c[0] * .3 + c[1] * .59 + c[2] * .11 > 140);
  }

  /* ---------- belgilangan matn ---------- */
  function yozuvJoyi(e) { e = e && e.nodeType === 3 ? e.parentNode : e; return !!(e && e.closest && (e.closest('input,textarea,select,[contenteditable=""],[contenteditable="true"]'))); }
  function tanlov() {
    var s = window.getSelection && getSelection(); if (!s || !s.rangeCount || s.isCollapsed || yozuvJoyi(s.anchorNode)) return null;
    var m = toza(s); if (m.length < 2) return null;
    var r = s.getRangeAt(0), b = r.commonAncestorContainer; b = b.nodeType === 3 ? b.parentNode : b;
    var ota = b.closest ? b.closest('p,li,td,th,h1,h2,h3,h4,figcaption,blockquote,label,button') || b : b, oldin = '', keyin = '';
    try {
      var q = D.createRange(); q.selectNodeContents(ota);
      q.setEnd(r.startContainer, r.startOffset); oldin = q.toString().replace(/\s+/g, ' ').slice(-90);
      q.selectNodeContents(ota); q.setStart(r.endContainer, r.endOffset); keyin = q.toString().replace(/\s+/g, ' ').slice(0, 90);
    } catch (e) { /* atrofisiz ham yuboriladi */ }
    if (oldin.length > 89) oldin = '…' + oldin.replace(/^\S*\s/, ''); if (keyin.length > 89) keyin = keyin.replace(/\s\S*$/, '') + '…';   // yarim so'z qolmasin
    return { m: kes(m, ENG), a: oldin, z: keyin };
  }

  /* ---------- yuborish ---------- */
  function holat() { var o; try { o = JSON.parse(ol(KEY) || 'null'); } catch (e) { } var k = new Date().toISOString().slice(0, 10); return o && o.k === k ? o : { k: k, n: 0 }; }
  function id() { var a = new Uint8Array(12), s = ''; crypto.getRandomValues(a); a.forEach(function (x) { s += ('0' + x.toString(16)).slice(-2); }); return s; }
  function yubor(x) {
    if (!API) return Promise.reject({ kod: 0 });
    function S(v) { return { stringValue: v }; }
    var boshqar = window.AbortController ? new AbortController() : null, vaqt = setTimeout(function () { if (boshqar) boshqar.abort(); }, 15000);
    return fetch(API + ':commit?key=' + KALIT, { method: 'POST', credentials: 'omit', headers: { 'Content-Type': 'text/plain' }, signal: boshqar ? boshqar.signal : undefined,
      body: JSON.stringify({ writes: [{ update: { name: DOCS + '/xatolar/' + id(), fields: { p: S(x.p), n: S(x.n), m: S(x.m), a: S(x.a), i: S(x.i), l: S(x.l), t: { integerValue: String(Date.now()) } } }, currentDocument: { exists: false } }] })
    }).then(function (r) { clearTimeout(vaqt); if (!r.ok) throw { kod: r.status }; }, function () { clearTimeout(vaqt); throw { kod: 0 }; });
  }
  function xat(x) { return x.n + '\n' + location.origin + x.p + '\n\n' + (x.a ? '«' + x.a + '»\n\n' : '') + x.i; }

  /* ---------- oyna ---------- */
  var USLUB = ':host{all:initial}:host{--bg:linear-gradient(160deg,#1f1f27,#131317 62%);--fg:#f3f1ed;--mut:#b3aea4;--ln:rgba(255,255,255,.14);--in:rgba(255,255,255,.05);--a:#ff6a2b;--a2:#ff9a4d;--at:#ff9a63;--bt:#1a0c05;--ok:#5fd39a;--xa:#ff9b8a}' +
    ':host(.yo){--bg:linear-gradient(160deg,#fff,#faf6f1 62%);--fg:#131313;--mut:#57534d;--ln:rgba(19,19,19,.16);--in:rgba(19,19,19,.035);--at:#b93a08;--ok:#0b7a48;--xa:#b3261e}' +
    '*{box-sizing:border-box;margin:0;font-family:Manrope,system-ui,-apple-system,"Segoe UI",Roboto,"PingFang SC","Microsoft YaHei",sans-serif}[hidden]{display:none!important}' +
    'dialog{position:fixed;inset:0;margin:auto;width:min(520px,calc(100vw - 32px));max-height:calc(100dvh - 32px);overflow:auto;padding:26px;border:1px solid var(--ln);border-radius:24px;background:var(--bg);color:var(--fg);box-shadow:0 34px 80px -24px rgba(0,0,0,.7)}' +
    'dialog[open]{animation:k .22s ease-out}dialog::backdrop{background:rgba(8,8,11,.62)}@keyframes k{from{opacity:0;transform:translateY(10px)}}' +
    'h2{padding-right:44px;font-size:22px;line-height:1.25;font-weight:800;letter-spacing:-.015em}' +
    '.x{position:absolute;right:14px;top:16px;width:44px;height:44px;display:grid;place-items:center;border:0;border-radius:12px;background:none;color:var(--mut);cursor:pointer}.x:hover{color:var(--fg);background:var(--in)}.x svg{width:20px;height:20px}' +
    '.q{margin-top:18px;padding:14px 16px;border-radius:14px;background:var(--in);font-size:15.5px;line-height:1.6;color:var(--mut);overflow-wrap:anywhere;max-height:168px;overflow:auto}mark{background:none;color:var(--fg);font-weight:700;text-decoration:underline wavy var(--a) 1.5px;text-underline-offset:5px}' +
    'label{display:block;margin:18px 0 8px;font-size:15px;font-weight:700}textarea{display:block;width:100%;min-height:92px;padding:12px 14px;border:1px solid var(--ln);border-radius:14px;background:var(--in);color:var(--fg);font-size:16px;line-height:1.5;resize:vertical}textarea:focus{outline:2px solid var(--a);outline-offset:1px;border-color:transparent}' +
    '.tur{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:18px}.tur button{min-height:52px;padding:8px 12px;border:1px solid var(--ln);border-radius:14px;background:var(--in);color:var(--fg);font-size:16px;font-weight:700;cursor:pointer}.tur button:hover{border-color:var(--a)}.tur button[aria-pressed=true]{border-color:var(--a);background:linear-gradient(120deg,rgba(255,106,43,.26),rgba(255,154,77,.14))}' +
    '.p{margin-top:12px;font-size:14px;line-height:1.5;color:var(--mut)}.s{margin-top:14px;font-size:15px;line-height:1.5;font-weight:600}.s.xa{color:var(--xa)}.s.ok{color:var(--ok);font-size:17px}.s:empty{display:none}' +
    '.t{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.t>*{flex:1 1 150px;min-height:48px;padding:0 18px;display:inline-flex;align-items:center;justify-content:center;border-radius:14px;border:1px solid var(--ln);background:none;color:var(--fg);font-size:15.5px;font-weight:700;text-decoration:none;cursor:pointer}' +
    '.t .g{border:0;background:linear-gradient(120deg,var(--a),var(--a2));color:var(--bt)}.t>*:hover{filter:brightness(1.07);border-color:var(--a)}.t>*:disabled{opacity:.6;cursor:default}:is(button,a):focus-visible{outline:2px solid var(--at);outline-offset:2px}@media(max-width:420px){dialog{padding:22px 18px}}@media(prefers-reduced-motion:reduce){dialog[open]{animation:none}}';
  var ochiq = null;
  function oyna(tn) {
    if (ochiq) return; hapYop();
    var l = L(), h = el('div'), oldingi = D.activeElement, r, d; h.id = 'eh-xato'; if (!dark()) h.className = 'yo'; r = h.attachShadow({ mode: 'open' });
    r.appendChild(el('style', '', USLUB)); d = el('dialog'); d.setAttribute('aria-labelledby', 'h'); r.appendChild(d);
    var sar = el('h2', '', tn && tn.v ? l.oh : l.h); sar.id = 'h'; d.appendChild(sar);
    var x = el('button', 'x'); x.type = 'button'; x.setAttribute('aria-label', l.x); x.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'; d.appendChild(x);
    var f = el('form'); f.noValidate = true; d.appendChild(f);
    if (tn) { var q = el('div', 'q'); q.setAttribute('role', 'group'); q.setAttribute('aria-label', l.s); q.appendChild(D.createTextNode(tn.a)); q.appendChild(el('mark', '', tn.m)); q.appendChild(D.createTextNode(tn.z)); f.appendChild(q); }
    var lb = el('label', '', tn && tn.v ? l.oi : tn ? l.i : l.i2), ta = el('textarea'); lb.htmlFor = 'i'; ta.id = 'i'; ta.maxLength = 500; f.appendChild(lb); f.appendChild(ta);
    // ovozli dars: tinglovchi talaffuz xatosini faqat belgilaydi (to'g'risini muallif o'zi qo'yadi), to'g'ri yozilishi faqat imlo xatosida so'raladi
    var yozuv = false, tur = null;
    if (tn && tn.v) {
      tur = el('div', 'tur'); tur.setAttribute('role', 'group'); tur.setAttribute('aria-labelledby', 'h');
      [l.oa, l.oy].forEach(function (m, k) {
        var b = el('button', '', m); b.type = 'button'; b.setAttribute('aria-pressed', String(!k));
        b.onclick = function () { yozuv = !!k; lb.hidden = ta.hidden = !yozuv; tur.childNodes[0].setAttribute('aria-pressed', String(!k)); tur.childNodes[1].setAttribute('aria-pressed', String(!!k)); if (k) ta.focus(); };
        tur.appendChild(b);
      });
      f.insertBefore(tur, lb); lb.hidden = ta.hidden = true;
    }
    f.appendChild(el('p', 'p', tur ? l.op : l.p));
    var s = el('p', 's'); s.setAttribute('role', 'status'); d.appendChild(s);
    var t = el('div', 't'), g = el('button', 'g', l.g), c = el('button', '', l.c); g.type = c.type = 'button'; t.appendChild(g); t.appendChild(c); d.appendChild(t);
    function yoz(m, k) { s.textContent = m; s.className = 's ' + (k || ''); }
    function yop() { if (d.open) d.close(); }
    d.addEventListener('close', function () { h.remove(); ochiq = null; try { oldingi && oldingi.focus && oldingi.focus({ preventScroll: true }); } catch (e) { } });
    d.addEventListener('click', function (e) { if (e.target !== d) return; var b = d.getBoundingClientRect(); if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) { if (!ta.value.trim()) yop(); } });
    x.onclick = c.onclick = yop;
    function ket() {
      if (g.disabled) return;
      var iz = kes((tur ? (yozuv ? '[Imlo ' : '[Ovoz ') + tn.v + '] ' + (yozuv ? ta.value.trim() || 'Xato yozilgan' : 'Xato aytilgan') : ta.value.trim()), 500), o = holat(), ozi = window.SSO && SSO.user && SSO.user.email === MUALLIF;
      if (!tn && iz.length < 3) { yoz(l.bosh, 'xa'); ta.focus(); return; }
      if (o.n >= KUNIGA && !ozi) {   // muallif darslarini tekshirayotganda cheklanmaydi
        yoz(l.kop, 'xa'); return; }
      var v = { p: PATH.slice(0, 200), n: kes(toza(D.title), 160), m: tn ? tn.m : '', a: tn ? kes(tn.a + tn.m + tn.z, 500) : '', i: iz, l: til() };
      g.disabled = true; g.textContent = l.w; yoz('');
      yubor(v).then(function () {
        o.n++; try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { }
        f.hidden = true; g.remove(); c.textContent = l.x; yoz(l.ok, 'ok'); c.focus(); if (tn && tn.ok) tn.ok();
      }, function (e) {
        g.disabled = false; g.textContent = l.g;
        if (!e.kod && !MAHALLIY) { yoz(l.net, 'xa'); return; }
        yoz(l.em, 'xa'); var b = xat(v), mv = l.mav + ': ' + v.n;
        [['g', l.gm, 'https://mail.google.com/mail/?view=cm&fs=1&to=' + MUALLIF + '&su=' + encodeURIComponent(mv) + '&body=' + encodeURIComponent(b)], ['', l.po, 'mailto:' + MUALLIF + '?subject=' + encodeURIComponent(mv) + '&body=' + encodeURIComponent(b)]].forEach(function (z, i) {
          var a = el('a', z[0], z[1]); a.href = z[2]; if (!i) { a.target = '_blank'; a.rel = 'noopener'; } t.insertBefore(a, c);
        }); g.remove(); t.firstChild.focus();
      });
    }
    g.onclick = ket; f.onsubmit = function (e) { e.preventDefault(); ket(); };
    ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ket(); } });
    ['keydown', 'keyup', 'keypress'].forEach(function (n) { h.addEventListener(n, function (e) { e.stopPropagation(); }); });   // yozayotganda sahifaning klavish buyruqlari ishlamasin
    D.body.appendChild(h); ochiq = h;
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
    (tur ? tur.firstChild : ta).focus({ preventScroll: true });
  }

  window.EHXato = oyna;   // ovoz-dars.js: xato aytilgan so'z {m, a, z, v: vaqt, ok: yuborilgach}

  /* ---------- Ctrl+Enter (Mac: Cmd+Enter). Kod muharrirlari o'z Ctrl+Enter'ini saqlab qoladi ---------- */
  window.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || !(e.ctrlKey || e.metaKey) || e.altKey || e.defaultPrevented || e.repeat || yozuvJoyi(e.target)) return;
    var t = tanlov(); if (!t) return; e.preventDefault(); oyna(t);
  });

  /* ---------- telefonda: belgilangach chiqadigan tugma ---------- */
  var hap = null, tegish = false, ht = 0;
  function hapYop() { if (hap) { hap.remove(); hap = null; } }
  function hapJoy() {   // pastdagi qotirilgan panellar ustiga tushmasin
    var W = innerWidth, H = innerHeight, r = hap.getBoundingClientRect(), b = 20, xs = [r.left + 4, W / 2, r.right - 4];
    function band(y) { return xs.some(function (x) { return D.elementsFromPoint(x, y).some(function (e) { for (; e && e !== D.body && e !== R; e = e.parentElement) { if (e === hap || e.id === 'eh-fasl-c') return false; var c = getComputedStyle(e); if (c.position === 'fixed' && c.pointerEvents !== 'none') return e.getBoundingClientRect().height < H * .5; } return false; }); }); }
    for (; b < H * .45; b += 10) { if (![2, 14, 26, 38, 48].some(function (k) { return band(H - b - k); })) break; }
    hap.style.bottom = b < H * .45 ? 'calc(' + b + 'px + env(safe-area-inset-bottom,0px))' : '20px';
  }
  function hapKorsat() {
    var t = ochiq ? null : tanlov(); if (!t) { hapYop(); return; }
    if (!hap) {
      hap = el('button', '', L().t); hap.type = 'button'; hap.id = 'eh-xato-b';
      hap.style.cssText = 'position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483001;min-height:48px;max-width:calc(100vw - 32px);padding:0 22px;border:0;border-radius:999px;background:linear-gradient(120deg,#ff6a2b,#ff9a4d);color:#1a0c05;font:700 15.5px/1.2 Manrope,system-ui,sans-serif;box-shadow:0 14px 34px -10px rgba(0,0,0,.6);cursor:pointer;-webkit-user-select:none;user-select:none';
      hap.addEventListener('pointerdown', function (e) { e.preventDefault(); });   // tanlov yo'qolmasin
      hap.addEventListener('click', function (e) { e.stopPropagation(); var q = tanlov() || hap.t; hapYop(); oyna(q); });
      D.body.appendChild(hap); hapJoy();
    }
    hap.t = t;
  }
  if (!SAHNA.test(PATH) && !TEST.test(PATH)) {
    window.addEventListener('pointerdown', function (e) { tegish = e.pointerType === 'touch' || e.pointerType === 'pen'; }, true);
    D.addEventListener('selectionchange', function () { clearTimeout(ht); if (tegish || hap) ht = setTimeout(hapKorsat, 450); });
  }

  /* ---------- sahifa oxiridagi eslatma ---------- */
  function eslatma() {
    if (SAHNA.test(PATH) || D.getElementById('eh-xato-e')) return;
    if (window.ehPastki) { window.ehPastki.xato(function () { var l = L(), telefon = window.matchMedia && matchMedia('(hover:none) and (pointer:coarse)').matches && !TEST.test(PATH); return [l.b + ' ' + (telefon ? l.m : l.k), l.y]; }, function () { oyna(null); }); return; }
    var o = D.getElementById('eh-huquq') || D.getElementById('eh-hisob'), e = el('div'); e.id = 'eh-xato-e';
    e.style.cssText = 'box-sizing:border-box;max-width:980px;margin:0 auto;padding:14px 16px 4px;text-align:center;font:500 14px/1.6 Manrope,system-ui,sans-serif;color:inherit;opacity:.88';
    var a = el('span'), b = el('button'); b.type = 'button'; b.style.cssText = 'all:unset;cursor:pointer;display:inline-block;padding:10px 4px;font-weight:700;text-decoration:underline;text-underline-offset:3px';
    b.addEventListener('focus', function () { if (b.matches(':focus-visible')) b.style.outline = '2px solid currentColor'; }); b.addEventListener('blur', function () { b.style.outline = ''; });
    b.onclick = function () { oyna(null); }; e.appendChild(a); e.appendChild(b);
    function y() { var l = L(), z = til() === 'zh', telefon = window.matchMedia && matchMedia('(hover:none) and (pointer:coarse)').matches && !TEST.test(PATH); a.textContent = l.b + (z ? '' : ' ') + (telefon ? l.m : l.k) + (z ? '，' : ' '); b.textContent = l.y; } y();
    new MutationObserver(y).observe(R, { attributes: true, attributeFilter: ['lang'] });
    if (o) o.parentNode.insertBefore(e, o); else { e.style.paddingBottom = '140px'; D.body.appendChild(e); }   // kurslarning pastki paneli yopib qo'ymasin
  }

  /* ---------- muallifga: yangi xabar bo'lsa, kichik belgi (soatiga ko'pi bilan bir marta tekshiriladi) ---------- */
  function muallifga(u) {
    if (!u || u.email !== MUALLIF || !SSO.baza) return;
    var o; try { o = JSON.parse(ol('__ehxa') || '{}'); } catch (e) { o = {}; }
    if (Date.now() - (o.v || 0) < 3600000) return;
    SSO.baza(':runQuery', { structuredQuery: { select: { fields: [{ fieldPath: 't' }] }, from: [{ collectionId: 'xatolar' }], where: { fieldFilter: { field: { fieldPath: 't' }, op: 'GREATER_THAN', value: { integerValue: String(o.k || 0) } } }, limit: 50 } }).then(function (a) {
      o.v = Date.now(); try { localStorage.setItem('__ehxa', JSON.stringify(o)); } catch (e) { }
      var n = a.filter(function (z) { return z.document; }).length; if (!n) return;
      var b = el('a', '', n + (n === 50 ? '+ ' : ' ') + L().ya + ' · ' + L().oc); b.href = 'https://eduhakimov.github.io/boshqaruv/xatolar/'; b.id = 'eh-xato-m';
      b.style.cssText = 'position:fixed;right:16px;top:84px;z-index:2147482980;max-width:calc(100vw - 32px);padding:14px 20px;border-radius:14px;background:linear-gradient(120deg,#ff6a2b,#ff9a4d);color:#1a0c05;font:700 15px/1.3 Manrope,system-ui,sans-serif;text-decoration:none;box-shadow:0 14px 34px -12px rgba(0,0,0,.6)';
      D.body.appendChild(b); setTimeout(function () { b.remove(); }, 12000);
    }).catch(function () { /* qoida hali yo'q yoki aloqa yo'q */ });
  }

  function yuklangach(f, ms) { if (D.readyState === 'complete') setTimeout(f, ms); else window.addEventListener('load', function () { setTimeout(f, ms); }); }
  yuklangach(eslatma, 2000);
  var n = 0, ut = setInterval(function () { if (window.SSO && SSO.onAuth) { clearInterval(ut); SSO.onAuth(muallifga); } else if (++n > 40) clearInterval(ut); }, 1000);
})();
