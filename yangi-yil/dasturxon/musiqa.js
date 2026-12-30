/* Musiqa: YouTube havolalari, ketma-ket ro'yxat yoki tayyor pleylist hammada bir joydan chalinadi.
   Boshqaradi: dasturxon egasi va u tanlagan 3 tagacha DJ. Buyurtma: dasturxonga 5 ta narsa qo'ygan mehmon.
   Har kim ovozini o'zi boshqaradi. YouTube shartiga ko'ra pleyer chalinayotganda ko'rinib turadi. */
(function () {
  var B = Bayram, esc = B.esc, $ = function (i) { return document.getElementById(i); }, D = window.DX, KERAK = 5, CHEK = 200, NAV = 3;
  var h = null, pl = null, dj = {}, nav = {}, nomlar = {}, yomon = {}, yt = null, tayyor = false, hozir = '', jim = 0, toxtat = false, tosiq = 0, bandmi = false, djEdi = null, navT = null;
  var yoqiq = Um.x('musiqa') !== '0', ovozi = Math.max(0, Math.min(100, Um.x('ovoz') === null ? 60 : +Um.x('ovoz') || 0)), oldingi = B.band;
  B.band = function () { return (oldingi && oldingi()) || !!(yoqiq && h && h.ijro && yt); };
  function M() { return D.P + '/musiqa'; }
  function djmi(u) { return u === D.info.egasi || [1, 2, 3].some(function (i) { return dj[i] === u; }); }
  function men() { return djmi(D.men); }
  function ism(u) { return (D.mehmon[u] || {}).ism || 'Mehmon'; }
  function royxat() { return pl && pl.l ? pl.l.split(',') : []; }
  function navbat() { var l = []; Object.keys(nav || {}).forEach(function (u) { Object.keys(nav[u] || {}).forEach(function (i) { var z = nav[u][i]; if (z && z.v && !(D.cheklov[u] || {}).b) l.push({ u: u, i: i, v: z.v, n: z.n, t: z.t || 0 }); }); }); return l.sort(function (a, b) { return a.t - b.t; }); }
  function narsam() { return Object.keys(D.narsa).filter(function (k) { return D.narsa[k].u === D.men && D.narsa[k].k !== 'matn'; }).map(function (k) { return k.split('/')[1]; }).sort(); }
  function joyi() { return h ? h.s + (h.ijro ? Math.max(0, B.vaqt() - h.b) / 1000 : 0) : 0; }
  function chiz() { if (D.ochiq() === 'musiqa') D.yonChiz(); mini(); }

  /* ---------- havolalar va nomlar ---------- */
  function ajrat(s) {
    var o = { v: [], p: [] }; String(s).split(/[\s,]+/).forEach(function (u) {
      if (!/^https:\/\/((www|m|music)\.)?(youtube\.com|youtu\.be)\//.test(u)) return; var p = u.match(/[?&]list=([\w-]{12,60})/), v = u.match(/(?:[?&]v=|youtu\.be\/|\/shorts\/|\/live\/|\/embed\/)([\w-]{11})(?![\w-])/);
      if (v && !o.b) o.b = v[1]; /* YouTube Mix (RD...) ham ochiladi; Mix ichidan olingan bitta qo'shiq havolasi bitta qo'shiq bo'lib qoladi */
      if (p && !/^(WL|LL)/.test(p[1]) && !(v && /^RD/.test(p[1]))) o.p.push(p[1]); else if (v) o.v.push(v[1]); }); return o;
  }
  function nomi(v) {
    if (nomlar[v]) return nomlar[v]; if (nomlar[v] === undefined) { nomlar[v] = ''; fetch('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + v)).then(function (r) { return r.json(); }).then(function (j) { nomlar[v] = B.toza(j.title, 120); clearTimeout(nomi.t); nomi.t = setTimeout(nomQoy, 120); }).catch(function () { }); } return '';
  }
  function nomQoy() { document.querySelectorAll('[data-nm]').forEach(function (e) { var n = nomlar[e.dataset.nm]; if (n) e.textContent = n; }); }
  function nomE(v) { return '<b data-nm="' + v + '">' + esc(nomi(v) || 'Qo\'shiq') + '</b>'; }
  function surat(v) { return '<img src="https://i.ytimg.com/vi/' + v + '/default.jpg" alt="" loading="lazy" width="64" height="48">'; }
  function kutYT() { return new Promise(function (ok, yoq) { if (window.YT && YT.Player) return ok(); if (!document.querySelector('script[src*="iframe_api"]')) { var s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s); } var n = 0, t = setInterval(function () { if (window.YT && YT.Player) { clearInterval(t); ok(); } else if (++n > 100) { clearInterval(t); yoq(new Error('YouTube ochilmadi. Internetni tekshiring.')); } }, 150); }); }
  /* pleylist ichidagi qo'shiqlar ro'yxatini YouTube pleyerining o'zi beradi */
  async function pleylist(id) {
    await kutYT(); return new Promise(function (ok, yoq) {
      var q = document.createElement('div'), e = document.createElement('div'), p, t, n = 0; q.className = 'mq-y'; q.appendChild(e); document.body.appendChild(q);
      function tam(l) { clearInterval(t); try { p.destroy(); } catch (x) { } q.remove(); l && l.length ? ok(l.filter(function (v) { return /^[\w-]{11}$/.test(v); })) : yoq(new Error('Pleylist ochilmadi. U hammaga yoki havola orqali ochiq bo\'lsin.')); }
      p = new YT.Player(e, { width: 200, height: 200, host: 'https://www.youtube-nocookie.com', playerVars: { listType: 'playlist', list: id }, events: { onReady: function () { p.mute(); p.cuePlaylist({ listType: 'playlist', list: id }); } } });
      t = setInterval(function () { var l = p.getPlaylist && p.getPlaylist(); if (l && l.length) tam(l); else if (++n > 40) tam(); }, 250); });
  }

  /* ---------- navbat bilan almashish ---------- */
  function keyingisi() { var q = navbat()[0], L = royxat(); if (q) return { v: q.v, q: q.u, qi: q.i, i: h && h.i != null ? h.i : -1 }; if (!L.length) return null; var i = ((h && h.i != null ? h.i : -1) + 1) % L.length; return { v: L[i], i: i }; }
  function qoy(o) { var q = Object.assign({ s: 0, b: B.ST, ijro: true, n: (h && h.n || 0) + 1 }, o); return B.qoy(M() + '/h', q).then(function () { if (q.q) return B.qoy(M() + '/nav/' + q.q + '/' + q.qi, null).catch(function () { }); }); }
  function otkaz() { var k = keyingisi(); if (!k) return Promise.resolve(Um.xabar('Navbat bo\'sh. Havola yoki pleylist qo\'shing.')); return qoy(k); }
  function navbatim() { var u = Object.keys(D.mehmon).filter(function (x) { return D.mehmon[x].onlayn; }).sort(function (a, b) { return djmi(b) - djmi(a) || (a < b ? -1 : 1); }), i = u.indexOf(D.men); return i < 0 ? 5 : Math.min(i, 8); }
  var urin = 0; function soat() {
    if (!D.men || !h || !h.ijro || Date.now() < urin) return; var o = B.vaqt() - h.b, r = navbatim() * 1500, tug = h.d ? o > (h.d - h.s) * 1000 + 800 + r : (yomon[h.v] || h.tamom) && o > (men() ? 2500 : 15500) + r;
    if (tug && keyingisi()) { urin = Date.now() + 5000; otkaz().catch(function () { }); }
    if (yt && tayyor) mos();
  }

  /* ---------- pleyer: har kimning o'zida ---------- */
  function tv() { return D.ochiq() === 'kino' && !!D.kino; }
  function ovozQoy() { if (yt && tayyor) try { yt.setVolume(Math.round(ovozi * (oldingi && oldingi() ? .35 : 1))); ovozi ? yt.unMute() : yt.mute(); } catch (e) { } }
  function yop() { if (yt) try { yt.destroy(); } catch (e) { } yt = null; tayyor = false; hozir = ''; toxtat = false; tosiq = 0; var e = $('mq'); if (e) e.remove(); }
  function mini() {
    if (!h || !yoqiq || !D.men) { yop(); return; } var e = $('mq');
    if (!e) {
      e = document.createElement('section'); e.id = 'mq'; e.setAttribute('aria-label', 'Musiqa'); e.innerHTML = '<div class="mq-v"><div id="mq-p"></div><button type="button" class="tg a" id="mq-e" hidden>Eshitish</button></div><div class="mq-n"><span></span><button type="button" id="mq-x" aria-label="Menda o\'chirish" title="Menda o\'chirish">' + D.ik('q') + '</button></div><div class="mq-b"><button type="button" id="mq-m" aria-label="Ovoz"><svg class="svg"><path d="M5 9.500v5h3.500L13 18V6L8.500 9.500z"/><path class="tq" d="M16 9a4 4 0 0 1 0 6M18.500 6.500a7.500 7.500 0 0 1 0 11"/><path class="jm" d="M16.500 9.500l5 5M21.500 9.500l-5 5"/></svg></button><input type="range" id="mq-o" min="0" max="100" aria-label="Ovoz balandligi"><button type="button" id="mq-r">Ro\'yxat</button></div>';
      document.body.appendChild(e); var o = $('mq-o'), eski = ovozi || 60; o.value = ovozi; function yz() { o.style.setProperty('--v', ovozi + '%'); $('mq-m').classList.toggle('jim', !ovozi); Um.x('ovoz', String(ovozi)); ovozQoy(); } yz();
      o.oninput = function () { ovozi = +o.value; if (ovozi) eski = ovozi; yz(); }; $('mq-m').onclick = function () { ovozi = ovozi ? 0 : eski; o.value = ovozi; yz(); };
      $('mq-r').onclick = function () { D.ochiq() === 'musiqa' ? D.yonYop() : D.yonOch('musiqa'); }; $('mq-x').onclick = function () { yoq(false); Um.xabar('Musiqa faqat sizda o\'chdi. Qayta yoqish: pastdagi "Musiqa".', 4500); };
      $('mq-e').onclick = function () { toxtat = false; tosiq = 0; this.hidden = true; jim = Date.now() + 1500; try { yt.seekTo(joyi(), true); yt.playVideo(); } catch (x) { } }; surish(e);
      kutYT().then(function () { if (!$('mq-p') || !h) return; yt = new YT.Player('mq-p', { width: '100%', height: '100%', host: 'https://www.youtube-nocookie.com', playerVars: { autoplay: 0, controls: 0, disablekb: 1, playsinline: 1, rel: 0, iv_load_policy: 3 }, events: { onReady: function () { tayyor = true; ovozQoy(); mos(); }, onStateChange: holat, onError: function () { yomon[h && h.v] = 1; Um.xabar(men() ? 'Bu videoni saytda chalib bo\'lmaydi, keyingisiga o\'tamiz.' : 'Bu video saytda chalinmaydi.'); } } }); }).catch(function (x) { Um.xabar(x.message); });
    }
    e.querySelector('.mq-n span').innerHTML = nomE(h.v) + '<small>' + (h.q ? esc(ism(h.q)) + ' buyurdi' : h.ijro ? 'Ro\'yxatdan' : 'DJ to\'xtatib turdi') + '</small>'; mos();
  }
  function holat(e) {
    if (!h) return; if (e.data === 1) { tosiq = 0; $('mq-e').hidden = true; if (toxtat) { toxtat = false; mos(); } ovozQoy(); var t = yt.getVideoData && yt.getVideoData().title; if (t && hozir === h.v) { nomlar[h.v] = B.toza(t, 120); nomQoy(); } var d = Math.round(yt.getDuration() || 0); if (d >= 20 && !h.d && h.ijro && hozir === h.v) B.qoy(M() + '/h/d', d).catch(function () { }); }
    if (e.data === 2 && Date.now() > jim && h.ijro && !tv()) { toxtat = true; $('mq-e').hidden = false; }
    if (e.data === 0 && !h.d) h.tamom = 1;
  }
  function mos() {
    if (!yt || !tayyor || !h || !yt.getPlayerState) return; var j = joyi(), st = yt.getPlayerState();
    if (tv() || !h.ijro || toxtat) { if (hozir !== h.v) { hozir = h.v; toxtat = false; jim = Date.now() + 1500; yt.cueVideoById(h.v, j); } else if (st === 1 || st === 3) { jim = Date.now() + 1500; yt.pauseVideo(); } return; }
    if (h.d && j > h.d + 1) return; if (hozir !== h.v) { hozir = h.v; tosiq = Date.now(); jim = Date.now() + 2000; yt.loadVideoById(h.v, j); return; }
    if (st === 1) { if (Math.abs(yt.getCurrentTime() - j) > 3) { jim = Date.now() + 1500; yt.seekTo(j, true); } } else if (st === 2) { jim = Date.now() + 1500; yt.seekTo(j, true); yt.playVideo(); } else if ((st === -1 || st === 5) && !yomon[h.v]) { if (!tosiq) tosiq = Date.now(); if (st === 5) yt.playVideo(); if (Date.now() - tosiq > 4500) $('mq-e').hidden = false; }
  }
  function yoq(b) { yoqiq = b; Um.x('musiqa', b ? null : '0'); chiz(); D.dok(); }
  function surish(e) { var n = e.querySelector('.mq-n'), a = null; n.onpointerdown = function (x) { if (x.target.closest('button')) return; var r = e.getBoundingClientRect(); a = [x.clientX - r.left, x.clientY - r.top]; n.setPointerCapture(x.pointerId); }; n.onpointermove = function (x) { if (!a) return; e.style.left = Math.max(6, Math.min(innerWidth - e.offsetWidth - 6, x.clientX - a[0])) + 'px'; e.style.top = Math.max(6, Math.min(innerHeight - e.offsetHeight - 6, x.clientY - a[1])) + 'px'; e.style.right = e.style.bottom = 'auto'; }; n.onpointerup = n.onpointercancel = function () { a = null; }; addEventListener('resize', function () { e.style.cssText = ''; }); }

  /* ---------- oyna ---------- */
  function qator(v, kim, tug) { return '<div class="qt mqt">' + surat(v) + '<div>' + nomE(v) + (kim ? '<small>' + kim + '</small>' : '') + '</div>' + tug + '</div>'; }
  function saqla(L) { return B.qoy(M() + '/pl', L.length ? { l: L.slice(0, CHEK).join(','), kim: D.men, t: B.ST } : null); }
  async function qosh(matn, birdan) {
    var a = ajrat(matn), L = a.v; if (!a.v.length && !a.p.length) throw new Error('YouTube havolasini qo\'ying: bitta qo\'shiq, bir nechta havola yoki pleylist.');
    for (var i = 0; i < a.p.length; i++) { Um.xabar('Pleylist ochilmoqda…', 9000); try { L = L.concat(await pleylist(a.p[i])); } catch (x) { var bosh = a.p[i].match(/^RD([\w-]{11})$/); if (!bosh) throw x; L.push(bosh[1]); } }
    var E = royxat(), Y = L.filter(function (v, i) { return E.indexOf(v) < 0 && L.indexOf(v) === i; }), jami = E.concat(Y); if (Y.length) await saqla(jami);
    var bor = Math.min(jami.length, CHEK) - E.length; if (birdan || !h) { var k = jami.indexOf(L[0]); if (k >= 0 && k < CHEK) await qoy({ v: L[0], i: k }); }
    Um.xabar(Y.length ? bor + ' ta qo\'shiq qo\'shildi' + (bor < Y.length ? '. Ro\'yxatga ' + CHEK + ' tagacha sig\'adi.' : '') : 'Bular ro\'yxatda bor edi');
  }
  D.oyna.musiqa = function (T) {
    var L = royxat(), q = navbat(), D1 = men(), bor = narsam().length, eski = $('mq-l') ? $('mq-l').value : $('mq-z') ? $('mq-z').value : '', jt = T.scrollTop, mening = Object.keys(nav[D.men] || {}).length, x = '';
    if (h) x += '<div class="mqh">' + surat(h.v) + '<div>' + nomE(h.v) + '<small>' + (h.q ? esc(ism(h.q)) + ' buyurdi' : 'Ro\'yxatdan') + (h.ijro ? '' : ', to\'xtab turibdi') + '</small></div></div>'; else x += '<p>' + (D1 ? 'Pastga YouTube havolasini qo\'ying, musiqa hammada birga boshlanadi.' : 'Hozir musiqa yo\'q. Uni dasturxon egasi yoki DJ yoqadi.') + '</p>';
    if (h && D1) x += '<div class="mqd"><button type="button" class="tg k" data-q="ij">' + (h.ijro ? 'To\'xtatib turish' : 'Davom ettirish') + '</button><button type="button" class="tg k" data-q="ke">Keyingisi</button></div>';
    if (h) x += '<div class="kl"><label><input type="checkbox" id="mq-y"' + (yoqiq ? ' checked' : '') + '><span><b>Menda chalinsin</b><small>Faqat sizga ta\'sir qiladi</small></span></label></div>';
    if (D1) x += '<form id="mq-f"><label class="yz" for="mq-l">Ro\'yxatga qo\'shish</label><textarea class="mx" id="mq-l" rows="3" placeholder="Bitta havola, har qatorda bittadan bir nechta havola yoki pleylist havolasi"></textarea><div class="mqd"><button class="tg a">Qo\'shish</button><button class="tg k" data-hz>Hozir chalish</button></div></form>';
    else if (bor < KERAK) x += '<div class="mqz"><b>Qo\'shiq buyurish</b><p>Dasturxonga ' + KERAK + ' ta narsa qo\'ygan mehmon qo\'shiq buyura oladi. Sizda ' + bor + ' ta, yana ' + (KERAK - bor) + ' ta kerak.</p><i><u style="width:' + bor / KERAK * 100 + '%"></u></i><button type="button" class="tg a" data-q="na">Narsa qo\'yish</button></div>';
    else x += '<form id="mq-s"><label class="yz" for="mq-z">Qo\'shiq buyurish</label><input class="mx" id="mq-z" type="url" placeholder="https://www.youtube.com/watch?v=…"' + (mening >= NAV ? ' disabled' : '') + '><button class="tg a"' + (mening >= NAV ? ' disabled' : '') + '>Buyurish</button>' + (mening >= NAV ? '<p>Navbatda ' + NAV + ' ta qo\'shig\'ingiz bor. Bittasi chalingach, yana buyurasiz.</p>' : '') + '</form>';
    x += '<p class="mqy"><a href="https://www.youtube.com/results?search_query=yangi+yil+qo%27shiqlari" target="_blank" rel="noopener">YouTube\'dan qo\'shiq qidirish</a></p>';
    if (q.length) x += '<span class="yz">Buyurtmalar</span>' + q.map(function (z) { return qator(z.v, esc(ism(z.u)), (D1 ? '<button type="button" class="kich z" data-bu="' + z.u + '/' + z.i + '">Chalish</button>' : '') + (D1 || z.u === D.men ? '<button type="button" class="kich x" data-no="' + z.u + '/' + z.i + '">Olish</button>' : '')); }).join('');
    if (L.length) { var b = h && h.i > 0 ? Math.min(h.i, L.length - 1) : 0, K = L.map(function (v, i) { return [v, i]; }).slice(b).concat(L.map(function (v, i) { return [v, i]; }).slice(0, b)).slice(0, 25); x += '<span class="yz">Ro\'yxat, ' + L.length + ' ta</span>' + K.map(function (z) { return qator(z[0], h && !h.q && h.v === z[0] ? 'Chalinyapti' : '', D1 ? '<button type="button" class="kich z" data-ch="' + z[1] + '">Chalish</button><button type="button" class="kich x" data-ol="' + z[0] + '">Olish</button>' : ''); }).join('') + (L.length > 25 ? '<p>va yana ' + (L.length - 25) + ' ta</p>' : '') + (D1 ? '<div class="mqd"><button type="button" class="tg k" data-q="ar">Aralashtirish</button><button type="button" class="tg k" data-q="to">Ro\'yxatni tozalash</button></div>' : ''); }
    var dl = [1, 2, 3].filter(function (i) { return dj[i]; });
    if (D.egasi) { var om = Object.keys(D.mehmon).filter(function (u) { return u !== D.men; }); x += '<span class="yz">DJlar, ' + dl.length + '/3</span><p>DJ ro\'yxatni to\'ldiradi, qo\'shiqni almashtiradi va buyurtmalarni boshqaradi.</p>' + dl.filter(function (i) { return !D.mehmon[dj[i]]; }).map(function (i) { return '<div class="qt"><div><b>Ketgan mehmon</b></div><button type="button" class="kich x" data-dj="' + esc(dj[i]) + '">DJlikdan olish</button></div>'; }).join('') + (om.length ? om.map(function (u) { var y = djmi(u); return '<div class="qt"><div><b>' + esc(ism(u)) + '</b><small>' + (D.mehmon[u].onlayn ? 'Shu yerda' : 'Hozir yo\'q') + '</small></div>' + (y || dl.length < 3 ? '<button type="button" class="kich ' + (y ? 'x' : 'z') + '" data-dj="' + u + '">' + (y ? 'DJlikdan olish' : 'DJ qilish') + '</button>' : '') + '</div>'; }).join('') : '<p>Mehmonlar kelgach, shu yerdan DJ tanlaysiz.</p>'); } else if (dl.length) x += '<p class="mqy">DJ: ' + dl.map(function (i) { return esc(ism(dj[i])); }).join(', ') + '</p>';
    if (h && D1) x += '<button type="button" class="tg k mqo" data-q="oc">Musiqani hammada o\'chirish</button>';
    T.innerHTML = x; T.scrollTop = jt; if ($('mq-l')) $('mq-l').value = eski; if ($('mq-z')) $('mq-z').value = eski; if ($('mq-y')) $('mq-y').onchange = function () { yoq(this.checked); };
    function ish(b, p) { b.disabled = true; return p.catch(function (e) { e.code ? D.xato(e) : Um.xabar(e.message, 5000); return 'x'; }).then(function (r) { b.disabled = false; return r; }); }
    if ($('mq-f')) $('mq-f').onsubmit = function (e) { e.preventDefault(); if (bandmi) return Um.xabar('Oldingi havola hali ochilmoqda…'); bandmi = true; var b = e.submitter || this.querySelector('button'); ish(b, qosh($('mq-l').value, b.dataset.hz !== undefined)).then(function (r) { bandmi = false; if (r !== 'x') { if ($('mq-l')) $('mq-l').value = ''; chiz(); } }); };
    if ($('mq-s')) $('mq-s').onsubmit = function (e) { e.preventDefault(); var v = ajrat($('mq-z').value).b, k = narsam(), m = nav[D.men] || {}, i = [1, 2, 3].find(function (n) { return !m[n]; }); if (!v) return Um.xabar('YouTube\'dagi bitta qo\'shiq havolasini qo\'ying.'); if (k.length < KERAK || !i) return chiz(); ish(this.querySelector('button'), B.qoy(M() + '/nav/' + D.men + '/' + i, { v: v, t: B.ST, a: k[0], b: k[1], c: k[2], d: k[3], e: k[4] })).then(function (r) { if (r === 'x') return; if ($('mq-z')) $('mq-z').value = ''; D.jur && D.jur('qoshiq', nomlar[v] || v); Um.xabar(h ? 'Buyurtma navbatga tushdi' : 'Buyurtma navbatda. DJ musiqani yoqqach chalinadi.'); chiz(); }); };
    T.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return; var d = b.dataset, i, p = null;
      if (d.q === 'ij') p = qoy(Object.assign(oz(), h.ijro ? { ijro: false, s: Math.round(joyi() * 10) / 10 } : { s: h.s })); if (d.q === 'ke') p = otkaz(); if (d.q === 'na') { D.yonYop(); $('dok').querySelector('[data-d=qosh]').click(); return; }
      if (d.q === 'ar') { var a = royxat(); for (i = a.length - 1; i > 0; i--) { var r = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[r]; a[r] = t; } p = saqla(a); } if (d.q === 'to' || d.q === 'oc') { if (!d.r) { d.r = 1; var m = b.textContent; b.textContent = 'Aniqmi? Yana bosing'; setTimeout(function () { delete d.r; b.textContent = m; }, 3500); return; } p = d.q === 'to' ? saqla([]) : B.qoy(M() + '/h', null); }
      if (d.ch !== undefined) p = qoy({ v: royxat()[+d.ch], i: +d.ch }); if (d.ol) p = saqla(royxat().filter(function (v) { return v !== d.ol; })); if (d.bu) { var z = d.bu.split('/'); p = qoy({ v: nav[z[0]][z[1]].v, q: z[0], qi: z[1], i: h && h.i != null ? h.i : -1 }); } if (d.no) p = B.qoy(M() + '/nav/' + d.no, null);
      if (d.dj) { i = [1, 2, 3].find(function (n) { return dj[n] === d.dj; }); p = i ? B.qoy(M() + '/dj/' + i, null) : B.qoy(M() + '/dj/' + [1, 2, 3].find(function (n) { return !dj[n]; }), d.dj); } if (p) ish(b, p);
    };
  };
  function oz() { var o = { v: h.v, i: h.i == null ? -1 : h.i }; if (h.d) o.d = h.d; if (h.q) { o.q = h.q; o.qi = h.qi; } return o; }

  D.boshla.push(function () {
    B.och(M() + '/dj', function (v) { dj = v || {}; if (djEdi === false && men()) Um.xabar('Siz endi DJsiz: pastdagi "Musiqa" ni oching.', 6000); djEdi = men(); chiz(); });
    B.och(M() + '/pl', function (v) { pl = v; chiz(); });
    B.och(M() + '/nav', function (v) { nav = v || {}; var l = navbat(), s = l[l.length - 1]; if (navT !== null && s && s.t > navT && s.u !== D.men) Um.xabar(ism(s.u) + ' qo\'shiq buyurdi'); navT = Math.max(navT || 0, s ? s.t : 0); chiz(); });
    B.och(M() + '/h', function (v) { var y = v && (!h || h.v !== v.v || h.n !== v.n), bosh = !h && v; h = v; if (y && v) { delete yomon[v.v]; urin = 0; } D.sanoq.musiqa = v ? '•' : 0; D.dok(); if (bosh && !yoqiq) Um.xabar('Dasturxonda musiqa yoqildi. Eshitish uchun "Musiqa" ni oching.'); chiz(); });
    setInterval(soat, 1000); setInterval(ovozQoy, 2500);
  }); D.tugat.push(yop);
})();
