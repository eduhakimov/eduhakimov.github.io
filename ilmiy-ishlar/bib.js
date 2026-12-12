/* Ilmiy ishlar: har bir ishning bibliografik yozuvini uch ko'rinishda (GOST, APA, BibTeX) nusxalash
   va butun ro'yxatni yuklab olish. Ma'lumot sahifadagi ro'yxatning o'zidan olinadi (asl, tarjima qilinmagan matn),
   shuning uchun skript i18n.js dan oldin ulanadi. (c) Hakimov B.M. */
(function () {
  'use strict';
  var FORMAT = [['gost', 'GOST', 'txt'], ['apa', 'APA', 'txt'], ['bibtex', 'BibTeX', 'bib']];
  var TX = {
    uz: { bar: "Ro'yxatni yuklab olish", hint: "Har bir ish ostidagi tugmalar shu ishning bibliografik yozuvini nusxalaydi.", copy: 'Nusxalash', ok: 'Nusxalandi', cite: 'Iqtibos' },
    en: { bar: 'Download the list', hint: 'The buttons under each work copy its bibliographic record.', copy: 'Copy', ok: 'Copied', cite: 'Cite' },
    ru: { bar: 'Скачать список', hint: 'Кнопки под каждой работой копируют её библиографическую запись.', copy: 'Копировать', ok: 'Скопировано', cite: 'Цитировать' },
    zh: { bar: '下载列表', hint: '每项成果下方的按钮可复制其参考文献条目。', copy: '复制', ok: '已复制', cite: '引用' }
  };
  function til() { var l = (window.I18N && window.I18N.lang) ? window.I18N.lang() : 'uz'; return TX[l] ? l : 'uz'; }
  function tx(k) { return TX[til()][k]; }
  function toza(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }

  /* ---------- ro'yxatni o'qish ---------- */
  var ISH = [];
  function oqi() {
    [].forEach.call(document.querySelectorAll('.pub li'), function (li) {
      var q = function (c) { var e = li.querySelector('.' + c); return e ? toza(e.textContent) : ''; };
      var o = { li: li, title: q('t'), auth: q('a').split(/\s*,\s*/).filter(Boolean), raw: q('j'), type: 'article', doi: '', url: '' };
      [].forEach.call(li.querySelectorAll('.l a'), function (a) {
        var h = a.getAttribute('href') || '', m = /doi\.org\/(.+)$/i.exec(h);
        if (m) { o.doi = decodeURIComponent(m[1]); } else if (!o.url) { o.url = h; }
      });
      var m;
      if ((m = /^(.*?guvohnomasi)\s*№\s*(.+?),\s*(\d\d\.\d\d\.(\d{4}))$/.exec(o.raw))) {
        o.type = 'cert'; o.org = m[1].replace(/\s*guvohnomasi$/, ''); o.num = m[2]; o.date = m[3]; o.year = m[4];
      } else if ((m = /^(.*?),\s*(\d{4})\.\s*(\d+)\s*b\.\s*(.*)$/.exec(o.raw))) {
        o.type = 'book'; o.pub = m[1]; o.year = m[2]; o.pp = m[3]; o.note = m[4];
      } else if ((m = /^(?:(.*?),\s*)?((?:19|20)\d\d)\.\s*(.*)$/.exec(o.raw))) {
        o.journal = m[1] || ''; o.year = m[2];
        var r = m[3], x;
        if ((x = /pp\.\s*(.+)$/.exec(r))) { o.pages = x[1]; r = r.slice(0, x.index).replace(/,\s*$/, ''); }
        if ((x = /Vol\.\s*([^,]+)/.exec(r))) { o.vol = toza(x[1]); }
        if ((x = /No\.\s*(.+)$/.exec(r))) { o.no = toza(x[1]); }
      }
      ISH.push(o);
    });
  }

  /* ---------- uch ko'rinish ---------- */
  function ism(a) {   // "Hakimov B.M." -> ["Hakimov", "B. M."]
    var i = a.lastIndexOf(' '); if (i < 0) { return [a, '']; }
    return [a.slice(0, i), a.slice(i + 1).split('.').filter(Boolean).join('. ') + '.'];
  }
  function gost(o) {
    var s = o.auth.join(', ') + ' ' + o.title;
    if (o.type === 'cert') { return s + ': dasturiy mahsulot guvohnomasi № ' + o.num + '. – ' + o.org + ', ' + o.date + '.'; }
    if (o.type === 'book') { return s + '. – Andijon: ' + o.pub + ', ' + o.year + '. – ' + o.pp + ' b.'; }
    s += ' // ' + (o.journal ? o.journal + '. – ' : '') + o.year + '.';
    var n = [o.vol ? 'Vol. ' + o.vol : '', o.no ? 'No. ' + o.no : ''].filter(Boolean).join(', ');
    if (n) { s += ' – ' + n + '.'; }
    if (o.pages) { s += ' – P. ' + o.pages + '.'; }
    if (o.doi) { s += ' – DOI: ' + o.doi + '.'; } else if (o.url) { s += ' – URL: ' + o.url + '.'; }
    return s;
  }
  function apa(o) {
    var a = o.auth.map(function (x) { var p = ism(x); return p[0] + ', ' + p[1]; });
    var au = a.length > 1 ? a.slice(0, -1).join(', ') + ', & ' + a[a.length - 1] : a[0];
    var s = au + ' (' + o.year + '). ' + o.title + (/[.?!]$/.test(o.title) ? '' : '.');
    if (o.type === 'cert') { return au + ' (' + o.year + '). ' + o.title + ' (Guvohnoma № ' + o.num + ', ' + o.date + '). ' + o.org + '.'; }
    if (o.type === 'book') { return s + ' ' + o.pub + '.'; }
    var j = o.journal || '';
    if (o.vol) { j += (j ? ', ' : '') + o.vol + (o.no ? '(' + o.no + ')' : ''); } else if (o.no) { j += (j ? ', ' : '') + '(' + o.no + ')'; }
    if (o.pages) { j += (j ? ', ' : '') + o.pages; }
    if (j) { s += ' ' + j + '.'; }
    if (o.doi) { s += ' https://doi.org/' + o.doi; } else if (o.url) { s += ' ' + o.url; }
    return s;
  }
  var kalitlar = {};
  function lotin(s) {
    return s.toLowerCase().replace(/[ʻʼ’‘'`]/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function kalit(o) {
    if (o.key) { return o.key; }
    var k = (lotin(ism(o.auth[0])[0]).replace(/ /g, '') || 'ish') + o.year + ((lotin(o.title).split(' ').filter(function (w) { return w.length > 2; })[0]) || '');
    var b = k, n = 1; while (kalitlar[k]) { k = b + String.fromCharCode(97 + n++); }
    kalitlar[k] = 1; o.key = k; return k;
  }
  function tex(s) { return String(s).replace(/([&%#_$])/g, '\\$1'); }
  function bibtex(o) {
    var f = [['author', o.auth.map(function (x) { var p = ism(x); return p[0] + ', ' + p[1]; }).join(' and ')], ['title', '{' + o.title + '}']];
    var t = 'article';
    if (o.type === 'cert') { t = 'misc'; f.push(['howpublished', o.org + ' guvohnomasi № ' + o.num], ['year', o.year], ['note', o.date]); }
    else if (o.type === 'book') { t = 'book'; f.push(['publisher', o.pub], ['address', 'Andijon'], ['year', o.year], ['pagetotal', o.pp]); }
    else {
      if (o.journal) { f.push(['journal', o.journal]); }
      f.push(['year', o.year]);
      if (o.vol) { f.push(['volume', o.vol]); }
      if (o.no) { f.push(['number', o.no]); }
      if (o.pages) { f.push(['pages', o.pages.replace(/[–—]/g, '--')]); }
      if (o.doi) { f.push(['doi', o.doi]); }
      if (o.url) { f.push(['url', o.url]); } else if (o.doi) { f.push(['url', 'https://doi.org/' + o.doi]); }
    }
    return '@' + t + '{' + kalit(o) + ',\n' + f.map(function (x) { return '  ' + x[0] + ' = {' + (x[0] === 'url' || x[0] === 'doi' ? x[1] : tex(x[1])) + '}'; }).join(',\n') + '\n}';
  }
  var YOZ = { gost: gost, apa: apa, bibtex: bibtex };

  /* ---------- nusxalash va yuklab olish ---------- */
  function eski(matn) {
    return new Promise(function (ok, yoq) {
      var t = document.createElement('textarea'); t.value = matn; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;left:-9999px;top:0'; document.body.appendChild(t); t.select();
      var y = false; try { y = document.execCommand('copy'); } catch (e) {} document.body.removeChild(t); y ? ok() : yoq();
    });
  }
  function nusxa(matn) {
    if (navigator.clipboard && window.isSecureContext) { return navigator.clipboard.writeText(matn).catch(function () { return eski(matn); }); }
    return eski(matn);
  }
  function yukla(f) {
    var qator = ISH.map(function (o, i) { return f[0] === 'bibtex' ? bibtex(o) : (i + 1) + '. ' + YOZ[f[0]](o); });
    var matn = (f[0] === 'bibtex' ? qator.join('\n\n') : qator.join('\r\n')) + '\r\n';
    var a = document.createElement('a'), u = URL.createObjectURL(new Blob(['﻿' + matn], { type: 'text/plain;charset=utf-8' }));
    a.href = u; a.download = 'hakimov-ilmiy-ishlar-' + f[0] + '.' + f[2]; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(u); }, 2000);
  }

  /* ---------- ko'rinish ---------- */
  var NUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.500 4H15"/></svg>';
  var BEL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.500"/></svg>';
  var YUK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7.500 11 12 15.500 16.500 11M5 20h14"/></svg>';
  var CSS = '.bibbar{display:flex;align-items:center;flex-wrap:wrap;gap:10px 12px;margin:0 0 22px;padding:14px 18px;border:1px solid var(--line);border-radius:var(--r,18px);background:linear-gradient(135deg,color-mix(in srgb,var(--acc) 9%,var(--card)),var(--card) 62%)}' +
    '.bibbar b{font:700 14px/1.2 var(--fd);margin-right:4px}.bibbar small{flex-basis:100%;color:var(--mut);font-size:12.5px;line-height:1.5}' +
    '.bibbar button{display:inline-flex;align-items:center;gap:7px;padding:8px 14px;border-radius:999px;border:1px solid var(--line2);background:var(--bg);color:var(--fg);font:600 13px/1 var(--fb);cursor:pointer;transition:.18s}' +
    '.bibbar button:hover{border-color:var(--acc);color:var(--acct)}.bibbar svg{width:15px;height:15px}.bibbar i{font-style:normal;color:var(--mut);font-weight:500}' +
    '.pub .bib{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:6px}.pub .bib em{font:600 11.500px/1 var(--fb);font-style:normal;color:var(--mut);margin-right:2px}' +
    '.pub .bib button{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--mut);font:600 12px/1.3 var(--fb);cursor:pointer;transition:.18s}' +
    '.pub .bib button:hover{color:var(--fg);border-color:var(--line2)}.pub .bib button.ok{color:var(--acct);border-color:var(--acc)}.pub .bib svg{width:13px;height:13px}' +
    '.bibbar button:focus-visible,.pub .bib button:focus-visible{outline:2px solid var(--acc);outline-offset:2px}' +
    '@media print{.bibbar,.pub .bib{display:none!important}}';
  function qur() {
    oqi(); if (!ISH.length) { return; }
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var bar = document.createElement('div'); bar.className = 'bibbar';
    var sar = document.createElement('b'), izoh = document.createElement('small'); bar.appendChild(sar);
    FORMAT.forEach(function (f) {
      var b = document.createElement('button'); b.type = 'button'; b.innerHTML = YUK + '<span>' + f[1] + '</span><i>.' + f[2] + '</i>';
      b.addEventListener('click', function () { yukla(f); }); bar.appendChild(b);
    });
    bar.appendChild(izoh);
    var birinchi = document.querySelector('details.pub'); birinchi.parentNode.insertBefore(bar, birinchi);
    var jonli = document.createElement('span'); jonli.setAttribute('aria-live', 'polite'); jonli.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)'; document.body.appendChild(jonli);
    var yorliqlar = [];
    ISH.forEach(function (o) {
      var w = document.createElement('span'); w.className = 'bib';
      var e = document.createElement('em'); w.appendChild(e); yorliqlar.push(e);
      FORMAT.forEach(function (f) {
        var b = document.createElement('button'); b.type = 'button'; b.innerHTML = NUS + '<span>' + f[1] + '</span>'; b.setAttribute('data-f', f[1]);
        b.addEventListener('click', function () {
          nusxa(YOZ[f[0]](o)).then(function () {
            b.classList.add('ok'); b.innerHTML = BEL + '<span>' + tx('ok') + '</span>'; jonli.textContent = f[1] + ': ' + tx('ok');
            setTimeout(function () { b.classList.remove('ok'); b.innerHTML = NUS + '<span>' + f[1] + '</span>'; }, 1500);
          }, function () { window.prompt(f[1], YOZ[f[0]](o)); });
        });
        w.appendChild(b);
      });
      o.li.appendChild(w);
    });
    function yoz() {
      sar.textContent = tx('bar'); izoh.textContent = tx('hint');
      yorliqlar.forEach(function (e) { e.textContent = tx('cite') + ':'; });
      [].forEach.call(document.querySelectorAll('.pub .bib button'), function (b) { b.title = tx('copy') + ': ' + b.getAttribute('data-f'); });
    }
    yoz();
    var kut = setInterval(function () { if (window.I18N && window.I18N.on) { clearInterval(kut); window.I18N.on(yoz); yoz(); } }, 200);
    setTimeout(function () { clearInterval(kut); }, 6000);
  }
  qur();
  window.__bib = { ish: ISH, gost: gost, apa: apa, bibtex: bibtex };
})();
