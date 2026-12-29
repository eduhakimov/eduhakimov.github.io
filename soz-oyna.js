/* So'z oynasi: inglizcha matndagi so'z bosilganda transkripsiya, tarjima, sinonim va talaffuz.
   Bitta modul, bitta baza (/soz-oyna.json). Matnga hech narsa qo'shilmaydi: so'z bosilgan nuqtadan topiladi,
   shuning uchun belgilash, izoh, mashq javobi va varaqlash o'zgarishsiz ishlaydi.
   Sahifa turi o'zi aniqlanadi (TUR). Baza faqat birinchi bosishda yuklanadi va qurilmada saqlanadi.
   <script src="/soz-oyna.js" defer></script>; data-baza bo'lsa, faqat lug'at beriladi, oyna ochilmaydi.
   (c) 2026 Hakimov B.M. Manbalar: baza faylining "manba" maydonida. */
(function () {
  'use strict';
  if (window.SozOyna) return;
  var D = document, H = D.documentElement, S = D.currentScript, KALIT = 'eduhakimov.soz-oyna', V = 1;
  var URL_ = new URL('soz-oyna.json?v=' + V, S && S.src || location.origin + '/').href, FAQAT = !!(S && S.hasAttribute('data-baza'));
  var T = {
    uz: { nom: "So'z oynasi", yoq: "So'z oynasini yoqish", och: "So'z oynasini o'chirish", yop: 'Yopish', tin: 'Talaffuzini eshitish', shakl: 'matnda', yana: 'Yana', sin: 'Sinonimlar', kut: "Lug'at ochilmoqda…", top: "Bu so'z lug'atda yo'q.", ism: "Bu so'z lug'atda yo'q. Ism yoki joy nomi bo'lishi mumkin.", xato: "Lug'at yuklanmadi. Internetni tekshirib, so'zni qayta bosing.", keyin: 'Tarjimasi javobni tekshirganingizdan keyin ochiladi.', imt: "Imtihon rejimida so'z oynasi yopiq.", yq: "So'z oynasi yoqildi. Istalgan inglizcha so'zni bosing.", oq: "So'z oynasi o'chirildi.", us: 'AQSH talaffuzi' },
    en: { nom: 'Word window', yoq: 'Turn on the word window', och: 'Turn off the word window', yop: 'Close', tin: 'Hear it', shakl: 'in the text', yana: 'See also', sin: 'Synonyms', kut: 'Opening the dictionary…', top: 'This word is not in the dictionary.', ism: 'This word is not in the dictionary. It may be a name or a place.', xato: 'The dictionary did not load. Check your connection and tap the word again.', keyin: 'The translation opens after you check your answer.', imt: 'The word window is off in exam mode.', yq: 'Word window is on. Tap any English word.', oq: 'Word window is off.', us: 'US pronunciation' },
    ru: { nom: 'Окно слова', yoq: 'Включить окно слова', och: 'Выключить окно слова', yop: 'Закрыть', tin: 'Прослушать', shakl: 'в тексте', yana: 'Ещё', sin: 'Синонимы', kut: 'Словарь открывается…', top: 'Этого слова нет в словаре.', ism: 'Этого слова нет в словаре. Возможно, это имя или название.', xato: 'Словарь не загрузился. Проверьте интернет и нажмите на слово ещё раз.', keyin: 'Перевод откроется после проверки ответа.', imt: 'В режиме экзамена окно слова закрыто.', yq: 'Окно слова включено. Нажмите на любое английское слово.', oq: 'Окно слова выключено.', us: 'американское произношение' },
    zh: { nom: '单词窗口', yoq: '开启单词窗口', och: '关闭单词窗口', yop: '关闭', tin: '播放发音', shakl: '文中形式', yana: '另见', sin: '同义词', kut: '正在打开词典…', top: '词典中没有这个词。', ism: '词典中没有这个词，可能是人名或地名。', xato: '词典加载失败，请检查网络后重新点击单词。', keyin: '检查答案后才会显示翻译。', imt: '考试模式下单词窗口已关闭。', yq: '单词窗口已开启。点击任意英文单词。', oq: '单词窗口已关闭。', us: '美式发音' }
  };
  function t(k) { var l = ''; try { l = localStorage.getItem('eduhakimov.lang') || ''; } catch (e) { /* xotira yopiq */ } return (T[l] || T[(H.lang || '').slice(0, 2)] || T.uz)[k]; }
  function yoniq() { try { return localStorage.getItem(KALIT) !== '0'; } catch (e) { return true; } }
  var bor = function (s) { return D.querySelector(s); };

  /* --- sahifa turlari: joy = inglizcha matn turadigan joylar, qulf = tarjima hali yopiq (sababi), tugma = yoqish-o'chirish tugmasi joyi --- */
  var TUR = [
    { /* raqamli kitob o'qigichi */
      bor: '#sp>#fl', joy: '#fl', yoq: '.toc,.msg',
      qulf: function (e) { var q = e.closest('.fl [data-q]'); return q && !/^#(en\d|gm)/.test(location.hash) && !q.querySelector('.ok,.no,.fx') ? 'keyin' : ''; },
      tugma: ['.bar', '#q', 'ib']
    },
    { /* PDF o'qish zali (saytda ham, ilovada ham) */
      bor: '.kz .kz-st', joy: '.kz-tl', qulf: null, tugma: ['.kz-top', '[data-a=moon]', 'kz-i']
    },
    { /* Lingvix Listening */
      bor: '.lsn-head', joy: '.lsn-ts,.lsn-task,.lsn-html,.lsn-intro,.lsn-notes,.lsn-key,.lsn-paper', yoq: '.lsn-ph,.lsn-qr,.lsn-fb,.lsn-tsbar,.lsn-note',
      qulf: function () { return bor('.lsn-chip.exam') && !bor('.lsn-chip.score') ? 'imt' : ''; }, tugma: ['.lsn-head', '.lsn-sp', 'icon-btn', 1]
    },
    { /* Lingvix Vocabulary va Test Master: savol javobdan keyin ochiladi, o'qish matni doim ochiq */
      bor: '.exam-card', joy: '.passage-box,.passage-focus,.qstem,.opt.locked,.rquestion,.ranswerline,.word-info', yoq: '.qnum-badge,.bubble,.kbd,.chip',
      qulf: function (e) { return e.closest('.qstem') && !bor('.feedback-note,.opt.locked,.fillin-input.locked') ? 'keyin' : ''; }, tugma: ['.exam-head', '.eh-toliq,.pause-btn', 'pause-btn']
    },
    { bor: '.dict-ex-en', joy: '.dict-ex-en', qulf: null, tugma: null }
  ];
  function turi(e) { for (var i = 0; i < TUR.length; i++) if (e.closest(TUR[i].joy) && bor(TUR[i].bor)) return TUR[i]; return null; }

  /* --- baza --- */
  var B = null, vada = null;
  function ol() {
    if (B) return Promise.resolve(B);
    return vada = vada || kesh().then(function (r) { return r || fetch(URL_).then(function (r) { if (!r.ok) throw Error(r.status); saqla(r.clone()); return r; }); })
      .then(function (r) { return r.json(); }).then(function (j) { return B = j; }).catch(function (e) { vada = null; throw e; });
  }
  function kesh() { return window.caches && !window.EH_ILOVA ? caches.open('eh-soz').then(function (c) { return c.match(URL_); }).catch(function () { return null; }) : Promise.resolve(null); }
  function saqla(r) { if (window.caches && !window.EH_ILOVA) caches.open('eh-soz').then(function (c) { return c.keys().then(function (k) { return Promise.all(k.map(function (x) { return c.delete(x); })); }).then(function () { return c.put(URL_, r); }); }).catch(function () { /* joy qolmagan */ }); }
  function ega(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }

  /* --- so'z shaklidan asosiy so'zga. Qoidaga tushmaganlari bazaning "f" ro'yxatida --- */
  function shakllar(w) {
    var o = [], q = function (x) { if (x.length > 1) o.push(x); }, b, m;
    if (/s$/.test(w) && !/ss$/.test(w)) { q(w.slice(0, -1)); if (/ies$/.test(w)) q(w.slice(0, -3) + 'y'); if (/es$/.test(w)) q(w.slice(0, -2)); if (/ves$/.test(w)) { q(w.slice(0, -3) + 'f'); q(w.slice(0, -3) + 'fe'); } }
    if (/men$/.test(w)) q(w.slice(0, -3) + 'man');
    if ((m = /^(.+)(ed|ing)$/.exec(w))) { b = m[1]; if (/i$/.test(b) && m[2] === 'ed') q(b.slice(0, -1) + 'y'); if (/([b-df-hj-np-tv-z])\1$/.test(b) && !/(ll|ss|zz|ff)$/.test(b)) q(b.slice(0, -1)); q(b); q(b + 'e'); if (/(.)\1$/.test(b)) q(b.slice(0, -1)); if (/y$/.test(b) && m[2] === 'ing') q(b.slice(0, -1) + 'ie'); }
    if ((m = /^(.+)(er|est)$/.exec(w))) { b = m[1]; if (/i$/.test(b)) q(b.slice(0, -1) + 'y'); if (/([b-df-hj-np-tv-z])\1$/.test(b)) q(b.slice(0, -1)); q(b); q(b + 'e'); }
    return o;
  }
  function bitta(w) {
    if (ega(B.f, w)) { var x = B.f[w].split('|'); return { w: x[0], yana: x[1] || '', ipa: x[2] || '' }; }
    if (ega(B.w, w)) return { w: w, yana: '', ipa: '' };
    var L = shakllar(w); for (var i = 0; i < L.length; i++) if (ega(B.w, L[i])) return { w: L[i], yana: '', ipa: '' };
    return null;
  }
  /* { w: asosiy so'z, ipa, uz, syn: [], yana: boshqa asosi, us: AQSH talaffuzi, shakl: bosilgan shakl, sipa } */
  function top(soz) {
    if (!B) return null; var a = String(soz).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘ʼ`]/g, "'").toLowerCase().replace(/^[-']+|[-']+$/g, ''), r = bitta(a) || (/'s$/.test(a) && bitta(a.slice(0, -2))) || (a.indexOf('-') > 0 && bitta(a.replace(/-/g, ''))) || null;
    if (!r) return null; var x = B.w[r.w].split('|'), us = x[0].charAt(0) === '~';
    return { w: r.w, ipa: us ? x[0].slice(1) : x[0], us: us, uz: x[1], syn: x[2] ? x[2].split(', ') : [], yana: r.yana && ega(B.w, r.yana) ? r.yana : '', shakl: a !== r.w ? a : '', sipa: r.ipa };
  }

  /* --- bosilgan nuqtadagi so'z --- */
  var HARF = /[A-Za-z\u00c0-\u00ff'’‘\-\u00ad]/;
  function nuqta(x, y) {
    var p, n, o; if (D.caretPositionFromPoint) { p = D.caretPositionFromPoint(x, y); n = p && p.offsetNode; o = p && p.offset; } else if (D.caretRangeFromPoint) { p = D.caretRangeFromPoint(x, y); n = p && p.startContainer; o = p && p.startOffset; }
    if (!n || n.nodeType !== 3) return null; var s = n.data, a = o, b = o;
    while (a > 0 && HARF.test(s[a - 1])) a--; while (b < s.length && HARF.test(s[b])) b++;
    while (a < b && !/[A-Za-z]/.test(s[a])) a++; while (b > a && !/[A-Za-z]/.test(s[b - 1])) b--;
    if (a === b) return null; var r = D.createRange(); r.setStart(n, a); r.setEnd(n, b);
    /* bo'sh joyga bosilgan bo'lsa, yaqin so'z ochilib ketmasin */
    var q = [].some.call(r.getClientRects(), function (c) { return x >= c.left - 3 && x <= c.right + 3 && y >= c.top - 3 && y <= c.bottom + 3; });
    return q ? { n: n, a: a, b: b, o: o, r: r, s: s.slice(a, b).replace(/\u00ad/g, '') } : null;
  }
  /* PDF satri oxirida bo'lingan so'z: "compu-" + "ter" */
  function ulangan(p) {
    var sp = p.n.parentNode, tl = sp && sp.closest && sp.closest('.kz-tl'), q, m; if (!tl) return '';
    function qoshni(e, k) { do { e = e[k]; } while (e && !/\S/.test(e.textContent)); return e; }
    if (/^[-\u00ad]\s*$/.test(p.n.data.slice(p.b)) && (q = qoshni(sp, 'nextElementSibling')) && (m = /^\s*([a-z]+)/.exec(q.textContent))) return p.s + m[1];
    if (!/\S/.test(p.n.data.slice(0, p.a)) && /^[a-z]/.test(p.s) && (q = qoshni(sp, 'previousElementSibling')) && (m = /([A-Za-z]+)[-\u00ad]\s*$/.exec(q.textContent))) return m[1] + p.s;
    return '';
  }
  /* o'zbekcha yoki ruscha izoh ichidagi so'z inglizcha deb olinmasin: atrofdagi so'zlarning yarmidan ko'pi bazada bo'lishi kerak */
  function inglizcha(p, yoq) {   // yoq: so'zning o'zi topilmagan, faqat eng yaqin so'zlarga qaraladi
    var b = p.n.parentNode.closest('p,li,td,th,h1,h2,h3,h4,.li,.q,.rule,.lsn-task,.opt,.kz-tl') || p.n.parentNode, s = b.matches('.kz-tl') || (p.n.data.match(/[A-Za-z']+/g) || []).length > 4 ? p.n.data : b.textContent, i = Math.max(0, s.indexOf(p.n.data)) + p.a;
    var L = (s.slice(Math.max(0, i - (yoq ? 32 : 90)), i + (yoq ? 44 : 110)).match(/[A-Za-z\u0400-\u04ff]+(?:['’ʻ‘][A-Za-z]+)*/g) || []).slice(1, -1); if (L.length < (yoq ? 1 : 3)) return true;
    if (!yoq && (p.n.parentNode.textContent.match(/[A-Za-z\u0400-\u04ff]+/g) || []).length < 4) return true;   // alohida turgan so'z yoki ibora
    if (yoq) { L = L.filter(function (w) { return /^[a-z]..|[\u0400-\u04ff]/.test(w); }); if (!L.length) return true; }
    return L.filter(function (w) { return /^[A-Z]/.test(w) || top(w); }).length >= L.length * .55;
  }

  /* --- ko'rinish --- */
  var CSS = '#eh-soz{all:initial;position:fixed;z-index:2147483600;box-sizing:border-box;width:min(340px,calc(100vw - 24px));max-height:min(60vh,420px);overflow:auto;padding:16px 16px 15px;border-radius:20px;color:#f3f1ed;font:500 15px/1.45 Manrope,system-ui,sans-serif;background:radial-gradient(130% 100% at 100% 0,rgba(255,122,50,.2),transparent 58%),linear-gradient(160deg,#20212a,#131419 70%);box-shadow:0 24px 60px -18px rgba(0,0,0,.72),inset 0 0 0 1px rgba(255,255,255,.09);-webkit-user-select:none;user-select:none;opacity:0;transform:translateY(6px);transition:opacity .16s,transform .16s}#eh-soz.on{opacity:1;transform:none}#eh-soz :not(svg,path){all:unset;box-sizing:border-box}' +
    '#eh-soz .b{display:flex;align-items:flex-start;gap:6px}#eh-soz .n{flex:1;min-width:0;display:block}#eh-soz .w{display:block;font:800 22px/1.2 Manrope,system-ui,sans-serif;letter-spacing:-.02em;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text}#eh-soz .i{display:block;margin-top:3px;color:#ffb07a;font:500 15.5px/1.35 "Segoe UI","Noto Sans","Lucida Sans Unicode",system-ui,sans-serif}#eh-soz .i small{color:#a9a59c;font:600 12px Manrope,system-ui,sans-serif;margin-left:6px}' +
    '#eh-soz button{flex:none;display:grid;place-items:center;width:44px;height:44px;margin:-6px 0;border-radius:14px;cursor:pointer;color:#c9c5bc}#eh-soz button svg{display:block;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#eh-soz button:hover{background:rgba(255,255,255,.07);color:#fff}#eh-soz .t{color:#1b0d03;background:linear-gradient(135deg,#ff7a32,#ffb36b)}#eh-soz .t:hover{color:#1b0d03;background:linear-gradient(135deg,#ff8a48,#ffc489)}#eh-soz :focus-visible{outline:2px solid #ffb36b;outline-offset:2px}' +
    '#eh-soz .u{display:block;margin-top:12px;font-weight:650;font-size:16.5px;line-height:1.42;color:#fff;-webkit-user-select:text;user-select:text}#eh-soz .x{display:block;margin-top:10px;color:#cfcbc2}#eh-soz .s{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin-top:13px}#eh-soz .s i{flex-basis:100%;color:#a9a59c;font-size:12.5px;font-weight:600}#eh-soz .s button,#eh-soz .f button{display:inline-flex;align-items:center;width:auto;height:auto;min-height:34px;margin:0;padding:5px 12px;border-radius:999px;background:rgba(255,255,255,.075);color:#f3f1ed;font-weight:600;font-size:14px}#eh-soz .s button:hover{background:rgba(255,138,60,.28)}#eh-soz .f{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;margin-top:9px;color:#a9a59c;font-size:13.5px}#eh-soz .f b{color:#f3f1ed;font-weight:700}' +
    '::highlight(eh-soz){background-color:rgba(255,138,60,.42)}#eh-sozx{position:fixed;left:50%;bottom:84px;transform:translateX(-50%);z-index:2147483601;max-width:min(92vw,420px);padding:12px 18px;border-radius:14px;background:linear-gradient(135deg,#262831,#14151b);color:#fff;font:600 14.5px/1.4 Manrope,system-ui,sans-serif;text-align:center;box-shadow:0 18px 40px -12px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.1);pointer-events:none}.eh-sozb svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.eh-sozb[aria-pressed=false]{opacity:.5}@media(max-width:480px){.bar:has(>.eh-sozb){gap:4px;padding-left:10px;padding-right:10px}.bar:has(>.eh-sozb)>.ib{min-width:37px;padding:0 7px;font-size:14px}.bar:has(>.eh-sozb)>.nm{padding:0 3px}}@media(prefers-reduced-motion:reduce){#eh-soz{transition:none}}@media print{#eh-soz,#eh-sozx{display:none}}';
  var IC = { t: 'M11 5L6 9H3v6h3l5 4zM15.500 8.500a5 5 0 010 7M18.500 5.500a9 9 0 010 13', x: 'M6 6l12 12M18 6L6 18', o: 'M12 3v9M6.500 7a8 8 0 1011 0', k: 'M4 5.500A2.500 2.500 0 016.500 3H20v15H6.500A2.500 2.500 0 004 20.500zM4 20.500A2.500 2.500 0 006.500 21H20M9 13l3-7 3 7M10 11h4' };
  function svg(k) { var n = 'http://www.w3.org/2000/svg', s = D.createElementNS(n, 'svg'), p = D.createElementNS(n, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', IC[k]); s.appendChild(p); return s; }
  function el(n, c, m) { var e = D.createElement(n); if (c) e.className = c; if (m != null) e.textContent = m; if (n === 'button') e.type = 'button'; return e; }
  function tug(c, k, nom, f) { var b = el('button', c); b.appendChild(svg(k)); b.title = nom; b.setAttribute('aria-label', nom); b.onclick = f; return b; }
  var oyna = null, joyi = null, belgi = null, navbat = 0;
  function uslub() { if (D.getElementById('eh-soz-css')) return; var s = el('style'); s.id = 'eh-soz-css'; s.textContent = CSS; (D.head || H).appendChild(s); }
  function ota() { var f = D.fullscreenElement; return D.querySelector('dialog[open]') || (f && f !== H ? f : D.body); }
  function ayt(s) { var y = window.speechSynthesis; if (!y || !window.SpeechSynthesisUtterance) return; var u = new SpeechSynthesisUtterance(s); u.lang = 'en-GB'; u.rate = .9; var v = y.getVoices().filter(function (x) { return /^en[-_]GB/i.test(x.lang); })[0]; if (v) u.voice = v; y.cancel(); y.speak(u); }
  function yop() { navbat++; if (oyna) { oyna.remove(); oyna = null; } if (belgi) { CSS_H().delete('eh-soz'); belgi = null; } }
  function CSS_H() { return window.CSS && window.CSS.highlights || { set: function () { }, delete: function () { } }; }
  function joyla() {
    if (!oyna) return; var w = oyna.offsetWidth, h = oyna.offsetHeight, W = innerWidth, G = innerHeight, x = Math.max(12, Math.min(W - w - 12, joyi.left + joyi.width / 2 - w / 2)), y = joyi.bottom + 10;
    if (y + h > G - 12) y = joyi.top - h - 10; if (y < 12) y = Math.max(12, Math.min(G - h - 12, joyi.bottom + 10));
    oyna.style.left = x + 'px'; oyna.style.top = y + 'px';
  }
  function xabar(s) { var x = D.getElementById('eh-sozx'); if (x) x.remove(); uslub(); x = el('div', '', s); x.id = 'eh-sozx'; x.setAttribute('role', 'status'); ota().appendChild(x); setTimeout(function () { x.remove(); }, 2600); }
  /* r: topilgan so'z yoki null; soz: bosilgan shakl; sabab: tarjima o'rniga chiqadigan gap */
  function chiz(soz, r, sabab) {
    var yangi = !oyna; if (yangi) { oyna = el('div'); oyna.id = 'eh-soz'; oyna.setAttribute('role', 'dialog'); oyna.setAttribute('aria-label', t('nom')); oyna.onmousedown = function (e) { e.preventDefault(); }; ota().appendChild(oyna); }
    oyna.textContent = ''; oyna.scrollTop = 0; var b = el('div', 'b'), n = el('div', 'n'), w = r ? r.w : soz; n.appendChild(el('span', 'w', w)); n.firstChild.lang = 'en';
    if (r && r.ipa) { var i = el('span', 'i', '/' + r.ipa + '/'); if (r.us) i.appendChild(el('small', '', t('us'))); n.appendChild(i); }
    b.appendChild(n); if (window.speechSynthesis && sabab !== t('kut')) b.appendChild(tug('t', 't', t('tin'), function () { ayt(w); }));
    b.appendChild(tug('', 'o', t('och'), function () { almash(false); })); b.appendChild(tug('', 'x', t('yop'), yop)); oyna.appendChild(b);
    if (r && r.shakl) { var f = el('div', 'f', t('shakl') + ': '), g = el('b', '', r.shakl); g.lang = 'en'; f.appendChild(g); if (r.sipa) f.appendChild(el('span', '', '/' + r.sipa + '/')); oyna.appendChild(f); }
    if (sabab) oyna.appendChild(el('div', 'x', sabab)); else { var u = el('div', 'u', r.uz); u.lang = 'uz'; oyna.appendChild(u); qator('sin', r.syn); qator('yana', r.yana ? [r.yana] : []); }
    joyla(); if (yangi) requestAnimationFrame(function () { if (oyna) oyna.classList.add('on'); });
  }
  function qator(k, L) { if (!L.length) return; var s = el('div', 's'); s.appendChild(el('i', '', t(k))); L.forEach(function (x) { var z = top(x), b = el('button', '', x); b.lang = 'en'; if (z) b.onclick = function () { chiz(x, z); }; else { b.disabled = true; b.style.cursor = 'default'; } s.appendChild(b); }); oyna.appendChild(s); }

  /* --- bosish --- */
  var INT = 'a,button,input,select,textarea,label,summary,mark,audio,video,[onclick],[contenteditable],[role=button],[data-l],[data-sozsiz]';
  function ochiq() { var s = window.getSelection && getSelection(); return !!s && !s.isCollapsed && /\S/.test(String(s)); }
  function bosildi(e) {
    if (e.button || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return; var g = e.target; if (!g || !g.closest) return;
    if (g.closest('#eh-soz')) return; var bor_ = !!oyna; yop(); if (!yoniq() || ochiq()) return;
    var tr = turi(g); if (!tr || (tr.yoq && g.closest(tr.yoq))) return;
    var i = g.closest(INT); if (i && !i.matches('.opt.locked') && !(i.tagName === 'MARK' && i.closest('.kz-tl')) && i.contains(g) && !i.contains(D.querySelector(tr.bor))) return;
    var p = nuqta(e.clientX, e.clientY); if (!p || (p.s.length < 2 && !/^[aI]$/.test(p.s))) return;
    var q = tr.qulf ? tr.qulf(p.n.parentNode) : '', my = ++navbat, c = p.r.getClientRects(), k = [].filter.call(c, function (z) { return e.clientY >= z.top - 3 && e.clientY <= z.bottom + 3; })[0] || c[0]; joyi = { left: k.left, top: k.top, bottom: k.bottom, width: k.width };
    if (q === 'imt') { if (!bor_) xabar(t('imt')); return; }
    uslub(); if (window.Highlight) { belgi = new Highlight(p.r); CSS_H().set('eh-soz', belgi); }
    if (q) return chiz(p.s, null, t(q));
    var kut = setTimeout(function () { if (my === navbat) chiz(p.s, null, t('kut')); }, B ? 1e6 : 120);
    ol().then(function () {
      clearTimeout(kut); if (my !== navbat) return; if (!inglizcha(p)) return yop();
      var u = ulangan(p), s = p.s, r = u && top(u); if (r) s = u; else r = top(s);
      if (!r && s.indexOf('-') > 0) { var z = s.split('-'), o = p.o - p.a, j = 0; while (j < z.length - 1 && o > z[j].length) { o -= z[j].length + 1; j++; } s = z[j]; r = top(s); }
      if (r) chiz(s, r); else if (!/^[A-Z]/.test(s) && !inglizcha(p, 1)) yop(); else chiz(s, null, t(/^[A-Z]/.test(s) ? 'ism' : 'top'));
    }).catch(function () { clearTimeout(kut); if (my === navbat) chiz(p.s, null, t('xato')); });
  }

  /* --- yoqish-o'chirish tugmasi: sahifa qayta chizilsa ham joyida turadi --- */
  function almash(x) { try { localStorage.setItem(KALIT, x ? '1' : '0'); } catch (e) { /* saqlanmadi */ } yop(); tugmalar(); xabar(t(x ? 'yq' : 'oq')); }
  function holat(b) { var x = yoniq(), n = t(x ? 'och' : 'yoq'); if (b.title === n) return; b.setAttribute('aria-pressed', x); b.title = n; b.setAttribute('aria-label', n); }
  function tugmalar() {
    TUR.forEach(function (r) {
      if (!r.tugma) return; [].forEach.call(D.querySelectorAll(r.tugma[0]), function (j) {
        var b = j.querySelector('.eh-sozb'); if (!b) {
          uslub(); b = el('button', 'eh-sozb ' + r.tugma[2]); b.style.cssText = 'display:inline-grid;place-items:center;flex:none'; b.appendChild(svg('k')); b.onclick = function (e) { e.stopPropagation(); almash(!yoniq()); };
          var o = j.querySelector(r.tugma[1]); while (o && o.parentNode !== j) o = o.parentNode; if (o && r.tugma[3]) o = o.nextSibling; j.insertBefore(b, o || null);
        } holat(b);
      });
    });
  }
  window.SozOyna = { ol: ol, top: top, yop: yop, almash: almash, yoniq: yoniq };
  if (FAQAT) { ol().catch(function () { /* keyingi bosishda qayta uriniladi */ }); return; }
  function bosh() {
    D.addEventListener('click', bosildi); D.addEventListener('keydown', function (e) { if (oyna && e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); yop(); } else if (oyna && /^(Arrow|Page)/.test(e.key)) yop(); }, true);
    D.addEventListener('selectionchange', function () { if (oyna && ochiq() && !oyna.contains(getSelection().anchorNode)) yop(); });
    addEventListener('scroll', function (e) { if (oyna && !oyna.contains(e.target)) yop(); }, true); addEventListener('resize', yop); D.addEventListener('fullscreenchange', yop); addEventListener('hashchange', yop);
    var k = 0; new MutationObserver(function () { if (!k) { k = 1; requestAnimationFrame(function () { k = 0; tugmalar(); if (oyna && belgi && !D.contains([].concat(Array.from(belgi))[0].startContainer)) yop(); }); } }).observe(D.body, { childList: true, subtree: true }); tugmalar();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', bosh); else bosh();
})();
