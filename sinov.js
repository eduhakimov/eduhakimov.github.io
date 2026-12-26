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
    tek: ['Tekshirish', 'Check', 'Проверить', '检查'], bosh: ['Boshlash', 'Start', 'Начать', '开始'], royxat: ["O'yinlar", 'Games', 'Игры', '游戏'],
    'naqsh.n': ['Naqsh', 'Pattern', 'Узор', '图案'], 'chiroq.n': ['Chiroq', 'Lamp', 'Лампа', '电灯'], 'rang.n': ['Rang', 'Colour', 'Цвет', '颜色'], 'sara.n': ['Saralash', 'Sorting', 'Сортировка', '排序'], 'tez.n': ['Tez yozish', 'Typing', 'Печать', '打字'], 'juft.n': ["So'z juftlash", 'Word pairs', 'Пары слов', '单词配对'],
    'ikki.n': ['Ikkilik son', 'Binary', 'Двоичный код', '二进制'],
    'ikki.h': ["Sonni 0 va 1 bilan yoza olasizmi?", 'Can you write it in 0s and 1s?', 'Запишете число нулями и единицами?', '你能用 0 和 1 写出这个数吗？'],
    'ikki.p': ["Kataklarni yoqib, yig'indini shu songa tenglang. Kompyuter hamma sonni shunday saqlaydi.", 'Turn cells on until they add up to the number. A computer stores every number this way.', 'Включайте ячейки, чтобы их сумма дала это число. Так компьютер хранит любые числа.', '点亮格子，让总和等于这个数。计算机就是这样存储数字的。'],
    'ikki.l': ["Kompyuter savodxonligi", 'Computer literacy', 'Компьютерная грамотность', '计算机基础'],
    'ikki.m': ["Hozir: {n}", 'Now: {n}', 'Сейчас: {n}', '当前：{n}'], 'ikki.y': ["To'g'ri! {n} ikkilikda {m} bo'ladi.", 'Correct! {n} is {m} in binary.', 'Верно! {n} в двоичной системе: {m}.', '正确！{n} 的二进制是 {m}。'],
    'shifr.n': ['Shifr', 'Cipher', 'Шифр', '密码'],
    'shifr.h': ["Maxfiy so'zni o'qiy olasizmi?", 'Can you read the secret word?', 'Прочтёте тайное слово?', '你能读出密文吗？'],
    'shifr.p': ["Hamma harf alifboda bir xil qadamga surilgan. Yuli Sezar xatlarini shu usulda yashirgan.", 'Every letter is shifted by the same number of steps. Julius Caesar hid his letters this way.', 'Все буквы сдвинуты по алфавиту на одно число шагов. Так прятал письма Юлий Цезарь.', '每个字母都移动了相同的步数。凯撒就是这样加密信件的（英文单词）。'],
    'shifr.l': ["Tarmoq boshqaruvi kursi", 'Network management course', 'Курс управления сетями', '网络管理课程'],
    'shifr.s': ['Qadam', 'Shift', 'Сдвиг', '步数'], 'shifr.y': ["Ochildi! Kalit {n} qadam ekan.", 'Unlocked! The key is {n} steps.', 'Открыто! Ключ: {n}.', '解开了！密钥是 {n} 步。'],
    'yol.n': ["Qisqa yo'l", 'Short path', 'Короткий путь', '最短路'],
    'yol.h': ["Eng qisqa yo'lni topasizmi?", 'Can you find the shortest path?', 'Найдёте кратчайший путь?', '你能找到最短路径吗？'],
    'yol.p': ["A dan B gacha nuqtalarni ketma-ket bosing. Yozilgan sonlar yig'indisi eng kam bo'lsin.", 'Tap the points from A to B. Keep the sum of the numbers as small as you can.', 'Нажимайте точки от A до B. Сумма чисел должна быть наименьшей.', '从 A 依次点到 B，让数字之和最小。'],
    'yol.l': ["Kompyuter tarmoqlari kursi", 'Computer networks course', 'Курс компьютерных сетей', '计算机网络课程'],
    'yol.m': ["Bosib o'tildi: {n}", 'Travelled: {n}', 'Пройдено: {n}', '已走：{n}'], 'yol.x': ["Yetdingiz: {n}. Bundan qisqasi ham bor. A ni bosib qayta urining.", 'You made it: {n}. There is a shorter one. Tap A to retry.', 'Дошли: {n}. Есть путь короче. Нажмите A и попробуйте снова.', '到达：{n}。还有更短的，点 A 重试。'], 'yol.y': ["Eng qisqa yo'l shu: {n}!", 'That is the shortest: {n}!', 'Это кратчайший путь: {n}!', '这就是最短路径：{n}！'],
    'kod.n': ['Kod xatosi', 'Code bug', 'Ошибка в коде', '代码错误'],
    'kod.h': ["Koddagi xatoni topa olasizmi?", 'Can you spot the bug?', 'Найдёте ошибку в коде?', '你能找出代码里的错误吗？'],
    'kod.p': ["Dastur bitta satr sababli noto'g'ri ishlayapti. O'sha satrni bosing.", 'One line breaks this program. Tap that line.', 'Программу портит одна строка. Нажмите на неё.', '有一行代码出错了，请点击那一行。'],
    'kod.l': ["Dasturlash kursi", 'Programming course', 'Курс программирования', '编程课程'], 'kod.x': ["Bu satr to'g'ri. Yana qarang.", 'That line is fine. Look again.', 'Эта строка верна. Посмотрите ещё.', '这一行没错，再看看。'],
    'harf.n': ["Harf oralig'i", 'Letter spacing', 'Кернинг', '字距'],
    'harf.h': ["Harfni o'z joyiga qo'ya olasizmi?", 'Can you place the letter right?', 'Поставите букву на место?', '你能把字母放到正确位置吗？'],
    'harf.p': ["Rangli harfni suring, oraliqlar ko'zga teng ko'rinsin. Dizaynerlar logotipda shunday ishlaydi.", 'Drag the coloured letter until the gaps look even. Designers do this in logos.', 'Двигайте цветную букву, пока промежутки не станут ровными на глаз. Так дизайнеры делают логотипы.', '拖动彩色字母，让间距看起来均匀。设计师做标志时就是这样调整的。'],
    'harf.l': ["InDesign darslari", 'InDesign lessons', 'Уроки InDesign', 'InDesign 课程'], 'harf.y': ["Ko'zingiz o'tkir! Aniqlik {n}%.", 'Sharp eye! {n}% accurate.', 'Глаз-алмаз! Точность {n}%.', '好眼力！准确度 {n}%。'], 'harf.x': ["Aniqlik {n}%. To'g'ri joyi chiziq bilan ko'rsatildi.", '{n}% accurate. The outline shows the right place.', 'Точность {n}%. Контур показывает верное место.', '准确度 {n}%。轮廓是正确位置。'],
    'gap.n': ['Gap tuzish', 'Sentence', 'Предложение', '造句'],
    'gap.h': ["Inglizcha gapni tuza olasizmi?", 'Can you build the sentence?', 'Соберёте английское предложение?', '你能拼出英文句子吗？'],
    'gap.p': ["So'zlarni to'g'ri tartibda bosing.", 'Tap the words in the right order.', 'Нажимайте слова в правильном порядке.', '按正确顺序点击单词。'],
    'gap.l': ["Ingliz tili grammatikasi", 'English grammar', 'Английская грамматика', '英语语法'], 'gap.y': ["Gap tayyor! Xato {m} ta.", 'Done! {m} mistakes.', 'Готово! Ошибок: {m}.', '完成！错误 {m} 次。'],
    'xotira.n': ['Xotira', 'Memory', 'Память', '记忆'],
    'xotira.h': ["Nechta qadamni eslab qolasiz?", 'How many steps can you remember?', 'Сколько шагов вы запомните?', '你能记住几步？'],
    'xotira.p': ["Kataklar qaysi tartibda yonsa, shu tartibda bosing. Har safar bittaga uzayadi.", 'Repeat the order in which the cells light up. It gets one longer each time.', 'Повторите порядок, в котором загораются клетки. Каждый раз он длиннее на один.', '按格子亮起的顺序点击，每轮多一步。'],
    'xotira.l': ["Sun'iy intellekt kursi", 'Artificial intelligence course', 'Курс искусственного интеллекта', '人工智能课程'],
    'xotira.k': ["Eslab qoling: {n} ta", 'Watch: {n} steps', 'Запоминайте: {n}', '请记住：{n} 步'], 'xotira.b': ["Endi siz: {n} ta", 'Your turn: {n} steps', 'Ваш ход: {n}', '轮到你：{n} 步'], 'xotira.y': ["Zo'r! {n} ta qadamni esladingiz.", 'Great! You remembered {n} steps.', 'Отлично! Вы запомнили шагов: {n}.', '真棒！你记住了 {n} 步。'], 'xotira.x': ["Adashdingiz. Natija: {n} ta qadam.", 'Missed. Your result: {n} steps.', 'Ошибка. Ваш результат: {n}.', '错了。成绩：{n} 步。'],
    'burch.n': ['Burchak', 'Angle', 'Угол', '角度'],
    'burch.h': ["Burchakni ko'z bilan topasizmi?", 'Can you judge an angle by eye?', 'Определите угол на глаз?', '你能目测角度吗？'],
    'burch.p': ["Nuqtani surib, burchakni shu darajaga keltiring.", 'Drag the point until the angle matches the number.', 'Двигайте точку, пока угол не станет равен числу.', '拖动圆点，使角度等于这个数。'],
    'burch.l': ["Animatsiya kursi", 'Animation course', 'Курс анимации', '动画课程'], 'burch.y': ["Ajoyib! Siz {n}° qo'ydingiz, farq {m}°.", 'Excellent! You set {n}°, off by {m}°.', 'Отлично! У вас {n}°, разница {m}°.', '太棒了！你放在 {n}°，相差 {m}°。'], 'burch.x': ["Siz {n}° qo'ydingiz, farq {m}°. Yana urinib ko'ring.", 'You set {n}°, off by {m}°. Try again.', 'У вас {n}°, разница {m}°. Попробуйте ещё.', '你放在 {n}°，相差 {m}°。再试一次。'],
    'juft.h': ["Beshta so'zni xatosiz juftlaysizmi?", 'Can you match all five words?', 'Соедините пять слов без ошибок?', '你能一次配对五个词吗？'],
    'juft.p': ["Avval inglizcha so'zni, keyin tarjimasini bosing.", 'Tap an English word, then its Uzbek translation.', 'Нажмите английское слово, затем перевод.', '先点英文单词，再点它的翻译。'],
    'juft.l': ["45 kunlik lug'at kursi", '45-day vocabulary course', '45-дневный курс лексики', '45 天词汇课程'],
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
    if (yutdi) { belgila(); sn.classList.remove('yut'); void sn.offsetWidth; sn.classList.add('yut'); }
  }

  /* ---------- naqsh ---------- */
  function naqsh() {
    var c = el('canvas'), x = c.getContext('2d'), W, H, X, Y, R, raf = 0, kadr = 0, korin = true, old = null, oxirgi = -1e9, a = Math.random() * 6, f = 0;
    var rang = getComputedStyle(sn), A = [rang.getPropertyValue('--n1').trim(), rang.getPropertyValue('--n2').trim(), rang.getPropertyValue('--n3').trim()];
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
      '<path class="w" d="M290 100H306V160H322"/><path class="w" d="M398 180H444"/><g class="g"><rect x="168" y="62" width="122" height="76" rx="18"/><text x="229" y="100" textLength="' + (op === 'va' || til() === 3 ? '' : 100) + '" lengthAdjust="spacingAndGlyphs">' + t('chiroq.' + op) + '</text><rect x="322" y="142" width="76" height="76" rx="18"/><text x="360" y="180">' + t('chiroq.va') + '</text></g><path class="c" d="M487 116a47 47 0 0 1 27 85c-6 5-8 10-8 17h-38c0-7-2-12-8-17a47 47 0 0 1 27-85z"/><path d="M471 231h32M476 243h22" fill="none" stroke="var(--mut)" stroke-width="7" stroke-linecap="round"/>' + sh + '</svg>';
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

  function tugma(k, f) { var b = el('button', 'sn-c', t(k)); b.type = 'button'; b.onclick = f; return b; }
  function silkit(b) { b.classList.remove('xa'); void b.offsetWidth; b.classList.add('xa'); }

  /* ---------- ikkilik son ---------- */
  function ikki() {
    var N, st = [0, 0, 0, 0, 0, 0], tugadi = false, d = el('div', 'oy'), q = el('div', 'ik');
    do { N = 9 + Math.random() * 54 | 0; } while (N.toString(2).replace(/0/g, '').length < 2);
    d.append(el('div', 'oy-n', N), q); may.append(d);
    st.forEach(function (_, i) {
      var v = 32 >> i, b = el('button'), k = el('i', '', '0'); b.type = 'button'; b.append(k, document.createTextNode(v)); b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', v); q.append(b);
      b.onclick = function () { if (tugadi) return; st[i] ^= 1; k.textContent = st[i]; b.setAttribute('aria-pressed', !!st[i]); chiq(); };
    });
    function chiq() { var n = st.reduce(function (a, x, i) { return a + x * (32 >> i); }, 0); if (n === N) { tugadi = true; ayt('ikki.y', { n: N, m: N.toString(2) }, true); } else ayt('ikki.m', { n: n }); }
    chiq();
  }

  /* ---------- Sezar shifri ---------- */
  var SHZ = [['KITOB', 'BAHOR', 'DARAXT', 'MAKTAB', 'SAVOL', 'DAFTAR', 'BILIM', 'SAYOHAT'], ['SCHOOL', 'GARDEN', 'PLANET', 'WINTER', 'BRIDGE', 'SECRET'], ['ШКОЛА', 'ВЕСНА', 'КНИГА', 'ЗАГАДКА', 'ПЛАНЕТА', 'ЗИМА'], ['SCHOOL', 'GARDEN', 'PLANET', 'WINTER', 'BRIDGE', 'SECRET']];
  function shifr() {
    var A = til() === 2 ? 'АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', U = A.length, w = tanla(SHZ[til()]), k = 4 + Math.random() * (U - 8) | 0, tugadi = false;
    var d = el('div', 'oy rg-s'), q = el('div', 'sh'), l = el('label', '', t('shifr.s')), r = el('input'); r.type = 'range'; r.min = 0; r.max = U - 1; r.value = 0;
    w.split('').forEach(function () { q.append(el('i')); }); l.append(r); d.append(q, l); may.append(d);
    function chiq() { [].forEach.call(q.children, function (e, i) { e.textContent = A[(A.indexOf(w[i]) + k - +r.value + U) % U]; }); if (!tugadi) ayt(''); }
    function tek() { if (+r.value === k && !tugadi) { tugadi = true; r.disabled = true; q.classList.add('ok'); ayt('shifr.y', { n: k }, true); } }
    r.oninput = chiq; r.onchange = tek; chiq();
  }

  /* ---------- eng qisqa yo'l ---------- */
  function yol() {
    var P = [[40, 160], [165, 55], [165, 265], [285, 160], [400, 55], [400, 265], [525, 160]], E = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [1, 4], [2, 5], [3, 4], [3, 5], [4, 6], [5, 6], [3, 6]], O, m, ish, y, tugadi = false;
    function og(a, b) { for (var i = 0; i < E.length; i++) if (E[i][0] === a && E[i][1] === b || E[i][0] === b && E[i][1] === a) return i; return -1; }
    function eng() { var D = [0, 1e9, 1e9, 1e9, 1e9, 1e9, 1e9]; for (var q = 0; q < 7; q++) E.forEach(function (e, x) { D[e[1]] = Math.min(D[e[1]], D[e[0]] + O[x]); D[e[0]] = Math.min(D[e[0]], D[e[1]] + O[x]); }); return D[6]; }
    function qadam() { var k = 0, v = eng(); (function yur(a, s, z) { if (s > v) return; if (a === 6) { if (s === v) k = Math.max(k, z.length); return; } E.forEach(function (e, x) { var b = e[0] === a ? e[1] : e[1] === a ? e[0] : -1; if (b >= 0 && z.indexOf(b) < 0) yur(b, s + O[x], z.concat(b)); }); })(0, 0, [0]); return k; }
    do { O = E.map(function (e, i) { return (i === 11 ? 7 : 1) + Math.random() * 9 | 0; }); m = eng(); } while (qadam() < 5);
    may.innerHTML = '<svg class="yl" viewBox="0 0 565 320">' + E.map(function (e) { var a = P[e[0]], b = P[e[1]]; return '<line class="e" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>'; }).join('') +
      E.map(function (e, i) { var a = P[e[0]], b = P[e[1]], x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2; return '<circle class="v" cx="' + x + '" cy="' + z + '" r="16"/><text x="' + x + '" y="' + z + '">' + O[i] + '</text>'; }).join('') +
      P.map(function (p, i) { return '<g class="t" tabindex="0" role="button" data-i="' + i + '" aria-label="' + (i ? i < 6 ? i : 'B' : 'A') + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="28"/><text x="' + p[0] + '" y="' + p[1] + '">' + (i ? i < 6 ? '' : 'B' : 'A') + '</text></g>'; }).join('') + '</svg>';
    var v = may.firstChild, L = v.querySelectorAll('.e'), G = v.querySelectorAll('.t');
    function chiq() {
      var o = y[y.length - 1]; L.forEach(function (e, i) { e.classList.toggle('on', y.some(function (b, k) { return k && og(y[k - 1], b) === i; })); });
      G.forEach(function (g, i) { g.classList.toggle('on', y.indexOf(i) >= 0); g.classList.toggle('bor', o !== 6 && y.indexOf(i) < 0 && og(o, i) >= 0); });
    }
    function bosh() { y = [0]; ish = 0; ayt('yol.m', { n: 0 }); chiq(); }
    function bos(e) {
      var g = e.target.closest('.t'); if (!g || tugadi) return; var i = +g.dataset.i, o = y[y.length - 1];
      if (!i) return bosh();
      if (y.length > 1 && i === y[y.length - 2]) { ish -= O[og(o, i)]; y.pop(); } else if (i === o && y.length > 1) { y.pop(); ish -= O[og(o, y[y.length - 1])]; } else { if (o === 6 || og(o, i) < 0 || y.indexOf(i) >= 0) return; ish += O[og(o, i)]; y.push(i); }
      chiq(); if (y[y.length - 1] === 6) { if (ish === m) { tugadi = true; ayt('yol.y', { n: ish }, true); } else ayt('yol.x', { n: ish }); } else ayt('yol.m', { n: ish });
    }
    v.addEventListener('click', bos); v.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); bos(e); } }); bosh();
  }

  /* ---------- koddagi xato: [vazifa, satrlar, xato satr, izoh] ---------- */
  var KOD = [
    [["1 dan 5 gacha sonlar yig'indisi 15 chiqishi kerak.", 'It should print 15, the sum of 1 to 5.', 'Должно выйти 15: сумма чисел от 1 до 5.', '应输出 1 到 5 的和：15。'], ['total = 0', 'for n in range(1, 5):', '    total += n', 'print(total)'], 1, ["Topdingiz! range(1, 5) 4 da to'xtaydi, range(1, 6) kerak.", 'Found it! range(1, 5) stops at 4; use range(1, 6).', 'Нашли! range(1, 5) заканчивается на 4, нужно range(1, 6).', '找到了！range(1, 5) 到 4 就停了，应写 range(1, 6)。']],
    [["Son juft yoki toqligini aytishi kerak.", 'It should say whether the number is even.', 'Программа должна сказать, чётное ли число.', '应判断这个数是奇数还是偶数。'], ['n = 7', 'if n % 2 = 0:', '    print("even")', 'else:', '    print("odd")'], 1, ["Topdingiz! Solishtirish uchun = emas, == yoziladi.", 'Found it! Comparison needs ==, not =.', 'Нашли! Для сравнения нужно ==, а не =.', '找到了！比较要用 ==，不是 =。']],
    [["Baholarning o'rtachasini chiqarishi kerak.", 'It should print the average mark.', 'Должна вывести среднюю оценку.', '应输出平均分。'], ['a = [4, 5, 3]', 's = 0', 'for x in a:', 's += x', 'print(s / len(a))'], 3, ["Topdingiz! Sikl ichidagi satr o'ngga surilishi kerak.", 'Found it! The line inside the loop must be indented.', 'Нашли! Строке внутри цикла нужен отступ.', '找到了！循环内的语句需要缩进。']],
    [["Ism va yoshni bitta satrda chiqarishi kerak.", 'It should print the name and age on one line.', 'Должна вывести имя и возраст в одной строке.', '应在一行输出姓名和年龄。'], ['name = "Ali"', 'age = 15', 'text = name + " " + age', 'print(text)'], 2, ["Topdingiz! Matnga son qo'shilmaydi, str(age) kerak.", 'Found it! You cannot add a number to text; use str(age).', 'Нашли! Число нельзя прибавить к тексту, нужно str(age).', '找到了！文本不能直接加数字，应写 str(age)。']],
    [["Ro'yxatning oxirgi mevasini chiqarishi kerak.", 'It should print the last fruit in the list.', 'Должна вывести последний фрукт списка.', '应输出列表中的最后一个水果。'], ['a = ["olma", "nok", "anor"]', 'n = len(a)', 'x = a[n]', 'print(x)'], 2, ["Topdingiz! Sanash 0 dan boshlanadi, oxirgisi a[n - 1].", 'Found it! Counting starts at 0, so the last one is a[n - 1].', 'Нашли! Счёт идёт с 0, последний элемент: a[n - 1].', '找到了！下标从 0 开始，最后一个是 a[n - 1]。']]];
  function kod() {
    var K = tanla(KOD), d = el('div', 'oy kd'), tugadi = false; d.append(el('p', '', K[0][til()])); may.append(d);
    K[1].forEach(function (q, i) {
      var b = el('button'); b.type = 'button'; b.dataset.n = i + 1; b.append(el('span', '', q)); d.append(b);
      b.onclick = function () { if (tugadi) return; if (i === K[2]) { tugadi = true; b.classList.add('ok'); T['kod.y'] = K[3]; ayt('kod.y', {}, true); } else { silkit(b); ayt('kod.x'); } };
    });
  }

  /* ---------- harf oralig'i ---------- */
  function harf() {
    var w = tanla(['BAHOR', 'AVTO', 'HAYOT', 'LAVANDA', 'YULDUZ', 'TAKLIF']), d = el('div', 'oy'), q = el('div', 'kr'), g = 1 + Math.random() * (w.length - 2) | 0, X = [], x, tugadi = false, b, sy, eni, fs, old;
    d.append(q); may.append(d);
    function qur() {
      q.textContent = ''; eni = q.clientWidth; var o = el('span', '', w); q.append(o); q.style.setProperty('--fs', '100px'); fs = Math.min(104, 100 * eni * .92 / o.offsetWidth); q.style.setProperty('--fs', fs + 'px');
      var c = (eni - o.offsetWidth) / 2, n = o.firstChild, z = document.createRange(), a = q.getBoundingClientRect().left; o.style.setProperty('--x', c + 'px'); X = [];
      for (var i = 0; i < w.length; i++) { z.setStart(n, i); z.setEnd(n, i + 1); X.push(z.getBoundingClientRect().left - a); } o.remove();
      if (old == null) old = (Math.random() < .5 ? -1 : 1) * (.16 + Math.random() * .1); x = X[g] + old * fs;
      w.split('').forEach(function (h, i) { var e = el(i === g ? 'button' : 'span', '', h); if (i === g) { b = e; b.type = 'button'; } else e.style.setProperty('--x', X[i] + 'px'); q.append(e); });
      b.onpointerdown = function (e) { if (tugadi) return; var s = e.clientX - x; b.setPointerCapture(e.pointerId); b.onpointermove = function (e) { sur(e.clientX - s); }; b.onpointerup = b.onpointercancel = function () { b.onpointermove = null; }; };
      b.onkeydown = function (e) { var k = e.key === 'ArrowLeft' ? -1 : e.key === 'ArrowRight' ? 1 : 0; if (k && !tugadi) { e.preventDefault(); sur(x + k); } }; sur(x);
    }
    function sur(v) { x = Math.max(0, Math.min(eni - fs * .5, v)); old = (x - X[g]) / fs; b.style.setProperty('--x', x + 'px'); }
    d.append(tugma('tek', function () {
      if (tugadi) return; tugadi = true; var n = Math.max(0, Math.round(100 - Math.abs(old) * 260)); this.remove();
      if (n >= 93) ayt('harf.y', { n: n }, true); else { sy = el('span', 'sy', w[g]); sy.style.setProperty('--x', X[g] + 'px'); q.append(sy); ayt('harf.x', { n: n }); }
    }));
    qur(); if (document.fonts) document.fonts.load('800 60px Unbounded').then(function () { if (q.isConnected && !tugadi) qur(); });
    function rs() { if (!tugadi && q.clientWidth !== eni) qur(); } window.addEventListener('resize', rs); return function () { window.removeEventListener('resize', rs); };
  }

  /* ---------- gap tuzish ---------- */
  var GP = [["She has never been to London.", "U hech qachon Londonda bo'lmagan.", 'Она никогда не была в Лондоне.', '她从没去过伦敦。'], ['How long have you lived here?', "Bu yerda qachondan beri yashaysiz?", 'Как давно вы здесь живёте?', '你在这里住了多久？'], ['I wish I had more time.', "Qani endi vaqtim ko'proq bo'lsa.", 'Жаль, что у меня мало времени.', '真希望我有更多时间。'], ['This book is worth reading again.', "Bu kitob qayta o'qishga arziydi.", 'Эту книгу стоит перечитать.', '这本书值得再读一遍。'], ['What are you looking for?', 'Nima qidiryapsiz?', 'Что вы ищете?', '你在找什么？'], ['We used to live near the river.', "Biz ilgari daryo yaqinida yashardik.", 'Раньше мы жили у реки.', '我们以前住在河边。'], ['He asked me where the station was.', "U mendan bekat qayerdaligini so'radi.", 'Он спросил меня, где станция.', '他问我车站在哪里。']];
  function gap() {
    var G = tanla(GP), W = G[0].split(' '), o, n = 0, xato = 0, d = el('div', 'oy gp'), q = el('div', 'q'), k = el('div'); q.lang = k.lang = 'en';
    do { o = aral(W); } while (o.join() === W.join());
    if (til() !== 1) d.append(el('p', '', G[til() || 1])); d.append(q, k); may.append(d);
    o.forEach(function (w) {
      var b = el('button', '', w); b.type = 'button'; k.append(b);
      b.onclick = function () { if (w !== W[n]) { xato++; silkit(b); return; } b.disabled = true; q.append(el('span', '', w)); if (++n === W.length) ayt('gap.y', { m: xato }, true); };
    });
  }

  /* ---------- xotira ---------- */
  function xotira() {
    var d = el('div', 'oy'), q = el('div', 'xt'), B = [], K = [], n = 3, j = 0, tur = 0, vaqt = [], bt;
    for (var i = 0; i < 9; i++) (function (i) { var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', i + 1); b.onclick = function () { bos(i); }; B.push(b); q.append(b); })(i);
    d.append(q, bt = tugma('bosh', function () { n = 3; kors(); })); may.append(d);
    function key(f, ms) { vaqt.push(setTimeout(f, ms)); }
    function yoq(i, ms) { B[i].classList.add('on'); key(function () { B[i].classList.remove('on'); }, ms); }
    function kors() {
      bt.style.visibility = 'hidden'; tur = 1; j = 0; K = []; while (K.length < n) { var v = Math.random() * 9 | 0; if (v !== K[K.length - 1]) K.push(v); }
      ayt('xotira.k', { n: n }); K.forEach(function (v, i) { key(function () { yoq(v, 380); }, 500 + i * 620); }); key(function () { tur = 2; ayt('xotira.b', { n: n }); }, 500 + n * 620);
    }
    function bos(i) {
      if (tur !== 2) return; yoq(i, 180);
      if (i !== K[j]) { tur = 0; silkit(B[i]); if (n > 5) ayt('xotira.y', { n: n - 1 }); else ayt('xotira.x', { n: n > 3 ? n - 1 : 0 }); bt.style.visibility = ''; return; }
      if (++j === n) { tur = 1; ayt('xotira.y', { n: n }, n === 5); n++; key(kors, 1300); }
    }
    return function () { vaqt.forEach(clearTimeout); };
  }

  /* ---------- burchak ---------- */
  function burch() {
    var N, a = 20 + Math.random() * 20 | 0, tugadi = false, d = el('div', 'oy'); do { N = 25 + Math.random() * 300 | 0; } while (N % 45 < 8 || N % 45 > 37 || Math.abs(N - a) < 30);
    d.innerHTML = '<div class="oy-n br-n">' + N + '°</div><svg class="br" viewBox="-150 -150 300 300"><circle class="o" r="118"/><path class="a"/><line x2="118" y2="0"/><line class="q"/><g tabindex="0" role="slider" aria-label="' + t('burch.n') + '" aria-valuemin="0" aria-valuemax="359"><circle class="k" r="30" fill="transparent"/><circle class="h" r="16"/></g></svg>'; may.append(d);
    var v = d.querySelector('svg'), y = v.querySelector('.a'), l = v.querySelector('.q'), g = v.querySelector('g');
    function chiq() { var r = a * Math.PI / 180, x = 118 * Math.cos(r), z = -118 * Math.sin(r); l.setAttribute('x2', x); l.setAttribute('y2', z); g.setAttribute('transform', 'translate(' + x + ' ' + z + ')'); g.setAttribute('aria-valuenow', Math.round(a)); y.setAttribute('d', 'M0 0L58 0A58 58 0 ' + (a > 180 ? 1 : 0) + ' 0 ' + 58 * Math.cos(r) + ' ' + -58 * Math.sin(r) + 'Z'); }
    function ol(e) { var s = v.getBoundingClientRect(); a = (Math.atan2(s.top + s.height / 2 - e.clientY, e.clientX - s.left - s.width / 2) * 180 / Math.PI + 360) % 360; chiq(); }
    v.onpointerdown = function (e) { if (tugadi) return; v.setPointerCapture(e.pointerId); ol(e); v.onpointermove = ol; v.onpointerup = v.onpointercancel = function () { v.onpointermove = null; }; };
    g.onkeydown = function (e) { var k = /ArrowLeft|ArrowUp/.test(e.key) ? 1 : /ArrowRight|ArrowDown/.test(e.key) ? -1 : 0; if (k && !tugadi) { e.preventDefault(); a = (a + k + 360) % 360; chiq(); } };
    d.append(tugma('tek', function () { var n = Math.round(a) % 360, f = Math.abs(n - N); f = Math.min(f, 360 - f); if (f <= 4) { tugadi = true; this.style.visibility = 'hidden'; ayt('burch.y', { n: n, m: f }, true); } else ayt('burch.x', { n: n, m: f }); })); chiq();
  }

  var S = [['naqsh', '/naqsh-ustasi/', naqsh], ['chiroq', '/kompyuter-tashkil-etish/', chiroq], ['yol', '/tarmoqlar/', yol], ['rang', '/grafika/', rang], ['gap', '/grammatika-metro/', gap], ['sara', '/algoritmlar/', sara], ['harf', '/indesign/', harf],
    ['juft', '/lingvix-vocabulary/', juft], ['ikki', '/savodxonlik/', ikki], ['xotira', '/sunniy-intellekt/', xotira], ['kod', '/dasturlash/', kod], ['tez', '/tez-yozish/', tez], ['shifr', '/tarmoq-boshqaruvi/', shifr], ['burch', '/animatsiya/', burch]];
  var i = 0, toz = null, YK = KEY + '.y', yutgan = {}, qator = document.getElementById('sinovlar'), QB = [];
  try { i = (+localStorage.getItem(KEY) || 0) % S.length; (localStorage.getItem(YK) || '').split(',').forEach(function (x) { if (x) yutgan[x] = 1; }); } catch (e) { /* */ }
  var so = /[?&]sinov=(\w+)/.exec(location.search); if (so) S.forEach(function (x, k) { if (x[0] === so[1]) i = k; });
  function belgila() { yutgan[S[i][0]] = 1; try { localStorage.setItem(YK, Object.keys(yutgan).join()); } catch (e) { /* */ } qatorla(); }
  function nomi(k) { if (qator) qator.lastChild.textContent = t(S[k][0] + '.n'); }
  function qatorla() { QB.forEach(function (b, k) { b.title = t(S[k][0] + '.n'); b.setAttribute('aria-label', b.title); b.classList.toggle('y', !!yutgan[S[k][0]]); b.setAttribute('aria-current', k === i); }); nomi(i); }
  if (qator) {
    S.forEach(function (_, k) { var b = el('button'); b.type = 'button'; b.onclick = function () { i = k; kor(); }; b.onpointerenter = b.onfocus = function () { nomi(k); }; b.onpointerleave = b.onblur = function () { nomi(i); }; QB.push(b); qator.append(b); });
    qator.append(el('span'));
  }
  function kor() {
    if (toz) { toz(); toz = null; } may.textContent = ''; ayt(''); sn.classList.remove('yut');
    var s = S[i]; sn.dataset.s = s[0];
    h.textContent = t(s[0] + '.h'); p.textContent = t(s[0] + '.p'); link.textContent = t(s[0] + '.l'); link.href = s[1]; btn.firstChild.textContent = t('yana');
    toz = s[2]() || null; qatorla();
    if (qator) qator.setAttribute('aria-label', t('royxat'));
    try { localStorage.setItem(KEY, (i + 1) % S.length); } catch (e) { /* */ }
  }
  [h, p, link, btn.firstChild].forEach(function (e) { e.removeAttribute('data-i18n'); });
  btn.onclick = function () { i = (i + 1) % S.length; kor(); };
  if (window.I18N) I18N.on(kor);
  /* rejim yoki rang almashsa, chizilgan naqsh yangi ranglarda qayta chiziladi */
  new MutationObserver(function () { if (S[i][0] === 'naqsh') kor(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-rang'] });
  sn.classList.add('tayyor'); kor();
})();
