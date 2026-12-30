/* Musiqa: YouTube havolalari, ketma-ket ro'yxat yoki tayyor pleylist hammada bir joydan chalinadi.
   Boshqaradi: dasturxon egasi va u tanlagan 3 tagacha DJ. Buyurtma: dasturxonga 5 ta narsa qo'ygan mehmon.
   Har kim ovozini o'zi boshqaradi. YouTube shartiga ko'ra pleyer chalinayotganda ko'rinib turadi. */
(function () {
  var B = Bayram, esc = B.esc, $ = function (i) { return document.getElementById(i); }, D = window.DX, KERAK = 5, CHEK = 200, NAV = 3;
  var h = null, pl = null, dj = {}, nav = {}, nomlar = {}, yomon = {}, yt = null, tayyor = false, hozir = '', jim = 0, toxtat = false, tosiq = 0, bandmi = false, djEdi = null, navT = null, yurak = {}, bosildi = 0, kech = null, aniq = null, shOtdi = '', bet = '', hamma = false, holatEdi, yig = Um.x('mqyig') === null ? innerWidth < 760 : Um.x('mqyig') === '1';
  var yoqiq = Um.x('musiqa') !== '0', ovozi = Math.max(0, Math.min(100, Um.x('ovoz') === null ? 60 : +Um.x('ovoz') || 0)), oldingi = B.band;
  B.band = function () { return (oldingi && oldingi()) || !!(yoqiq && h && h.ijro && yt); };
  function M() { return D.P + '/musiqa'; }
  function djmi(u) { return u === D.info.egasi || [1, 2, 3].some(function (i) { return dj[i] === u; }); }
  function men() { return djmi(D.men); }
  function ism(u) { return (D.mehmon[u] || {}).ism || 'Mehmon'; }
  /* pleyerda ko'rinadigan navbat: avval buyurtmalar, keyin ro'yxatning davomi */
  var plOch = Um.x('mqpl') === null ? innerHeight > 860 && innerWidth > 760 : Um.x('mqpl') === '1';
  function keyingilar() { var L = royxat(), b = orni(L), o = h && !h.q && L[b] === h.v ? 1 : 0; return navbat().map(function (z) { return { v: z.v, kim: z.u, bu: z.u + '/' + z.i }; }).concat(b < 0 ? L.map(function (v) { return { v: v }; }) : L.slice(b + (o || (h ? 1 : 0))).concat(L.slice(0, b)).map(function (v) { return { v: v }; })); }
  /* nomli pleylistlar shu qurilmada saqlanadi */
  function saqlangan() { try { var l = JSON.parse(Um.x('pleylar') || '[]'); return Array.isArray(l) ? l.filter(function (z) { return z && z.n && /^[\w-]{11}(,[\w-]{11})*$/.test(z.l); }) : []; } catch (e) { return []; } }
  function royxat() { return pl && pl.l ? pl.l.split(',') : []; }
  function navbat() { var l = []; Object.keys(nav || {}).forEach(function (u) { Object.keys(nav[u] || {}).forEach(function (i) { var z = nav[u][i]; if (z && z.v && !(D.cheklov[u] || {}).b) l.push({ u: u, i: i, v: z.v, n: z.n, t: z.t || 0 }); }); }); return l.sort(function (a, b) { return a.t - b.t; }); }
  function narsam() { return Object.keys(D.narsa).filter(function (k) { return D.narsa[k].u === D.men && D.narsa[k].k !== 'matn'; }).map(function (k) { return k.split('/')[1]; }).sort(); }
  function joyi() { return h ? h.s + (h.ijro ? Math.max(0, B.vaqt() - h.b) / 1000 : 0) : 0; }
  /* oyna tugma bosilayotgan paytda qayta chizilmaydi: aks holda bosish yo'qoladi */
  function chiz() { mini(); if (D.ochiq() !== 'musiqa') return; clearTimeout(kech); if (Date.now() < bosildi) { kech = setTimeout(chiz, 120); return; } var f = document.activeElement, i = f && /^mq-[lz]$/.test(f.id) && f.id, a = i && f.selectionStart, o = i && f.selectionEnd; D.yonChiz(); if (i && $(i)) { $(i).focus({ preventScroll: true }); try { $(i).setSelectionRange(a, o); } catch (e) { } } }
  addEventListener('pointerdown', function (e) { if (e.target.closest && e.target.closest('#yon-t,#mq')) bosildi = Date.now() + 1500; }, true);
  ['pointerup', 'pointercancel'].forEach(function (n) { addEventListener(n, function () { if (bosildi) bosildi = Date.now() + 80; }, true); });
  function tugadi() { return !!(h && h.ijro && (h.d ? joyi() > h.d + 1 : h.tamom)); }
  /* kim eshitayapti: har kim o'z holatini bildiradi. Hech birida yo'q odam eski oynada turibdi */
  function guruh() { var g = { eshit: [], jimda: [], tosiq: [], eski: [] }; Object.keys(D.mehmon).forEach(function (u) { if (!D.mehmon[u].onlayn) return; var k = ['eshit', 'jimda', 'tosiq'].find(function (n) { return (yurak[n] || {})[u]; }); g[k || 'eski'].push(u); }); return g; }
  function holatim() { if (!D.men || !D.mehmon[D.men]) return; var st = null; try { st = yt && tayyor && yt.getPlayerState(); } catch (e) { } var n = !yoqiq || !ovozi ? 'jimda' : $('mq-e') && !$('mq-e').hidden ? 'tosiq' : 'eshit'; if (n === 'eshit' && h && h.ijro && !tugadi() && !tv() && st !== 1) { if (!holatim.b) holatim.b = Date.now(); if (Date.now() - holatim.b < 6000) return; n = 'tosiq'; } else holatim.b = 0; if (n === holatEdi) return; holatEdi = n; var o = {}; ['eshit', 'jimda', 'tosiq'].forEach(function (k) { o[D.P + '/yurak/' + k + '/' + D.men] = k === n ? true : null; }); B.yangila(o).catch(function () { holatEdi = 0; }); }
  function nomlari(l) { return l.map(function (u) { return u === D.men ? 'Siz' : esc(ism(u)); }).join(', '); }
  /* brauzer ovozni birinchi bosishgacha to'sadi: sahifaning istalgan joyi bosilsa, musiqa o'zi boshlanadi */
  ['pointerup', 'keyup'].forEach(function (n) { addEventListener(n, function () { if (!yt || !tayyor || !h || !h.ijro || !yoqiq || toxtat || tv() || tugadi()) return; var s; try { s = yt.getPlayerState(); } catch (e) { return; } if (s === 1 || s === 3) return; tosiq = Date.now(); jim = Date.now() + 1500; try { ovozQoy(); yt.seekTo(joyi(), true); yt.playVideo(); } catch (e) { } }, true); });
  function shKal() { return h ? 's' + h.n + '-' + h.v : ''; }
  function shOvoz() { return Object.keys(yurak[shKal()] || {}).filter(function (u) { return D.mehmon[u]; }); }
  function shKerak() { var n = Object.keys(D.mehmon).filter(function (u) { return D.mehmon[u].onlayn; }).length; return Math.max(2, Math.ceil(n / 2)); }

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
  function orni(L) { if (!h) return -1; if (L[h.i] === h.v) return h.i; var k = L.indexOf(h.v); return k >= 0 ? k : Math.min(h.i == null ? -1 : h.i - 1, L.length - 1); }
  function keyingisi() { var q = navbat()[0], L = royxat(); if (q) return { v: q.v, q: q.u, qi: q.i, i: h && h.i != null ? h.i : -1 }; if (!L.length) return h && men() ? { v: h.v, i: -1 } : null; var i = (Math.max(-1, orni(L)) + 1) % L.length; return { v: L[i], i: i }; }
  /* faqat = shu son hali o'zgarmagan bo'lsa: ikki kishi birga "Keyingisi" bossa, bitta qo'shiq o'tadi */
  function qoy(o, faqat) { return B.almash(M() + '/h', function (e) { if (faqat != null && e && e.n !== faqat) return; return Object.assign({ s: 0, b: B.ST, ijro: true }, o, { n: (e && e.n || 0) + 1 }); }).then(function (z) { if (z && o.q) return B.qoy(M() + '/nav/' + o.q + '/' + o.qi, null).catch(function () { }); }); }
  /* umumiy pauza va davom ettirish: hammada birga */
  function pauza(b) { return B.almash(M() + '/h', function (e) { if (!e) return e; if (e.ijro !== b) return; var o = Object.assign({}, e, { n: e.n + 1, ijro: !b, b: B.ST }); if (b) o.s = Math.min(86400, Math.round((e.s + Math.max(0, B.vaqt() - e.b) / 1000) * 10) / 10); return o; }); }
  function otkaz(qolda) { var k = keyingisi(); if (!k || (qolda && !navbat().length && !royxat().length)) return Promise.resolve(Um.xabar('Ro\'yxatda boshqa qo\'shiq yo\'q. Havola yoki pleylist qo\'shing.', 4000)); return qoy(k, h ? h.n : null); }
  function navbatim() { var u = Object.keys(D.mehmon).filter(function (x) { return D.mehmon[x].onlayn; }).sort(function (a, b) { return djmi(b) - djmi(a) || (a < b ? -1 : 1); }), i = u.indexOf(D.men); return i < 0 ? 5 : Math.min(i, 8); }
  var urin = 0; function soat() {
    if (!D.men || !h || !h.ijro || Date.now() < urin) return; var o = B.vaqt() - h.b, r = navbatim() * 1500, tug = h.d ? o > (h.d - h.s) * 1000 + 800 + r : (yomon[h.v] || h.tamom) && o > (men() ? 2500 : 15500) + r;
    if (tug && keyingisi()) { urin = Date.now() + 5000; otkaz().catch(function () { }); }
    if (yt && tayyor) mos();
    var k = shKal(); if (men() && shOtdi !== k && shOvoz().length >= shKerak() && navbatim() === 0) { shOtdi = k; if (keyingisi()) { Um.xabar('Ko\'pchilikka yoqmadi, keyingi qo\'shiqqa o\'tildi'); otkaz().catch(function () { }); } }
  }

  /* ---------- pleyer: har kimning o'zida ---------- */
  function tv() { return D.ochiq() === 'kino' && !!D.kino; }
  function ovozQoy() { if (yt && tayyor) try { yt.setVolume(Math.round(ovozi * (oldingi && oldingi() ? .35 : 1))); ovozi ? yt.unMute() : yt.mute(); } catch (e) { } }
  function yop() { if (yt) try { yt.destroy(); } catch (e) { } yt = null; tayyor = false; hozir = ''; toxtat = false; tosiq = 0; var v = document.querySelector('#mq .mq-v'); if (v) v.innerHTML = ''; }
  function ket() { yop(); var e = $('mq'); if (e) e.remove(); }
  /* burchakdagi pleyer doim turadi: menda o'chiq bo'lsa ham, musiqa bo'lmasa ham */
  function mini() {
    if (!D.men) { ket(); return; } var e = $('mq');
    if (!e) {
      e = document.createElement('section'); e.id = 'mq'; e.setAttribute('aria-label', 'Musiqa'); e.innerHTML = '<div class="mq-v"></div><div class="mq-n"><span></span><div class="mq-t"></div><button type="button" id="mq-k"></button></div><div class="mq-i"><div class="mq-u"></div><div class="mq-b"><button type="button" id="mq-m" aria-label="Ovoz"><svg viewBox="0 0 24 24" class="svg"><path d="M5 9.500v5h3.500L13 18V6L8.500 9.500z"/><path class="tq" d="M16 9a4 4 0 0 1 0 6M18.500 6.500a7.500 7.500 0 0 1 0 11"/><path class="jm" d="M16.500 9.500l5 5M21.500 9.500l-5 5"/></svg></button><input type="range" id="mq-o" min="0" max="100" aria-label="Mendagi ovoz balandligi"><button type="button" id="mq-x"></button></div><button type="button" class="mq-kim"></button><div class="mq-p"><button type="button" id="mq-w"></button><button type="button" id="mq-r" title="Qo\'shish va buyurtma" aria-label="Qo\'shish va buyurtma"><svg viewBox="0 0 24 24" class="svg"><path d="M12 5v14M5 12h14"/></svg></button></div><div class="mq-q"></div></div>';
      document.body.appendChild(e); var o = $('mq-o'), eski = ovozi || 60; o.value = ovozi; function yz() { o.style.setProperty('--v', ovozi + '%'); $('mq-m').classList.toggle('jim', !ovozi); Um.x('ovoz', String(ovozi)); ovozQoy(); } yz();
      o.oninput = function () { ovozi = +o.value; if (ovozi) eski = ovozi; yz(); }; $('mq-m').onclick = function () { ovozi = ovozi ? 0 : eski; o.value = ovozi; yz(); };
      e.querySelector('.mq-u').onclick = function (x) { var t = x.target.closest('button'); if (t) amal(t); };
      $('mq-r').onclick = function () { bet = ''; D.ochiq() === 'musiqa' ? D.yonYop() : D.yonOch('musiqa'); }; e.querySelector('.mq-kim').onclick = function () { bet = 'kim'; D.yonOch('musiqa'); };
      $('mq-w').onclick = function () { plOch = !plOch; Um.x('mqpl', plOch ? '1' : '0'); mini(); }; e.querySelector('.mq-q').onclick = function (x) { var b = x.target.closest('button'), z; if (!b || !men()) return; b.disabled = true; z = b.dataset.bu && b.dataset.bu.split('/'); qoy(z ? { v: nav[z[0]][z[1]].v, q: z[0], qi: z[1], i: h && h.i != null ? h.i : -1 } : { v: b.dataset.ch, i: royxat().indexOf(b.dataset.ch) }).catch(D.xato).then(function () { b.disabled = false; }); };
      $('mq-x').onclick = function () { yoq(!yoqiq); }; e.querySelector('.mq-t').onclick = function (x) { var b = x.target.closest('button'); if (!b) return; if (b.dataset.u) return amal(b); if (!yoqiq) yoq(true); else $('mq-m').click(); mini(); }; $('mq-k').onclick = function () { yig = !yig; Um.x('mqyig', yig ? '1' : '0'); mini(); }; surish(e);
    }
    var bor = h && !tugadi(), G = guruh(), yz2 = function (q, t) { if (q.dataset.k !== t) { q.dataset.k = t; q.innerHTML = t; } };
    e.classList.toggle('yig', yig); $('mq-k').innerHTML = '<svg viewBox="0 0 24 24" class="svg"><path d="' + (yig ? 'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7' : 'M20 10h-6V4M14 10l7-7M4 14h6v6M10 14l-7 7') + '"/></svg>'; $('mq-k').setAttribute('aria-label', yig ? 'Pleyerni ochish' : 'Pleyerni yig\'ish');
    yz2(e.querySelector('.mq-n span'), h ? nomE(h.v) + '<small>' + (!bor ? 'Qo\'shiq tugadi, yangisini qo\'shing' : !h.ijro ? 'Hammada pauza' : !yoqiq ? 'Ketyapti, lekin sizda o\'chiq' : h.q ? esc(ism(h.q)) + ' buyurdi' : 'Hammada chalinyapti') + '</small>' : '<b>Musiqa yo\'q</b><small>' + (men() ? 'Qo\'shiq yoki pleylist qo\'shing' : 'Egasi yoki DJ yoqadi') + '</small>');
    /* yig'ilganda: pauza, keyingisi va o'zidagi ovoz bitta qatorda */
    var tk = function (d, n, y) { return '<button type="button" ' + d + ' aria-label="' + n + '" title="' + n + '"><svg viewBox="0 0 24 24" class="svg">' + y + '</svg></button>'; }; yz2(e.querySelector('.mq-t'), !h || !yig ? '' : (men() ? tk('data-u="ij"', h.ijro ? 'Hammada pauza' : 'Davom etsin', h.ijro ? PAUZA : CHAL) + tk('data-u="ke"', 'Keyingisi', KEYIN) : '') + (yoqiq && ovozi ? tk('data-mm', 'Menda ovozni o\'chirish', '<path d="M5 9.500v5h3.500L13 18V6L8.500 9.500zM16 9a4 4 0 0 1 0 6"/>') : tk('data-mm', 'Menda ovozni yoqish', '<path d="M5 9.500v5h3.500L13 18V6L8.500 9.500zM16.500 9.500l5 5M21.500 9.500l-5 5"/>')));
    var ub = e.querySelector('.mq-u'); ub.hidden = !h; yz2(ub, h ? boshqaruv(tk) : ''); e.querySelector('.mq-b').hidden = !h; $('mq-x').title = yoqiq ? 'Menda o\'chirish' : 'Menda yoqish'; $('mq-x').setAttribute('aria-label', $('mq-x').title); yz2($('mq-x'), '<svg viewBox="0 0 24 24" class="svg"><path d="M12 3v8M6.500 6.500a8 8 0 1 0 11 0"/></svg>' + (yoqiq ? '' : 'Menda yoqish')); $('mq-x').classList.toggle('on', !yoqiq); e.classList.toggle('ochiq', !yoqiq);
    var kq = e.querySelector('.mq-kim'); kq.hidden = !h; yz2(kq, '<b>' + G.eshit.length + (bor && h.ijro ? ' kishi eshityapti' : ' kishining ovozi yoqiq') + '</b><small>' + (G.eshit.length ? nomlari(G.eshit) : 'Hozircha hech kim') + '</small>' + (G.jimda.length + G.tosiq.length + G.eski.length ? '<small class="yq">Ovozi o\'chiq: ' + nomlari(G.jimda.concat(G.tosiq, G.eski)) + '</small>' : ''));
    var KL = keyingilar(), qq = e.querySelector('.mq-q'), jm = KL.length; $('mq-w').hidden = !jm; $('mq-w').title = 'Pleylist, navbatda ' + jm + ' ta'; $('mq-w').setAttribute('aria-label', $('mq-w').title); $('mq-w').innerHTML = '<svg viewBox="0 0 24 24" class="svg"><path d="M4 6h11M4 11h11M4 16h6M15 14.500v6l5-3z"/></svg>' + jm + '<svg viewBox="0 0 24 24" class="svg" style="margin-left:auto"><path d="' + (plOch ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6') + '"/></svg>'; qq.hidden = !jm || !plOch; if (!qq.hidden) { var jt = qq.scrollTop; yz2(qq, KL.slice(0, 15).map(function (z) { return '<button type="button"' + (z.bu ? ' data-bu="' + z.bu + '"' : ' data-ch="' + z.v + '"') + (men() ? '' : ' disabled') + '>' + surat(z.v) + '<span>' + nomE(z.v) + (z.kim ? '<small>' + esc(ism(z.kim)) + ' buyurdi</small>' : '') + '</span></button>'; }).join('') + (jm > 15 ? '<p>va yana ' + (jm - 15) + ' ta</p>' : '')); qq.scrollTop = jt; }
    if (!h || !yoqiq) { yop(); return; }
    if (!$('mq-p')) {
      e.querySelector('.mq-v').innerHTML = '<div id="mq-p"></div><button type="button" class="tg a" id="mq-e" hidden>Eshitish</button>'; var bu = $('mq-p');
      $('mq-e').onclick = function () { toxtat = false; tosiq = 0; this.hidden = true; jim = Date.now() + 1500; try { yt.seekTo(joyi(), true); yt.playVideo(); } catch (x) { } };
      kutYT().then(function () { if ($('mq-p') !== bu || !h || yt) return; yt = new YT.Player('mq-p', { width: '100%', height: '100%', host: 'https://www.youtube-nocookie.com', playerVars: { autoplay: 0, controls: 0, disablekb: 1, playsinline: 1, rel: 0, iv_load_policy: 3 }, events: { onReady: function () { tayyor = true; ovozQoy(); mos(); }, onStateChange: holat, onError: function () { yomon[h && h.v] = 1; Um.xabar(men() ? 'Bu videoni saytda chalib bo\'lmaydi, keyingisiga o\'tamiz.' : 'Bu video saytda chalinmaydi.'); } } }); }).catch(function (x) { Um.xabar(x.message); });
    }
    mos();
  }
  /* umumiy tugmalar: DJ va egasi hammaga pauza va keyingisi qiladi, mehmon shikoyat bildiradi */
  var PAUZA = '<path d="M8 5v14M16 5v14" stroke-width="4"/>', CHAL = '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', KEYIN = '<path d="M5 5v14l10-7z" fill="currentColor"/><path d="M19 5v14"/>', YOQMADI = '<path d="M7 14V4h10.500l3 8v2h-6.500l1 5.500L13 21l-6-7zM7 14H3.500V4H7"/>';
  function boshqaruv(tk) { var n = shOvoz().length, m = shOvoz().indexOf(D.men) >= 0; if (tk) return (men() ? tk('data-u="ij"', h.ijro ? 'Hammada pauza' : 'Davom etsin', h.ijro ? PAUZA : CHAL) + tk('data-u="ke"', 'Keyingisi', KEYIN) : tk('data-u="sh" class="' + (m ? 'on' : '') + '"', m ? 'Shikoyatni qaytarish' : 'Yoqmadi, almashtiring', YOQMADI)) + (n ? '<p>Yoqmadi: ' + n + (men() ? ' kishi' : ' / ' + shKerak()) + '</p>' : ''); return men() ? '<button type="button" data-u="ij">' + (h.ijro ? 'Hammada pauza' : 'Davom etsin') + '</button><button type="button" data-u="ke">Keyingisi</button>' + (n ? '<p>Yoqmadi: ' + n + ' kishi</p>' : '') : '<button type="button" data-u="sh" class="' + (m ? 'on' : '') + '">' + (m ? 'Shikoyatni qaytarish' : 'Yoqmadi, almashtiring') + '</button>' + (n ? '<p>' + n + ' / ' + shKerak() + ' kishi</p>' : ''); }
  function amal(t) { if (!h) return; var d = t.dataset.u, p; if (d === 'ij') p = pauza(h.ijro); if (d === 'ke') p = otkaz(true); if (d === 'sh') { var bor = shOvoz().indexOf(D.men) >= 0; p = B.qoy(D.P + '/yurak/' + shKal() + '/' + D.men, bor ? null : true).then(function () { if (!bor) Um.xabar('Shikoyatingiz DJga ko\'rindi. Yarim mehmon qo\'shilsa, qo\'shiq almashadi.', 4500); }); } if (!p) return; t.disabled = true; p.catch(D.xato).then(function () { t.disabled = false; }); }
  /* videoning o'zi hozirgina bosildimi: har bosishdan keyin fokus qaytariladi, shunda tasodifiy to'xtash (qo'ng'iroq, reklama) hammaga pauza bo'lmaydi */
  var bosildiV = 0; addEventListener('blur', function () { setTimeout(function () { var f = document.querySelector('#mq iframe'); if (f && document.activeElement === f) { bosildiV = Date.now(); setTimeout(function () { f.blur(); window.focus(); }, 60); } }, 0); });
  function bosgan() { return document.visibilityState === 'visible' && Date.now() - bosildiV < 1800; }
  function holat(e) {
    if (!h) return; if (e.data === 1 && !h.ijro && men() && Date.now() > jim && bosgan()) { pauza(false).catch(D.xato); return; } if (e.data === 1) { tosiq = 0; $('mq-e').hidden = true; if (toxtat) { toxtat = false; mos(); } ovozQoy(); var t = yt.getVideoData && yt.getVideoData().title; if (t && hozir === h.v) { nomlar[h.v] = B.toza(t, 120); nomQoy(); } var d = Math.round(yt.getDuration() || 0); if (d >= 20 && !h.d && h.ijro && hozir === h.v) B.qoy(M() + '/h/d', d).catch(function () { }); }
    if (e.data === 2 && Date.now() > jim && h.ijro && !tv()) { /* DJ videoning o'zini bosib to'xtatsa ham pauza hammada bo'ladi */ if (men() && bosgan()) { pauza(true).catch(D.xato); return; } if (bosgan()) { toxtat = true; $('mq-e').hidden = false; } else { /* o'zi to'xtab qolgan: qayta davom etadi */ if (!tosiq) tosiq = Date.now(); setTimeout(mos, 400); } }
    if (e.data === 0 && !h.d) h.tamom = 1;
  }
  function mos() {
    if (!yt || !tayyor || !h || !yt.getPlayerState) return; var j = joyi(), st = yt.getPlayerState();
    if (tv() || !h.ijro || toxtat) { if (hozir !== h.v) { hozir = h.v; toxtat = false; jim = Date.now() + 1500; yt.cueVideoById(h.v, j); } else if (st === 1 || st === 3) { jim = Date.now() + 1500; yt.pauseVideo(); } return; }
    if (h.d && j > h.d + 1) return; if (hozir !== h.v) { hozir = h.v; tosiq = Date.now(); jim = Date.now() + 2000; yt.loadVideoById(h.v, j); return; }
    if (st === 1) { if (Math.abs(yt.getCurrentTime() - j) > 3) { jim = Date.now() + 1500; yt.seekTo(j, true); } } else if (st === 2) { if (!tosiq) tosiq = Date.now(); if (Date.now() - tosiq > 4500) $('mq-e').hidden = false; jim = Date.now() + 1500; yt.seekTo(j, true); yt.playVideo(); } else if ((st === -1 || st === 5) && !yomon[h.v]) { if (!tosiq) tosiq = Date.now(); if (st === 5) yt.playVideo(); if (Date.now() - tosiq > 4500) $('mq-e').hidden = false; }
  }
  function yoq(b) { yoqiq = b; Um.x('musiqa', b ? null : '0'); chiz(); D.dok(); }
  function surish(e) { var n = e.querySelector('.mq-n'), a = null; n.onpointerdown = function (x) { if (x.target.closest('button')) return; var r = e.getBoundingClientRect(); a = [x.clientX - r.left, x.clientY - r.top]; n.setPointerCapture(x.pointerId); }; n.onpointermove = function (x) { if (!a) return; e.style.left = Math.max(6, Math.min(innerWidth - e.offsetWidth - 6, x.clientX - a[0])) + 'px'; e.style.top = Math.max(6, Math.min(innerHeight - e.offsetHeight - 6, x.clientY - a[1])) + 'px'; e.style.right = e.style.bottom = 'auto'; }; n.onpointerup = n.onpointercancel = function () { a = null; }; addEventListener('resize', function () { e.style.cssText = ''; }); }

  /* ---------- oyna ---------- */
  function qator(v, kim, tug) { return '<div class="qt mqt">' + surat(v) + '<div>' + nomE(v) + (kim ? '<small>' + kim + '</small>' : '') + '</div>' + tug + '</div>'; }
  /* ro'yxat bazadagi eng so'nggi holatga nisbatan o'zgaradi: DJlar bir-birinikini o'chirib yubormaydi */
  function saqla(f) { return B.almash(M() + '/pl', function (e) { var L = f(e && e.l ? e.l.split(',') : []); if (!L) return; return L.length ? { l: L.slice(0, CHEK).join(','), kim: D.men, t: B.ST } : null; }); }
  async function qosh(matn, birdan) {
    var a = ajrat(matn), L = a.v; if (!a.v.length && !a.p.length) throw new Error('YouTube havolasini qo\'ying: bitta qo\'shiq, bir nechta havola yoki pleylist.');
    for (var i = 0; i < a.p.length; i++) { Um.xabar('Pleylist ochilmoqda…', 9000); try { L = L.concat(await pleylist(a.p[i])); } catch (x) { var bosh = a.p[i].match(/^RD([\w-]{11})$/); if (!bosh) throw x; L.push(bosh[1]); } }
    L = L.filter(function (v, i) { return L.indexOf(v) === i; }); var bitta = !a.p.length, yangi = 0, oxir = [];
    await saqla(function (E) {
      var Y = L.filter(function (v) { return E.indexOf(v) < 0; }), c = orni(E); yangi = Y.length; oxir = E;
      if (bitta) { /* alohida qo'shiqlar hozirgisidan keyin turadi */ var q = L.filter(function (v) { return !h || v !== h.v || E.indexOf(v) < 0; }), oldi = E.slice(0, c + 1).filter(function (v) { return q.indexOf(v) < 0; }), ort = E.slice(c + 1).filter(function (v) { return q.indexOf(v) < 0; }); oxir = oldi.concat(q, ort); } else if (Y.length) oxir = E.concat(Y);
      if (oxir.length > CHEK) { /* joy yetmasa, chalinib bo'lganlari chiqadi */ var ch = Math.min(oxir.length - CHEK, Math.max(0, h ? oxir.indexOf(h.v) : 0)); oxir = oxir.slice(ch); }
      oxir = oxir.slice(0, CHEK); return oxir;
    });
    var tugagan = h && h.ijro && h.d && joyi() > h.d; if (birdan || !h || tugagan) { var k = oxir.indexOf(L[0]); await qoy({ v: L[0], i: k }); }
    Um.xabar((yangi ? yangi + ' ta qo\'shiq qo\'shildi' : 'Bular ro\'yxatda bor edi') + (birdan || !h ? '' : bitta ? ', keyingi bo\'lib chalinadi' : '') + (h && !h.ijro && !birdan ? '. Musiqa hozir pauzada.' : ''), 4500);
  }
  function ulush(n) { return '<button type="button" class="bt2" data-bet="' + n[0] + '"><b>' + n[1] + '</b><small>' + n[2] + '</small></button>'; }
  function ichki(T) {
    var x = '<button type="button" class="orq" data-bet="">' + D.ik('h') + (bet === 'dj' ? 'DJ tanlash' : 'Kim eshityapti') + '</button>', dl = [1, 2, 3].filter(function (i) { return dj[i]; });
    if (bet === 'kim') { var G = guruh(), q = function (n, l, i) { return l.length ? '<span class="yz">' + n + ', ' + l.length + '</span>' + (i ? '<p>' + i + '</p>' : '') + l.map(function (u) { return '<div class="qt"><div class="belgi" style="background:' + (/^#[0-9a-f]{6}$/.test(D.mehmon[u].rang) ? D.mehmon[u].rang : '#d4213f') + '">' + Um.belgi(D.mehmon[u]) + '</div><div><b>' + (u === D.men ? 'Siz' : esc(ism(u))) + '</b></div></div>'; }).join('') : ''; }; x += q('Eshityapti', G.eshit) + q('O\'zida o\'chirgan', G.jimda, 'Pleyerdagi "Menda yoqish"ni bosishi kerak.') + q('Brauzeri ovozni to\'sgan', G.tosiq, 'Pleyerdagi "Eshitish"ni bir marta bosishi kerak.') + q('Ma\'lum emas', G.eski, 'Sahifasi eski yoki hali yuklanyapti. Sahifani yangilasin.'); }
    else { var om = Object.keys(D.mehmon).filter(function (u) { return u !== D.men; }).sort(function (a, b) { return djmi(b) - djmi(a) || !!D.mehmon[b].onlayn - !!D.mehmon[a].onlayn; }); x += '<p>3 tagacha DJ tanlaysiz, hozir ' + dl.length + ' ta. DJ qo\'shiq qo\'shadi, almashtiradi va hammada pauza qiladi.</p>' + dl.filter(function (i) { return !D.mehmon[dj[i]]; }).map(function (i) { return '<div class="qt"><div><b>Ketgan mehmon</b></div><button type="button" class="kich x" data-dj="' + esc(dj[i]) + '">DJlikdan olish</button></div>'; }).join('') + (om.length ? om.map(function (u) { var y = djmi(u); return '<div class="qt"><div><b>' + esc(ism(u)) + '</b><small>' + (D.mehmon[u].onlayn ? 'Shu yerda' : 'Hozir yo\'q') + '</small></div>' + (y || dl.length < 3 ? '<button type="button" class="kich ' + (y ? 'x' : 'z') + '" data-dj="' + u + '">' + (y ? 'DJlikdan olish' : 'DJ qilish') + '</button>' : '') + '</div>'; }).join('') : '<p>Mehmonlar kelgach, shu yerdan DJ tanlaysiz.</p>'); }
    T.innerHTML = x;
  }
  D.oyna.musiqa = function (T) {
    if (bet === 'dj' && !D.egasi) bet = '';
    var L = royxat(), q = navbat(), D1 = men(), bor = narsam().length, eski = $('mq-l') ? $('mq-l').value : $('mq-z') ? $('mq-z').value : '', jt = T.scrollTop, mening = Object.keys(nav[D.men] || {}).length, x = '';
    if (h) x += '<div class="mqh">' + surat(h.v) + '<div>' + nomE(h.v) + '<small>' + (h.q ? esc(ism(h.q)) + ' buyurdi' : 'Ro\'yxatdan') + (tugadi() ? ', tugadi' : h.ijro ? '' : ', hammada pauza') + '</small></div></div>'; else x += '<p>' + (D1 ? 'Pastga YouTube havolasini qo\'ying, musiqa hammada birga boshlanadi.' : 'Hozir musiqa yo\'q. Uni dasturxon egasi yoki DJ yoqadi.') + '</p>';
    if (h && D1) x += '<div class="mqd"><button type="button" class="tg k" data-q="ij">' + (h.ijro ? 'Hammada pauza' : 'Hammada davom etsin') + '</button><button type="button" class="tg k" data-q="ke">Keyingisi</button></div>';
    if (h && !D1) x += '<div class="mq-u">' + boshqaruv() + '</div>'; else if (h && shOvoz().length) x += '<p>Shu qo\'shiq yoqmadi: ' + shOvoz().map(function (u) { return esc(ism(u)); }).join(', ') + '</p>';
    if (h) x += '<div class="kl"><label><input type="checkbox" id="mq-y"' + (yoqiq ? ' checked' : '') + '><span><b>Menda chalinsin</b><small>Bu va ovoz balandligi faqat sizniki, boshqalarga ta\'sir qilmaydi</small></span></label></div>';
    if (D1) x += '<form id="mq-f"><label class="yz" for="mq-l">Ro\'yxatga qo\'shish</label><textarea class="mx" id="mq-l" rows="3" placeholder="Bitta havola, har qatorda bittadan bir nechta havola yoki pleylist havolasi"></textarea><div class="mqd"><button class="tg a">Qo\'shish</button><button class="tg k" data-hz>Hozir chalish</button></div></form>';
    else if (bor < KERAK) x += '<div class="mqz"><b>Qo\'shiq buyurish</b><p>Dasturxonga ' + KERAK + ' ta narsa qo\'ygan mehmon qo\'shiq buyura oladi. Sizda ' + bor + ' ta, yana ' + (KERAK - bor) + ' ta kerak.</p><i><u style="width:' + bor / KERAK * 100 + '%"></u></i><button type="button" class="tg a" data-q="na">Narsa qo\'yish</button></div>';
    else x += '<form id="mq-s"><label class="yz" for="mq-z">Qo\'shiq buyurish</label><input class="mx" id="mq-z" type="url" placeholder="https://www.youtube.com/watch?v=…"' + (mening >= NAV ? ' disabled' : '') + '><button class="tg a"' + (mening >= NAV ? ' disabled' : '') + '>Buyurish</button>' + (mening >= NAV ? '<p>Navbatda ' + NAV + ' ta qo\'shig\'ingiz bor. Bittasi chalingach, yana buyurasiz.</p>' : '') + '</form>';
    x += '<p class="mqy"><a href="https://www.youtube.com/results?search_query=yangi+yil+qo%27shiqlari" target="_blank" rel="noopener">YouTube\'dan qo\'shiq qidirish</a></p>';
    if (q.length) x += '<span class="yz">Buyurtmalar</span>' + q.map(function (z) { return qator(z.v, esc(ism(z.u)), (D1 ? '<button type="button" class="kich z" data-bu="' + z.u + '/' + z.i + '">Chalish</button>' : '') + (D1 || z.u === D.men ? '<button type="button" class="kich x" data-no="' + z.u + '/' + z.i + '">Olish</button>' : '')); }).join('');
    if (L.length) { var b = Math.max(0, orni(L)), K = L.map(function (v, i) { return [v, i]; }).slice(b).concat(L.map(function (v, i) { return [v, i]; }).slice(0, b)).slice(0, hamma ? CHEK : 6); x += '<span class="yz">Ro\'yxat, ' + L.length + ' ta</span>' + K.map(function (z) { return qator(z[0], h && !h.q && h.v === z[0] ? 'Chalinyapti' : '', D1 ? '<button type="button" class="kich z" data-ch="' + z[0] + '">Chalish</button><button type="button" class="kich x" data-ol="' + z[0] + '">Olish</button>' : ''); }).join('') + (L.length > 6 ? '<button type="button" class="tg k mqh2" data-q="ha">' + (hamma ? 'Qisqartirish' : 'Hammasini ko\'rsatish') + '</button>' : '') + (D1 ? '<div class="mqd"><button type="button" class="tg k" data-q="ar">Aralashtirish</button><button type="button" class="tg k" data-q="to">' + (sorov('to') ? 'Aniqmi? Yana bosing' : 'Ro\'yxatni tozalash') + '</button></div>' : ''); }
    if (D1) { var SQ = saqlangan(); if (SQ.length || L.length) x += '<span class="yz">Pleylistlarim</span>' + SQ.map(function (z, i) { return '<div class="qt"><div><b>' + esc(z.n) + '</b><small>' + z.l.split(',').length + ' ta qo\'shiq</small></div><button type="button" class="kich z" data-pq="' + i + '">Qo\'yish</button><button type="button" class="kich x" data-po="' + i + '">O\'chirish</button></div>'; }).join('') + (L.length ? '<form id="mq-sf"><div class="mjf"><input class="mx" id="mq-sn" maxlength="40" required placeholder="Hozirgi ro\'yxatga nom bering"><button class="tg k">Saqlash</button></div></form>' : '') + '<p class="mqy">Saqlangan pleylistlar faqat shu qurilmada turadi.</p>'; }
    var dl = [1, 2, 3].filter(function (i) { return dj[i]; }), G = guruh(); x += '<div class="mqg">' + (h ? ulush(['kim', 'Kim eshityapti', G.eshit.length + ' kishi eshityapti, ' + (G.jimda.length + G.tosiq.length + G.eski.length) + ' kishi yo\'q']) : '') + (D.egasi ? ulush(['dj', 'DJ tanlash', dl.length ? dl.map(function (i) { return esc(ism(dj[i])); }).join(', ') : 'Hozircha DJ yo\'q']) : '') + '</div>'; if (!D.egasi && dl.length) x += '<p class="mqy">DJ: ' + dl.map(function (i) { return esc(ism(dj[i])); }).join(', ') + '</p>';
    if (h && D1) x += '<button type="button" class="tg k mqo" data-q="oc">' + (sorov('oc') ? 'Aniqmi? Yana bosing' : 'Musiqani hammada o\'chirish') + '</button>';
    var snE = $('mq-sn') ? $('mq-sn').value : ''; if (bet) ichki(T); else T.innerHTML = x; if ($('mq-sn')) { $('mq-sn').value = snE; $('mq-sf').onsubmit = function (e) { e.preventDefault(); var n = B.toza($('mq-sn').value, 40), l = royxat(), s = saqlangan().filter(function (z) { return z.n !== n; }); if (!n || !l.length) return; s.unshift({ n: n, l: l.join(',') }); Um.x('pleylar', JSON.stringify(s.slice(0, 20))); $('mq-sn').value = ''; Um.xabar('"' + n + '" saqlandi, ' + l.length + ' ta qo\'shiq'); D.yonChiz(); }; } T.scrollTop = jt; if ($('mq-l')) $('mq-l').value = eski; if ($('mq-z')) $('mq-z').value = eski; if ($('mq-y')) $('mq-y').onchange = function () { yoq(this.checked); };
    function ish(b, p) { b.disabled = true; return p.catch(function (e) { e.code ? D.xato(e) : Um.xabar(e.message, 5000); return 'x'; }).then(function (r) { b.disabled = false; return r; }); }
    if ($('mq-f')) $('mq-f').onsubmit = function (e) { e.preventDefault(); if (bandmi) return Um.xabar('Oldingi havola hali ochilmoqda…'); bandmi = true; var b = e.submitter || this.querySelector('button'); ish(b, qosh($('mq-l').value, b.dataset.hz !== undefined)).then(function (r) { bandmi = false; if (r !== 'x') { if ($('mq-l')) $('mq-l').value = ''; chiz(); } }); };
    if ($('mq-s')) $('mq-s').onsubmit = function (e) { e.preventDefault(); var v = ajrat($('mq-z').value).b, k = narsam(), m = nav[D.men] || {}, i = [1, 2, 3].find(function (n) { return !m[n]; }); if (!v) return Um.xabar('YouTube\'dagi bitta qo\'shiq havolasini qo\'ying.'); if (k.length < KERAK || !i) return chiz(); ish(this.querySelector('button'), B.qoy(M() + '/nav/' + D.men + '/' + i, { v: v, t: B.ST, a: k[0], b: k[1], c: k[2], d: k[3], e: k[4] })).then(function (r) { if (r === 'x') return; if ($('mq-z')) $('mq-z').value = ''; D.jur && D.jur('qoshiq', nomlar[v] || v); Um.xabar(h ? 'Buyurtma navbatga tushdi' : 'Buyurtma navbatda. DJ musiqani yoqqach chalinadi.'); chiz(); }); };
    T.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return; if (b.dataset.u) return amal(b); if (b.dataset.bet !== undefined) { bet = b.dataset.bet; T.scrollTop = 0; return D.yonChiz(); } if (b.dataset.q === 'ha') { hamma = !hamma; return D.yonChiz(); } var d = b.dataset, i, p = null;
      if (d.q === 'ij') p = pauza(h.ijro); if (d.q === 'ke') p = otkaz(true); if (d.q === 'na') { D.yonYop(); $('dok').querySelector('[data-d=qosh]').click(); return; }
      if (d.q === 'ar') p = saqla(function (a) { var c = orni(a), bosh = a.slice(0, c + 1), o = a.slice(c + 1), i, r, t; for (i = o.length - 1; i > 0; i--) { r = Math.floor(Math.random() * (i + 1)); t = o[i]; o[i] = o[r]; o[r] = t; } return bosh.concat(o); });
      if (d.q === 'to' || d.q === 'oc') { if (!aniq || aniq.q !== d.q || Date.now() > aniq.t) { aniq = { q: d.q, t: Date.now() + 4000 }; chiz(); setTimeout(chiz, 4100); return; } aniq = null; p = d.q === 'to' ? saqla(function () { return []; }) : B.qoy(M() + '/h', null); }
      if (d.po !== undefined) { var so = saqlangan(); if (!sorov('po' + d.po)) { aniq = { q: 'po' + d.po, t: Date.now() + 4000 }; b.textContent = 'Aniqmi?'; return; } aniq = null; so.splice(+d.po, 1); Um.x('pleylar', JSON.stringify(so)); return D.yonChiz(); }
      if (d.pq !== undefined) { var sp = saqlangan()[+d.pq], sl = sp.l.split(','); p = saqla(function () { return sl; }).then(function () { return qoy({ v: sl[0], i: 0 }); }).then(function () { Um.xabar('"' + sp.n + '" pleylisti chalinyapti'); }); }
      if (d.ch !== undefined) p = qoy({ v: d.ch, i: royxat().indexOf(d.ch) }); if (d.ol) p = saqla(function (l) { return l.filter(function (v) { return v !== d.ol; }); }); if (d.bu) { var z = d.bu.split('/'); p = qoy({ v: nav[z[0]][z[1]].v, q: z[0], qi: z[1], i: h && h.i != null ? h.i : -1 }); } if (d.no) p = B.qoy(M() + '/nav/' + d.no, null);
      if (d.dj) { i = [1, 2, 3].find(function (n) { return dj[n] === d.dj; }); p = i ? B.qoy(M() + '/dj/' + i, null) : B.qoy(M() + '/dj/' + [1, 2, 3].find(function (n) { return !dj[n]; }), d.dj); } if (p) ish(b, p);
    };
  };
  function sorov(q) { return aniq && aniq.q === q && Date.now() < aniq.t; }

  D.boshla.push(function () {
    B.och(M() + '/dj', function (v) { dj = v || {}; if (djEdi === false && men()) Um.xabar('Siz endi DJsiz: pastdagi "Musiqa" ni oching.', 6000); djEdi = men(); chiz(); });
    B.och(M() + '/pl', function (v) { pl = v; chiz(); });
    B.och(D.P + '/yurak', function (v) { var o = shOvoz().length; yurak = v || {}; if (shOvoz().length !== o || bet === 'kim') chiz(); else mini(); });
    B.och(M() + '/nav', function (v) { nav = v || {}; var l = navbat(), s = l[l.length - 1]; if (navT !== null && s && s.t > navT && s.u !== D.men) Um.xabar(ism(s.u) + ' qo\'shiq buyurdi'); navT = Math.max(navT || 0, s ? s.t : 0); chiz(); });
    B.och(M() + '/h', function (v) { var y = v && (!h || h.v !== v.v || h.n !== v.n), bosh = !h && v; h = v; if (y && v) { delete yomon[v.v]; urin = 0; } D.sanoq.musiqa = v ? '•' : 0; D.dok(); if (bosh && !yoqiq) Um.xabar('Dasturxonda musiqa yoqildi. Eshitish uchun "Musiqa" ni oching.'); chiz(); });
    setInterval(soat, 1000); setInterval(function () { holatim(); mini(); }, 1500); setInterval(ovozQoy, 2500);
  }); D.tugat.push(ket);
})();
