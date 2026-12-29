/* Kitob audiosi va videosi: donalab, unit bo'yicha yoki butun paket bilan yuklash, internetsiz ijro. Bu faylda kitob nomi ham, manzil ham yo'q: ro'yxat kitob bilan birga keladi.
   Manba nashriyotning o'z serveri: arxiv ichidan faqat kerakli bo'lak olinadi, bizda nusxa saqlanmaydi. Yuklangani shu qurilmada (IndexedDB) turadi. (c) Hakimov B.M.
   Ro'yxat: {m: manba, b: asos manzil, z: [arxiv], g: [{t, v, q: [{n: unit, p: bet, L: [[yorliq, arxiv, o'rin, siqilgan, hajm, crc, usul]]}]}]}; mah: fayllar shu kompyuterda, L = [yorliq, fayl, hajm, bet] */
(function () {
  'use strict';
  var M = {
    uz: { t: 'Audio', sb: "Student's Book", wb: 'Workbook', ts: 'Testlar', v: 'Video', pak: 'Butun paket', qol: 'Qolgani', yuk: 'Yuklash', dav: 'Davom ettirish', tox: "To'xtatish", bor: 'Yuklangan', och: "O'chirish", ha: "Ha, o'chirilsin", hoz: 'Shu betda', unit: 'Unit', ta: 'ta', band: 'Shu qurilmada', off: "Yuklangani internetsiz ham ochiladi.", mah: "Shu kompyuterda turibdi, internet kerak emas.", man: 'Manba', play: 'Tinglash', kor: "Ko'rish", pau: 'Pauza', joy: 'Joyi', yop: 'Yopish', kut: "Internet yo'q. Ulanganda o'zi davom etadi.", xato: "Yuklanmadi. Internetni tekshirib, qayta urining. Yuklangan qismi saqlangan.", tol: "Qurilmada joy yetmadi. Keraksizini o'chirib, qayta urining.", esk: "Bu brauzer eski, audio ocholmaydi. Brauzerni yangilang.", bosh: 'Tayyor. Tinglash tugmasini bosing.' },
    en: { t: 'Audio', sb: "Student's Book", wb: 'Workbook', ts: 'Tests', v: 'Video', pak: 'Full pack', qol: 'Remaining', yuk: 'Download', dav: 'Resume', tox: 'Stop', bor: 'Downloaded', och: 'Delete', ha: 'Yes, delete', hoz: 'On this page', unit: 'Unit', ta: 'files', band: 'On this device', off: 'Downloaded files also open offline.', mah: 'Stored on this computer, no internet needed.', man: 'Source', play: 'Play', kor: 'Watch', pau: 'Pause', joy: 'Position', yop: 'Close', kut: 'No internet. It will resume once you are back online.', xato: 'Download failed. Check your connection and try again. The part you have is kept.', tol: 'Not enough space on this device. Delete something and try again.', esk: 'This browser is too old to open the audio. Please update it.', bosh: 'Ready. Press play.' },
    ru: { t: 'Аудио', sb: "Student's Book", wb: 'Workbook', ts: 'Тесты', v: 'Видео', pak: 'Весь пакет', qol: 'Осталось', yuk: 'Скачать', dav: 'Продолжить', tox: 'Остановить', bor: 'Скачано', och: 'Удалить', ha: 'Да, удалить', hoz: 'На этой странице', unit: 'Unit', ta: 'файлов', band: 'На устройстве', off: 'Скачанное открывается и без интернета.', mah: 'Хранится на этом компьютере, интернет не нужен.', man: 'Источник', play: 'Слушать', kor: 'Смотреть', pau: 'Пауза', joy: 'Позиция', yop: 'Закрыть', kut: 'Нет интернета. Загрузка продолжится после подключения.', xato: 'Не загрузилось. Проверьте интернет и повторите. Загруженная часть сохранена.', tol: 'Не хватает места. Удалите лишнее и повторите.', esk: 'Браузер устарел и не может открыть аудио. Обновите его.', bosh: 'Готово. Нажмите «Слушать».' },
    zh: { t: '音频', sb: "Student's Book", wb: 'Workbook', ts: '测试', v: '视频', pak: '全部', qol: '剩余', yuk: '下载', dav: '继续', tox: '停止', bor: '已下载', och: '删除', ha: '确认删除', hoz: '本页', unit: 'Unit', ta: '个文件', band: '本设备占用', off: '下载后可离线使用。', mah: '已存于本电脑，无需联网。', man: '来源', play: '播放', kor: '观看', pau: '暂停', joy: '进度', yop: '关闭', kut: '没有网络，恢复后会自动继续。', xato: '下载失败，请检查网络后重试。已下载的部分会保留。', tol: '设备空间不足，请删除后重试。', esk: '浏览器版本过旧，无法打开音频，请更新。', bosh: '已就绪，请按播放。' }
  };
  function T(k) { return (M[(document.documentElement.lang || 'uz').slice(0, 2)] || M.uz)[k]; }
  function mb(n) { n /= 1048576; return (n >= 1000 ? (n / 1024).toFixed(1) + ' GB' : (n >= 10 ? Math.round(n) : n.toFixed(1)) + ' MB'); }
  function vaq(s) { return isFinite(s) ? Math.floor(s / 60) + ':' + ('0' + Math.floor(s % 60)).slice(-2) : '0:00'; }
  function el(t, c, m) { var e = document.createElement(t); if (c) e.className = c; if (m != null) e.textContent = m; if (t === 'button') e.type = 'button'; return e; }
  var IK = { play: 'M8 5.5v13l10.5-6.5z', pau: 'M9 6v12M15 6v12', yuk: 'M12 4v11M7 11l5 5 5-5M5 20h14', bor: 'M5 12.5l4.5 4.5L19 7.5', yop: 'M6 6l12 12M18 6L6 18', kut: 'M12 7v5l3 2M12 3a9 9 0 100 18 9 9 0 000-18z', och: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13', pas: 'M6 9l6 6 6-6' };
  function ik(k) { var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', IK[k]); if (k === 'play') p.setAttribute('fill', 'currentColor'); s.appendChild(p); return s; }
  function tug(c, k, m, f) { var b = el('button', c); b.appendChild(ik(k)); b.title = m; b.setAttribute('aria-label', m); b.onclick = f; return b; }

  /* --- qurilmadagi ombor: f = tayyor fayl, p = chala bo'lak. Kalitda nom yo'q, faqat nazorat soni va hajm --- */
  var baza = null;
  function db() {
    return baza || (baza = new Promise(function (ok, yoq) {
      var r = indexedDB.open('eduhakimov-audio', 1); r.onupgradeneeded = function () { r.result.createObjectStore('f'); r.result.createObjectStore('p'); }; r.onerror = function () { baza = null; yoq(r.error); };
      r.onsuccess = function () { var d = r.result; d.onversionchange = d.onclose = function () { d.close(); baza = null; }; ok(d); };
    }));
  }
  function ish(st, m, f) { return db().then(function (d) { return new Promise(function (ok, yoq) { var t = d.transaction(st, m), q = f(t.objectStore(st)); t.oncomplete = function () { ok(q && q.result); }; t.onerror = t.onabort = function () { yoq(t.error || new Error('baza')); }; }); }); }
  function kal(x) { return x[5].toString(36) + '-' + x[4].toString(36); }
  var BOR = null;                                       // tayyor fayllar kalitlari
  function borlar() { return BOR ? Promise.resolve(BOR) : ish('f', 'readonly', function (s) { return s.getAllKeys(); }).then(function (K) { BOR = {}; K.forEach(function (k) { BOR[k] = 1; }); return BOR; }, function () { return BOR = {}; }); }

  /* --- bitta faylni olish --- */
  var JAD = null;
  function crc(a) { var i, j, c; if (!JAD) { JAD = new Int32Array(256); for (i = 0; i < 256; i++) { c = i; for (j = 0; j < 8; j++) c = c & 1 ? c >>> 1 ^ 0xEDB88320 : c >>> 1; JAD[i] = c; } } c = -1; for (i = 0; i < a.length; i++) c = JAD[(c ^ a[i]) & 255] ^ c >>> 8; return (c ^ -1) >>> 0; }
  var BOL = 2097152;                                    // 2 MB: sekin internetda uzilsa, shuncha qismi qayta yuklanadi xolos
  function xatom(k) { var e = new Error(k); e.k = k; return e; }
  function qism(u, a, z, bor, to) {                     // Range so'rovi; 45 soniya jim qolsa uziladi
    var c = new AbortController(), t, kut = function () { clearTimeout(t); t = setTimeout(function () { c.abort(); }, 45000); }, tx = function () { c.abort(); }; kut(); to.addEventListener('abort', tx);
    var n = z - a + 1, B = new Uint8Array(n), o = 0;
    return fetch(u, { headers: { Range: 'bytes=' + a + '-' + z }, cache: 'no-store', referrerPolicy: 'no-referrer', signal: c.signal }).then(function (r) {
      if (r.status !== 206) { c.abort(); throw xatom(r.status === 200 || r.status === 404 || r.status === 403 ? 'yoq' : 'aloqa'); }
      var q = r.body.getReader(); return (function oqi() { return q.read().then(function (x) { if (x.done) { if (o !== n) throw xatom('aloqa'); return B; } if (o + x.value.length > n) { c.abort(); throw xatom('yoq'); } B.set(x.value, o); o += x.value.length; kut(); bor(x.value.length); return oqi(); }); })();
    }).then(function (b) { clearTimeout(t); to.removeEventListener('abort', tx); return b; }, function (e) { clearTimeout(t); to.removeEventListener('abort', tx); bor(-o); throw to.aborted ? xatom('tox') : e.k ? e : xatom('aloqa'); });
  }
  function kutish(ms, to) { return new Promise(function (ok, yoq) { var t = setTimeout(tug, ms); function tug() { clearTimeout(t); to.removeEventListener('abort', tug); removeEventListener('online', tug); to.aborted ? yoq(xatom('tox')) : ok(); } to.addEventListener('abort', tug); addEventListener('online', tug); }); }
  function urin(f, to, holat) {                         // uzilsa kutib, o'zi davom etadi. Internet yo'qligida urinish sanalmaydi
    var n = 0; return (function yur() { return f().then(function (x) { holat(''); return x; }, function (e) { if (e.k !== 'aloqa' || navigator.onLine !== false && ++n > 5) throw e; if (navigator.onLine === false) holat('kut'); return kutish(navigator.onLine === false ? 15000 : 1000 << n, to).then(yur); }); })();
  }
  /* saqla: bo'laklari ham, tayyori ham qurilmada qoladi */
  function olib(R, x, v, saqla, bor, to, holat) {
    var u = R.b + R.z[x[1]], n = Math.ceil(x[3] / BOL), B = [], k = kal(x), i = 0;
    if (x[6] !== 0 && !window.DecompressionStream) return Promise.reject(xatom('esk'));
    return (function yur() {
      if (to.aborted) return Promise.reject(xatom('tox')); if (i >= n) return Promise.resolve(); var j = i++, a = x[2] + j * BOL, z = Math.min(x[2] + x[3], a + BOL) - 1;
      return ish('p', 'readonly', function (s) { return s.get(k + ':' + j); }).catch(function () { }).then(function (b) {
        if (b && b.length === z - a + 1) { bor(b.length); return b; }
        return urin(function () { return qism(u, a, z, bor, to); }, to, holat).then(function (b) { return saqla && n > 1 ? ish('p', 'readwrite', function (s) { return s.put(b, k + ':' + j); }).then(function () { return b; }) : b; });
      }).then(function (b) { B[j] = b; return yur(); });
    })().then(function () {
      var f = new Blob(B); B = []; return x[6] === 0 ? f.arrayBuffer() : new Response(f.stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
    }).then(function (a) { return a.byteLength === x[4] && crc(new Uint8Array(a)) === x[5] ? a : Promise.reject(xatom('buzuq')); }).then(function (a) {
      var f = new Blob([a], { type: v ? 'video/mp4' : 'audio/mpeg' }); if (!saqla) return f;
      return ish('f', 'readwrite', function (s) { return s.put(f, k); }).then(function () { return borlar(); }).then(function () { BOR[k] = 1; return bolakOch(k, n).then(function () { return f; }); });
    }).catch(function (e) { e = e.k ? e : xatom(e.name === 'QuotaExceededError' ? 'tol' : 'xato'); if (e.k === 'xato' || e.k === 'buzuq') return bolakOch(k, n).then(function () { throw e; }); throw e; });
  }
  function bolakOch(k, n) { return n > 1 ? ish('p', 'readwrite', function (s) { return s.delete(IDBKeyRange.bound(k + ':', k + ':\uffff')); }).catch(function () { }) : Promise.resolve(); }

  /* --- navbat: bir vaqtda uchta fayl. Kitob yopilsa ham sahifa ochiq turguncha davom etadi --- */
  var NAV = [], YUR = {}, XATO = {}, soni = 0, kutmoqda = '', tosiq = null;
  function qosh(R, L) { XATO = {}; tosiq = ''; L.forEach(function (y) { var k = kal(y.x); if (BOR[k] || YUR[k]) return; YUR[k] = { o: 0, n: y.x[3], c: new AbortController(), y: y, R: R }; NAV.push(k); }); if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () { }); aylan(); yangila(); }
  function aylan() {
    while (soni < 3 && NAV.length) (function (k) {
      var w = YUR[k]; if (!w) return; soni++; w.b = 1;
      olib(w.R, w.y.x, w.y.v, true, function (n) { w.o += n; siljit(); }, w.c.signal, function (h) { if (kutmoqda !== h) { kutmoqda = h; siljit(); } }).then(function () { }, function (e) { if (e.k === 'tox') return; XATO[k] = 1; tosiq = e.k === 'tol' || e.k === 'esk' ? e.k : 'xato'; if (e.k !== 'buzuq' && e.k !== 'yoq') toxta(); }).then(function () { soni--; if (YUR[k] === w) delete YUR[k]; if (!soni && !NAV.length) kutmoqda = ''; aylan(); yangila(); });
    })(NAV.shift());
  }
  function toxta(L) { (L ? L.map(function (y) { return kal(y.x); }) : Object.keys(YUR)).forEach(function (k) { var w = YUR[k]; if (!w) return; delete YUR[k]; NAV = NAV.filter(function (z) { return z !== k; }); w.c.abort(); }); yangila(); }
  function ochir(L) { toxta(L); return ish('f', 'readwrite', function (s) { var q; L.forEach(function (y) { q = s.delete(kal(y.x)); }); return q; }).then(function () { return Promise.all(L.map(function (y) { return bolakOch(kal(y.x), 2); })); }).then(function () { L.forEach(function (y) { delete BOR[kal(y.x)]; }); yangila(); }); }

  /* --- panel --- */
  var R = null, X = null, bet = 1, P = null, tur = 0, OCH = {}, chaq = null, HOZ = null, birinchi = '';
  function toldir(g) { return g.L || (g.L = [].concat.apply([], g.q.map(function (q) { return q.Y = q.L.map(function (x) { return { x: x, v: g.v, g: g, q: q }; }); }))); }
  function nomi(q) { return typeof q.n === 'number' || /^\d/.test(q.n) ? T('unit') + ' ' + q.n : q.n; }
  function hozgi(g) { var r = g.q[0]; g.q.forEach(function (q) { if (q.p <= bet) r = q; }); return bet < g.q[0].p ? g.q[0] : r; }
  function hajm(L, i) { return L.reduce(function (a, y) { return a + y.x[i]; }, 0); }
  function och(r) { r = r || X; if (!r || !R) return; if (P) return yop(); borlar().then(function () { if (!R || P) return; P = el('aside', 'kz-ad'); P.setAttribute('aria-label', T('t')); P.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); yop(); } }); R.querySelector('.kz-st').after(P); chaq(1); chiz(); P.querySelector('button').focus({ preventScroll: true }); }); }
  function yop() { if (P) { P.remove(); P = null; if (chaq) chaq(0); } }
  function chiz() {
    if (!P) return; var g = X.g[tur] || X.g[tur = 0], L = toldir(g), tp = P.querySelector('.ro'), sy = tp ? tp.scrollTop : 0; P.textContent = '';
    var h = el('div', 'bo'); h.appendChild(el('h2', '', T('t'))); h.appendChild(tug('kz-i', 'yop', T('yop'), yop)); P.appendChild(h);
    if (X.g.length > 1) { var s = el('div', 'kz-seg'); s.setAttribute('role', 'group'); X.g.forEach(function (z, i) { var b = el('button', '', T(z.t)); b.setAttribute('aria-pressed', i === tur); b.onclick = function () { tur = i; birinchi = ''; chiz(); P.querySelector('.ro').scrollTop = 0; }; s.appendChild(b); }); P.appendChild(s); }
    var ro = el('div', 'ro'); P.appendChild(ro);
    if (X.mah) ro.appendChild(el('p', 'iz', T('mah'))); else { var k = el('div', 'pk'); k.dataset.pk = 1; ro.appendChild(k); }
    var j = hozgi(g), Q = [j].concat(g.q.filter(function (q) { return q !== j; })); birinchi = g.t + j.n;
    Q.forEach(function (q) { ro.appendChild(unit(g, q, q === j)); });
    ro.appendChild(el('p', 'iz mn', T('man') + ': ' + X.m)); yangila(); ro.scrollTop = sy;
  }
  function unit(g, q, j) {
    var k = g.t + q.n, d = el('section', 'un' + (j ? ' hz' : '')), b = el('div', 'us'), n = el('button', 'un-n'), o = OCH[k] == null ? j : OCH[k], t = el('div', 'tkl');
    var s = el('span'); s.appendChild(el('b', '', nomi(q))); s.appendChild(el('small', '', (j ? T('hoz') + ', ' : '') + q.L.length + ' ' + T('ta') + ', ' + mb(hajm(q.Y, X.mah ? 2 : 4)))); n.appendChild(ik('pas')); n.appendChild(s); n.setAttribute('aria-expanded', o);
    n.onclick = function () { OCH[k] = o = !o; n.setAttribute('aria-expanded', o); t.hidden = !o; }; b.appendChild(n); if (!X.mah) { var a = el('span', 'am'); q.a = a; b.appendChild(a); }
    d.appendChild(b); t.hidden = !o; q.Y.forEach(function (y) { t.appendChild(trek(y)); }); d.appendChild(t); return d;
  }
  function trek(y) {
    var d = el('div', 'tk' + (X.mah && y.x[3] === bet ? ' shu' : '')), b = tug('pl', 'play', T(y.v ? 'kor' : 'play') + ': ' + y.x[0], function () { ijro(y); }), n = el('button', 'nm2', y.v ? T('v') + ' ' + y.q.n : y.x[0]); n.onclick = b.onclick; n.tabIndex = -1; n.appendChild(el('small', '', mb(y.x[X.mah ? 2 : 4]))); y.b = b; d.appendChild(b); d.appendChild(n); if (!X.mah) { var a = el('span', 'am'); y.a = a; d.appendChild(a); } return d;
  }
  /* ikki bosqichli o'chirish: birinchi bosishda so'raydi */
  function ochT(L, m) { var b = tug('kz-i oc', 'och', T('och') + (m ? ': ' + m : ''), function () { if (b.dataset.h) return void ochir(L).catch(function () { }); b.dataset.h = 1; b.textContent = T('ha'); b.setAttribute('aria-label', T('ha')); setTimeout(function () { if (b.isConnected) { delete b.dataset.h; b.textContent = ''; b.appendChild(ik('och')); b.setAttribute('aria-label', T('och')); } }, 4000); }); return b; }
  function holati(L) { var h = { b: 0, y: 0, o: 0, n: 0 }; L.forEach(function (y) { var k = kal(y.x), w = YUR[k]; h.n += y.x[3]; if (BOR[k]) { h.b++; h.o += y.x[3]; } else if (w) { h.y++; h.o += w.o; } }); h.f = Math.min(100, Math.floor(h.o / h.n * 100)); return h; }
  function halqa(f) { var i = el('i', 'kz-hq'); i.style.setProperty('--f', f + '%'); return i; }
  function amal(a, L, m) {                              // unit yoki trek yonidagi tugma: yuklash, jarayon yoki yuklangan
    var h = holati(L), k = h.b === L.length ? 'bor' : h.y ? 'yur' : 'yuk'; if (a.dataset.k === k && k !== 'yuk') { if (k === 'yur') a.querySelector('.kz-hq').style.setProperty('--f', h.f + '%'); return; }
    if (a.dataset.k === k && a.dataset.b === String(h.b)) return; var fk = a.contains(document.activeElement); a.dataset.k = k; a.dataset.b = h.b; a.textContent = '';
    if (k === 'bor') { var g = el('span', 'ok'); g.appendChild(ik('bor')); g.title = T('bor'); g.setAttribute('role', 'img'); g.setAttribute('aria-label', T('bor')); a.appendChild(g); a.appendChild(ochT(L, m)); }
    else if (k === 'yur') { var b = tug('kz-i yr', 'yop', T('tox') + ': ' + m, function () { toxta(L); }); b.appendChild(halqa(h.f)); a.appendChild(b); }
    else a.appendChild(tug('kz-i', 'yuk', T('yuk') + ': ' + m, function () { qosh(X, L); }));
    if (fk && a.firstChild.focus) a.querySelector('button').focus();
  }
  function paket(k, g) {
    var L = g.L, h = holati(L), kl = h.y ? 'yur' : h.b === L.length ? 'bor' : 'yuk', e = tosiq && !h.y ? T(tosiq) : '', kal2 = [kl, h.b, e, g.t].join(); if (k.dataset.k !== kal2) {
      k.dataset.k = kal2; k.textContent = ''; var u = el('div', 'pu'), s = el('div'), b; s.appendChild(el('b', '', T('pak') + ': ' + T(g.t))); s.appendChild(el('small')); u.appendChild(s);
      if (kl === 'yur') { b = el('button', 'kz-jv', T('tox')); b.onclick = function () { toxta(L); }; } else if (kl === 'yuk') { b = el('button', 'kz-btn', T(e ? 'dav' : 'yuk')); b.onclick = function () { qosh(X, L); }; } if (b) u.appendChild(b); k.appendChild(u);
      if (kl === 'yur') { var c = el('div', 'ch'); c.setAttribute('role', 'progressbar'); c.setAttribute('aria-valuemin', 0); c.setAttribute('aria-valuemax', 100); c.setAttribute('aria-label', T('yuk')); c.appendChild(el('i')); k.appendChild(c); }
      if (e) { var q = el('p', 'xt', e); q.setAttribute('role', 'alert'); k.appendChild(q); } var x = el('div', 'pd'); x.appendChild(el('span')); var J = L.filter(function (y) { return BOR[kal(y.x)]; }); if (J.length && kl !== 'yur') x.appendChild(ochT(J, T(g.t))); k.appendChild(x);
    }
    k.querySelector('small').textContent = kl === 'yur' ? h.f + '%, ' + mb(h.o) + ' / ' + mb(h.n) : kl === 'bor' ? T('bor') + ', ' + L.length + ' ' + T('ta') : (h.b ? T('qol') + ': ' + (L.length - h.b) : L.length) + ' ' + T('ta') + ', ' + mb(h.n - h.o);
    if (kl === 'yur') { k.querySelector('.ch i').style.width = h.f + '%'; k.querySelector('.ch').setAttribute('aria-valuenow', h.f); }
    var bd = 0; X.g.forEach(function (z) { toldir(z).forEach(function (y) { if (BOR[kal(y.x)]) bd += y.x[4]; }); }); k.querySelector('.pd span').textContent = kl === 'yur' && kutmoqda ? T('kut') : bd ? T('band') + ': ' + mb(bd) : T('off');
  }
  function yangila() {
    if (!P || !X) return; belgila(); if (X.mah) return; var g = X.g[tur]; paket(P.querySelector('[data-pk]'), g);
    g.q.forEach(function (q) { amal(q.a, q.Y, nomi(q)); q.Y.forEach(function (y) { amal(y.a, [y], y.v ? nomi(q) : y.x[0]); if (XATO[kal(y.x)]) y.b.parentNode.dataset.x = 1; else delete y.b.parentNode.dataset.x; }); });
  }
  var sil = 0; function siljit() { if (!sil) sil = setTimeout(function () { sil = 0; yangila(); }, 180); }

  /* --- ijro --- */
  var A = new Audio, D = null, url = '', olmoq = null, xot = null, V = null; A.preload = 'metadata';
  function manba(y, bor) {                              // tayyor bo'lsa qurilmadan, bo'lmasa internetdan (saqlanmaydi, oxirgisi xotirada turadi)
    if (X.mah) return Promise.resolve(X.b + encodeURIComponent(y.x[1])); var k = kal(y.x), r = X;
    return borlar().then(function () { return BOR[k] ? ish('f', 'readonly', function (s) { return s.get(k); }) : xot && xot.k === k ? xot.f : null; }).then(function (f) {
      if (f) return f; olmoq = new AbortController(); var o = 0; bor(0); return olib(r, y.x, y.v, false, function (n) { o += n; bor(Math.floor(o / y.x[3] * 100)); }, olmoq.signal, function (h) { if (h) bor(-1); }).then(function (f) { xot = { k: k, f: f }; return f; });
    }).then(function (f) { if (url) URL.revokeObjectURL(url); return url = URL.createObjectURL(f); });
  }
  function ijro(y) {
    if (HOZ === y && !y.v && A.src && !olmoq) { if (A.paused) A.play().catch(function () { }); else A.pause(); return; }
    if (olmoq) { olmoq.abort(); olmoq = null; } A.pause(); A.removeAttribute('src'); HOZ = y; if (!y.v) pleyer(); else { if (D) { D.remove(); D = null; } ekran(y); }
    var x = y.v ? V.querySelector('p') : D.querySelector('.vq'), bk = function (n) { if (HOZ === y) x.textContent = n < 0 ? T('kut') : n + '%'; }; belgila();
    manba(y, bk).then(function (u) {
      if (HOZ !== y) return; olmoq = null; x.textContent = ''; if (y.v) { var v = V.querySelector('video'); v.hidden = false; x.hidden = true; v.src = u; v.play().catch(function () { }); return; }
      A.src = u; A.play().catch(function (e) { if (HOZ === y && e.name === 'NotAllowedError') x.textContent = T('bosh'); }); belgila();
    }).catch(function (e) { if (e.k === 'tox' || HOZ !== y) return; olmoq = null; x.textContent = T(e.k === 'esk' ? 'esk' : 'xato'); if (!y.v) { HOZ = null; } belgila(); });
  }
  function pleyer() {
    if (!D) {
      D = el('section', 'kz-ao'); D.setAttribute('aria-label', T('t')); var b = tug('kz-i', 'play', T('play'), function () { if (HOZ) ijro(HOZ); }), i = el('input'); b.dataset.o = 1; i.type = 'range'; i.min = 0; i.max = 1000; i.value = 0; i.setAttribute('aria-label', T('joy')); i.oninput = function () { if (A.duration) A.currentTime = i.value / 1000 * A.duration; };
      D.appendChild(b); D.appendChild(el('b')); D.appendChild(i); D.appendChild(el('span', 'vq')); D.appendChild(tug('kz-i', 'yop', T('yop'), function () { jim(); chaq(0); })); R.querySelector('.kz-bar').before(D); chaq(0);
    }
    D.querySelector('b').textContent = nomi(HOZ.q) + ', ' + HOZ.x[0]; D.querySelector('input').value = 0;
  }
  function jim() { if (olmoq) olmoq.abort(); olmoq = null; HOZ = null; A.pause(); A.removeAttribute('src'); if (D) D.remove(); D = null; if (V) V.close(); belgila(); }
  function ekran(y) {
    V = el('dialog', 'kz-vo'); var v = el('video'), b = tug('kz-i', 'yop', T('yop'), function () { V.close(); }); v.controls = true; v.hidden = true; v.playsInline = true; V.appendChild(b); V.appendChild(v); V.appendChild(el('p', '', '')); R.appendChild(V);
    var d = V; d.onclose = function () { v.pause(); v.removeAttribute('src'); v.load(); d.remove(); if (V === d) V = null; if (HOZ === y) { HOZ = null; if (olmoq) olmoq.abort(); olmoq = null; } belgila(); }; d.showModal();
  }
  function belgila() {
    if (P && X) X.g[tur].q.forEach(function (q) { (q.Y || []).forEach(function (y) { if (!y.b) return; var o = HOZ === y, p = o && !A.paused && !y.v; if (y.b.dataset.p !== String(p)) { y.b.dataset.p = p; y.b.textContent = ''; y.b.appendChild(ik(p ? 'pau' : 'play')); } y.b.parentNode.classList.toggle('on', o); }); });
    if (D) { var b = D.querySelector('[data-o]'); b.textContent = ''; b.appendChild(ik(A.paused ? 'play' : 'pau')); b.setAttribute('aria-label', T(A.paused ? 'play' : 'pau')); }
  }
  A.onplay = A.onpause = A.onended = belgila; A.ontimeupdate = A.onloadedmetadata = function () { if (!D || !A.duration) return; D.querySelector('input').value = A.currentTime / A.duration * 1000; D.querySelector('.vq').textContent = vaq(A.currentTime) + ' / ' + vaq(A.duration); };
  addEventListener('online', function () { kutmoqda = ''; siljit(); });

  window.KZ_AUDIO = {
    /* r: o'qigich oynasi, x: shu kitob ro'yxati, f(ochiq): bet qayta chizilsin */
    ula: function (r, x, f) { yop(); jim(); R = r; if (X !== x) { X = x; tur = 0; OCH = {}; tosiq = ''; XATO = {}; } chaq = f; },
    panel: function () { och(); }, yop: yop, ochiq: function () { return !!P; },
    bet: function (n) { if (bet === n) return; bet = n; if (!P || !X) return; var g = X.g[tur]; if (X.mah || birinchi !== g.t + hozgi(g).n) { chiz(); P.querySelector('.ro').scrollTop = 0; } },
    uz: function () { yop(); jim(); R = null; chaq = null; },
    tozala: function () { toxta(); return ish('f', 'readwrite', function (s) { return s.clear(); }).then(function () { return ish('p', 'readwrite', function (s) { return s.clear(); }); }).then(function () { BOR = {}; yangila(); }); },
    nom: function () { return T('t'); }
  };
})();
