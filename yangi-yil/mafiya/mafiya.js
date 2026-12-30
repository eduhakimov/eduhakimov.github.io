/* Mafiya: boshlovchisiz onlayn o'yin. O'yinni stol egasining brauzeri yuritadi, rollar har kimga alohida va yashirin boradi.
   Alohida bo'limga ko'chirish oson: shu papka, baza.js, umumiy.js va suhbat.js yetarli. */
(function () {
  var B = Bayram, esc = B.esc, $ = function (i) { return document.getElementById(i); }, D = window.DX, Q = function () { return D.qongiroq; };
  var X = new URLSearchParams(location.search).get('x') || '', P = 'mafiya/' + X, men = null, info = null, oy = {}, h = { b: 'kutish', n: 0, kun: 0 }, rol = null, ovoz = {}, gap = {}, mgap = {}, amal = {}, egasi = false, tanl = '', gt = 'u', yangi = 0, sirlar = null, ishl = false, ochdim = -1;
  var IK = { mk: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4', mx: 'M9 9v2a3 3 0 0 0 5 2M15 10V6a3 3 0 0 0-6-1M6 11a6 6 0 0 0 9 5M12 17v4M4 3l16 18', km: 'M3 7h11v10H3zM14 11l7-4v10l-7-4', kx: 'M8 7h6v6M14 17H3V7M14 11l7-4v10M4 3l16 18', cq: 'M3 14c5-5 13-5 18 0l-2 3-4-2v-2a10 10 0 0 0-6 0v2l-4 2z', gp: 'M4 5h16v11H10l-5 4v-4H4z', rl: 'M6 3h12v18H6zM12 8l2 4-2 4-2-4z' };
  function ik(n) { return '<svg class="svg" viewBox="0 0 24 24"><path d="' + IK[n] + '"/></svg>'; }
  var ROL = {
    mafiya: ['Mafiya', 'Kunduzi oddiy odamdek gapirasiz. Tunda sheriklaringiz bilan kelishib, bir kishini tanlaysiz.', 'M4 13h16M7 13V8q0-3 5-3t5 3v5M8 17h3M13 17h3M10 21q2-1.500 4 0'],
    don: ['Don', 'Mafiya boshlig\'i. Tunda ovozlar teng bo\'lsa, sizning tanlovingiz hal qiladi.', 'M4 11h16M7 11V6q5-3 10 0v5M8 15h3M13 15h3M12 17v2M8 21q4-2.500 8 0M16 8h1'],
    komissar: ['Komissar', 'Har tunda bir kishini tekshirasiz va uning mafiya yoki tinch ekanini bilasiz.', 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM12 8l1.200 2.500 2.800.300-2 1.900.500 2.800-2.500-1.400-2.500 1.400.500-2.800-2-1.900 2.800-.300z'],
    shifokor: ['Shifokor', 'Har tunda bir kishini davolaysiz. O\'zingizni ham mumkin, lekin bir odamni ketma-ket ikki tun emas.', 'M12 5v14M5 12h14M4 4h16v16H4z'],
    tinch: ['Tinch aholi', 'Gapiring, kuzating, savol bering. Kunduzgi ovoz berishda mafiyani toping.', 'M4 20V10l8-6 8 6v10zM10 20v-6h4v6']
  };
  var VAQ = { rol: 12, tun: 40, tong: 9, ovoz: 35, hukm: 9 };
  function ism(u) { return (oy[u] || {}).ism || 'O\'yinchi'; }
  function tirik() { return Object.keys(oy).filter(function (u) { return sirlar ? sirlar[u] && !(h.olik || {})[u] : !(h.olik || {})[u]; }); }
  function mafmi(r) { return r === 'mafiya' || r === 'don'; }
  function olikman() { return !!(h.olik || {})[men]; }
  function qatnash() { return !!rol; }
  function oyinda() { return !/^(kutish|oxir)$/.test(h.b); }
  Object.defineProperties(D, { X: { get: function () { return X; } }, P: { get: function () { return P; } }, men: { get: function () { return men; } }, mehmon: { get: function () { return oy; } }, egasi: { get: function () { return egasi; } } });

  /* Tunda ovoz faqat mafiyaning o'zaro orasida, o'lganlar esa faqat bir-biriga eshitiladi */
  D.eshitsin = function (u) {
    if (!oyinda()) return true; var o = h.olik || {}; if (o[men] || !qatnash()) return !!o[u] || !oy[u]; if (h.b === 'tun') return mafmi(rol.r) && sher().indexOf(u) >= 0 && !o[u]; return true;
  };
  function sher() { try { return JSON.parse(rol.s || '{}').sh || []; } catch (e) { return []; } }
  function topil() { try { return JSON.parse(rol.s || '{}').tk || {}; } catch (e) { return {}; } }

  /* ---------- kirish ---------- */
  function yarat() {
    $('kirish').firstElementChild.innerHTML = '<h1>Mafiya</h1><p>4 dan 12 kishigacha. Boshlovchi kerak emas: rollarni sayt tarqatadi, tunda hamma o\'z telefonidan yuradi, kunduzi ovoz bilan bahslashasiz.</p><form><div><label class="yz" for="sn">Stol nomi</label><input class="mx" id="sn" maxlength="40" placeholder="Masalan, 304-guruh" required></div><div id="km"></div><button class="tg a">Stol ochish</button></form>'; var km = Um.kimlik($('km'));
    $('kirish').querySelector('form').onsubmit = async function (e) { e.preventDefault(); var n = B.toza($('sn').value, 40), k = km(), b = this.querySelector('.tg'); if (!n || !k) return; b.disabled = true; try { men = await B.ulan(); X = B.kalit(12); P = 'mafiya/' + X; await B.qoy(P + '/info', { nom: n, egasi: men, t: B.ST, sh: true, kom: true, rol: true, dq: 2 }); history.replaceState(null, '', '?x=' + X); await otir(k); } catch (x) { D.xato(x); b.disabled = false; } };
  }
  $('kirish').appendChild(Til.tugma());
  async function kirish() {
    var k = $('kirish').firstElementChild, i; try { men = await B.ulan(); i = await B.ol(P); } catch (e) { k.innerHTML = '<h1>Ulanib bo\'lmadi</h1><p>Internetni tekshirib, qayta urinib ko\'ring.</p><button class="tg a" onclick="location.reload()">Qayta urinish</button>'; return; }
    if (!i || !i.info) { k.innerHTML = '<h1>Bunday stol yo\'q</h1><p>Havola to\'liq ko\'chirilmagan yoki o\'yin tugab, stol yopilgan.</p><a class="tg a" href="./">Yangi stol ochish</a>'; return; }
    info = i.info; var o = i.oyinchi || {}; if (o[men]) return otir({ ism: o[men].ism, belgi: o[men].belgi, rasm: o[men].rasm, rang: o[men].rang }, o[men].t);
    if (i.holat && !/^(kutish|oxir)$/.test(i.holat.b)) { k.innerHTML = '<h1>' + esc(info.nom) + '</h1><p>O\'yin ketyapti. Tugashi bilan stolga o\'tirasiz, sahifani yopmang.</p>'; var t = B.och(P + '/holat', function (v) { if (v && /^(kutish|oxir)$/.test(v.b)) { t(); kirish(); } }); return; }
    if (Object.keys(o).length >= 12) { k.innerHTML = '<h1>Stol to\'la</h1><p>Bitta stolga 12 kishi sig\'adi. O\'zingiz yangi stol oching.</p><a class="tg a" href="./">Yangi stol ochish</a>'; return; }
    k.innerHTML = '<h1>' + esc(info.nom) + '</h1><p>Mafiya stoliga chaqirishyapti. Hozir ' + Object.keys(o).length + ' kishi o\'tiribdi.</p><form><div id="km"></div><button class="tg a">Stolga o\'tirish</button></form>'; var km = Um.kimlik($('km')); k.querySelector('form').onsubmit = async function (e) { e.preventDefault(); var x = km(); if (!x) return; var b = this.querySelector('.tg'); b.disabled = true; try { await otir(x); } catch (z) { D.xato(z); b.disabled = false; } };
  }
  async function otir(k, eski) {
    var m = { ism: k.ism, belgi: k.belgi || 'mushuk', rang: k.rang || '#d4213f', onlayn: true, t: eski || B.ST }; if (k.rasm) m.rasm = k.rasm; await B.qoy(P + '/oyinchi/' + men, m);
    var ul = function () { B.uzilsa(P + '/oyinchi/' + men + '/onlayn', false); B.qoy(P + '/oyinchi/' + men + '/onlayn', true).catch(function () { }); }; ul(); B.aloqa(function (b) { if (b) ul(); else Um.xabar('Aloqa uzildi, o\'zi qayta ulanadi.'); });
    $('kirish').hidden = true;['bosh', 'maydon', 'past'].forEach(function (i) { $(i).hidden = false; }); D.boshla.forEach(function (f) { f(); }); tingla();
  }

  /* ---------- tinglash ---------- */
  function tingla() {
    var tug = function () { $('kirish').hidden = false; $('kirish').firstElementChild.innerHTML = '<h1>Stol yopildi</h1><p>Stol egasi o\'yinni tugatdi.</p><a class="tg a" href="./">Yangi stol ochish</a>'; Q().chiq(); };
    B.och(P + '/info', function (v) { if (!v) return tug(); info = v; egasi = v.egasi === men; $('nom').textContent = v.nom; document.title = v.nom + ' | Mafiya'; if (egasi && !ishl) { ishl = true; yurit(); } chiz(); });
    B.och(P + '/oyinchi', function (v) { var e = oy; oy = v || {}; if (e[men] && !oy[men]) return tug(); chiz(); });
    B.och(P + '/holat', function (v) { var e = h.b, en = h.n; h = v || { b: 'kutish', n: 0, kun: 0 }; if (en !== h.n) { tanl = ''; if (h.b === 'rol') mgap = {}; } document.body.dataset.b = h.b; if (e !== h.b && Q().ich) Q().yangila(); if (h.b === 'kutish' || h.b === 'oxir') { $('karta').hidden = true; } if (h.b === 'rol' && rol && ochdim !== h.n) { ochdim = h.n; karta(); } chiz(); gapChiz(); });
    B.och('mafrol/' + X + '/' + men, function (v) { var ey = rol, tk0 = ey ? Object.keys(topil()).length : 0; rol = v; if (v && (!ey || ey.r !== v.r || h.b === 'rol') && ochdim !== h.n && oyinda()) { ochdim = h.n; karta(); } if (v && ey && v.r === 'komissar' && Object.keys(topil()).length > tk0) { var t = topil(), l = Object.keys(t).pop(); Um.xabar(ism(l) + (t[l] ? ' mafiya ekan!' : ' tinch ekan.'), 7000); } if (v && mafmi(v.r)) mafTingla(); if (Q().ich) Q().yangila(); chiz(); });
    B.och(P + '/ovoz', function (v) { ovoz = v || {}; chiz(); }); B.oxirgi(P + '/gap', 100, function (v) { var o = Object.keys(gap).length, g = v || {}; Object.keys(g).forEach(function (k) { if (o && !gap[k] && g[k].u !== men && !($('gapy').classList.contains('och') || innerWidth > 900)) yangi++; }); gap = g; gapChiz(); past(); });
    setInterval(soat, 250);
  }
  var mt = null; function mafTingla() { if (mt) return; mt = B.oxirgi('mafgap/' + X, 60, function (v) { mgap = v || {}; gapChiz(); }); }

  /* ---------- ko'rinish ---------- */
  function qolgan() { return Math.max(0, Math.ceil((h.t - B.vaqt()) / 1000)); }
  function soat() { var e = document.querySelector('.vq'); if (!e) return; var q = qolgan(); e.textContent = q >= 60 ? Math.floor(q / 60) + ':' + String(q % 60).padStart(2, '0') : q; e.classList.toggle('oz', q <= 10); }
  function chaqiruv() { var u = location.origin + location.pathname + '?x=' + X; $('karta').hidden = false; $('karta').innerHTML = '<div class="kt"><h2>Do\'st chaqirish</h2><div class="qr"></div><button class="tg a" data-n>Havolani nusxalash</button><a class="tg" target="_blank" rel="noopener" href="https://t.me/share/url?url=' + encodeURIComponent(u) + '&text=' + encodeURIComponent(Til.t('Mafiya o\'ynaymiz, stolga o\'tir: "' + info.nom + '"')) + '">Telegramda yuborish</a><button class="tg" data-y>Yopish</button></div>'; Um.qr(u, $('karta').querySelector('.qr')); $('karta').querySelector('[data-n]').onclick = function () { Um.nusxa(u).then(function () { Um.xabar('Havola nusxalandi'); }); }; }
  function karta() { if (!rol || !ROL[rol.r]) return; var r = ROL[rol.r], s = mafmi(rol.r) ? sher().filter(function (u) { return u !== men; }) : [], t = topil(), tk = Object.keys(t); $('karta').hidden = false; $('karta').innerHTML = '<div class="kt ' + rol.r + '"><svg viewBox="0 0 24 24"><path d="' + r[2] + '"/></svg><h2>' + r[0] + '</h2><p>' + r[1] + '</p>' + (s.length ? '<p><b>Sheriklaringiz: ' + s.map(function (u) { return esc(ism(u)); }).join(', ') + '</b></p>' : mafmi(rol.r) ? '<p><b>Siz yolg\'izsiz.</b></p>' : '') + (tk.length ? '<p>' + tk.map(function (u) { return '<b>' + esc(ism(u)) + '</b>: ' + (t[u] ? 'mafiya' : 'tinch'); }).join('<br>') + '</p>' : '') + '<button class="tg z" data-y>Yashirish</button></div>'; }
  $('karta').onclick = function (e) { if (e.target === this || e.target.closest('[data-y]')) this.hidden = true; }; $('chaq').onclick = chaqiruv;
  function nishonmi(u) { if (!qatnash() || olikman() || (h.olik || {})[u]) return false; if (h.b === 'ovoz') return u !== men; if (h.b !== 'tun') return false; if (mafmi(rol.r)) return h.kun > 0 && sher().indexOf(u) < 0; if (rol.r === 'shifokor') return h.kun > 0 && u !== topilO(); return u !== men; }
  function topilO() { try { return JSON.parse(rol.s || '{}').ox; } catch (e) { return ''; } }
  function markaz() {
    var n = Object.keys(oy).length, H = function (a, b, c) { return '<h1>' + a + '</h1>' + (c ? '<div class="vq"></div>' : '') + (b ? '<p>' + b + '</p>' : ''); }, r = rol && rol.r, o = olikman(), v = '';
    if (h.b === 'kutish' || h.b === 'oxir') {
      v = h.b === 'oxir' ? '<h1>' + (h.g === 'mafiya' ? 'Mafiya yutdi' : 'Shahar yutdi') + '</h1><p>' + esc(h.x || '') + '</p>' : H(n < 4 ? 'Do\'stlarni kutamiz' : 'Hamma joyidami?', n < 4 ? 'Boshlash uchun yana ' + (4 - n) + ' kishi kerak.' : n + ' kishi stolda. Ovozni yoqib oling, keyin boshlaymiz.');
      if (egasi) v += '<div class="sz"><label><input type="checkbox" data-q="kom"' + (info.kom ? ' checked' : '') + '>Komissar bo\'lsin</label><label><input type="checkbox" data-q="sh"' + (info.sh ? ' checked' : '') + '>Shifokor bo\'lsin</label><label><input type="checkbox" data-q="rol"' + (info.rol ? ' checked' : '') + '>Chiqqanning roli ochilsin</label><label>Bahs vaqti <select data-q="dq">' + [1, 2, 3, 4, 5].map(function (i) { return '<option value="' + i + '"' + (info.dq === i ? ' selected' : '') + '>' + i + ' daqiqa</option>'; }).join('') + '</select></label></div><button class="tg a" id="bosh1"' + (n < 4 ? ' disabled' : '') + '>' + (h.b === 'oxir' ? 'Yana o\'ynash' : 'O\'yinni boshlash') + '</button>'; else v += '<p>O\'yinni stol egasi boshlaydi: ' + esc(ism(info.egasi)) + '.</p>';
    } else if (h.b === 'rol') v = H('Rollar tarqatildi', 'Kartangizni ko\'rib, yashirib qo\'ying.', 1);
    else if (h.b === 'tun') v = H('Shahar uxlayapti', !qatnash() ? 'Siz kuzatyapsiz.' : o ? 'Siz o\'yindan chiqdingiz. Faqat o\'yindan chiqqanlar bilan gaplasha olasiz.' : tanl ? 'Tanladingiz: ' + esc(ism(tanl)) + '. O\'zgartirish mumkin.' : mafmi(r) ? h.kun ? 'Kimni olib ketasiz? Sheriklaringiz bilan ovozda yoki Mafiya yozishmasida kelishing.' : 'Birinchi tun: sheriklaringiz bilan tanishing. Bugun hech kim ketmaydi.' : r === 'komissar' ? 'Kimni tekshirasiz? Suratiga bosing.' : r === 'shifokor' ? h.kun ? 'Kimni davolaysiz? Suratiga bosing.' : 'Birinchi tun tinch: davolash kerak emas.' : 'Kimdan shubhalanyapsiz? Suratiga bosing, buni hech kim ko\'rmaydi.', 1);
    else if (h.b === 'tong') v = H('Tong otdi', esc(h.x || ''));
    else if (h.b === 'kun') v = H(h.kun + '-kun. Kim mafiya?', 'Gapiring, savol bering, bahslashing. Vaqt tugagach ovoz beriladi.', 1) + (egasi ? '<button class="tg k" id="otk">Ovoz berishga o\'tish</button>' : '');
    else if (h.b === 'ovoz') v = H('Ovoz bering', !qatnash() || o ? 'Tiriklar ovoz beryapti.' : ovoz[men] && ovoz[men].n === h.n ? (ovoz[men].k === 'yoq' ? 'Siz betaraf qoldingiz.' : 'Ovozingiz: ' + esc(ism(ovoz[men].k)) + '.') : 'Shubhali odamning suratiga bosing.', 1) + (qatnash() && !o ? '<button class="tg k" id="btr">Betaraf qolaman</button>' : '');
    else if (h.b === 'hukm') v = H('Hukm', esc(h.x || '')); var m = $('markaz'); if (m.dataset.v !== v) { m.dataset.v = v; m.innerHTML = v; } soat();
  }
  function orinlar() {
    var l = Object.keys(oy).sort(function (a, b) { return oy[a].t - oy[b].t || (a < b ? -1 : 1); }), i = l.indexOf(men), n = l.length, T = $('orin'), kor = {}, sn = {}, q = Q(); if (i > 0) l = l.slice(i).concat(l.slice(0, i)); if (h.b === 'ovoz') Object.keys(ovoz).forEach(function (u) { if (ovoz[u].n === h.n) sn[ovoz[u].k] = (sn[ovoz[u].k] || 0) + 1; });
    l.forEach(function (u, j) {
      var m = oy[u], e = $('o-' + u), a = Math.PI / 2 + j / n * Math.PI * 2, tor = innerWidth <= 900, ol = (h.olik || {})[u], r = h.b === 'oxir' ? (h.rol || {})[u] : ol && ol !== '1' ? ol : ''; kor[u] = 1; if (!e) { e = document.createElement('button'); e.type = 'button'; e.id = 'o-' + u; e.innerHTML = '<div class="belgi"></div><b></b><small></small>'; e.onclick = function () { tanla(u); }; T.appendChild(e); }
      e.style.left = 50 + Math.cos(a) * (tor ? 40 : 41) + '%'; e.style.top = 50 + Math.sin(a) * (tor ? 41 : 39) + '%'; var k = m.ism + m.belgi + (m.rasm || '').length + m.rang; if (e.dataset.k !== k) { e.dataset.k = k; e.querySelector('.belgi').style.background = /^#[0-9a-f]{6}$/.test(m.rang) ? m.rang : '#d4213f'; e.querySelector('.belgi').innerHTML = Um.belgi(m); e.querySelector('b').textContent = m.ism; }
      var ns = nishonmi(u), tn = h.b === 'ovoz' ? ovoz[men] && ovoz[men].n === h.n && ovoz[men].k === u : tanl === u, gp = e.classList.contains('gapir'); e.className = 'kr' + (u === men ? ' men' : '') + (m.onlayn ? '' : ' yoq') + (ol ? ' olik' : '') + (tn ? ' tan' : '') + (gp && q.ich ? ' gapir' : ''); if (ns) e.dataset.t = 1; else delete e.dataset.t; e.tabIndex = ns ? 0 : -1; e.setAttribute('aria-label', m.ism + (ns ? ', tanlash' : ''));
      var st = r ? (ROL[r] || [''])[0] : rol && oyinda() && mafmi(rol.r) && u !== men && sher().indexOf(u) >= 0 ? 'Sherigingiz' : rol && rol.r === 'komissar' && oyinda() && topil()[u] !== undefined ? (topil()[u] ? 'Mafiya' : 'Tinch') : ol ? 'O\'yindan chiqdi' : !m.onlayn ? 'Aloqasi yo\'q' : egasi && !oyinda() && u !== men ? '' : ''; e.querySelector('small').textContent = st;
      var s = e.querySelector('.sn'); if (sn[u]) { if (!s) { s = document.createElement('span'); s.className = 'sn'; e.appendChild(s); } s.textContent = sn[u]; } else if (s) s.remove(); var mk = e.querySelector('.mk'), jm = q.efir[u] && !q.efir[u].m; if (jm && !mk) e.insertAdjacentHTML('beforeend', '<span class="mk">' + ik('mx') + '</span>'); if (!jm && mk) mk.remove(); q.vid('v' + u, q.ich && (h.b !== 'tun' || u === men || (rol && mafmi(rol.r) && sher().indexOf(u) >= 0)) ? q.tasvir(u) : null, e.querySelector('.belgi'));
    });
    [].slice.call(T.children).forEach(function (e) { if (!kor[e.id.slice(2)]) e.remove(); }); var tr = l.filter(function (u) { return !(h.olik || {})[u]; }).length; $('son').textContent = n + ' o\'yinchi' + (oyinda() ? ', ' + tr + ' tasi o\'yinda' : '') + (Object.keys(q.efir).length ? ', ' + Object.keys(q.efir).length + ' tasi ovozda' : '');
  }
  function past() { var q = Q(), b = function (d, i, m, c) { return '<button type="button" class="ob ' + (c || '') + '" data-p="' + d + '" aria-label="' + m + '">' + ik(i) + '<span class="m">' + m + '</span></button>'; }; $('past').innerHTML = (q.ich ? b('mik', q.mik ? 'mk' : 'mx', q.mik ? 'Ovozim yoniq' : 'Ovozim o\'chiq', q.mik ? '' : 'och') + b('kam', q.kam ? 'km' : 'kx', q.kam ? 'Kamera yoniq' : 'Kamera o\'chiq', q.kam ? '' : 'och') + b('chiq', 'cq', 'Ovozdan chiqish', 'qz') : '<button type="button" class="ob" data-p="kir" style="background:linear-gradient(120deg,#1f8a68,#38b8b0);color:#fff">' + ik('mk') + 'Ovozga ulanish</button>') + (rol && oyinda() ? '<button type="button" class="ob yq" data-p="rol" aria-label="Kartam">' + ik('rl') + '<span class="m">Kartam</span></button>' : '') + '<button type="button" class="ob" id="gapoch" data-p="gap" aria-label="Yozishma">' + ik('gp') + (yangi ? '<span class="sn">' + yangi + '</span>' : '') + '</button>'; }
  function chiz() { if (!info || !men) return; markaz(); orinlar(); past(); var mb = document.querySelector('[data-g=m]'); mb.hidden = !(rol && mafmi(rol.r) && oyinda()); if (mb.hidden && gt === 'm') { gt = 'u'; gapChiz(); } }
  D.chizQ = function () { chiz(); };
  $('past').onclick = function (e) { var b = e.target.closest('[data-p]'); if (!b) return; var p = b.dataset.p, q = Q(); if (p === 'kir') { b.disabled = true; q.kir(false).then(chiz); } else if (p === 'rol') karta(); else if (p === 'gap') { $('gapy').classList.toggle('och'); yangi = 0; past(); gapChiz(); } else q.tugma(p); };
  $('markaz').onclick = function (e) { if (e.target.id === 'bosh1') { e.target.disabled = true; boshla(); } if (e.target.id === 'otk') ovozga(); if (e.target.id === 'btr') tanla('yoq'); };
  $('markaz').onchange = function (e) { var k = e.target.dataset.q; if (k) B.qoy(P + '/info/' + k, k === 'dq' ? +e.target.value : e.target.checked).catch(D.xato); };
  function tanla(u) { if (u !== 'yoq' && !nishonmi(u)) return; if (h.b === 'ovoz') B.qoy(P + '/ovoz/' + men, { n: h.n, k: u }).catch(D.xato); else if (h.b === 'tun') { tanl = u; B.qoy('mafamal/' + X + '/' + men, { n: h.n, k: u }).then(function () { if (mafmi(rol.r)) B.qoy('mafgap/' + X + '/' + B.navbatKalit(), { u: men, m: 'Tanlovim: ' + ism(u), t: B.ST }).catch(function () { }); }, D.xato); chiz(); } }

  /* ---------- yozishma ---------- */
  function gapChiz() { var g = gt === 'm' ? mgap : gap, L = $('gapl'), pst = L.scrollHeight - L.scrollTop - L.clientHeight < 80, yop = gt === 'u' && (olikman() || h.b === 'tun'); L.innerHTML = Object.keys(g).sort().map(function (k) { var x = g[k], v = x.u === info.egasi && /^\u2022/.test(x.m); return v ? '<div class="gp v">' + esc(x.m.slice(1).trim()) + '</div>' : '<div class="gp"><b style="color:color-mix(in srgb,' + (/^#[0-9a-f]{6}$/.test((oy[x.u] || {}).rang) ? oy[x.u].rang : '#888888') + ' 45%,#fff)">' + esc(ism(x.u)) + '</b>' + esc(x.m) + '</div>'; }).join('') || '<div class="gp v">' + (gt === 'm' ? 'Bu yerni faqat mafiya ko\'radi.' : 'Ovozi yo\'q o\'yinchi shu yerda yozadi. Hamma ko\'radi.') + '</div>'; if (pst) L.scrollTop = 1e6; $('gapi').disabled = yop; $('gapi').placeholder = yop ? (olikman() ? 'O\'yindan chiqqanlar yozmaydi' : 'Tunda jimlik') : 'Xabar yozing'; document.querySelectorAll('[data-g]').forEach(function (b) { b.classList.toggle('on', b.dataset.g === gt); }); }
  document.querySelector('.gt').onclick = function (e) { var b = e.target.closest('[data-g]'); if (b) { gt = b.dataset.g; gapChiz(); } else if (e.target.closest('.yp')) $('gapy').classList.remove('och'); };
  $('gapf').onsubmit = function (e) { e.preventDefault(); var m = B.toza($('gapi').value, 300); if (!m) return; $('gapi').value = ''; B.qoy((gt === 'm' ? 'mafgap/' + X : P + '/gap') + '/' + B.navbatKalit(), { u: men, m: m.replace(/^\u2022/, ''), t: B.ST }).catch(D.xato); };
  function elon(m) { return B.qoy(P + '/gap/' + B.navbatKalit(), { u: men, m: '\u2022 ' + m, t: B.ST }).catch(function () { }); }

  /* ---------- o'yinni yuritish: faqat stol egasining brauzerida ---------- */
  var band = false;
  function tas(n) { return crypto.getRandomValues(new Uint32Array(1))[0] % n; }
  function qoy(y) { y.n = (h.n || 0) + 1; y.olik = y.olik || h.olik || null; if (y.kun == null) y.kun = h.kun || 0; return B.qoy(P + '/holat', y); }
  function keyin(s) { return Math.round(B.vaqt() + s * 1000); }
  async function boshla() {
    var l = Object.keys(oy).filter(function (u) { return oy[u].onlayn; }), n = l.length; if (n < 4) { chiz(); return Um.xabar('Kamida 4 kishi aloqada bo\'lishi kerak.'); } if (n > 12) l = l.slice(0, 12), n = 12; for (var i = n - 1; i > 0; i--) { var r = tas(i + 1), t = l[i]; l[i] = l[r]; l[r] = t; }
    var mf = n < 7 ? 1 : n < 10 ? 2 : 3, R = {}, sh = l.slice(0, mf), j = mf; sh.forEach(function (u, k) { R[u] = { r: k === 0 && mf > 1 ? 'don' : 'mafiya', s: JSON.stringify({ sh: sh }) }; }); if (info.kom) R[l[j++]] = { r: 'komissar', s: '{}' }; if (info.sh) R[l[j++]] = { r: 'shifokor', s: '{}' }; for (; j < n; j++) R[l[j]] = { r: 'tinch', s: '' };
    try { await B.qoy('mafgap/' + X, null); await B.qoy('mafamal/' + X, null); await B.qoy(P + '/ovoz', null); await B.qoy('mafrol/' + X, R); sirlar = R; h.olik = null; await qoy({ b: 'rol', kun: 0, t: keyin(VAQ.rol) }); elon('Yangi o\'yin: ' + n + ' o\'yinchi, ' + mf + ' mafiya' + (info.kom ? ', komissar' : '') + (info.sh ? ', shifokor' : '') + '.'); } catch (e) { D.xato(e); chiz(); }
  }
  function yakun(o) { var t = Object.keys(sirlar).filter(function (u) { return !(o || {})[u]; }), m = t.filter(function (u) { return mafmi(sirlar[u].r); }).length; return !m ? 'shahar' : m >= t.length - m ? 'mafiya' : ''; }
  function tugat(g, o) { var R = {}; Object.keys(sirlar).forEach(function (u) { R[u] = sirlar[u].r; }); var mf = Object.keys(sirlar).filter(function (u) { return mafmi(sirlar[u].r); }).map(ism).join(', '); elon((g === 'mafiya' ? 'Mafiya yutdi. ' : 'Shahar yutdi. ') + 'Mafiya: ' + mf + '.'); return qoy({ b: 'oxir', t: keyin(0), g: g, rol: R, olik: o, x: 'Mafiya: ' + mf + '.' }); }
  function ovozga() { if (h.b === 'kun') return B.qoy(P + '/ovoz', null).then(function () { return qoy({ b: 'ovoz', t: keyin(VAQ.ovoz) }); }).catch(D.xato); }
  function ustun(l) { var s = {}, m = 0; l.forEach(function (k) { s[k] = (s[k] || 0) + 1; m = Math.max(m, s[k]); }); return Object.keys(s).filter(function (k) { return s[k] === m; }); }
  async function tunTugadi() {
    var A = amal, t = tirik(), q = {}, o = Object.assign({}, h.olik), y = {}, don; t.forEach(function (u) { if (A[u] && A[u].n === h.n) q[u] = A[u].k; });
    var kom = t.find(function (u) { return sirlar[u].r === 'komissar'; }), shi = t.find(function (u) { return sirlar[u].r === 'shifokor'; }), qur = null; don = t.find(function (u) { return sirlar[u].r === 'don'; });
    if (kom && q[kom] && sirlar[q[kom]]) { var s = JSON.parse(sirlar[kom].s || '{}'); s.tk = s.tk || {}; delete s.tk[q[kom]]; s.tk[q[kom]] = mafmi(sirlar[q[kom]].r) ? 1 : 0; sirlar[kom].s = JSON.stringify(s); y['mafrol/' + X + '/' + kom] = sirlar[kom]; }
    if (h.kun > 0) { var l = ustun(t.filter(function (u) { return mafmi(sirlar[u].r) && q[u] && t.indexOf(q[u]) >= 0; }).map(function (u) { return q[u]; })); if (l.length) qur = don && l.indexOf(q[don]) >= 0 ? q[don] : l[tas(l.length)]; if (shi) { var z = JSON.parse(sirlar[shi].s || '{}'); z.ox = q[shi] || ''; sirlar[shi].s = JSON.stringify(z); y['mafrol/' + X + '/' + shi] = sirlar[shi]; } }
    if (Object.keys(y).length) await B.yangila(y); var x = h.kun === 0 ? 'Birinchi tun tinch o\'tdi. Hamma joyida.' : !qur ? 'Bu tun hech kim ketmadi.' : shi && q[shi] === qur ? 'Mafiya hujum qildi, lekin shifokor ulgurdi. Hamma tirik!' : ''; if (!x) { o[qur] = info.rol ? sirlar[qur].r : '1'; x = 'Bu tun ' + ism(qur) + ' o\'yindan chiqdi' + (info.rol ? '. U ' + ROL[sirlar[qur].r][0].toLowerCase() + ' edi.' : '.'); }
    elon(x); await B.qoy('mafamal/' + X, null); return qoy({ b: 'tong', kun: h.kun + 1, t: keyin(VAQ.tong), x: x, olik: o });
  }
  async function ovozTugadi() { var t = tirik(), l = t.filter(function (u) { return ovoz[u] && ovoz[u].n === h.n && (ovoz[u].k === 'yoq' || t.indexOf(ovoz[u].k) >= 0); }).map(function (u) { return ovoz[u].k; }), g = ustun(l), o = Object.assign({}, h.olik), x; if (!g.length) x = 'Hech kim ovoz bermadi. Hamma stolda qoladi.'; else if (g.length > 1) x = 'Ovozlar teng bo\'ldi. Hech kim ketmaydi.'; else if (g[0] === 'yoq') x = 'Ko\'pchilik betaraf qoldi. Hech kim ketmaydi.'; else { o[g[0]] = info.rol ? sirlar[g[0]].r : '1'; x = 'Shahar qarori: ' + ism(g[0]) + ' ketadi' + (info.rol ? '. U ' + ROL[sirlar[g[0]].r][0].toLowerCase() + ' edi.' : '.'); } elon(x); return qoy({ b: 'hukm', t: keyin(VAQ.hukm), x: x, olik: o }); }
  async function yurit() {
    try { sirlar = await B.ol('mafrol/' + X); } catch (e) { } B.och('mafamal/' + X, function (v) { amal = v || {}; });
    setInterval(async function () {
      if (band || !sirlar || !egasi || !oyinda()) return; var v = B.vaqt() >= h.t, t = tirik(), hm = function (o) { return t.every(function (u) { return (o[u] && o[u].n === h.n) || !(oy[u] || {}).onlayn; }); }, erta = h.b === 'tun' ? h.kun > 0 && hm(amal) && h.t - B.vaqt() < (VAQ.tun - 8) * 1000 : h.b === 'ovoz' && hm(ovoz); if (!v && !erta) return; band = true;
      try { var g = yakun(h.olik); if (h.b === 'rol') await qoy({ b: 'tun', t: keyin(25) }); else if (h.b === 'tun') await tunTugadi(); else if (h.b === 'tong') await (g ? tugat(g, h.olik) : qoy({ b: 'kun', t: keyin((info.dq || 2) * 60) })); else if (h.b === 'kun') await ovozga(); else if (h.b === 'ovoz') await ovozTugadi(); else if (h.b === 'hukm') await (g ? tugat(g, h.olik) : qoy({ b: 'tun', t: keyin(VAQ.tun) })); } catch (e) { console.warn(e); } setTimeout(function () { band = false; }, 700);
    }, 500);
  }
  if (new URLSearchParams(location.search).has('tez')) VAQ = { rol: 3, tun: 14, tong: 3, ovoz: 12, hukm: 3 };
  addEventListener('resize', function () { chiz(); }); X && /^[a-z0-9]{10,16}$/.test(X) ? kirish() : B.ulan().then(yarat, function (e) { Um.xabar(Um.xatoMatn(e)); });
})();
