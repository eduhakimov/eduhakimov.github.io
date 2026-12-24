/* Bosh sahifadagi sinov maydoni: har kirganda navbatdagi sinov chiqadi.
   Yangi sinov qo'shish: T ga matn (uz, en, ru, zh) va S ga { id, href, qur(maydon) } yoziladi.
   qur() tozalovchi funksiya qaytarishi mumkin. Uslubi sinov.css da. */
(function () {
  'use strict';
  var sn = document.getElementById('sinov');
  if (!sn) return;
  var $ = function (q) { return sn.querySelector(q); };
  var h = $('h1'), p = $('.sn-p'), nt = $('.sn-n'), link = $('.sn-l'), btn = $('.sn-k'), may = $('.sn-t');
  var sokin = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var KEY = 'eduhakimov.sinov', LG = ['uz', 'en', 'ru', 'zh'];
  var T = {
    yana: ["Boshqa sinov", 'Another challenge', 'Другое задание', '换一个'],
    'naqsh.h': ["Bitta chiziqdan naqsh yarating", 'Turn one line into a pattern', 'Создайте узор из одной линии', '用一条线画出图案'],
    'naqsh.p': ["Sichqonchani yurgizing yoki barmog'ingizni suring. Har harakatingiz 24 marta takrorlanadi.", 'Move the mouse or drag a finger. Every move is repeated 24 times.', 'Двигайте мышью или пальцем. Каждое движение повторится 24 раза.', '移动鼠标或用手指滑动，每一笔都会重复 24 次。'],
    'naqsh.l': ["Naqsh ustasini ochish", 'Open the pattern workshop', 'Открыть мастерскую узоров', '打开图案工坊'],
    'chiroq.h': ["Chiroqni yoqa olasizmi?", 'Can you light the lamp?', 'Сможете зажечь лампу?', '你能点亮这盏灯吗？'],
    'chiroq.p': ["Kalitlarni bosib to'g'ri holatini toping. Kompyuter ham ichida shu usulda hisoblaydi.", 'Flip the switches until it works. A computer calculates the same way inside.', 'Переключайте тумблеры и найдите нужное положение. Компьютер внутри считает так же.', '拨动开关，找到正确组合。计算机内部也是这样运算的。'],
    'chiroq.l': ["Kompyuter qanday tuzilgan", 'How a computer is built', 'Как устроен компьютер', '计算机是如何构成的'],
    'chiroq.y': ["Yondi! Kalitni {n} marta bosdingiz.", 'It is on! You used {n} flips.', 'Горит! Переключений: {n}.', '亮了！共拨动 {n} 次。'],
    'chiroq.va': ['VA', 'AND', 'И', '与'], 'chiroq.xor': ['FAQAT BIRI', 'ONLY ONE', 'ОДИН ИЗ', '仅其一'], 'chiroq.nor': ['HECH BIRI', 'NONE', 'НИ ОДНОГО', '都不'], 'chiroq.kal': ['Kalit', 'Switch', 'Тумблер', '开关'],
    'rang.h': ["Shu rangni topa olasizmi?", 'Can you match this colour?', 'Сможете подобрать этот цвет?', '你能调出这个颜色吗？'],
    'rang.p': ["Chap yarmi namuna, o'ng yarmi sizniki. Ekrandagi hamma rang shu uchtasidan yasaladi.", 'The left half is the sample, the right half is yours. Every colour on screen is made of these three.', 'Слева образец, справа ваш цвет. Любой цвет на экране состоит из этих трёх.', '左半是样本，右半是你的。屏幕上的所有颜色都由这三种组成。'],
    'rang.l': ["Kompyuter grafikasi darslari", 'Computer graphics lessons', 'Уроки компьютерной графики', '计算机图形学课程'],
    'rang.m': ["O'xshashlik: {n}%", 'Match: {n}%', 'Совпадение: {n}%', '相似度：{n}%'],
    'rang.y': ["Topdingiz! O'xshashlik {n}%.", 'Got it! {n}% match.', 'Есть! Совпадение {n}%.', '成功！相似度 {n}%。'],
    'rang.r': ['Qizil', 'Red', 'Красный', '红'], 'rang.g': ['Yashil', 'Green', 'Зелёный', '绿'], 'rang.b': ["Ko'k", 'Blue', 'Синий', '蓝'],
    'sara.h': ["Nechta almashtirishda tartiblaysiz?", 'How few swaps do you need?', 'За сколько обменов отсортируете?', '最少交换几次能排好？'],
    'sara.p': ["Ikki ustunni ketma-ket bosing, joyi almashadi. Pastdan balandga qarab tering.", 'Tap two bars one after another to swap them. Sort from shortest to tallest.', 'Нажмите два столбца по очереди, и они поменяются местами. Расставьте от низкого к высокому.', '依次点击两根柱子即可交换。请从矮到高排列。'],
    'sara.l': ["Algoritmlar darsi", 'Algorithms course', 'Курс алгоритмов', '算法课程'],
    'sara.m': ["Almashtirish: {n}. Eng kami {m}.", 'Swaps: {n}. Best possible: {m}.', 'Обменов: {n}. Минимум: {m}.', '已交换 {n} 次，最少 {m} 次。'],
    'sara.y': ["Tartiblandi! {n} ta almashtirish, eng kami {m}.", 'Sorted! {n} swaps, best possible {m}.', 'Готово! Обменов: {n}, минимум {m}.', '完成！用了 {n} 次，最少 {m} 次。'],
    'sara.z': ["Mukammal! Bundan kam almashtirib bo'lmaydi: {n}.", 'Perfect! It cannot be done in fewer than {n}.', 'Идеально! Меньше {n} невозможно.', '完美！不可能少于 {n} 次。'],
    'tez.h': ["Klaviaturada qanchalik tezsiz?", 'How fast can you type?', 'Как быстро вы печатаете?', '你打字有多快？'],
    'tez.p': ["Gapni ko'chirib yozing. Vaqt birinchi harfdan boshlanadi.", 'Type the sentence. The clock starts with your first letter.', 'Перепечатайте фразу. Время пойдёт с первой буквы.', '照着输入这句话，从第一个字母开始计时。'],
    'tez.l': ["Tez yozish trenajyori", 'Typing trainer', 'Тренажёр набора', '打字练习'],
    'tez.b': ["Boshlash uchun shu yerni bosing", 'Tap here to start', 'Нажмите здесь, чтобы начать', '点击此处开始'],
    'tez.m': ["Daqiqasiga {n} ta belgi", '{n} characters per minute', 'Знаков в минуту: {n}', '每分钟 {n} 个字符'],
    'tez.y': ["Tayyor! Daqiqasiga {n} ta belgi, xato {m} ta.", 'Done! {n} characters per minute, {m} mistakes.', 'Готово! Знаков в минуту: {n}, ошибок: {m}.', '完成！每分钟 {n} 个字符，错误 {m} 个。'],
    'juft.h': ["Beshta so'zni xatosiz juftlaysizmi?", 'Can you match all five words?', 'Соедините пять слов без ошибок?', '你能一次配对五个词吗？'],
    'juft.p': ["Avval inglizcha so'zni, keyin tarjimasini bosing.", 'Tap an English word, then its Uzbek translation.', 'Нажмите английское слово, затем перевод.', '先点英文单词，再点它的翻译。'],
    'juft.l': ["43 kunlik lug'at kursi", '43-day vocabulary course', '43-дневный курс лексики', '43 天词汇课程'],
    'juft.y': ["Hammasi topildi! {n} soniya, xato {m} ta.", 'All matched! {n} seconds, {m} mistakes.', 'Всё верно! Секунд: {n}, ошибок: {m}.', '全部配对！{n} 秒，错误 {m} 次。']
  };
  var GAP = [
    ["Bilim olish hech qachon kech emas.", "Har kuni bir qadam oldinga yuring.", "Savol bergan odam yo'ldan adashmaydi.", "Kitob eng yaxshi do'st bo'la oladi."],
    ['Small steps every day add up.', 'Curious people never stop learning.', 'A good question opens many doors.'],
    ['Учиться никогда не поздно.', 'Каждый день делай шаг вперёд.', 'Хороший вопрос открывает двери.'],
    ['Small steps every day add up.', 'Curious people never stop learning.']];
  var SOZ = ['bridge|ko\'prik|мост|桥', 'cloud|bulut|облако|云', 'mirror|oyna|зеркало|镜子', 'honey|asal|мёд|蜂蜜', 'shadow|soya|тень|影子', 'journey|sayohat|путешествие|旅程', 'wisdom|donolik|мудрость|智慧', 'spring|bahor|весна|春天', 'kitchen|oshxona|кухня|厨房', 'island|orol|остров|岛', 'bread|non|хлеб|面包', 'feather|pat|перо|羽毛', 'courage|jasorat|смелость|勇气', 'silver|kumush|серебро|银', 'weather|ob-havo|погода|天气', 'neighbour|qo\'shni|сосед|邻居', 'borrow|qarz olmoq|одолжить|借入', 'forget|unutmoq|забыть|忘记', 'laugh|kulmoq|смеяться|笑', 'choose|tanlamoq|выбирать|选择', 'thunder|momaqaldiroq|гром|雷', 'needle|igna|игла|针', 'wheel|g\'ildirak|колесо|轮子', 'harvest|hosil|урожай|收成'];

  var til = function () { var i = LG.indexOf(window.I18N ? I18N.lang() : 'uz'); return i < 0 ? 0 : i; };
  function t(k, v) { return T[k][til()].replace(/\{(\w)\}/g, function (_, x) { return v[x]; }); }
  function el(tag, cls, matn) { var e = document.createElement(tag); if (cls) e.className = cls; if (matn != null) e.textContent = matn; return e; }
  function aral(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.random() * (i + 1) | 0, x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  var tanla = function (a) { return a[Math.random() * a.length | 0]; };
  function ayt(k, v, yutdi) {
    nt.textContent = k ? t(k, v) : '';
    if (yutdi) { sn.classList.remove('yut'); void sn.offsetWidth; sn.classList.add('yut'); }
  }

  /* ---------- naqsh ---------- */
  function naqsh() {
    var c = el('canvas'), x = c.getContext('2d'), W, H, X, Y, R, raf = 0, kadr = 0, korin = true, old = null, oxirgi = -1e9, a = Math.random() * 6, f = 0;
    var rang = getComputedStyle(sn), A = [rang.getPropertyValue('--acc').trim(), rang.getPropertyValue('--acc2').trim(), '#ffe9d2'];
    c.setAttribute('aria-hidden', 'true'); sn.insertBefore(c, sn.firstChild); may.classList.add('chiz');
    function olch() {
      var s = sn.getBoundingClientRect(), m = may.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
      W = s.width; H = s.height; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
      X = m.left - s.left + m.width / 2; Y = m.top - s.top + m.height / 2; R = Math.min(m.width, m.height) * .5; old = null; x.lineCap = 'round';
    }
    function chiz(p0, p1) {
      var r = Math.hypot(p1[0], p1[1]) / R;
      for (var q = 0; q < 2; q++) {
        x.strokeStyle = A[q ? (r < .4 ? 2 : r < .8 ? 1 : 0) : 0]; x.globalAlpha = q ? .95 : .16; x.lineWidth = q ? 1.7 : 8; x.beginPath();
        for (var k = 0; k < 12; k++) for (var o = -1; o < 2; o += 2) {
          var b = k * Math.PI / 6, C = Math.cos(b), S = Math.sin(b);
          x.moveTo(X + p0[0] * C - p0[1] * o * S, Y + p0[0] * S + p0[1] * o * C); x.lineTo(X + p1[0] * C - p1[1] * o * S, Y + p1[0] * S + p1[1] * o * C);
        }
        x.stroke();
      }
      x.globalAlpha = 1;
    }
    function nuqta() { /* o'zi chizadigan qalam */
      var r = R * (.56 + .4 * Math.sin(f * 2.4 + a) * Math.cos(f * .37)), g = f * .5 + .5 * Math.sin(f * 1.7 + a);
      f += .02; return [r * Math.cos(g), r * Math.sin(g)];
    }
    function sun() { x.globalCompositeOperation = 'destination-out'; x.fillStyle = 'rgba(0,0,0,.024)'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; }
    function yur() {
      raf = 0; if (!korin) return;
      if (++kadr % 9 === 0) sun();
      if (performance.now() - oxirgi > 2600) { var n = nuqta(); if (old) chiz(old, n); old = n; }
      raf = requestAnimationFrame(yur);
    }
    function mv(e) {
      if (e.pointerType !== 'mouse' && !e.buttons) return;
      var s = sn.getBoundingClientRect(), n = [e.clientX - s.left - X, e.clientY - s.top - Y], y = performance.now();
      if (y - oxirgi > 300) old = null;
      if (old) chiz(old, n); old = n; oxirgi = y;
    }
    function dn(e) { old = null; if (may.setPointerCapture) try { may.setPointerCapture(e.pointerId); } catch (_) { /* */ } }
    may.addEventListener('pointermove', mv); may.addEventListener('pointerdown', dn);
    olch(); if (window.document.fonts) document.fonts.ready.then(function () { if (c.isConnected) olch(); });
    window.addEventListener('resize', olch);
    var io = null;
    if (sokin) { for (var i = 0; i < 700; i++) { var n = nuqta(); if (old) chiz(old, n); old = n; } } else {
      for (i = 0; i < 260; i++) { n = nuqta(); if (old) chiz(old, n); old = n; }
      io = new IntersectionObserver(function (v) { korin = v[0].isIntersecting; if (korin && !raf) raf = requestAnimationFrame(yur); }); io.observe(sn);
    }
    return function () { korin = false; cancelAnimationFrame(raf); if (io) io.disconnect(); window.removeEventListener('resize', olch); may.removeEventListener('pointermove', mv); may.removeEventListener('pointerdown', dn); may.classList.remove('chiz'); c.remove(); };
  }

  /* ---------- mantiqiy sxema ---------- */
  function chiroq() {
    var op = tanla(['va', 'xor', 'nor']), teskari = Math.random() < .5, n = 0, tugadi = false, st;
    var G = { va: function (a, b) { return a && b; }, xor: function (a, b) { return a !== b; }, nor: function (a, b) { return !a && !b; } }[op];
    var hisob = function (s) { var g = G(s[0], s[1]), v = teskari ? !s[2] : s[2]; return [g, v, g && v]; };
    var hol = []; for (var i = 0; i < 8; i++) { var s = [!!(i & 1), !!(i & 2), !!(i & 4)], r = hisob(s); if (!r[0] && !r[1]) hol.push(s); } st = tanla(hol).slice();
    var K = [55, 145, 262], sh = '';
    K.forEach(function (y, i) { sh += '<g class="k" tabindex="0" role="switch" data-i="' + i + '" aria-label="' + t('chiroq.kal') + ' ' + (i + 1) + '"><rect x="-8" y="' + (y - 34) + '" width="100" height="68" fill="transparent"/><rect class="y" x="4" y="' + (y - 21) + '" width="76" height="42" rx="21"/><circle class="d" cx="25" cy="' + y + '" r="15"/></g>'; });
    may.innerHTML = '<svg class="mq" viewBox="-8 0 556 320"><path class="w" d="M82 55H130V80H168"/><path class="w" d="M82 145H130V120H168"/><path class="w" d="M82 262H' + (teskari ? 168 : 290) + (teskari ? '' : 'V200H322') + '"/>' +
      (teskari ? '<path class="w" d="M252 262H290V200H322"/><g class="g"><rect x="168" y="238" width="84" height="48" rx="14"/><text x="210" y="262">' + ['EMAS', 'NOT', 'НЕ', '非'][til()] + '</text></g>' : '') +
      '<path class="w" d="M290 100H306V160H322"/><path class="w" d="M398 180H444"/><g class="g"><rect x="168" y="62" width="122" height="76" rx="18"/><text x="229" y="100" textLength="' + (op === 'va' || til() === 3 ? '' : 100) + '" lengthAdjust="spacingAndGlyphs">' + t('chiroq.' + op) + '</text><rect x="322" y="142" width="76" height="76" rx="18"/><text x="360" y="180">' + t('chiroq.va') + '</text></g><path class="c" d="M487 116a47 47 0 0 1 27 85c-6 5-8 10-8 17h-38c0-7-2-12-8-17a47 47 0 0 1 27-85z"/><path d="M471 231h32M476 243h22" fill="none" stroke="#b9b1a6" stroke-width="7" stroke-linecap="round"/>' + sh + '</svg>';
    var w = may.querySelectorAll('.w'), k = may.querySelectorAll('.k'), c = may.querySelector('.c');
    may.querySelectorAll('[textLength=""]').forEach(function (e) { e.removeAttribute('textLength'); });
    function chiq() {
      var r = hisob(st), h = teskari ? [st[0], st[1], st[2], r[1], r[0], r[2]] : [st[0], st[1], st[2], r[0], r[2]];
      w.forEach(function (e, i) { e.classList.toggle('on', !!h[i]); });
      k.forEach(function (e, i) { e.classList.toggle('on', st[i]); e.setAttribute('aria-checked', st[i]); });
      c.classList.toggle('on', r[2]);
      if (r[2] && !tugadi) { tugadi = true; ayt('chiroq.y', { n: n }, true); }
    }
    function bos(e) { var g = e.target.closest('.k'); if (!g) return; if (!tugadi) n++; st[+g.dataset.i] = !st[+g.dataset.i]; chiq(); }
    may.firstChild.addEventListener('click', bos);
    may.firstChild.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); bos(e); } });
    chiq();
  }

  /* ---------- rang ---------- */
  function rang() {
    var N, M = [128, 128, 128], tugadi = false;
    do { N = [0, 1, 2].map(function () { return Math.random() * 256 | 0; }); } while (Math.max.apply(0, N) - Math.min.apply(0, N) < 110);
    var d = el('div', 'rg'), dd = el('div', 'rg-d'), a = el('i'), b = el('i'), s = el('div', 'rg-s'); dd.append(a, b); d.append(dd, s); may.append(d);
    a.style.background = 'rgb(' + N + ')';
    function foiz() { return Math.round(100 - Math.hypot(N[0] - M[0], N[1] - M[1], N[2] - M[2]) / 3); }
    function chiq() { b.style.background = 'rgb(' + M + ')'; var f = Math.max(0, foiz()); if (f >= 93 && !tugadi) { tugadi = true; ayt('rang.y', { n: f }, true); } else ayt(tugadi && f >= 93 ? 'rang.y' : 'rang.m', { n: f }); }
    ['r', 'g', 'b'].forEach(function (k, i) {
      var l = el('label', '', t('rang.' + k)), q = el('input'); q.type = 'range'; q.min = 0; q.max = 255; q.value = 128; q.style.setProperty('--c', ['#ff3b30', '#34d058', '#3b82ff'][i]);
      q.oninput = function () { M[i] = +q.value; chiq(); }; l.append(q); s.append(l);
    });
    chiq();
  }

  /* ---------- saralash ---------- */
  function sara() {
    var a, n = 0, m, tan = -1, tugadi = false, B = {};
    function eng(a) { var k = 0, u = []; a.forEach(function (_, i) { if (u[i]) return; k++; while (!u[i]) { u[i] = 1; i = a[i]; } }); return a.length - k; }
    do { a = aral([0, 1, 2, 3, 4, 5, 6]); m = eng(a); } while (m < 4 || m > 5);
    var d = el('div', 'sr'); may.append(d);
    a.forEach(function (v) {
      var b = el('button'); b.type = 'button'; b.append(el('i', '', v + 1)); b.style.setProperty('--h', 28 + v * 11.6 + '%'); d.append(b); B[v] = b;
      b.onclick = function () {
        if (tugadi) return; var i = a.indexOf(v);
        if (tan < 0) { tan = i; b.classList.add('t'); return; }
        B[a[tan]].classList.remove('t');
        if (tan !== i) { a[i] = a[tan]; a[tan] = v; n++; }
        tan = -1; chiq();
      };
    });
    function chiq() {
      a.forEach(function (v, i) { B[v].style.setProperty('--i', i); });
      if (a.every(function (v, i) { return v === i; })) { tugadi = true; ayt(n <= m ? 'sara.z' : 'sara.y', { n: n, m: m }, true); } else ayt('sara.m', { n: n, m: m });
    }
    chiq();
  }

  /* ---------- tez yozish ---------- */
  function tez() {
    var g = tanla(GAP[til()]), d = el('div', 'tz'), q = el('p'), inp = el('input'), t0 = 0, xato = 0, uz = 0, tugadi = false;
    var tek = function (s) { return s.replace(/[\u2018\u2019\u02bb\u02bc`\u00b4]/g, "'").replace(/ё/g, 'е').toLowerCase(); };
    d.dataset.b = t('tez.b'); inp.type = 'text'; inp.maxLength = g.length; inp.setAttribute('aria-label', g); inp.autocomplete = 'off'; inp.spellcheck = false; inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('autocorrect', 'off');
    g.split('').forEach(function (c) { q.append(el('span', '', c)); }); d.append(q, inp); may.append(d);
    q.firstChild.className = 'hz';
    inp.oninput = function () {
      if (tugadi) return; var v = inp.value, y = performance.now(), ok = true; if (!t0 && v) t0 = y;
      [].forEach.call(q.children, function (s, i) { var r = i < v.length ? (tek(v[i]) === tek(g[i]) ? 'ok' : 'xa') : i === v.length ? 'hz' : ''; if (r === 'xa') { ok = false; if (i >= uz) xato++; } s.className = r; });
      uz = v.length; var f = y - t0 > 400 ? Math.round(v.length / (y - t0) * 60000) : 0;
      if (ok && v.length === g.length) { tugadi = true; inp.blur(); ayt('tez.y', { n: f, m: xato }, true); } else if (f) ayt('tez.m', { n: f });
    };
  }

  /* ---------- so'z juftlash ---------- */
  function juft() {
    var L = til() || 1, W = aral(SOZ).slice(0, 5).map(function (s) { return s.split('|'); }), ust = til() < 2 ? 1 : L, tan = null, xato = 0, bor = 0, t0 = 0;
    var d = el('div', 'jf'), o = aral([0, 1, 2, 3, 4]); may.append(d);
    function tug(i, chap) {
      var b = el('button', '', W[i][chap ? 0 : ust]); b.type = 'button'; if (chap) b.lang = 'en';
      b.onclick = function () {
        if (b.classList.contains('ok')) return; if (!t0) t0 = performance.now();
        if (tan && tan.chap !== chap) {
          tan.b.classList.remove('t');
          if (tan.i === i) { b.classList.add('ok'); tan.b.classList.add('ok'); if (++bor === 5) ayt('juft.y', { n: Math.round((performance.now() - t0) / 1000), m: xato }, true); }
          else { xato++; [b, tan.b].forEach(function (e) { e.classList.remove('xa'); void e.offsetWidth; e.classList.add('xa'); }); }
          tan = null; return;
        }
        if (tan) tan.b.classList.remove('t'); tan = { i: i, chap: chap, b: b }; b.classList.add('t');
      };
      return b;
    }
    for (var i = 0; i < 5; i++) d.append(tug(i, true), tug(o[i], false));
  }

  var S = [['naqsh', '/naqsh-ustasi/', naqsh], ['chiroq', '/kompyuter-tashkil-etish/', chiroq], ['rang', '/grafika/', rang], ['sara', '/algoritmlar/', sara], ['juft', '/lingvix-vocabulary/', juft], ['tez', '/tez-yozish/', tez]];
  var i = 0, toz = null;
  try { i = (+localStorage.getItem(KEY) || 0) % S.length; } catch (e) { /* */ }
  var so = /[?&]sinov=(\w+)/.exec(location.search); if (so) S.forEach(function (x, k) { if (x[0] === so[1]) i = k; });
  function kor() {
    if (toz) { toz(); toz = null; } may.textContent = ''; ayt(''); sn.classList.remove('yut');
    var s = S[i]; sn.dataset.s = s[0];
    h.textContent = t(s[0] + '.h'); p.textContent = t(s[0] + '.p'); link.textContent = t(s[0] + '.l'); link.href = s[1]; btn.firstChild.textContent = t('yana');
    toz = s[2]() || null;
    try { localStorage.setItem(KEY, (i + 1) % S.length); } catch (e) { /* */ }
  }
  [h, p, link, btn.firstChild].forEach(function (e) { e.removeAttribute('data-i18n'); });
  btn.onclick = function () { i = (i + 1) % S.length; kor(); };
  if (window.I18N) I18N.on(kor);
  sn.classList.add('tayyor'); kor();
})();
