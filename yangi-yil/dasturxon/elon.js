/* E'lonlar taxtasi: hovlining tepasidagi kichik yog'och taxta va "E'lon" oynasi.
   yurak/el~{8 belgi}~{vaqt, 36 lik}~{matn}/{uid}: e'lon, har kishidan 3 tagacha. O'zi olib tashlaydi.
   yurak/eh~{8 belgi}/{egasi}: egasi yashirgan e'lon. Firebase qoidasi o'zgarmaydi. */
(function () {
  'use strict';
  var B = Bayram, esc = B.esc, D = window.DX, $ = function (i) { return document.getElementById(i); }, YU = {}, L = [], birinchi = true, band = false, CHEK = 3;
  function ism(u) { return (D.mehmon[u] || {}).ism || 'Mehmon'; }
  function korgan() { return +Um.x('elon' + D.X) || 0; }
  function qachon(t) { var m = Math.max(0, Math.round((B.vaqt() - t) / 60000)); return m < 1 ? 'hozir' : m < 60 ? m + ' daqiqa oldin' : m < 1440 ? Math.floor(m / 60) + ' soat oldin' : Math.floor(m / 1440) + ' kun oldin'; }
  function oqi() {
    var yop = {}, eski = {}, l = []; L.forEach(function (z) { eski[z.id] = 1; }); Object.keys(YU).forEach(function (k) { var a = /^eh~(\w{8})$/.exec(k); if (a && YU[k][D.info.egasi]) yop[a[1]] = 1; });
    Object.keys(YU).forEach(function (k) { var a = /^el~(\w{8})~(\w{6,10})~([^~]{1,130})$/.exec(k), u = a && Object.keys(YU[k] || {})[0]; if (!a || !D.mehmon[u] || yop[a[1]] || ((D.cheklov[u] || {}).b && u !== D.men)) return; l.push({ id: a[1], t: Math.min(parseInt(a[2], 36) || 0, B.vaqt()), m: a[3], u: u, k: k }); });
    L = l.sort(function (a, b) { return b.t - a.t; });
    if (!birinchi) L.forEach(function (z) { if (!eski[z.id] && z.u !== D.men && D.ochiq() !== 'elon' && z.t > korgan()) Um.xabar('E\'lon, ' + ism(z.u) + ': ' + z.m, 6000); });
    birinchi = false; nishon(); chiz(); if (D.ochiq() === 'elon') D.yonChiz();
  }
  function nishon() { var k = korgan(), n = L.filter(function (z) { return z.u !== D.men && z.t > k; }).length; if (D.sanoq.elon !== n) { D.sanoq.elon = n; D.dok(); } }
  function chiz() {
    var e = $('elon'), h; if (!e) { e = document.createElement('div'); e.id = 'elon'; e.dataset.mj = 'el'; $('taxta').after(e); }
    h = '<h3>E\'lonlar</h3><div>' + L.slice(0, 6).map(function (z, i) { return '<p data-asl style="--r:' + [-1.4, 1, -.6, 1.3, -1, .7][i] + 'deg">' + esc(z.m) + '<b>' + esc(ism(z.u)) + '</b></p>'; }).join('') + (L.length ? '' : '<em>Birinchi e\'lonni siz iling</em>') + '</div>' + (L.length > 6 ? '<small>yana ' + (L.length - 6) + ' ta</small>' : '');
    if (e.dataset.h !== h) { e.dataset.h = h; e.innerHTML = h; D.taxta(); }
  }
  D.oyna.elon = function (T) {
    var v = $('el-m') ? $('el-m').value : '', f = document.activeElement && document.activeElement.id === 'el-m', men = L.filter(function (z) { return z.u === D.men; }).length;
    Um.x('elon' + D.X, String(B.vaqt())); nishon();
    T.innerHTML = (men < CHEK ? '<form id="el-f"><textarea class="mx" id="el-m" rows="2" maxlength="120" required placeholder="Masalan: soat 20:00 da hamma choyga kelsin" aria-label="E\'lon matni"></textarea><button class="tg a" style="width:100%;margin:8px 0 16px">Taxtaga ilish</button></form>' : '<p>Sizning ' + CHEK + ' ta e\'loningiz turibdi. Yangisi uchun bittasini oling.</p>') + (L.length ? '' : '<p>Hozircha e\'lon yo\'q.</p>') + L.map(function (z) { return '<div class="ele"><div data-asl>' + esc(z.m) + '<small>' + esc(ism(z.u)) + ', ' + qachon(z.t) + '</small></div>' + (z.u === D.men || D.egasi ? '<button type="button" class="kich x" data-i="' + z.id + '" title="Olib tashlash" aria-label="Olib tashlash"><svg viewBox="0 0 24 24" class="svg"><path d="M4 6.5h16M9 6.5V4h6v2.5M6 6.5L7 21h10l1-14.5M10 11v5.5M14 11v5.5"/></svg></button>' : '') + '</div>'; }).join('');
    if ($('el-m')) { $('el-m').value = v; if (f) $('el-m').focus(); $('el-f').onsubmit = function (e) { e.preventDefault(); var i = $('el-m'), m = B.toza(i.value, 120).replace(/\./g, '\u2024').replace(/\//g, '\u2215').replace(/[#$\[\]~]/g, ' ').replace(/\s+/g, ' ').trim(); if (!m || band) return; band = true; i.value = ''; B.qoy(D.P + '/yurak/el~' + B.kalit(8) + '~' + Math.round(B.vaqt()).toString(36) + '~' + m + '/' + D.men, true).then(function () { Um.xabar('E\'loningiz taxtaga ilindi'); }, function (x) { if ($('el-m')) $('el-m').value = m; D.xato(x); }).then(function () { band = false; }); }; }
    T.onclick = function (e) { var b = e.target.closest('[data-i]'), z = b && L.find(function (q) { return q.id === b.dataset.i; }); if (!z || band) return; band = true; B.qoy(D.P + '/yurak/' + (z.u === D.men ? z.k : 'eh~' + z.id) + '/' + D.men, z.u === D.men ? null : true).catch(D.xato).then(function () { band = false; }); };
  };
  D.boshla.push(function () { B.och(D.P + '/yurak', function (v) { YU = v || {}; oqi(); }); });
})();
