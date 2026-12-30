/* Til: o'zbekcha (asl), inglizcha, ruscha. O'zbekiston vaqtidagi qurilmada o'zbekcha, boshqa joyda brauzer tiliga qarab ochiladi.
   Sahifa kodi o'zbekcha qoladi, tarjima ekranga chiqqan yozuvda bajariladi. Mehmonlar yozgan matnga tegilmaydi. */
(function () {
  'use strict';
  var K = 'yy.til', q = /[?&]til=(uz|en|ru)\b/.exec(location.search), t = q && q[1]; try { if (t) localStorage.setItem(K, t); else t = localStorage.getItem(K); } catch (e) { }
  if (!/^(uz|en|ru)$/.test(t || '')) { var z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { } var L = (navigator.language || '').toLowerCase(); t = /Tashkent|Samarkand/.test(z) || /^uz/.test(L) ? 'uz' : /^(ru|be|kk|ky|tg|uk|hy|az|tk)\b/.test(L) ? 'ru' : 'en'; }
  var T = window.Til = { til: t, t: function (s) { return s; }, almash: function (y) { try { localStorage.setItem(K, y); } catch (e) { } var u = new URL(location.href); u.searchParams.delete('til'); if (u.href === location.href) location.reload(); else location.replace(u.href); } };
  document.documentElement.lang = t;
  T.tugma = function () { var d = document.createElement('div'); d.className = 'tlt'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Language'); [['uz', 'O\'zbekcha'], ['en', 'English'], ['ru', 'Русский']].forEach(function (l) { var b = document.createElement('button'); b.type = 'button'; b.lang = l[0]; b.textContent = l[1]; b.dataset.asl = '1'; if (l[0] === t) b.setAttribute('aria-pressed', 'true'); b.onclick = function () { if (l[0] !== t) T.almash(l[0]); }; d.appendChild(b); }); return d; };
  if (t === 'uz') return;
  var i = t === 'en' ? 0 : 1, M = new Map(), N = [], KESH = new Map();
  function norm(s) { return s.replace(/[ʻʼ‘’`]/g, '\'').replace(/\s+/g, ' ').trim(); }
  function shakl(n, l) { l = l.split(','); if (i === 0) return n + ' ' + (n === 1 ? l[0] : l[1]); var a = n % 10, b = n % 100; return n + ' ' + (a === 1 && b !== 11 ? l[0] : a > 1 && a < 5 && (b < 12 || b > 14) ? l[1] : l[2]); }
  function bir(s, chuq) {
    if (M.has(s)) return M.get(s); var k = s.charAt(0).toUpperCase() + s.slice(1); if (k !== s && M.has(k)) { var v = M.get(k); return v.charAt(0).toLowerCase() + v.slice(1); } if (chuq > 3) return null;
    for (var j = 0; j < N.length; j++) { var m = N[j][0].exec(s); if (m) return N[j][1].replace(/#(\d)\(([^)]*)\)|\{(\d)\}|\$(\d)/g, function (_, a, l, b, c) { return a ? shakl(+m[a], l) : b ? (m[b] ? bir(m[b].trim(), (chuq || 0) + 1) || m[b] : '') : m[c] || ''; }).trim(); }
    return null;
  }
  T.t = function (s) { if (!s || !/[A-Za-z\u2665\u2661]/.test(s)) return s; if (KESH.has(s)) return KESH.get(s); var v = bir(norm(s), 0), r = v === null ? s : /^\s*/.exec(s)[0] + v + /\s*$/.exec(s)[0]; if (KESH.size > 4000) KESH.clear(); KESH.set(s, r); return r; };
  T.lugat = function (l, n) { l.split('\n').forEach(function (r) { var a = r.split('|'); if (a.length === 3) M.set(a[0], a[i + 1]); }); n.forEach(function (r) { N.push([r[0], r[i + 1]]); }); if (window.GURUH) GURUH.forEach(function (g) { g[1] = T.t(g[1]); }); if (window.BUYUM) BUYUM.forEach(function (b) { b[1] = T.t(b[1]); }); };
  /* mehmonlarning o'z so'zlari: chat, tilak, e'lon, ism, yozuv */
  var ASL = '[data-asl],script,style,textarea,.n.matn,.gp:not(.v),.xb,.kimga';
  function asl(e) { return !!(e && e.closest && e.closest(ASL)); }
  var AT = ['title', 'aria-label', 'placeholder', 'data-ad', 'alt'];
  function atr(e) { for (var j = 0; j < AT.length; j++) { var v = e.getAttribute(AT[j]); if (v) { var y = T.t(v); if (y !== v) e.setAttribute(AT[j], y); } } }
  function matn(n) { var v = n.data; if (v.length < 2 || !/[A-Za-z]/.test(v) || asl(n.parentElement)) return; var y = T.t(v); if (y !== v) n.data = y; }
  function yur(n) { if (n.nodeType === 3) return matn(n); if (n.nodeType !== 1 || asl(n)) return; atr(n); var w = document.createTreeWalker(n, 5), x; while ((x = w.nextNode())) x.nodeType === 3 ? matn(x) : atr(x); }
  function kuzat() { yur(document.body); document.title = T.t(document.title); new MutationObserver(function (l) { l.forEach(function (m) { if (m.type === 'childList') m.addedNodes.forEach(yur); else if (m.type === 'characterData') matn(m.target); else if (!asl(m.target)) atr(m.target); }); }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: AT }); }
  T.boshla = kuzat;
  document.write('<script src="' + document.currentScript.src.replace(/til\.js.*$/, 'lugat.js?v=' + (document.currentScript.dataset.l || 1)) + '"><\/script>');
})();
