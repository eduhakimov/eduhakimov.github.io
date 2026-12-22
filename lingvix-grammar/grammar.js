/* Lingvix Grammar: qoida, mashq, test va tarjima. Ma'lumotlar data-*.js da (window.GR). (c) Hakimov B.M. */
(function () {
  'use strict';
  var U = (window.GR || []).slice().sort(function (a, b) { return a.book - b.book || a.n - b.n; });
  var app = document.getElementById('app'), btnHome = document.getElementById('btn-home');
  var KEY = 'lx.grammar.v1', S = {};
  try { S = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { S = {}; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* saqlanmadi */ } }
  var BOOKS = { 1: { t: 'Boshlang\'ich daraja', s: 'Beginner · 1-kitob mavzulari' }, 2: { t: 'Elementar daraja', s: 'Elementary · 2-kitob mavzulari' } };
  var MODES = [['rule', 'Qoida'], ['gap', 'Mashq'], ['test', 'Test'], ['tr', 'Tarjima']];
  var SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function norm(s) { return String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?;:"]/g, ' ').replace(/\s+/g, ' ').trim(); }
  function byId(id) { for (var i = 0; i < U.length; i++) { if (U[i].id === id) return U[i]; } return null; }
  function say(t) { if (!window.speechSynthesis) return; var u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = .9; speechSynthesis.cancel(); speechSynthesis.speak(u); }
  function best(u, m) { return (S[u.id] && S[u.id][m]) || 0; }
  function pct(u) { var t = 0; ['gap', 'test', 'tr'].forEach(function (m) { t += best(u, m); }); return Math.round(t / 3); }
  function setScore(u, m, p) { S[u.id] = S[u.id] || {}; if (p > (S[u.id][m] || 0)) S[u.id][m] = p; S[u.id].last = Date.now(); save(); }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; }

  /* ---------- bosh sahifa ---------- */
  function home() {
    btnHome.hidden = true; document.title = 'Lingvix Grammar – ingliz tili grammatikasi: qoida, mashq, test, tarjima';
    var h = '<h1>Grammatikani o\'qing, mashq qiling, sinang</h1><p class="lead">Har bir mavzuda qisqa qoida, bo\'sh joylarni to\'ldirish, test va tarjima mashqlari bor. Natijangiz shu qurilmada saqlanadi.</p><div class="books">';
    [1, 2].forEach(function (b) {
      var us = U.filter(function (u) { return u.book === b; }), tot = 0;
      us.forEach(function (u) { tot += pct(u); });
      var avg = us.length ? Math.round(tot / us.length) : 0;
      h += '<section class="book"><header><h2>' + BOOKS[b].t + '</h2><span>' + us.length + ' mavzu · ' + avg + '%</span></header><p class="mut" style="margin:0">' + BOOKS[b].s + '</p><div class="bar"><i style="width:' + avg + '%"></i></div><div class="units">';
      us.forEach(function (u) {
        var p = pct(u);
        h += '<button class="unit' + (p >= 80 ? ' done' : '') + '" data-u="' + u.id + '" type="button"><span class="n">' + u.n + '</span><span><b>' + esc(u.t) + '</b><small>' + esc(u.d || '') + '</small></span><span class="pc">' + (p ? p + '%' : '') + '</span></button>';
      });
      h += '</div></section>';
    });
    app.innerHTML = h + '</div>';
    app.onclick = function (e) { var b = e.target.closest('.unit'); if (b) location.hash = '#/' + b.getAttribute('data-u') + '/rule'; };
  }

  /* ---------- mavzu sahifasi ---------- */
  function unit(u, mode) {
    btnHome.hidden = false; document.title = u.t + ' – Lingvix Grammar';
    var cnt = { gap: u.g.length, test: u.m.length, tr: u.t2.length };
    var h = '<div class="crumb"><a href="#/" style="color:inherit">Mavzular</a> › <span>' + BOOKS[u.book].t + '</span></div><h1>' + u.n + '. ' + esc(u.t) + '</h1><p class="lead" style="margin-bottom:0">' + esc(u.d || '') + '</p>';
    h += '<div class="tabs" role="tablist">';
    MODES.forEach(function (m) { h += '<button class="tab" role="tab" data-m="' + m[0] + '" aria-selected="' + (m[0] === mode) + '" type="button">' + m[1] + (cnt[m[0]] ? '<small>' + (best(u, m[0]) ? best(u, m[0]) + '%' : cnt[m[0]]) + '</small>' : '') + '</button>'; });
    h += '</div><div class="panel" id="pn"></div>';
    app.innerHTML = h;
    app.onclick = function (e) { var t = e.target.closest('.tab'); if (t) location.hash = '#/' + u.id + '/' + t.getAttribute('data-m'); };
    var pn = document.getElementById('pn');
    if (mode === 'rule') rule(u, pn); else if (mode === 'gap') quiz(u, pn, 'gap'); else if (mode === 'test') quiz(u, pn, 'test'); else quiz(u, pn, 'tr');
  }

  function rule(u, pn) {
    var h = '';
    u.th.forEach(function (r) {
      h += '<section class="rule"><h3>' + r.h + '</h3>' + (r.p || '');
      if (r.ex && r.ex.length) {
        h += '<div class="ex">';
        r.ex.forEach(function (x) { h += '<div><button class="say" type="button" data-s="' + esc(x[0]) + '" aria-label="Eshitish">' + SPK + '</button><span><span class="en">' + esc(x[0]) + '</span><span class="uz">' + esc(x[1]) + '</span></span></div>'; });
        h += '</div>';
      }
      h += '</section>';
    });
    h += '<div class="btns"><button class="btn" type="button" id="go">Mashq qilishga o\'tish</button></div>';
    pn.innerHTML = h;
    pn.onclick = function (e) {
      var s = e.target.closest('.say'); if (s) { say(s.getAttribute('data-s')); return; }
      if (e.target.id === 'go') location.hash = '#/' + u.id + '/gap';
    };
  }

  /* ---------- savollar ---------- */
  function quiz(u, pn, kind) {
    var src = kind === 'gap' ? u.g : kind === 'test' ? u.m : u.t2;
    if (!src.length) { pn.innerHTML = '<p class="mut">Bu bo\'lim tez orada qo\'shiladi.</p>'; return; }
    var N = kind === 'test' ? Math.min(10, src.length) : Math.min(8, src.length);
    var order = shuffle(src.map(function (_, i) { return i; })).slice(0, N), i = 0, right = 0, wrong = [], answered = false;
    function done() {
      var p = Math.round(right * 100 / N); setScore(u, kind, p);
      var nxt = { gap: 'test', test: 'tr', tr: null }[kind];
      var h = '<div class="res"><div class="big">' + p + '%</div><p>' + N + ' ta savoldan ' + right + ' tasi to\'g\'ri. ' + (p >= 80 ? 'Ajoyib natija!' : p >= 50 ? 'Yaxshi, yana bir bor urinib ko\'ring.' : 'Qoidani qayta o\'qib, yana urinib ko\'ring.') + '</p><div class="btns"><button class="btn" id="again" type="button">Qayta boshlash</button>' + (nxt ? '<button class="btn g" id="nx" type="button">Keyingi bo\'lim</button>' : '') + '<button class="btn g" id="rl" type="button">Qoidani o\'qish</button></div>';
      if (wrong.length) { h += '<div class="wrong"><h3>Xato qilingan savollar</h3>'; wrong.forEach(function (w) { h += '<div>' + w + '</div>'; }); h += '</div>'; }
      pn.innerHTML = h + '</div>';
      pn.onclick = function (e) {
        if (e.target.id === 'again') quiz(u, pn, kind);
        else if (e.target.id === 'nx') location.hash = '#/' + u.id + '/' + nxt;
        else if (e.target.id === 'rl') location.hash = '#/' + u.id + '/rule';
      };
    }
    function head() { return '<div class="qh"><span>' + (i + 1) + ' / ' + N + '</span><span class="qp"><i style="width:' + (i * 100 / N) + '%"></i></span><span>To\'g\'ri: ' + right + '</span></div>'; }
    function nextBtn(last) { return '<div class="btns"><button class="btn" id="nx" type="button">' + (last ? 'Natijani ko\'rish' : 'Keyingi') + '</button></div>'; }
    function go() { if (++i >= N) done(); else show(); }
    function fb(ok, text) { return '<div class="fb ' + (ok ? 'ok' : 'bad') + '" role="status"><b>' + (ok ? 'To\'g\'ri!' : 'Xato') + '</b>' + text + '</div>'; }

    function show() {
      answered = false; var q = src[order[i]];
      if (kind === 'test') {
        var opts = q[1].map(function (t, k) { return [t, k === q[2]]; }); opts = shuffle(opts);
        var h = head() + '<p class="q">' + esc(q[0]).replace('___', '<span class="gap">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>') + '</p><div class="opts">';
        opts.forEach(function (o, k) { h += '<button class="opt" data-c="' + (o[1] ? 1 : 0) + '" type="button"><span class="l">' + 'ABCD'[k] + '</span>' + esc(o[0]) + '</button>'; });
        pn.innerHTML = h + '</div><div id="fb"></div>';
        pn.onclick = function (e) {
          if (e.target.id === 'nx') { go(); return; }
          var b = e.target.closest('.opt'); if (!b || answered) return; answered = true;
          var ok = b.getAttribute('data-c') === '1'; if (ok) right++; else wrong.push('<b>' + esc(q[0].replace('___', q[1][q[2]])) + '</b><br>' + esc(q[3] || ''));
          [].forEach.call(pn.querySelectorAll('.opt'), function (o) { o.disabled = true; if (o.getAttribute('data-c') === '1') o.classList.add('ok'); });
          if (!ok) b.classList.add('bad');
          document.getElementById('fb').innerHTML = fb(ok, esc(q[3] || q[1][q[2]])) + nextBtn(i + 1 >= N);
          var nb = document.getElementById('nx'); if (nb) nb.focus();
        };
      } else if (kind === 'gap') {
        var hint = q[0].match(/\(([^)]*)\)\s*$/), body = hint ? q[0].replace(/\s*\([^)]*\)\s*$/, '') : q[0];
        pn.innerHTML = head() + '<p class="q">' + esc(body).replace('___', '<span class="gap">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>') + (hint ? ' <span class="mut" style="font-weight:600">(' + esc(hint[1]) + ')</span>' : '') + '</p><input class="inp" id="in" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Javobni yozing"><div id="fb"></div><div class="btns" id="bt"><button class="btn" id="ck" type="button">Tekshirish</button></div>';
        var inp = document.getElementById('in'); inp.focus();
        var check = function () {
          if (answered) { go(); return; }
          var v = norm(inp.value); if (!v) return; answered = true;
          var vars = q[1].split('|').map(norm), ok = vars.indexOf(v) >= 0; if (ok) right++; else wrong.push('<b>' + esc(body.replace('___', q[1].split('|')[0])) + '</b><br>' + esc(q[2] || ''));
          inp.disabled = true; inp.classList.add(ok ? 'ok' : 'bad');
          document.getElementById('fb').innerHTML = fb(ok, (ok ? '' : 'To\'g\'ri javob: <b style="display:inline;color:var(--ok)">' + esc(q[1].split('|')[0]) + '</b>. ') + esc(q[2] || ''));
          document.getElementById('bt').innerHTML = '<button class="btn" id="nx" type="button">' + (i + 1 >= N ? 'Natijani ko\'rish' : 'Keyingi') + '</button>';
          document.getElementById('nx').focus();
        };
        pn.onclick = function (e) { if (e.target.id === 'ck' || e.target.id === 'nx') check(); };
        inp.onkeydown = function (e) { if (e.key === 'Enter') check(); };
        pn.onkeydown = function (e) { if (e.key === 'Enter' && answered) check(); };
      } else {
        var vars2 = q[1].split('|'), main = vars2[0], toks = main.replace(/[.!?]+$/, '').split(' '), tail = (main.match(/[.!?]+$/) || [''])[0];
        var chips = shuffle(toks.map(function (t, k) { return [t, k]; })), pick = [];
        var draw = function () {
          var b = document.getElementById('bl'), c = document.getElementById('ch');
          b.innerHTML = pick.map(function (k, p) { return '<button class="chip" data-p="' + p + '" type="button">' + esc(toks[k]) + '</button>'; }).join('') + (tail && pick.length ? '<span class="chip" style="border:0;background:none;padding-left:0">' + esc(tail) + '</span>' : '');
          c.innerHTML = chips.map(function (ch) { return '<button class="chip" data-k="' + ch[1] + '" type="button"' + (pick.indexOf(ch[1]) >= 0 ? ' disabled' : '') + '>' + esc(ch[0]) + '</button>'; }).join('');
          document.getElementById('ck').disabled = pick.length < 1;
        };
        pn.innerHTML = head() + '<p class="mut" style="margin:0 0 4px">Inglizchaga tarjima qiling (so\'zlarni tartib bilan tanlang):</p><p class="q">' + esc(q[0]) + '</p><div class="built" id="bl"></div><div class="chips" id="ch"></div><div id="fb"></div><div class="btns" id="bt"><button class="btn" id="ck" type="button">Tekshirish</button><button class="btn g" id="clr" type="button">Tozalash</button></div>';
        draw();
        pn.onclick = function (e) {
          if (answered) { if (e.target.id === 'nx') go(); return; }
          var c = e.target.closest('.chip');
          if (c && c.hasAttribute('data-k') && !c.disabled) { pick.push(+c.getAttribute('data-k')); draw(); }
          else if (c && c.hasAttribute('data-p')) { pick.splice(+c.getAttribute('data-p'), 1); draw(); }
          else if (e.target.id === 'clr') { pick = []; draw(); }
          else if (e.target.id === 'ck') {
            answered = true; var v = norm(pick.map(function (k) { return toks[k]; }).join(' ') + tail), ok = vars2.map(norm).indexOf(v) >= 0;
            if (ok) right++; else wrong.push('<b>' + esc(q[0]) + '</b><br>' + esc(main));
            document.getElementById('bl').classList.add(ok ? 'ok' : 'bad');
            document.getElementById('fb').innerHTML = fb(ok, (ok ? '' : 'To\'g\'ri javob: <b style="display:inline;color:var(--ok)">' + esc(main) + '</b>') + (vars2.length > 1 ? '<br><span class="mut">Boshqa to\'g\'ri variant: ' + esc(vars2.slice(1).join(' / ')) + '</span>' : '')) ;
            document.getElementById('bt').innerHTML = '<button class="btn" id="nx" type="button">' + (i + 1 >= N ? 'Natijani ko\'rish' : 'Keyingi') + '</button>';
            [].forEach.call(pn.querySelectorAll('#ch .chip'), function (x) { x.disabled = true; });
            document.getElementById('nx').focus(); say(main);
          }
        };
      }
    }
    show();
  }

  /* ---------- yo'nalish ---------- */
  function route() {
    var p = location.hash.replace(/^#\/?/, '').split('/'), u = p[0] && byId(p[0]);
    window.scrollTo(0, 0);
    if (u) unit(u, ['rule', 'gap', 'test', 'tr'].indexOf(p[1]) >= 0 ? p[1] : 'rule'); else home();
  }
  btnHome.onclick = function () { location.hash = '#/'; };
  window.addEventListener('hashchange', route);
  route();
})();
