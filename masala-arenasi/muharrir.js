/* Masala arenasi: yengil Python muharriri (rang, qator raqami, chekinish, telefon tugmalari). (c) 2026 Hakimov B.M. */
(function () {
  'use strict';
  function esc(s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  var KAL = /^(?:and|as|assert|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield)$/;
  var DOI = /^(?:True|False|None)$/, ICH = /^(?:abs|all|any|bool|dict|enumerate|filter|float|frozenset|int|isinstance|len|list|map|max|min|print|range|repr|reversed|round|set|sorted|str|sum|tuple|zip)$/;
  var RE = /(#[^\n]*)|('''[\s\S]*?(?:'''|$)|"""[\s\S]*?(?:"""|$)|'(?:\\.|[^'\\\n])*(?:'|(?=\n)|$)|"(?:\\.|[^"\\\n])*(?:"|(?=\n)|$))|(\b\d[\w.]*)|([^\W\d]\w*)|([\s\S])/gu;
  function rang(kod) {
    var ch = '', def = false;
    kod.replace(RE, function (m, izoh, satr, son, soz) {
      var c = izoh ? 'c' : satr ? 's' : son ? 'n' : '';
      if (soz) { c = def ? 'f' : KAL.test(soz) ? 'k' : DOI.test(soz) ? 'n' : ICH.test(soz) ? 'b' : ''; def = soz === 'def' || soz === 'class'; }
      ch += c ? m.split('\n').map(function (q) { return '<i class="r-' + c + '">' + esc(q) + '</i>'; }).join('\n') : esc(m);
      return m;
    });
    return ch;
  }
  /* o: {kod, matn(kalit), ozgardi(kod), yubor()} */
  window.MA_MUH = function (quti, o) {
    quti.innerHTML = '<div class="tugmalar" role="toolbar"></div><div class="muh"><div class="mraq" aria-hidden="true"></div><div class="mich"><pre class="mpre" aria-hidden="true"></pre><textarea class="mmat" wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" translate="no"></textarea></div></div>';
    var t = quti.querySelector('.mmat'), pre = quti.querySelector('.mpre'), raq = quti.querySelector('.mraq'), tug = quti.querySelector('.tugmalar'), xq = 0, chiq = false;
    t.setAttribute('aria-label', o.matn('muh')); t.setAttribute('aria-describedby', 'muh-y');
    function chiz() {
      var q = rang(t.value).split('\n');
      pre.innerHTML = q.map(function (s, i) { return '<span class="q' + (i + 1 === xq ? ' xato' : '') + '">' + (s || ' ') + '</span>'; }).join('');
      raq.innerHTML = q.map(function (s, i) { return '<span' + (i + 1 === xq ? ' class="xato"' : '') + '>' + (i + 1) + '</span>'; }).join('');
    }
    function qoy(s) { t.focus(); if (!document.execCommand('insertText', false, s)) { t.setRangeText(s, t.selectionStart, t.selectionEnd, 'end'); kir(); } }
    function kir() {
      if (/[‘’ʻʼ“”„]/.test(t.value)) {                       // telefon klaviaturasi qo'yadigan "chiroyli" tirnoqlar kodda ishlamaydi
        var a = t.selectionStart; t.value = t.value.replace(/[‘’ʻʼ]/g, "'").replace(/[“”„]/g, '"'); t.setSelectionRange(a, a);
      }
      xq = 0; chiz(); o.ozgardi(t.value); kursor();
    }
    function kursor() {                                        // kursor qator raqamlari ostida qolib ketmasin
      var a = t.selectionStart, u = a - t.value.lastIndexOf('\n', a - 1) - 1, m = quti.querySelector('.muh'), h = m.scrollLeft && parseFloat(getComputedStyle(m).fontSize) * .6;
      if (h && u * h < m.scrollLeft + h * 4) { m.scrollLeft = Math.max(0, (u - 8) * h); }
    }
    function qatorlar(fn) {                                    // tanlangan qatorlarni birga suradi
      var v = t.value, a = t.selectionStart, b = t.selectionEnd, s = v.lastIndexOf('\n', a - 1) + 1, e = v.indexOf('\n', b > a && v[b - 1] === '\n' ? b - 1 : b); if (e < 0) { e = v.length; }
      var eski = v.slice(s, e), yangi = eski.split('\n').map(fn).join('\n');
      if (eski === yangi) { return; }
      t.setSelectionRange(s, e); qoy(yangi);
      if (a === b) { var k = Math.max(s, a + yangi.length - eski.length); t.setSelectionRange(k, k); } else { t.setSelectionRange(s, s + yangi.length); }
    }
    function chekin(teskari) {
      if (teskari) { qatorlar(function (q) { return q.replace(/^ {1,4}/, ''); }); }
      else if (t.selectionStart !== t.selectionEnd && t.value.slice(t.selectionStart, t.selectionEnd).indexOf('\n') >= 0) { qatorlar(function (q) { return q ? '    ' + q : q; }); }
      else { var u = t.selectionStart - t.value.lastIndexOf('\n', t.selectionStart - 1) - 1; qoy(' '.repeat(4 - u % 4)); }
    }
    t.addEventListener('input', kir); t.addEventListener('keyup', kursor); t.addEventListener('click', kursor);
    t.addEventListener('keydown', function (e) {
      if (e.isComposing) { return; }
      var a = t.selectionStart, v = t.value, bos = v.slice(v.lastIndexOf('\n', a - 1) + 1, a);
      if (e.key === 'Escape') { chiq = true; return; }
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); o.yubor(); return; }
      if (e.key === 'Tab') { if (chiq) { chiq = false; return; } e.preventDefault(); chekin(e.shiftKey); return; }
      if (e.key !== 'Shift') { chiq = false; }
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault(); var i = bos.match(/^ */)[0], toza = bos.replace(/#.*$/, '').trimEnd();
        if (/:$/.test(toza)) { i += '    '; } else if (/^\s*(return|break|continue|pass)\b/.test(toza)) { i = i.slice(4); }
        qoy('\n' + i); return;
      }
      if (e.key === 'Backspace' && a === t.selectionEnd && bos && /^ +$/.test(bos)) { e.preventDefault(); t.setSelectionRange(a - ((bos.length - 1) % 4 + 1), a); if (!document.execCommand('delete')) { t.setRangeText(''); kir(); } return; }
      if ((e.ctrlKey || e.metaKey) && e.key === '/') { e.preventDefault(); var hamma = /^\s*#/.test(v.slice(v.lastIndexOf('\n', a - 1) + 1)); qatorlar(function (q) { return hamma ? q.replace(/^(\s*)# ?/, '$1') : q.trim() ? q.replace(/^(\s*)/, '$1# ') : q; }); }
    });
    [['⇥', 'chekL', function () { chekin(false); }], ['⇤', 'chekO', function () { chekin(true); }]].concat([':', '(', ')', '[', ']', '=', '<', '>', '"', "'", '_', '+', '-', '*', '/', '%', '{', '}', '#', '.', ','].map(function (b) { return [b, '', function () { qoy(b); }]; })).forEach(function (x) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = x[0]; b.tabIndex = -1; if (x[1]) { b.setAttribute('aria-label', o.matn(x[1])); }
      b.addEventListener('pointerdown', function (e) { e.preventDefault(); }); b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.addEventListener('click', x[2]); tug.appendChild(b);
    });
    t.value = o.kod; chiz();
    return {
      kod: function () { return t.value; },
      qoy: function (k) { t.focus(); t.select(); qoy(k); t.setSelectionRange(k.length, k.length); },
      xato: function (n) { xq = n || 0; chiz(); if (n) { var e = pre.children[n - 1]; if (e) { quti.querySelector('.muh').scrollTop = Math.max(0, e.offsetTop - 60); } } },
      el: t
    };
  };
  window.MA_RANG = rang;
})();
