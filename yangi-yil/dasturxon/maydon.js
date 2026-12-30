/* Maydonga chiqish va mehmon supalari. Kim qayerda ekani uning o'z belgisi sifatida saqlanadi:
   yurak/mj~joy~jamoa~rol~x~y/{uid}: maydondagi yoki supadagi o'rni (x, y: joyning mingdan ulushi + 1000)
   yurak/js~supa~nomi/{uid}: supani jamoasi uchun egallagan kishi
   yurak/ar~archa~orzu/{uid}: archazorga ilingan orzu, har kishidan bitta
   yurak/jt~supa~x~y~ism/{uid}: hali kelmagan mehmonga tayyorlangan joy */
(function () {
  var B = Bayram, esc = B.esc, D = window.DX, $ = function (i) { return document.getElementById(i); }, YU = {}, TJ = {}, SP = {}, JT = [], hoz = 'st', jamoa = 'a', birinchi = true, band = false;
  var qator = function (y, a, b, n) { var l = [], i; for (i = 0; i < n; i++) l.push([a + (b - a) * (i % 2 ? (n - 1 - (i >> 1)) : (i >> 1)) / (n - 1), y]); return l; };
  var HAK = ['hak', 'Hakam', 0, [[.5, .62], [.5, .03], [.5, .97]]], MUR = ['mur', 'Murabbiy', 0, [[.04, 1.06], [.96, 1.06]]], MUX = ['mux', 'Muxlis', 0, qator(1.06, .14, .86, 12)];
  /* [kod, nomi, jamoasi bormi, joylari (chap jamoa uchun; o'ng jamoada ko'zgudagidek)] */
  var ROL = {
    fut: [['dar', 'Darvozabon', 1, [[.05, .5]]], ['him', 'Himoyachi', 1, [[.17, .32], [.17, .68], [.15, .5], [.21, .13], [.21, .87]]], ['yar', 'Yarim himoyachi', 1, [[.3, .5], [.31, .26], [.31, .74], [.34, .1], [.34, .9]]], ['huj', 'Hujumchi', 1, [[.43, .36], [.43, .7], [.42, .5], [.45, .16], [.45, .86]]], HAK, MUR, MUX],
    bas: [['tas', 'O\'yin boshlovchi', 1, [[.4, .5], [.4, .3]]], ['him', 'Himoyachi', 1, [[.3, .24], [.3, .76]]], ['qan', 'Qanot o\'yinchisi', 1, [[.19, .16], [.19, .84]]], ['mar', 'Markaziy o\'yinchi', 1, [[.12, .5], [.2, .5]]], HAK, MUR, MUX],
    muz: [['dar', 'Darvozabon', 1, [[.1, .5]]], ['him', 'Himoyachi', 1, [[.22, .32], [.22, .68]]], ['huj', 'Hujumchi', 1, [[.4, .5], [.38, .26], [.38, .74]]], ['fig', 'Figurali uchuvchi', 0, [[.5, .3], [.5, .74], [.62, .5]]], ['kon', 'Konkida uchuvchi', 0, qator(.12, .25, .75, 6)], HAK, MUX],
    suv: [['suz', 'Suzuvchi', 0, [[.3, .2], [.5, .3], [.7, .2], [.3, .4], [.7, .4], [.5, .45]]], ['sak', 'Suvga sakrovchi', 0, [[.5, .03], [.35, .03], [.65, .03]]], ['qut', 'Qutqaruvchi', 0, [[.03, .3], [.97, .3]]], ['dam', 'Dam oluvchi', 0, qator(.57, .12, .88, 8)]],
    uy: [['joy', 'Mehmonda', 0, qator(.72, .1, .9, 6).concat(qator(.87, .1, .9, 6))]],
    zal: [['joy', 'Kompyuterda', 0, [[.5, .99]]]],
    gul: [['joy', 'Gulxonda', 0, (function (l, i, a) { for (i = 0; i < 10; i++) { a = (i * 36 + 18) * Math.PI / 180; l.push([.5 + Math.sin(a) * 560 / 2600, .5 - Math.cos(a) * 560 / 2600]); } for (i = 0; i < 24; i++) { a = (((i / 3) | 0) * 45 + (i % 3 - 1) * 10.5) * Math.PI / 180; l.push([.5 + Math.sin(a) * 935 / 2600, .5 - Math.cos(a) * 935 / 2600]); } return l; })([])]],
    orzu: [['joy', 'Archazorda', 0, qator(1.03, .1, .9, 12)]],
    supa: [['joy', 'O\'tiribdi', 0, [-384, -192, 0, 192, 384].reduce(function (l, y) { l.push([.5 - 250 / 2100, .5 + y / 2500], [.5 + 250 / 2100, .5 + y / 2500]); return l; }, []).concat([[.5, .5 - 590 / 2500], [.5, .5 + 590 / 2500]], [-384, -192, 0, 192, 384].reduce(function (l, y) { l.push([.5 - 560 / 2100, .5 + y / 2500], [.5 + 560 / 2100, .5 + y / 2500]); return l; }, []))]]
  };
  var RNG = { a: '#ff5a5f', b: '#4fa8ff', n: '#f6b93b' }, JN = { a: 'Qizillar', b: 'Ko\'klar' };
  function joylar() {
    var n = D.uzun(), J = Zamin.joylar((D.info || {}).fon || 'ochiq', n).slice(2); if (!J.length) return []; var R = n * 240 + 700, r = function (q) { return q.slice(1, 5); };
    var l = [['st', 'Katta stadion', 'fut', r(J[0]), 2.6], ['mf', 'Mini futbol', 'fut', [-2050, 1250, 1950, 1256], 1.05], ['bs', 'Basketbol', 'bas', [200, 1300, 1750, 972], 1], ['mz', 'Muz maydoni', 'muz', r(J[4]), 2.4], ['mm', 'Kichik muz', 'muz', [R + 200, 420, 1250, 812], .72], ['sv', 'Suv bog\'i', 'suv', r(J[5]), 1.8]];
    l.push(['gx', 'Gulxon', 'gul', r(J[7]), 1.35], ['kz1', 'Kompyuter zali', 'zal', r(J[8]), 1.3], ['kz2', 'Shinam zal', 'zal', r(J[9]), 1.3]); Zamin.supa.forEach(function (i) { l.push(['sp' + (i + 1), (i + 1) + '-supa', 'supa', Zamin.supaQ(i), 1.2]); });
    l.push(['ar', 'Orzular archazori', 'orzu', r(J[3]), 1.8]); Zamin.uylar(n).forEach(function (u, i) { l.push(['uy' + (i + 1), (i + 1) + '-uy', 'uy', [u[0], u[1], u[2], u[3] + 900], 1.5]); });
    return l.map(function (q) { return { id: q[0], nom: q[1], tur: q[2], q: q[3], b: q[4] }; });
  }
  /* davra: egasi bor va odamlar rolsiz yig'iladigan joy (supa, uy) */
  function dav(j) { return j.tur === 'supa' || j.tur === 'uy'; }
  function maxsus(j) { return D.tur[j.tur]; }
  function rolsiz(j) { return dav(j) || j.tur === 'orzu' || maxsus(j); }
  /* supalar: bandlari va bitta bo'shi ko'rinadi. Bo'shini kimdir egallasa, yonida yangisi ochiladi */
  var SUPA = 16;
  function supaHisob() { var b = {}, i, l = []; Object.keys(SP).forEach(function (k) { b[k] = 1; }); Object.keys(TJ).forEach(function (u) { b[TJ[u].j] = 1; }); JT.forEach(function (t) { b[t.j] = 1; }); Object.keys(D.narsa).forEach(function (k) { var n = D.narsa[k], z; if (n.y < 3500 || Math.abs(n.x) > 4600) return; for (z = 0; z < SUPA; z++) { var q = Zamin.supaQ(z); if (n.x > q[0] && n.x < q[0] + q[2] && n.y > q[1] && n.y < q[1] + q[3]) b['sp' + (z + 1)] = 1; } }); var bosh = 0; for (i = 0; i < SUPA; i++) if (b['sp' + (i + 1)]) l.push(i); else if (!bosh) { bosh = 1; l.push(i); } if (l.join() === Zamin.supa.join()) return false; Zamin.supa = l; D.zamin(); return true; }
  var AR = {}, JL = []; function joyi(id) { return JL.find(function (j) { return j.id === id; }); }
  D.supaNomi = function (id) { return SP[id] ? SP[id].nom : ''; };
  function rol(j, k) { return ROL[j.tur].find(function (r) { return r[0] === k; }) || ROL[j.tur][ROL[j.tur].length - 1]; }
  function nomi(j) { return SP[j.id] ? SP[j.id].nom : j.nom; }
  function ism(u) { return u === D.men ? 'Siz' : (D.mehmon[u] || {}).ism || 'Mehmon'; }
  function qisq(v) { return Math.max(-.1, Math.min(1.1, v)); }
  function kalit(j, t, r, x, y) { return ['mj', j.id, t, r, Math.round(qisq(x) * 1000) + 1000, Math.round(qisq(y) * 1000) + 1000].join('~'); }

  /* kim qayerda: asosiy sahifa avatarni shu joyga qo'yadi */
  D.joyi = function (u) { var t = TJ[u], j = t && joyi(t.j); if (!j) return null; var r = rol(j, t.r); return { x: j.q[0] + t.x * j.q[2], y: j.q[1] + t.y * j.q[3], b: j.b, t: r[2] ? t.t : 'n', rol: rolsiz(j) ? '' : r[1], id: j.id }; };
  function orni(u) { var q = D.joyi(u), m = D.mehmon[u]; return q ? [q.x, q.y] : [m.x, m.y]; }
  function buJoyda(id) { return Object.keys(D.mehmon).filter(function (u) { return TJ[u] && TJ[u].j === id && joyi(id); }); }
  function oqi() {
    var t = {}, s = {}, jt = [], ar = {}; Object.keys(YU).forEach(function (k) {
      var a = /^mj~(\w{2,4})~([abn])~(\w{3})~(\d{3,4})~(\d{3,4})$/.exec(k), b = /^js~(sp\d{1,2}|uy\d{1,2})~([^~]{1,24})$/.exec(k), c = /^jt~(sp\d{1,2}|uy\d{1,2})~(\d{3,4})~(\d{3,4})~([^~]{1,24})$/.exec(k);
      var o = /^ar~(\d{1,2})~([^~]{1,90})$/.exec(k); if (o && +o[1] < 26) Object.keys(YU[k] || {}).sort().forEach(function (u) { if (D.mehmon[u] && !ar[o[1]] && !((D.cheklov[u] || {}).b && u !== D.men)) ar[o[1]] = { u: u, m: o[2], k: k }; });
      if (a || b || c) Object.keys(YU[k] || {}).sort().forEach(function (u) { if (!D.mehmon[u] || ((D.cheklov[u] || {}).b && u !== D.men)) return; if (a) t[u] = { j: a[1], t: a[2], r: a[3], x: qisq((a[4] - 1000) / 1000), y: qisq((a[5] - 1000) / 1000) }; if (b && !s[b[1]]) s[b[1]] = { nom: b[2], u: u, k: k }; if (c) jt.push({ j: c[1], x: qisq((c[2] - 1000) / 1000), y: qisq((c[3] - 1000) / 1000), ism: c[4], u: u, k: k }); });
    });
    var eski = TJ; TJ = t; SP = s; JT = jt; AR = ar; supaHisob(); JL = joylar();
    Object.keys(D.mehmon).forEach(function (u) { var p = JSON.stringify(eski[u] || 0), y = JSON.stringify(t[u] || 0); if (p === y && !oqi.h) return; D.odam(u); if (!birinchi && !oqi.h && u !== D.men && t[u] && D.mehmon[u].onlayn && (!eski[u] || eski[u].j !== t[u].j)) { var j = joyi(t[u].j); if (j) Um.xabar(ism(u) + (rolsiz(j) ? ' o\'tdi: ' + nomi(j) : ' maydonga chiqdi: ' + nomi(j) + ', ' + rol(j, t[u].r)[1].toLowerCase()), 4500); } });
    oqi.h = false; birinchi = false; dunyoChiz(); if (D.ochiq() === 'maydon') D.yonChiz();
  }
  /* yer yoki dasturxon uzunligi o'zgarsa, maydonlar suriladi: avatarlar ham ular bilan birga */
  D.maydon = function () { if (supaHisob()) return; if (D.pcSurildi) D.pcSurildi(); if (D.gxSurildi) D.gxSurildi(); var k = JSON.stringify(joylar()); if (k === D.maydon.k) return; D.maydon.k = k; oqi.h = true; oqi(); };

  function dunyoChiz() {
    var e = $('mjq'); if (!e) { e = document.createElement('div'); e.id = 'mjq'; $('olam').insertBefore(e, $('odamlar')); }
    var h = JL.map(function (j) { var n = buJoyda(j.id).length; if (maxsus(j)) return '<div class="mjt' + (j.tur === 'gul' ? ' sp' : '') + '" data-mj="' + j.id + '" style="left:' + (j.q[0] + (j.tur === 'gul' ? j.q[2] / 2 : j.q[2])) + 'px;top:' + (j.q[1] + (j.tur === 'gul' ? 40 : -20)) + 'px;--wn:' + j.q[2] + '">' + (j.tur === 'gul' ? 'Gulxonga o\'tirish' + (n ? ', ' + n + ' kishi' : '') : 'Kompyuter yig\'ish') + '</div>'; var s = dav(j), uy = j.tur === 'uy', c = SP[j.id], q = j.q; if (j.tur === 'orzu') return '<div class="mjt" data-mj="ar" style="left:' + (q[0] + q[2]) + 'px;top:' + (q[1] - 20) + 'px;--wn:' + q[2] + '">Orzu ilish' + (Object.keys(AR).length ? ', ' + Object.keys(AR).length + ' ta' : '') + '</div>'; return '<div class="mjt' + (s ? ' sp' : '') + (c ? ' eg' : '') + '" data-mj="' + j.id + '" style="left:' + (s ? q[0] + q[2] / 2 : q[0] + q[2]) + 'px;top:' + (uy ? q[1] + (q[3] - 900) * .62 : s ? q[1] + q[3] - 30 : q[1] - 16) + 'px;--wn:' + q[2] + '">' + esc(s ? (c ? c.nom + (n ? ', ' + n + ' kishi' : '') : n ? n + ' kishi shu yerda' : uy ? 'Uyni egallash' : 'Supani egallash') : n ? 'Maydonda ' + n + ' kishi' : j.tur === 'suv' ? 'Suvga tushish' : 'Maydonga chiqish') + '</div>'; }).join('');
    h += JT.map(function (t, i) { var j = joyi(t.j); if (!j) return ''; var x = j.q[0] + t.x * j.q[2], y = j.q[1] + t.y * j.q[3]; if (Object.keys(D.mehmon).some(function (u) { var o = orni(u); return Math.hypot(o[0] - x, o[1] - y) < 90; })) return ''; return '<div class="mjb" data-jt="' + i + '" style="left:' + x + 'px;top:' + y + 'px"><i>+</i><b>' + esc(t.ism) + '</b></div>'; }).join('');
    if (JL.length) { var AL = Zamin.archalar(D.uzun()); Object.keys(AR).forEach(function (i) { var a = AL[i], z = AR[i], m = D.mehmon[z.u]; h += '<div class="mja" data-mj="ar" style="left:' + (a[0] + a[2] / 2) + 'px;top:' + (a[1] + a[2] / 2) + 'px"><div class="belgi" style="background:' + (/^#[0-9a-f]{6}$/.test(m.rang) ? m.rang : '#d4213f') + '">' + Um.belgi(m) + '</div><p data-asl>' + esc(z.m) + '</p></div>'; }); }
    if (e.dataset.h !== h) { e.dataset.h = h; e.innerHTML = h; }
  }
  /* dasturxondagi tugma yoki tayyorlangan joy bosildi */
  D.mjBos = function (el) { if (/^pc\d/.test(el.dataset.mj)) return D.pcBos(+el.dataset.mj.slice(2)); if (el.dataset.mj === 'el' || el.dataset.mj === 'tl') { D.yonOch(el.dataset.mj === 'el' ? 'elon' : 'tilak'); return D.dok(); } var t = el.dataset.jt !== undefined && JT[+el.dataset.jt]; if (!t) return och(el.dataset.mj); hoz = t.j; yur(joyi(t.j), 'n', 'joy', t.x, t.y).then(function () { Um.xabar(t.u === D.men ? 'O\'tirdingiz' : ism(t.u) + ' tayyorlagan joyga o\'tirdingiz'); }, D.xato); };
  function qarat(j) { var tor = innerWidth < 760, p = D.ochiq() ? 1 : 0, w = innerWidth - (tor ? 20 : p ? 480 : 160), h = tor ? innerHeight * (p ? .38 : 1) - (p ? 110 : 250) : innerHeight - 210, s = Math.min(w / j.q[2], h / (j.q[3] * 1.14)); D.uch(j.q[0] + j.q[2] / 2 + (p && !tor ? 200 / s : 0), j.q[1] + j.q[3] / 2 + (p && tor ? (innerHeight / 2 - 100 - h / 2) / s : 0), s); }
  function och(id) { hoz = id || (TJ[D.men] || {}).j || hoz; JL = joylar(); if (!joyi(hoz)) return; if (TJ[D.men] && TJ[D.men].j === hoz && TJ[D.men].t !== 'n') jamoa = TJ[D.men].t; $('kat').hidden = true; D.yonOch('maydon'); qarat(joyi(hoz)); }
  D.maydonOch = och;
  function archaga(i) { var a = Zamin.archalar(D.uzun())[i], s = innerWidth < 760 ? .32 : .5; D.uch(a[0] + a[2] / 2 + (innerWidth < 760 ? 0 : 200 / s), a[1] + a[2] / 2 + (innerWidth < 760 ? innerHeight * .28 / s : 0), s); }

  function meniki(o, tur) { Object.keys(YU).forEach(function (k) { if (k.indexOf(tur) === 0 && YU[k][D.men]) o[D.P + '/yurak/' + k + '/' + D.men] = null; }); return o; }
  function yozJoy(o, x, y) { o[D.P + '/mehmon/' + D.men + '/x'] = Math.round(x); o[D.P + '/mehmon/' + D.men + '/y'] = Math.round(y); return o; }
  function yur(j, t, r, x, y) { var o = meniki({}, 'mj~'); o[D.P + '/yurak/' + kalit(j, t, r, x, y) + '/' + D.men] = true; return B.yangila(yozJoy(o, j.q[0] + x * j.q[2], j.q[1] + y * j.q[3])); }
  /* shu rolning birinchi bo'sh joyi */
  function bosh(j, t, r, jtHam) {
    var l = rol(j, r)[3], uz = dav(j) || j.tur === 'gul' ? (j.tur === 'uy' ? 150 : 95) : Math.min(j.b * 90, j.q[2] * .05), i, k; for (k = 0; k < 6; k++) for (i = 0; i < l.length; i++) { var x = (t === 'b' ? 1 - l[i][0] : l[i][0]) + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * .06, y = l[i][1] + (k ? .03 : 0), X = j.q[0] + x * j.q[2], Y = j.q[1] + y * j.q[3]; if (!Object.keys(D.mehmon).some(function (u) { if (u === D.men && !jtHam) return false; var o = orni(u); return Math.hypot(o[0] - X, o[1] - Y) < uz; }) && !JT.some(function (z) { return z.j === j.id && Math.hypot((z.x - x) * j.q[2], (z.y - y) * j.q[3]) < uz; })) return [x, y]; if ((dav(j) || maxsus(j)) && k) break; }
    return dav(j) || maxsus(j) ? null : [l[0][0], l[0][1]];
  }
  /* avatar surib tashlangan joy: qaysi maydon yoki supaga tushdi */
  D.tushdi = function (x, y) {
    var t = TJ[D.men], o = meniki({}, 'mj~'), j = JL.find(function (z) { var m = rolsiz(z) ? 0 : .1; return x > z.q[0] - m * z.q[2] && x < z.q[0] + (1 + m) * z.q[2] && y > z.q[1] - m * z.q[3] && y < z.q[1] + (1 + m) * z.q[3]; }); if (t && joyi(t.j) && JL.indexOf(joyi(t.j)) >= 0) { var e = joyi(t.j), m = rolsiz(e) ? 0 : .1; if (x > e.q[0] - m * e.q[2] && x < e.q[0] + (1 + m) * e.q[2] && y > e.q[1] - m * e.q[3] && y < e.q[1] + (1 + m) * e.q[3]) j = e; }
    if (j) { var bir = t && t.j === j.id, r = bir ? rol(j, t.r) : rol(j, '') ; o[D.P + '/yurak/' + kalit(j, bir && r[2] ? t.t : 'n', r[0], (x - j.q[0]) / j.q[2], (y - j.q[1]) / j.q[3]) + '/' + D.men] = true; if (!bir && !rolsiz(j)) setTimeout(function () { och(j.id); }, 300); }
    return yozJoy(o, x, y);
  };
  function qayt() { var o = meniki({}, 'mj~'), j = Zamin.orinlar(D.uzun()).find(function (z) { return !Object.keys(D.mehmon).some(function (u) { var q = orni(u); return u !== D.men && Math.hypot(q[0] - z[0], q[1] - z[1]) < 80; }); }); if (!j) return Um.xabar('Asosiy dasturxonda bo\'sh o\'rin yo\'q.'); return B.yangila(yozJoy(o, j[0], j[1])).then(function () { D.yonYop(); D.uch(j[0], 0, Math.min(1, innerWidth / 1500)); }); }
  D.maydonHoz = function () { return hoz; };
  D.otir = function (id) { var j = joyi(id), s = j && bosh(j, 'n', 'joy'); if (!s) return null; return yur(j, 'n', 'joy', s[0], s[1]).catch(D.xato); };
  D.zalga = function (id, s) { var j = joyi(id); return j && yur(j, 'n', 'joy', (s[0] + 380 - j.q[0]) / j.q[2], (s[1] + 495 - j.q[1]) / j.q[3]); };
  function havola(id) { return location.origin + location.pathname + '?x=' + D.X + '&joy=' + id; }

  /* supaga tayyor dasturxon tuzish: narsalar o'ziniki bo'lib qo'yiladi, Ctrl+Z bilan qaytadi */
  var TAOM = [['f-palov-toy', 0, -300], ['f-palov-toy', 0, 300], ['f-non-uchta', 0, 0], ['f-somsa', -78, -180], ['f-achichuk', 80, -185], ['f-kabob-salat', -78, 180], ['f-olivye-kosa', 80, 185], ['f-manti', 0, -420], ['f-patir', 0, 420], ['kok-choy', -120, -384], ['kok-choy', 120, -384], ['kok-choy', -120, 0], ['kok-choy', 120, 0], ['kok-choy', -120, 384], ['kok-choy', 120, 384]];
  function ustida(j) { var x = j.q[0] + 1050, y = j.q[1] + 1250; return Object.keys(D.narsa).filter(function (k) { var n = D.narsa[k]; return Math.abs(n.x - x) < 170 && Math.abs(n.y - y) < 500; }).length; }
  function tuz(j) { if (Object.keys(D.narsa).filter(function (k) { return D.narsa[k].u === D.men; }).length + TAOM.length > 500) return Um.xabar('Siz 500 ta narsa qo\'yib bo\'ldingiz.'); var z = D.engUst(); return D.guruh(TAOM.map(function (t, i) { return [D.men + '/' + B.kalit(8), { k: t[0], x: j.q[0] + 1050 + t[1], y: j.q[1] + 1250 + t[2], w: D.KAT[t[0]].w, r: 0, z: Math.min(1e6, z + 1 + i) }, null]; })).then(function () { Um.xabar('Dasturxon tuzildi. Xohlaganingizni surib, almashtirib oling.'); D.yonChiz(); }); }

  D.oyna.maydon = function (T) {
    var j = joyi(hoz); if (!j) { T.innerHTML = '<p>Maydon va supalar "Hovli" ko\'rinishida bor. Uni dasturxon egasi "Yana" bo\'limidan tanlaydi.</p>'; return; }
    var m = TJ[D.men], men = m && m.j === j.id ? m : null, bor = buJoyda(j.id), f = document.activeElement, fi = f && T.contains(f) && f.id, v = {}, h = ''; ['mj-n', 'mj-i', 'gx-g', 'gx-y'].forEach(function (i) { if ($(i)) v[i] = $(i).value; }); if (T.dataset.mj !== j.id) v = {}; T.dataset.mj = j.id;
    h += '<button type="button" class="mjy" data-jy="1"><span>' + esc(nomi(j)) + '</span><small>Boshqa joy</small></button><div class="mjc">' + JL.map(function (z) { var n = buJoyda(z.id).length; return '<button type="button" data-z="' + z.id + '" class="' + (z.id === j.id ? 'on' : '') + '">' + esc(nomi(z)) + (n ? ' <em>' + n + '</em>' : '') + '</button>'; }).join('') + '</div>';
    var kishi = function (u) { var r = rol(j, TJ[u].r); return '<div class="qt"><div class="belgi" style="background:' + (/^#[0-9a-f]{6}$/.test(D.mehmon[u].rang) ? D.mehmon[u].rang : '#d4213f') + ';border-color:' + RNG[r[2] ? TJ[u].t : 'n'] + '">' + Um.belgi(D.mehmon[u]) + '</div><div><b>' + esc(ism(u)) + '</b>' + (rolsiz(j) ? '' : '<small>' + r[1] + '</small>') + '</div></div>'; };
    if (j.tur === 'orzu') {
      var mo = Object.keys(AR).find(function (i) { return AR[i].u === D.men; }), jm = Object.keys(AR).length;
      h += (jm < 26 || mo ? '<form id="mj-o"><label class="yz" for="mj-n">' + (mo ? 'Orzuingizni almashtirish' : '2027-yildagi orzuingiz') + '</label><textarea class="mx" id="mj-n" rows="2" maxlength="80" required placeholder="Masalan: o\'z loyihamni ishga tushiraman"></textarea><button class="tg a" style="width:100%;margin:8px 0 12px">' + (mo ? 'Almashtirish' : 'Archaga ilish') + '</button></form>' : '<p>Hamma archada orzu bor.</p>') + '<p>Har kimga bitta archa. Orzuingiz archangizda suratingiz bilan osilib turadi, uni hamma o\'qiydi.</p>' + (jm ? '<span class="yz">Orzular, ' + jm + '</span>' : '') + Object.keys(AR).map(function (i) { return '<div class="qt"><div><b>' + esc(ism(AR[i].u)) + '</b><small style="font-size:14.5px;white-space:normal">' + esc(AR[i].m) + '</small></div><button type="button" class="kich z" data-ak="' + i + '">Ko\'rish</button>' + (AR[i].u === D.men ? '<button type="button" class="kich x" data-ju="' + esc(AR[i].k) + '">Olish</button>' : '') + '</div>'; }).join('');
    } else if (maxsus(j)) h += maxsus(j).html(j, men) + (bor.length ? '<span class="yz">' + (j.tur === 'gul' ? 'Davrada' : 'Shu yerda') + ', ' + bor.length + '</span>' + bor.map(kishi).join('') : '');
    else if (!dav(j)) {
      if (ROL[j.tur].some(function (r) { return r[2]; })) h += '<div class="mjj">' + ['a', 'b'].map(function (t) { return '<button type="button" data-t="' + t + '" class="' + t + (jamoa === t ? ' on' : '') + '">' + JN[t] + '<small>' + bor.filter(function (u) { return TJ[u].t === t && rol(j, TJ[u].r)[2]; }).length + ' kishi</small></button>'; }).join('') + '</div>';
      h += '<span class="yz">Rolingiz</span><div class="mjr">' + ROL[j.tur].map(function (r) { var n = bor.filter(function (u) { return TJ[u].r === r[0] && (!r[2] || TJ[u].t === jamoa); }).length; return '<button type="button" data-r="' + r[0] + '" class="' + (men && men.r === r[0] && (!r[2] || men.t === jamoa) ? 'on' : '') + '">' + r[1] + (n ? '<small>' + n + ' kishi</small>' : '') + '</button>'; }).join('') + '</div><p>' + (men ? 'Avataringizni surib, pozitsiyangizni aniq joyga qo\'ying.' : 'Rolni bossangiz, avataringiz o\'sha pozitsiyaga chiqadi.') + '</p>';
      if (bor.length) h += (['a', 'b', 'n'].map(function (t) { var l = bor.filter(function (u) { return (rol(j, TJ[u].r)[2] ? TJ[u].t : 'n') === t; }); return l.length ? '<span class="yz">' + (JN[t] || 'Boshqalar') + '</span>' + l.map(kishi).join('') : ''; }).join(''));
    } else {
      var c = SP[j.id], meniki1 = c && c.u === D.men, boshq = meniki1 || (c && D.egasi), jt = JT.filter(function (t) { return t.j === j.id; }), us = ustida(j);
      h += c ? '<div class="mjs"><b>' + esc(c.nom) + '</b><small>' + (meniki1 ? 'Siz egallagansiz' : esc(ism(c.u)) + ' egallagan') + '</small></div>' : '<form id="mj-f"><label class="yz" for="mj-n">' + (j.tur === 'uy' ? 'Uyni o\'zingizniki qiling' : 'Jamoangiz uchun egallang') + '</label><div class="mjf"><input class="mx" id="mj-n" maxlength="24" required placeholder="' + (j.tur === 'uy' ? 'Masalan: Aliyevlar uyi' : 'Jamoa nomi') + '"><button class="tg a">Egallash</button></div></form>';
      h += men ? '<p>Siz shu yerdasiz. Avataringizni surib, o\'rningizni almashtira olasiz.</p>' : '<button type="button" class="tg ' + (c ? 'a' : '') + '" data-w="otir" style="width:100%;margin-bottom:14px">' + (j.tur === 'uy' ? 'Mehmonga kirish' : 'Shu supaga o\'tirish') + '</button>';
      if (c) h += '<div class="mjf"><button type="button" class="tg" data-w="nusxa">Taklif havolasi</button><a class="tg" target="_blank" rel="noopener" href="https://t.me/share/url?url=' + encodeURIComponent(havola(j.id)) + '&text=' + encodeURIComponent(Til.t('"' + c.nom + (j.tur === 'uy' ? '" ga mehmonga keling!' : '" davrasiga keling, joy bor!'))) + '">Telegramda</a></div>';
      if (boshq) h += '<form id="mj-t"><label class="yz" for="mj-i">Kelmagan mehmonga joy tayyorlash</label><div class="mjf"><input class="mx" id="mj-i" maxlength="24" required placeholder="Mehmon ismi"><button class="tg a">Tayyorlash</button></div></form>';
      if (jt.length) h += jt.map(function (t) { return '<div class="qt"><div class="belgi mjx">+</div><div><b>' + esc(t.ism) + '</b><small>Joyi tayyor</small></div>' + (t.u === D.men ? '<button type="button" class="kich x" data-ju="' + esc(t.k) + '">Olish</button>' : '') + '</div>'; }).join('');
      if (boshq && j.tur === 'supa') h += '<button type="button" class="tg" data-w="tuz" style="width:100%;margin:14px 0 4px">' + (us ? 'Yana taom qo\'yish' : 'Dasturxon tuzib qo\'yish') + '</button><p>' + (us ? 'Bu dasturxonda ' + us + ' ta narsa bor.' : 'Palov, somsa, non, salat va choylar tayyor holda qo\'yiladi.') + '</p>';
      if (bor.length) h += '<span class="yz">Davrada, ' + bor.length + '</span>' + bor.map(kishi).join('');
      if (meniki1) h += '<button type="button" class="tg mqo" data-w="bosh">' + (j.tur === 'uy' ? 'Uyni' : 'Supani') + ' bo\'shatish</button>';
    }
    if (m && joyi(m.j)) h += '<button type="button" class="tg" data-w="qayt" style="width:100%;margin-top:16px">Asosiy dasturxonga qaytish</button>';
    if (T.dataset.h === h && T.firstChild) return; T.dataset.h = h; T.innerHTML = h; Object.keys(v).forEach(function (i) { if ($(i)) $(i).value = v[i]; }); if (fi && $(fi)) $(fi).focus();
    var yubor = function (e) {
      e.preventDefault(); var oz = e.target.id === 'mj-o', i = e.target.querySelector('input,textarea'), nm = B.toza(i.value, oz ? 80 : 24).replace(/\./g, '\u2024').replace(/\//g, '\u2215').replace(/[.#$\[\]\/~\x00-\x1f]/g, ' ').replace(/\s+/g, ' ').trim(), o = {}; if (!nm || band) return; band = true;
      if (oz) { var my = Object.keys(AR).find(function (q) { return AR[q].u === D.men; }), jy = my; if (jy === undefined) for (jy = 0; jy < 26 && AR[jy]; jy++); if (jy > 25) { band = false; return Um.xabar('Hamma archada orzu bor.'); } meniki(o, 'ar~'); o[D.P + '/yurak/ar~' + jy + '~' + nm + '/' + D.men] = true; setTimeout(function () { archaga(+jy); }, 300); }
      else if (e.target.id === 'mj-f') { if (SP[j.id]) { band = false; return Um.xabar('Buni hozirgina ' + ism(SP[j.id].u) + ' egalladi.'); } meniki(o, 'js~' + j.id.slice(0, 2)); o[D.P + '/yurak/js~' + j.id + '~' + nm + '/' + D.men] = true; }
      else { var b = bosh(j, 'n', 'joy', true); if (!b) { band = false; return Um.xabar('Bu yerda bo\'sh joy qolmadi.'); } o[D.P + '/yurak/' + ['jt', j.id, Math.round(b[0] * 1000) + 1000, Math.round(b[1] * 1000) + 1000, nm].join('~') + '/' + D.men] = true; }
      i.value = ''; B.yangila(o).then(function () { Um.xabar(e.target.id === 'mj-f' ? (j.tur === 'uy' ? 'Endi bu uy sizniki. Mehmonlarni chaqiring.' : 'Supa egallandi. Endi guruhingizni chaqiring.') : oz ? 'Orzuingiz archaga ilindi. Amalga oshsin!' : nm + ' uchun joy tayyor'); }, D.xato).then(function () { band = false; });
    };
    T.querySelectorAll('form').forEach(function (z) { z.onsubmit = yubor; }); if (maxsus(j) && maxsus(j).ulan) maxsus(j).ulan(T, j);
    T.onclick = function (e) {
      var b = e.target.closest('button'), p; if (!b || b.type === 'submit' || band) return; var d = b.dataset; if (d.jy) { T.classList.toggle('jo'); return; } if (maxsus(j) && maxsus(j).bos(d, b)) return;
      if (d.z) { hoz = d.z; T.classList.remove('jo'); T.scrollTop = 0; D.yonChiz(); return qarat(joyi(hoz)); } if (d.t) { jamoa = d.t; if (men && rol(j, men.r)[2] && men.t !== jamoa) { var q = bosh(j, jamoa, men.r); p = yur(j, jamoa, men.r, q[0], q[1]); } else return D.yonChiz(); }
      if (d.r) { var r = rol(j, d.r), t = r[2] ? jamoa : 'n', s = bosh(j, t, d.r); p = yur(j, t, d.r, s[0], s[1]); if (!men) qarat(j); }
      if (d.ak) return archaga(+d.ak);
      if (d.ju) { p = B.qoy(D.P + '/yurak/' + d.ju + '/' + D.men, null); }
      if (d.w === 'otir') { var s1 = bosh(j, 'n', 'joy'); if (!s1) return Um.xabar('Bu yerda bo\'sh joy qolmadi, boshqasini tanlang.'); p = yur(j, 'n', 'joy', s1[0], s1[1]); } if (d.w === 'nusxa') return Um.nusxa(havola(j.id)).then(function () { Um.xabar('Havola nusxalandi. Uni ochgan odam shu supaga keladi.'); });
      if (d.w === 'tuz') p = tuz(j); if (d.w === 'qayt') p = qayt(); if (d.w === 'bosh') { var o = meniki({}, 'js~' + j.id.slice(0, 2)); Object.keys(YU).forEach(function (k) { if (k.indexOf('jt~' + j.id + '~') === 0 && YU[k][D.men]) o[D.P + '/yurak/' + k + '/' + D.men] = null; }); p = B.yangila(o); }
      if (p) { band = true; p.catch(D.xato).then(function () { band = false; }); }
    };
  };
  D.boshla.push(function () {
    JL = joylar(); B.och(D.P + '/yurak', function (v) { YU = v || {}; oqi(); });
    var q = new URLSearchParams(location.search).get('joy'); if (q && joyi(q)) setTimeout(function () { och(q); }, 900);
  });
})();
