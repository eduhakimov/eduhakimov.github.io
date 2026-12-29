/* Kitob o'qigichi: raqamli kitobni bir yoki ikki betli kitob ko'rinishida ochadi. Manzil: #en3/2. (c) Hakimov B.M. */
(function () {
  'use strict';
  var D = document, R = D.documentElement, $ = function (s, r) { return (r || D).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || D).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var TT = {
    uz: { shelf: 'Javonga qaytish', toc: 'Mundarija', f: 'Darsni qidirish', prev: 'Oldingi bet', next: 'Keyingi bet', one: '1 bet', two: '2 bet', minus: 'Matnni kichraytirish', plus: 'Matnni kattalashtirish', tone: "Qog'oz rangi", full: "To'liq ekran", close: 'Yopish', load: 'Kitob ochilmoqda…', err: "Kitob yuklanmadi. Internetni tekshirib, qayta urining.", again: 'Qayta urinish', none: "Bu kitob hozircha yopiq. Ruxsat kelgach qaytadi.", check: 'Tekshirish', reset: 'Qaytadan', right: "To'g'ri javob", ans: 'Javobingiz', q: 'savol', note: 'Izoh yozing', save: 'Saqlash', del: "O'chirish", mark: 'Belgilash', cover: 'Muqova', page: 'bet', sel: 'Tanlang', notext: "Bu testning matni kitobning bosma nusxasida. Javoblarni shu yerda yozib tekshirishingiz mumkin.", pic: "Kitobdagi rasm" },
    en: { shelf: 'Back to the shelf', toc: 'Contents', f: 'Find a lesson', prev: 'Previous page', next: 'Next page', one: '1 page', two: '2 pages', minus: 'Smaller text', plus: 'Larger text', tone: 'Paper colour', full: 'Full screen', close: 'Close', load: 'Opening the book…', err: 'The book did not load. Check your connection and try again.', again: 'Try again', none: 'This book is closed for now. It will return once permission is given.', check: 'Check', reset: 'Start over', right: 'Correct answer', ans: 'Your answer', q: 'Question', note: 'Write a note', save: 'Save', del: 'Remove', mark: 'Highlight', cover: 'Cover', page: 'page', sel: 'Choose', notext: "The passage for this test is in the printed book. You can type and check your answers here.", pic: "Picture from the book" },
    ru: { shelf: 'Назад к полке', toc: 'Содержание', f: 'Найти урок', prev: 'Предыдущая страница', next: 'Следующая страница', one: '1 стр.', two: '2 стр.', minus: 'Уменьшить текст', plus: 'Увеличить текст', tone: 'Цвет бумаги', full: 'Полный экран', close: 'Закрыть', load: 'Книга открывается…', err: 'Книга не загрузилась. Проверьте интернет и повторите.', again: 'Повторить', none: 'Эта книга пока закрыта. Она вернётся после получения разрешения.', check: 'Проверить', reset: 'Заново', right: 'Правильный ответ', ans: 'Ваш ответ', q: 'Вопрос', note: 'Напишите заметку', save: 'Сохранить', del: 'Удалить', mark: 'Выделить', cover: 'Обложка', page: 'стр.', sel: 'Выберите', notext: "Текст этого теста есть в печатной книге. Здесь можно вписать и проверить ответы.", pic: "Иллюстрация из книги" },
    zh: { shelf: '返回书架', toc: '目录', f: '查找课程', prev: '上一页', next: '下一页', one: '单页', two: '双页', minus: '缩小文字', plus: '放大文字', tone: '纸张颜色', full: '全屏', close: '关闭', load: '正在打开…', err: '书籍加载失败，请检查网络后重试。', again: '重试', none: '本书暂时关闭，获得许可后将恢复。', check: '检查', reset: '重新开始', right: '正确答案', ans: '您的答案', q: '问题', note: '写笔记', save: '保存', del: '删除', mark: '标注', cover: '封面', page: '页', sel: '请选择', notext: "本测试的原文在纸质书中。您可以在此填写并检查答案。", pic: "书中插图" }
  };
  var lg = 'uz'; try { lg = new URLSearchParams(location.search).get('lang') || localStorage.getItem('eduhakimov.lang') || (R.lang || 'uz'); } catch (e) { /* standart til */ }
  lg = TT[lg] ? lg : 'uz'; R.lang = lg; var T = function (k) { return TT[lg][k]; };
  var B = { gm: { uz: 'Ingliz tili grammatikasi', en: 'English Grammar', ru: 'Грамматика английского языка', zh: '英语语法' }[lg], lx: { uz: "Ingliz tili lug'ati: 46 kun", en: 'English Vocabulary: 46 days', ru: 'Английская лексика: 46 дней', zh: '英语词汇：46天' }[lg] };
  /* kitob matni o'zbekcha yoki ruscha, sarlavhalar ham shu tilda */
  var H = lg === 'ru' ? { idea: 'Простыми словами', mn: 'Запомните', f: 'Формула', p: 'Утверждение', n: 'Отрицание', q: 'Вопрос', s: 'подлежащее', use: 'Когда используется', more: 'Важные детали', sig: 'Слова-подсказки', err: 'Частые ошибки', e: ['Неверно', 'Верно', 'Почему'], ex: 'Упражнения', exi: 'Выберите ответ или впишите его, затем нажмите «Проверить».', ord: 'Составьте предложение', app: 'Приложение', irr: 'Неправильные глаголы', irh: ['V1', 'V2', 'V3', 'Перевод'], ten: '12 времён', teh: ['Время', 'Когда используется'], day: function (n) { return 'День ' + n; }, words: 'Слова', a: 'Выберите перевод', b: 'Вставьте слово в предложение', bi: 'Значение слова дано в скобках.' }
    : { idea: 'Sodda qilib aytganda', mn: 'Eslab qoling', f: 'Formula', p: 'Darak', n: 'Inkor', q: 'Savol', s: 'ega', use: 'Qachon ishlatiladi', more: 'Muhim tafsilotlar', sig: "Belgi so'zlar", err: "Ko'p uchraydigan xatolar", e: ["Noto'g'ri", "To'g'ri", 'Nega'], ex: 'Mashqlar', exi: 'Javobni tanlang yoki yozing, keyin "Tekshirish"ni bosing.', ord: "So'zlardan gap tuzing", app: 'Ilova', irr: "Noto'g'ri fe'llar", irh: ['V1', 'V2', 'V3', 'Tarjimasi'], ten: '12 zamon', teh: ['Zamon', 'Qachon ishlatiladi'], day: function (n) { return n + '-kun'; }, words: "So'zlar", a: 'Tarjimasini tanlang', b: "Gapga mos so'zni yozing", bi: "So'zning ma'nosi qavs ichida berilgan." };
  var id = '', S = [], cur = 0, pg = 0, N = 1, two = true, st, A = {}, fl = $('#fl'), sp = $('#sp'), step = 0;
  function load(k, d) { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }
  function save() { try { localStorage.setItem('eh.kitob.' + id, JSON.stringify(st)); } catch (e) { /* xotira to'la */ } }
  var opt = load('eh.kitob.sozlama', {}); function saveOpt() { try { localStorage.setItem('eh.kitob.sozlama', JSON.stringify(opt)); } catch (e) { /* saqlanmadi */ } }
  /* --- matn yasash --- */
  var br = function (s) { return esc(s).replace(/\n/g, '<br>'); }, par = function (s) { return String(s).split(/\n\s*\n/).map(function (p) { return '<p' + (p.length > 110 ? ' class="jus" lang="en"' : '') + '>' + br(p) + '</p>'; }).join(''); };
  var rb = function (x) { return esc(x).replace(/&lt;(\/?)b&gt;/g, '<$1b>'); };
  var mk = function (x) { return rb(x).replace(/\{([a-z]+):([^}]*)\}/g, function (z, c, t) { return '<span class="g' + c + '">' + t + '</span>'; }); };
  var fml = function (f) { return f.split('|').map(function (x) { var m = /^([a-z]):(.*)$/.exec(x); return x === 'S' ? '<span class="fc gs">' + H.s + '</span>' : m ? '<span class="fc g' + m[1] + '">' + rb(m[2]) + '</span>' : '<span class="fc">' + rb(x) + '</span>'; }).join(' '); };
  var tab = function (h, L, c) { return '<table class="tb ' + (c || '') + '"><thead><tr>' + h.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr></thead><tbody>' + L.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + rb(x) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>'; };
  var aral = function (t) { var w = t.replace(/[.,?!]/g, '').split(' '), o = [], k = 0; while (w.length) { k = (k * 7 + 3) % w.length; o.push(w.splice(k, 1)[0]); } return o.join(' / '); };
  var GAP = /_{2,}(?:\s*\/?\s*_{2,})*/g;
  function inp(k, w) { return '<input type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" data-k="' + k + '" aria-label="' + esc(T('ans')) + '" style="width:' + w + 'em">'; }
  function selc(k, o) { return '<select data-k="' + k + '" aria-label="' + esc(T('ans')) + '"><option value="">' + esc(T('sel')) + '</option>' + o.map(function (x, i) { return '<option value="' + i + '">' + esc(x) + '</option>'; }).join('') + '</select>'; }
  /* savol: {n, q, o:[..]|0, a: indeks|[matn variantlari], s, e} */
  function ex(key, h, ins, L, pas) {
    var by = {}, used = {}, o = '<section class="ex" data-ex="' + key + '">' + (h ? '<h3>' + esc(h) + '</h3>' : '') + (ins ? '<p class="ins">' + br(ins) + '</p>' : '');
    L.forEach(function (q, i) { by[q.n] = i; A[key + '.' + i] = q; });
    var w = function (q) { var m = 4; (q.a.forEach ? q.a : ['']).forEach(function (x) { m = Math.max(m, Math.min(16, x.length * .62 + 1.6)); }); return m; };
    (pas || []).forEach(function (p) { o += '<div class="pas">' + par(p[0]).replace(/_{2,}\((\d+)\)_{2,}/g, function (z, n) { var i = by[n]; if (i == null || used[i]) return z; used[i] = 1; var q = L[i], k = key + '.' + i; return '<b>(' + n + ')</b> <span data-q="' + k + '">' + (q.o ? selc(k, q.o) : inp(k, w(q))) + '</span>'; }) + '</div>'; });
    L.forEach(function (q, i) {
      if (used[i]) return; var k = key + '.' + i, t = br(q.q || ''), g = (String(q.q || '').match(/_{2,}/g) || []).length, body;
      if (q.o) body = '<div>' + (t || T('q') + ' ' + esc(q.n)) + '</div>' + (q.o.length > 6 ? selc(k, q.o) : '<div class="op" role="group">' + q.o.map(function (x, j) { return '<button type="button" aria-pressed="false" data-o="' + j + '" data-k="' + k + '">' + br(x) + '</button>'; }).join('') + '</div>');
      else if (g > 1 && q.a.every(function (x) { return x.split(/\s*,\s*/).length === g; })) { var c = 0; q.m = g; body = '<div>' + t.replace(/_{2,}/g, function () { return inp(k + '.' + c++, w({ a: q.a.map(function (x) { return x.split(/\s*,\s*/)[c - 1]; }) })); }) + '</div>'; }
      else if (g === 1) body = '<div>' + t.replace(/_{2,}/, function () { return inp(k, w(q)); }) + '</div>';
      else body = '<div>' + (t || T('q') + ' ' + esc(q.n)) + '</div><input class="uz" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" data-k="' + k + '" placeholder="' + esc(T('ans')) + '" aria-label="' + esc(T('ans')) + '">';
      o += '<div class="q" data-q="' + k + '"><b>' + esc(q.n) + '</b><div>' + body + '</div></div>';
    });
    return o + '<div class="ch"><button type="button" data-chk="' + key + '">' + T('check') + '</button><button type="button" data-rst="' + key + '">' + T('reset') + '</button><span role="status" class="nofx"></span></div></section>';
  }
  /* --- skanerdan olingan matnni tartiblash: abzaslar, bo'lingan sarlavhalar, betlar orasida uzilgan gaplar, variantlar --- */
  var OXIR = /[.!?:;…]["”’')\]]*$/, ULA = /(^|\s)(with|that|the|of|a|an|and|for|in|to|or|your|on|at|from|by|is|are|my|as|vs\.?|its|their|our|this)$/i;
  var VAR = /^((Readings?|Articles?|Parts?) [\dA-C].{0,12}|(Not )?(Correct|Accurate)|Predictions?|True|False|Yes|No|T|F|N[AI]|Agree|Disagree)$/i;
  function tartib(P) {
    var o = [], txt = function (v) { return String(v).replace(/([a-z])-\n(?=[a-z])/g, '$1').replace(/\s*\n\s*/g, ' ').replace(/(\w) \.(?=\s|$)/g, '$1 …').replace(/ ([,;:?!])(?=\s|$)/g, '$1').trim(); };
    P.forEach(function (p) {
      if (p.p) o.push({ t: 'bet', v: p.p });
      p.b.forEach(function (b) {
        var k = b[0], v = b[1], l = o[o.length - 1];
        if (k === 'img') return o.push({ t: k, v: v, w: b[2], h: b[3] });
        if (k === 'rd') return v.forEach(function (r) { o.push({ t: 'p', v: txt(r[1]) }); });
        if (k === 'tbl') {
          if (v.length > 1) return o.push({ t: k, v: v });
          var c = v[0].map(txt).filter(function (x, i, a) { return x && !a.some(function (y, j) { return j !== i && y.length > x.length && x.length > 6 && y.indexOf(x) === 0; }); });
          if (c.length === 1) return o.push({ t: 'h2', v: c[0] });
          return o.push(c.every(function (x) { return VAR.test(x); }) ? { t: 'var', v: c } : { t: k, v: [c] });
        }
        if (k === 'li') return o.push({ t: k, v: txt(v) });
        if (k === 'h1' || k === 'h2') {
          v = txt(v);
          if (/^[^:]{1,40}:$/.test(v)) return o.push({ t: 'yor', v: v });
          if (l && (l.t === 'h1' || l.t === 'h2') && l.v.length < 60 && !OXIR.test(l.v) && (ULA.test(l.v) || /^[a-z]/.test(v))) { l.v += ' ' + v; l.t = 'h1'; return; }
          return o.push({ t: k, v: v });
        }
        var L = String(v).split('\n'), q = [], i;
        if (L.length > 1 && /^[a-z]+( [a-z]+)?$/.test(L[0]) && /^(Discuss|Read|Look|Answer|Work) /.test(L[1])) L.shift();
        for (i = 0; i < L.length; i++) {
          q.push(L[i]); var w = Math.max.apply(0, L.slice(Math.max(0, i - 3), i + 4).map(function (x) { return x.length; }));
          if (i === L.length - 1 || (L.length > 3 && /[.!?]["”’')]*$/.test(L[i]) && /^["“‘'(]?[A-Z]/.test(L[i + 1]) && L[i].length + L[i + 1].split(" ")[0].length + 1 < w * .92)) { o.push({ t: /^[A-Z][^:.?!]{0,38}:$/.test(txt(q.join('\n'))) ? 'yor' : 'p', v: txt(q.join('\n')) }); q = []; }
        }
      });
    });
    /* bet chegarasida uzilgan gap oldingi betdagi davomiga ulanadi */
    for (var n = 1; n < o.length - 1; n++) {
      if (o[n].t !== 'bet' || o[n + 1].t !== 'p' || !/^[a-z]/.test(o[n + 1].v)) continue;
      var m = n - 1; while (m > 0 && o[m].t === 'img') m--;
      if ((o[m].t === 'p' || o[m].t === 'li') && !/[.!?]["”’')]*$/.test(o[m].v)) { o[m].v = (o[m].v + ' ' + o[n + 1].v).replace(/([a-z])- (?=[a-z])/, '$1'); o.splice(n + 1, 1); }
    }
    return o;
  }
  var uz1 = function (s) { return String(s).length > 110 ? ' class="jus"' : ''; };
  function skan(P, rasm) {
    return '<div lang="en">' + tartib(P).map(function (b) {
      var v = b.v, m;
      if (b.t === 'bet') return '<span class="pn">' + esc(v) + '-' + T('page') + '</span>';
      if (b.t === 'img') return '<img class="im" src="' + esc(rasm(v)) + '" width="' + b.w + '" height="' + b.h + '" alt="' + esc(T('pic')) + '">';
      if (b.t === 'h1') return '<h2>' + esc(v) + '</h2>';
      if (b.t === 'h2') return '<h3>' + esc(v) + '</h3>';
      if (b.t === 'yor') return '<p class="yor"><b>' + esc(v) + '</b></p>';
      if (b.t === 'var') return '<p class="var">' + v.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</p>';
      if (b.t === 'tbl') return '<table class="tb">' + v.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>';
      m = b.t === 'li' && /^(\w{1,3})\.\s+([\s\S]*)$/.exec(v);
      return m ? '<div class="li' + (/^[A-Z]$/.test(m[1]) ? ' top' : /^[a-h]$/.test(m[1]) ? ' ich' : '') + '"><b>' + esc(m[1]) + '.</b><span>' + esc(m[2]) + '</span></div>' : '<p' + uz1(v) + '>' + esc(v).replace(/^([A-Z][a-z]+(?: [A-Z][a-z]+)?:) (?=\S)/, '<b>$1</b> ') + '</p>';
    }).join('') + '</div>';
  }
  /* --- yopiq to'plam (../quti.js): faqat muallif hisobida, to'rt xil tuzilish --- */
  var alts = function (a) { return String(a).split('|').map(function (x) { return x.trim(); }).filter(Boolean); };
  var cv = function (q) { return { n: q[0], q: q[1], o: Array.isArray(q[3]) ? q[3] : 0, a: Array.isArray(q[3]) ? q[4] : alts(q[4]) }; };
  function rule(t) {
    if (!t) return ''; var o = '', tb = [], fl1 = function () { if (tb.length) { o += '<table>' + tb.map(function (r) { return '<tr>' + r.split('|').map(function (c) { return '<td>' + esc(c.trim()) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; tb = []; } };
    String(t).replace(/\u2063/g, '').split('\n').forEach(function (l) { l = l.trim(); if (!l) return; if (l[0] !== '•' && l.split('|').length > 2) return tb.push(l); fl1(); var m = /^•\s*(.+?)( — |: )(.+)$/.exec(l); o += '<p>' + (m && m[1].length < 60 ? '<b>' + esc(m[1]) + '</b>' + m[2] + esc(m[3]) : esc(l.replace(/^•\s*/, ''))) + '</p>'; }); fl1(); return '<div class="rule">' + o + '</div>';
  }
  var jad = function (v) { return '<table class="tb">' + v.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; };
  var YO = {
    u: function (d) { return d.u.map(function (u, i) { var m = /^(.*?)\s+—\s+(.*)$/.exec(u.n); return { no: m ? m[1].replace(/^Unit /, '') : '', t: m ? m[2] : u.n, h: function () { var seen = {}, o = '<p class="gr">' + esc(m ? m[1] : '') + '</p><h1>' + esc(m ? m[2] : u.n) + '</h1>'; u.ex.forEach(function (e, j) { var r = e[4]; if (typeof r === 'number' && !seen[r] && d.R[r]) { seen[r] = 1; o += rule(d.R[r]); } o += (Array.isArray(e[7]) && e[7].length ? '<table class="tb">' + e[7].map(function (g) { return '<tr><td><b>' + esc(g[0]) + '</b></td><td>' + esc(g[1] || '') + '</td></tr>'; }).join('') + '</table>' : '') + ex(i + '.' + j, (j + 1) + '. ' + e[0], e[3], e[5].map(cv), e[6] || 0); }); return o; } }; }); },
    t: function (d) { return d.tests.map(function (t, i) { return { no: i + 1, t: t.t, g: d.books[t.b], h: function () { return '<p class="gr">' + esc(d.books[t.b]) + '</p><h1>' + esc(t.t) + '</h1>' + ex(String(i), '', '', t.q.map(cv), Array.isArray(t.x) ? t.x : 0); } }; }); },
    r: function (d) { return d.map(function (t, i) { return { no: i + 1, t: t.t, g: t.g, h: function () { return (t.g ? '<p class="gr">' + esc(t.g) + '</p>' : '') + '<h1>' + esc(t.t) + '</h1>' + (t.p && t.p.length > 200 ? par(t.p) : '<div class="rule"><p>' + T('notext') + '</p></div>') + ex(String(i), '', typeof t.s === 'string' ? t.s : '', t.q.map(function (q) { var k = q.o && Object.keys(q.o).sort(); return { n: q.n, q: q.qt || '', o: k ? k.map(function (x) { return q.o[x]; }) : 0, a: k ? k.indexOf(q.a) : alts(String(q.a).replace(/\s*\/\s*/g, '|')), s: q.s, e: q.e }; }), 0); } }; }); },
    b: function (d, rasm) { return d.secs.map(function (s) { return { no: s.no || '', t: s.t, h: function () { return '<h1>' + esc(s.t) + '</h1>' + (s.sub ? '<p class="sub">' + esc(s.sub) + '</p>' : '') + skan(s.pages, rasm); } }; }); }
  };
  /* --- kitob manbalari --- */
  var J = function (u) { return fetch(u).then(function (r) { if (!r.ok) throw r.status; return r.json(); }); };
  var SRC = {
    gm: function () {
      return J(lg === 'ru' ? 'gm-ru.json' : 'gm.json').then(function (d) {
        var ln = function (l) { return d.N[l.line][0] + '. ' + d.N[l.line][1]; };
        var li = function (L, t) { return '<' + t + ' class="qd">' + L.map(function (u) { return '<li><b>' + rb(u[0]) + '</b><span class="mi" lang="en">' + mk(u[1]) + '</span><span class="ta">' + rb(u[2]) + '</span></li>'; }).join('') + '</' + t + '>'; };
        return d.L.map(function (l, i) {
          return { no: i + 1, t: l.t, g: ln(l), h: function () {
            var o = '<p class="gr">' + esc(ln(l)) + '</p><h1>' + esc(l.t) + '</h1><p class="sub">' + rb(l.s) + '</p><h2>' + H.idea + '</h2><p class="abz">' + rb(l.idea) + '</p>' + (l.mn ? '<aside class="esl"><b>' + H.mn + '</b><p>' + rb(l.mn) + '</p></aside>' : '');
            if (l.f) { var K = ['p', 'n', 'q'].filter(function (k) { return l.f[k]; }); o += '<h2>' + H.f + '</h2><table class="tb fm"><tbody>' + K.map(function (k) { return '<tr>' + (K.length > 1 ? '<th scope="row">' + H[k] + '</th>' : '') + '<td lang="en">' + fml(l.f[k]) + '</td></tr>'; }).join('') + '</tbody></table>'; }
            o += '<h2>' + H.use + '</h2>' + li(l.use, 'ol'); if (l.more && l.more.length) o += '<h2>' + H.more + '</h2>' + li(l.more, 'ul');
            if (l.sig && l.sig.length) o += '<h2>' + H.sig + '</h2><p class="sig" lang="en">' + l.sig.map(function (x) { return '<span>' + rb(x) + '</span>'; }).join(' ') + '</p>';
            o += '<h2>' + H.err + '</h2>' + tab(H.e, l.err, 'er');
            return o + ex(String(i), H.ex, H.exi, l.ex.map(function (q, j) { return q[0] === 'mc' ? { n: j + 1, q: q[1], o: q[2], a: q[3], e: q[4] } : q[0] === 'in' ? { n: j + 1, q: q[1], o: 0, a: q[2], e: q[3] } : { n: j + 1, q: H.ord + ': ' + aral(q[1]) + '\n' + q[2], o: 0, a: [q[1]] }; }), 0);
          } };
        }).concat([
          { no: '', t: H.ten, g: H.app, h: function () { return '<p class="gr">' + H.app + '</p><h1>' + H.ten + '</h1>' + tab(H.teh, d.T, 'k1'); } },
          { no: '', t: H.irr, g: H.app, h: function () { return '<p class="gr">' + H.app + '</p><h1>' + H.irr + '</h1>' + tab(H.irh, d.I, 'k1'); } }]);
      });
    },
    lx: function () {
      return J('lx.json').then(function (d) {
        return d.map(function (x) {
          return { no: '', t: H.day(x.n), h: function () {
            return '<h1>' + H.day(x.n) + '</h1><h2>' + H.words + '</h2><ol class="lu">' + x.w.map(function (w, i) { return '<li><i>' + (i + 1) + '</i><div lang="en"><b>' + esc(w[0]) + '</b>' + (w[1] ? '<small>[' + esc(w[1]) + ']</small>' : '') + '</div><div>' + esc(w[2]) + (w[3] ? '<small lang="ru">' + esc(w[3]) + '</small>' : '') + '</div>' + (w[4] ? '<p><span lang="en">' + esc(w[4]) + '</span><span class="ta">' + esc(w[5]) + '</span></p>' : '') + '</li>'; }).join('') + '</ol>'
              + ex(x.n + 'a', H.a, '', x.q.map(function (q, i) { return { n: i + 1, q: q[0], o: q[1], a: q[2] }; }), 0) + (x.g.length ? ex(x.n + 'b', H.b, H.bi, x.g.map(function (q, i) { return { n: i + 1, q: q[0] + ' (' + q[1] + ')', o: 0, a: [q[2]] }; }), 0) : '');
          } };
        });
      });
    }
  };
  function toc(on) { var g = ''; return S.map(function (s, i) { if (!i) return ''; var o = ''; if (s.g && s.g !== g) { g = s.g; o = '<li class="g">' + esc(g) + '</li>'; } return o + '<li><button type="button" data-go="' + i + '"' + (i === on ? ' class="on" aria-current="true"' : '') + '><b>' + esc(s.no) + '</b><span>' + esc(s.t) + '</span></button></li>'; }).join(''); }
  /* --- betlarga bo'lish --- */
  function fit(keep) {
    var r = $('#stage').getBoundingClientRect(), W = Math.min(r.width - (r.width > 720 ? 28 : 16), 1320), fr = N > 1 ? pg / (N - 1) : 0; two = (opt.v || (W >= 860 ? 2 : 1)) === 2 && W >= 600; if (!two) W = Math.min(W, 860);
    sp.style.width = W + 'px'; sp.classList.toggle('two', two); $('#v').textContent = two ? T('two') : T('one'); $('#v').hidden = r.width < 620;
    var px = two ? Math.max(26, W * .035) : W < 500 ? 20 : Math.max(26, W * .06), py = r.height < 560 ? 20 : 34, iw = W - 2 * px, ih = sp.clientHeight - 2 * py;
    fl.style.cssText = 'left:' + px + 'px;top:' + py + 'px;width:' + iw + 'px;height:' + ih + 'px;column-count:' + (two ? 2 : 1) + ';column-gap:' + 2 * px + 'px;font-size:' + (opt.f || (W < 500 ? 16.5 : 17)) + 'px;--h:' + ih + 'px'; step = iw + 2 * px;
    fl.classList.toggle('tek', (two ? iw / 2 - px : iw) >= 400); fl.classList.add('jim'); N = Math.max(1, Math.ceil((fl.scrollWidth + 2 * px) / step - .04)); pg = keep === 'end' ? N - 1 : typeof keep === 'number' ? Math.min(keep, N - 1) : Math.round(fr * (N - 1)); put(); fl.offsetWidth; fl.classList.remove('jim');
  }
  function put() {
    fl.style.transform = 'translateX(' + -pg * step + 'px)'; $('#n').textContent = (pg + 1) + ' / ' + N; var g = $('#r'); g.max = N; g.value = pg + 1; g.hidden = N < 2;
    $('#p').disabled = !cur && !pg; $('#x').disabled = cur === S.length - 1 && pg === N - 1; st.s = cur; st.p = pg; save();
  }
  /* --- ikki ko'rinish (elektron va asl kitob) va javoblar. AS: asl nusxasi {b: bo'lim boshi betlari, f: alohida fayllari}. Javoblarni o'qituvchi yashirsa, tanlov shu qurilmada eslab qolinadi --- */
  var AS = null, yp = false, ochiq = false, KN = { uz: ['Elektron kitob', 'Asl kitob', 'Javoblar', 'Yopish', 'Javoblarni yashirish', "Javoblarni ko'rsatish"], en: ['E-book', 'Original', 'Answers', 'Close', 'Hide the answers', 'Show the answers'], ru: ['Электронная', 'Оригинал', 'Ответы', 'Закрыть', 'Скрыть ответы', 'Показать ответы'], zh: ['电子版', '原版', '答案', '关闭', '隐藏答案', '显示答案'] }[lg];
  var qs = D.createElement('div'); qs.className = 'qs'; qs.hidden = true; qs.innerHTML = '<span class="sg" role="group"><button type="button" aria-pressed="true">' + KN[0] + '</button><button type="button" id="asl" aria-pressed="false">' + KN[1] + '</button></span><button type="button" class="jv" id="jv"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.500 10a4.500 4.500 0 100 9 4.500 4.500 0 000-9zM12 11.500L20 3.500M16 7.500l3 3"/></svg><span></span></button><button type="button" class="ib" id="jk"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M10 5.200A9.500 9.500 0 0112 5c5 0 8.500 4 10 7a14 14 0 01-3 3.900M6.500 6.700A14 14 0 002 12c1.500 3 5 7 10 7a9.700 9.700 0 004.200-1M9.900 9.900a3 3 0 004.200 4.200"/></svg></button>';
  $('.bar .nm').insertAdjacentElement('afterend', qs); var jv = $('#jv'), jk = $('#jk');
  function yash() { try { return localStorage.getItem('eh.javob-yashir') === '1'; } catch (e) { return false; } }
  /* asl nusxadagi joy: musbat son - bet, manfiy - alohida faylning raqami, 0 - yo'q */
  function aslJoy() {
    if (!AS) return 0; if (!cur) return 1; var b = AS.b[cur - 1]; if (!b) return AS.f && AS.f[cur - 1] ? -cur : 0;
    var w = sp.getBoundingClientRect(), n = b, t = false; $$('.pn', fl).forEach(function (e, i) { var x = e.getBoundingClientRect().left; if (t || x > w.right - 8) return; n = +e.dataset.i || b + i; t = x >= w.left; }); return n;
  }
  function holat() {
    var m = !!$('[data-q]', fl), y = yash(); $('.sg', qs).hidden = !aslJoy(); jv.hidden = !yp || !m || y; jk.hidden = !yp || !m; qs.hidden = $('.sg', qs).hidden && jk.hidden;
    jv.setAttribute('aria-pressed', ochiq); $('span', jv).textContent = KN[ochiq ? 3 : 2]; jk.setAttribute('aria-pressed', y); jk.title = KN[y ? 5 : 4]; jk.setAttribute('aria-label', jk.title);
  }
  function togri(q) { return q.o ? [].concat(q.a).map(function (i) { return q.o[i]; }).join(' / ') : q.a[0]; }
  function javoblar(on) {
    ochiq = on; $$('.fx', fl).forEach(function (e) { e.remove(); });
    if (on) $$('[data-q]', fl).forEach(function (w) { var q = A[w.dataset.q], x = D.createElement('span'); if (!q) return; x.className = 'fx nofx'; x.innerHTML = T('right') + ': <b>' + esc(togri(q)) + '</b>'; (w.classList.contains('q') ? w.lastElementChild : w).appendChild(x); });
    else (st.c[cur] || []).forEach(function (k) { grade(k, true); }); holat(); fit(pg);
  }
  jv.onclick = function () { javoblar(!ochiq); };
  jk.onclick = function () { try { if (yash()) localStorage.removeItem('eh.javob-yashir'); else localStorage.setItem('eh.javob-yashir', '1'); } catch (e) { /* xotira yopiq */ } javoblar(false); };
  $('#asl').onclick = function () { var n = aslJoy(); if (n) location.href = '../#asl=' + id + (n > 0 ? '/' + n : '-' + -n); };
  function pnga(k) { var e = $$('.pn', fl)[k]; if (!e || k < 1) return; pg = Math.max(0, Math.min(N - 1, Math.floor((e.getBoundingClientRect().left - fl.getBoundingClientRect().left + 4) / step))); put(); }   // asl kitobdan qaytganda o'sha bet
  function show(i, keep) {
    ochiq = false;
    cur = Math.max(0, Math.min(S.length - 1, i)); var s = S[cur]; $('#sec').textContent = cur ? (s.no ? s.no + '. ' : '') + s.t : T('cover'); fl.innerHTML = s.h(); back(); paint(); pop(); holat(); fit(keep || 0);
    $$('img', fl).forEach(function (m) { if (!m.complete) m.onload = function () { fit(pg); }; }); history.replaceState(null, '', '#' + id + '/' + cur);
  }
  function turn(d) { if (d > 0) { if (pg < N - 1) { pg++; put(); } else if (cur < S.length - 1) show(cur + 1, 0); } else if (pg) { pg--; put(); } else if (cur) show(cur - 1, 'end'); pop(); }
  /* --- javoblar --- */
  function back() { $$('[data-k]', fl).forEach(function (e) { var v = st.a[e.dataset.k]; if (v == null) return; if (e.dataset.o != null) { var on = String(v) === e.dataset.o; e.classList.toggle('on', on); e.setAttribute('aria-pressed', on); } else e.value = v; }); (st.c[cur] || []).forEach(function (k) { grade(k, true); }); }
  var nz = function (s) { return String(s == null ? '' : s).toLowerCase().replace(/[‘’`´]/g, "'").replace(/[“”"]/g, '').replace(/\s+([.,?!;:])/g, '$1').replace(/[.!?;:,]+/g, ' ').replace(/\s+/g, ' ').trim(); };
  function grade(key, jim) {
    var box = $('[data-ex="' + key + '"]', fl), ok = 0, n = 0; if (!box) return;
    $$('.fx', box).forEach(function (e) { e.remove(); }); $$('.ok,.no', box).forEach(function (e) { e.classList.remove('ok', 'no'); });
    $$('[data-q]', box).forEach(function (w) {
      var k = w.dataset.q, q = A[k], good, right, E = $$('[data-k]', w); n++;
      right = togri(q); if (q.o) { var v = st.a[k]; good = v != null && v !== '' && (Array.isArray(q.a) ? q.a.indexOf(+v) >= 0 : +v === q.a); }
      else if (q.m) { var L = q.a.map(function (x) { return x.split(/\s*,\s*/); }); good = L.some(function (x) { return x.every(function (y, i) { return nz(y) === nz(st.a[k + '.' + i]); }); }); }
      else { good = q.a.some(function (x) { return nz(x) === nz(st.a[k]); }); }
      if (good) ok++; E.forEach(function (e) { if (e.dataset.o == null || e.classList.contains('on')) e.classList.add(good ? 'ok' : 'no'); });
      var f = yash() ? '' : (good ? '' : T('right') + ': <b>' + esc(right) + '</b>') + (q.s || q.e ? (good ? '' : '<br>') + (q.s ? '“' + esc(q.s) + '” ' : '') + esc(q.e || '') : '');
      if (f) { var x = D.createElement('span'); x.className = 'fx nofx'; x.innerHTML = f; (w.classList.contains('q') ? w.lastElementChild : w).appendChild(x); }
    });
    $('.ch span', box).textContent = ok + ' / ' + n; if (!jim) { var c = st.c[cur] = st.c[cur] || []; if (c.indexOf(key) < 0) c.push(key); save(); fit(pg); }
  }
  fl.addEventListener('input', function (e) { var k = e.target.dataset.k; if (k) { st.a[k] = e.target.value; save(); } });
  fl.addEventListener('focusin', function (e) { if (!e.target.matches('input,select')) return; var x = e.target.getBoundingClientRect(), r = sp.getBoundingClientRect(); if (x.left < r.left || x.right > r.right) { pg = Math.max(0, Math.min(N - 1, pg + Math.floor((x.left - r.left) / step))); put(); } sp.scrollLeft = 0; });
  fl.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches('input')) { var L = $$('input', e.target.closest('.ex')), n = L[L.indexOf(e.target) + 1]; if (n) n.focus(); else grade(e.target.closest('.ex').dataset.ex); } });
  D.addEventListener('click', function (e) {
    var b = e.target.closest('button,mark'); if (!b) return; var d = b.dataset;
    if (d.go) { if ($('#toc').open) $('#toc').close(); show(+d.go, 0); }
    else if (d.o != null) { st.a[d.k] = +d.o; save(); $$('[data-k="' + d.k + '"]', fl).forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.classList.remove('ok', 'no'); x.setAttribute('aria-pressed', on); }); }
    else if (d.chk) { if (ochiq) javoblar(false); grade(d.chk); }
    else if (d.rst) { Object.keys(st.a).forEach(function (k) { if (k.indexOf(d.rst + '.') === 0) delete st.a[k]; }); st.c[cur] = (st.c[cur] || []).filter(function (k) { return k !== d.rst; }); save(); show(cur, pg); }
    else if (b.tagName === 'MARK') pop({ i: +d.i });
  });
  /* --- belgilash: matndagi o'rni saqlanadi --- */
  function walk(f) { var w = D.createTreeWalker(fl, NodeFilter.SHOW_TEXT, { acceptNode: function (n) { return n.parentNode.closest('.nofx,select,.ch') ? 2 : 1; } }), n, p = 0; while ((n = w.nextNode())) { var l = n.length; if (f(n, p) === false) return; p += l; } }
  function pos(c, o) { var r = -1, g = D.createRange(); walk(function (n, p) { if (n === c) { r = p + o; return false; } g.selectNode(n); if (c.nodeType === 1 && g.comparePoint(c, o) <= 0) { r = p; return false; } r = p + n.length; }); return r; }
  function paint() {
    $$('mark', fl).forEach(function (m) { var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize(); });
    (st.h[cur] || []).forEach(function (h, i) { var L = []; walk(function (n, p) { if (p >= h[1]) return false; var a = Math.max(0, h[0] - p), b = Math.min(n.length, h[1] - p); if (b > a && n.data.slice(a, b).trim()) L.push([n, a, b]); }); L.forEach(function (x) { var n = x[0]; if (x[2] < n.length) n.splitText(x[2]); if (x[1]) n = n.splitText(x[1]); var m = D.createElement('mark'); m.dataset.c = h[2]; m.dataset.i = i; if (h[3]) { m.className = 'iz'; m.title = h[3]; } n.parentNode.insertBefore(m, n); m.appendChild(n); }); });
  }
  var pp = $('#pop'), rg = null, CL = ['#ffcd3c', '#50d78c', '#5aaaff', '#ff78af'];
  function pop(o) {
    if (!o) { pp.hidden = true; return; } var H = st.h[cur] = st.h[cur] || [], h = o.i != null ? H[o.i] : null;
    pp.innerHTML = CL.map(function (c, i) { return '<button type="button" class="c" style="background:' + c + '" data-hl="' + i + '" aria-label="' + T('mark') + ' ' + (i + 1) + '"></button>'; }).join('') + (h ? '<input type="text" maxlength="300" placeholder="' + T('note') + '" aria-label="' + T('note') + '"><button type="button" class="ib" data-sv>' + T('save') + '</button><button type="button" class="ib" data-rm>' + T('del') + '</button>' : ''); pp.hidden = false;
    var i = $('input', pp); if (i) i.value = h[3] || '';
    pp.onpointerdown = function (e) { if (e.target.tagName !== 'INPUT') e.preventDefault(); };
    pp.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; e.stopPropagation(); if (b.dataset.hl != null) { if (h) h[2] = +b.dataset.hl; else if (rg) { H.push([rg[0], rg[1], +b.dataset.hl, '']); getSelection().removeAllRanges(); } } else if (b.hasAttribute('data-sv')) h[3] = i.value.trim(); else H.splice(o.i, 1); save(); paint(); pop(h || !rg ? null : { i: H.length - 1 }); rg = null; };
  }
  var tm; D.addEventListener('selectionchange', function () { clearTimeout(tm); tm = setTimeout(function () { var s = getSelection(); if (!s.rangeCount || s.isCollapsed || !fl.contains(s.anchorNode) || !fl.contains(s.focusNode)) { if (rg) { rg = null; pop(); } return; } var r = s.getRangeAt(0), a = pos(r.startContainer, r.startOffset), b = pos(r.endContainer, r.endOffset); if (b > a && s.toString().trim()) { rg = [a, b]; pop({}); } }, 260); });
  /* --- boshqaruv --- */
  $('#p').onclick = function () { turn(-1); }; $('#x').onclick = function () { turn(1); }; $('#r').oninput = function () { pg = this.value - 1; put(); };
  $('#v').onclick = function () { opt.v = two ? 1 : 2; saveOpt(); fit(); }; function fs(d) { opt.f = Math.max(14, Math.min(34, (opt.f || 17) + d)); saveOpt(); fit(); } $('#m').onclick = function () { fs(-1.5); }; $('#k').onclick = function () { fs(1.5); };
  var TN = ['tun', 'oq', 'iliq']; function tone(x) { R.dataset.qogoz = x; } tone(opt.q || (R.dataset.theme === 'light' ? 'oq' : R.dataset.theme === 'dark' || !matchMedia('(prefers-color-scheme: light)').matches ? 'tun' : 'oq')); $('#q').onclick = function () { opt.q = TN[(TN.indexOf(R.dataset.qogoz) + 1) % 3]; tone(opt.q); saveOpt(); };
  var fsb = $('#fs'), rq = R.requestFullscreen || R.webkitRequestFullscreen; if (!rq) fsb.hidden = true; else fsb.onclick = function () { if (D.fullscreenElement || D.webkitFullscreenElement) (D.exitFullscreen || D.webkitExitFullscreen).call(D); else rq.call(R); };
  var dl = $('#toc'), q = $('.s', dl); $('#t').onclick = function () { $('.toc', dl).innerHTML = toc(cur); q.value = ''; dl.showModal(); var o = $('.on', dl); if (o) o.scrollIntoView({ block: 'center' }); }; $('.cl', dl).onclick = function () { dl.close(); }; dl.onclick = function (e) { if (e.target === dl) dl.close(); };
  q.oninput = function () { var w = q.value.trim().toLowerCase(); $$('li', dl).forEach(function (l) { l.hidden = w ? l.className === 'g' || l.textContent.toLowerCase().indexOf(w) < 0 : false; }); };
  D.addEventListener('keydown', function (e) { if (e.target.matches('input,select,textarea') || $('dialog[open]') || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); turn(1); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); turn(-1); } });
  var x0 = null, y0, t0; sp.addEventListener('touchstart', function (e) { x0 = e.touches.length === 1 && !e.target.closest('input,select') ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; t0 = Date.now(); }, { passive: true }); sp.addEventListener('touchend', function (e) { if (x0 == null || Date.now() - t0 > 600 || String(getSelection())) return; var d = e.changedTouches[0].clientX - x0, y = e.changedTouches[0].clientY - y0; if (Math.abs(d) > 50 && Math.abs(d) > 1.6 * Math.abs(y)) turn(d < 0 ? 1 : -1); }, { passive: true });
  var rw = innerWidth, rt; addEventListener('resize', function () { if (innerWidth === rw && D.activeElement && D.activeElement.matches('input')) return; rw = innerWidth; clearTimeout(rt); rt = setTimeout(function () { if (S.length) fit(); }, 120); });
  $$('[data-t]').forEach(function (e) { var v = T(e.dataset.t); if (e.dataset.a != null) { e.setAttribute('aria-label', v); e.title = v; } else e.textContent = v; }); q.placeholder = T('f'); q.setAttribute('aria-label', T('f'));
  var bkut = 0; function start() {
    var h = location.hash.slice(1).split('/'), nid = h[0], bk = /^b(\d+)$/.exec(h[2] || ''), go = h[1] !== undefined && h[1] !== '' ? +h[1] : null; if (nid === id && S.length) { if (go !== null && go !== cur) show(go, 0); if (bk) pnga(+bk[1]); return; }
    bkut = bk ? +bk[1] : 0; id = nid; S = []; var nm = Object.prototype.hasOwnProperty.call(B, id) ? B[id] : ''; AS = null; yp = false; qs.hidden = true; if (!nm) return yopiq(go);
    D.title = nm + ' | Eduhakimov'; och(nm, '../muqova/' + id + '.webp?v=2', '', go, function () { return SRC[id](); });
  }
  function yoq() { fl.innerHTML = '<p class="msg">' + T('none') + '</p><p class="msg"><a class="ib" href="../">' + T('shelf') + '</a></p>'; }
  function aslbet() { var my = id; AS = null; if (window.QUTI && QUTI.asl) QUTI.asl().then(function (j) { if (my === id && j && j.a[my]) { AS = j.a[my]; if (S.length) { holat(); fit(pg); } } }).catch(function () { }); }
  if (window.QUTI && QUTI.ozgardi) QUTI.ozgardi(function (m) { if (m) aslbet(); else { AS = null; qs.hidden = true; } });
  function yopiq(go) { yp = true;   // o'z kitobimiz emas: muallifning yopiq to'plamidan so'raladi. Nomi sahifa sarlavhasiga (statistikaga) chiqmaydi
    D.title = 'Eduhakimov'; $('#nm').textContent = $('#sec').textContent = ''; if (!window.QUTI || !/^[a-z0-9]{1,12}$/.test(id)) return yoq(); aslbet();
    och('', '', '', go, function () { var my = id; return QUTI.kitob(id, function (n, j) { var m = $('.msg', fl); if (my === id && m) m.textContent = T('load') + ' ' + n + ' / ' + j; }).then(function (k) { return k && { nm: k.m.n, man: k.m.m, cov: 'data:image/webp;base64,' + k.m.w, L: YO[k.m.f](k.d, k.rasm) }; }); });
  }
  function och(nm, cov, man, go, olib) {
    $('#nm').textContent = nm; st = load('eh.kitob.' + id, {}); st.a = st.a || {}; st.h = st.h || {}; st.c = st.c || {}; fl.innerHTML = '<p class="msg">' + T('load') + '</p>';
    var my = id; olib().then(function (L) { if (my !== id) return; if (!L) return yoq(); if (L.L) { nm = L.nm; man = L.man; cov = L.cov; L = L.L; $('#nm').textContent = nm; } S = [{ no: '', t: nm, h: function () { return '<img class="cov" src="' + cov + '" alt=""><h1>' + esc(nm) + '</h1>' + (man ? '<p class="sub">' + esc(man) + '</p>' : '') + '<ol class="toc">' + toc(-1) + '</ol>'; } }].concat(L); var same = go === null || go === st.s; show(go === null ? st.s || 0 : go, same && !bkut ? st.p || 0 : 0); (D.fonts && D.fonts.ready || Promise.resolve()).then(function () { fit(pg); if (bkut) pnga(bkut); bkut = 0; }); })
      .catch(function (e) { console.error(e); fl.innerHTML = '<p class="msg">' + T('err') + '</p><p class="msg"><button type="button" class="ib" id="ag">' + T('again') + '</button></p>'; $('#ag').onclick = function () { id = ''; start(); }; });
  }
  if (window.QUTI) QUTI.ozgardi(function () { if (!Object.prototype.hasOwnProperty.call(B, id)) location.reload(); });   // hisob almashdi
  addEventListener('hashchange', start); start();
})();
