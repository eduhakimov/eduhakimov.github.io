/* Gulxon davrasi. Hammasi yurak bo'limida, Firebase qoidasi o'zgarmaydi:
   ot~{vaqt, 36 lik}/{uid}: o'tin tashladi (olov shundan kattalashadi), gs~{raqam}/{uid}: davra savoli, kz~{x|p|k}~{vaqt}/{uid}: pishirgan kartoshkasi */
(function () {
  'use strict';
  var B = Bayram, esc = B.esc, D = window.DX, $ = function (i) { return document.getElementById(i); }, YU = {}, OT = {}, KZ = {}, SV = { n: 0 }, birinchi = true, band = false, KART = null, ovoz = null;
  var SAVOL = ['Bu yil sizni eng ko\'p kuldirgan voqea?', '2027-yilda birinchi navbatda nimani o\'rganasiz?', 'Bolaligingizdagi eng esda qolgan Yangi yil qanday o\'tgan?', 'Shu davradagi kimdir bu yil sizga yordam berdimi? Rahmat ayting.', 'Eng yoqtirgan bayram taomingiz qaysi?', 'Bir kun ko\'rinmas bo\'lib qolsangiz, nima qilardingiz?', 'Bu yil o\'zingizdan nimasi bilan faxrlanasiz?', 'Qaysi qo\'shiqni eshitsangiz, darrov kayfiyatingiz ko\'tariladi?', 'Vaqt mashinasida qaysi yilga borardingiz?', 'Eng qiziq o\'qituvchingiz kim edi, nimasi bilan?', 'Orolga faqat 3 ta narsa olib ketsangiz, nimalar bo\'ladi?', 'Bu yil ko\'rgan eng yaxshi kino yoki serial?', 'Qaysi kasb sizga umuman to\'g\'ri kelmasdi?', 'O\'zbekistonning qaysi joyiga do\'stlar bilan borishni xohlaysiz?', 'Oxirgi marta qachon qattiq hayajonlandingiz?', 'Telefoningizdagi eng kerakli ilova qaysi?', 'Qaysi odatingizdan qutulmoqchisiz?', 'Sizga berilgan eng yaxshi maslahat qaysi?', 'Hayvonlar gapirsa, eng ko\'p kim shikoyat qilardi?', 'Bir million so\'mni bugun sarflash kerak bo\'lsa, nimaga sarflaysiz?', 'Do\'stlaringiz sizni qaysi bir so\'z bilan ta\'riflaydi?', 'Eng g\'alati tushingiz qanday bo\'lgan?', 'Qaysi fan sizga eng qiyin, qaysi biri eng qiziq?', 'Yangi yil kechasi soat 12 da nima tilaysiz?', 'Qaysi kitob yoki video fikringizni o\'zgartirgan?', 'O\'n yildan keyin o\'zingizni qayerda ko\'rasiz?', 'Bolaligingizda kim bo\'lmoqchi edingiz?', 'Sovg\'aga eng yoqqan narsangiz nima bo\'lgan?', 'Bu davradan kim bilan bitta jamoada ishlardingiz?', 'Hozir qaysi taom bo\'lsa, bajonidil yeysiz?', 'Birinchi marta kompyuter ushlaganingiz esingizdami?', 'Qaysi o\'yinda sizni hech kim yengolmaydi?'];
  function ism(u) { return u === D.men ? 'Siz' : (D.mehmon[u] || {}).ism || 'Mehmon'; }
  function hovli() { return (D.info || {}).fon === 'hovli'; }
  function kuch() { var h = B.vaqt(); return Math.min(12, Object.keys(OT).filter(function (u) { return h - OT[u] < 9e5; }).length * 2); }
  function men(o, t) { Object.keys(YU).forEach(function (k) { if (k.indexOf(t) === 0 && YU[k][D.men]) o[D.P + '/yurak/' + k + '/' + D.men] = null; }); return o; }
  function yoz(t, k) { var o = men({}, t); o[D.P + '/yurak/' + t + k + '/' + D.men] = true; return B.yangila(o); }
  function vaqt() { return Math.round(B.vaqt()).toString(36); }
  function oqi() {
    var ot = {}, kz = {}, sv = { n: 0 }; Object.keys(YU).forEach(function (k) { var a = /^ot~(\w{6,10})$/.exec(k), b = /^gs~(\d{1,5})$/.exec(k), c = /^kz~([xpk])~(\w{6,10})$/.exec(k); if (a || b || c) Object.keys(YU[k] || {}).forEach(function (u) { if (!D.mehmon[u] || ((D.cheklov[u] || {}).b && u !== D.men)) return; if (a) ot[u] = Math.max(ot[u] || 0, Math.min(parseInt(a[1], 36), B.vaqt())); if (b && +b[1] > sv.n) sv = { n: +b[1], u: u }; if (c) kz[u] = { h: c[1], t: parseInt(c[2], 36) }; }); });
    var yq = (D.joyi(D.men) || {}).id === 'gx'; if (!birinchi) { Object.keys(ot).forEach(function (u) { if (ot[u] > (OT[u] || 0)) { uchqun(); if (u !== D.men && yq) Um.xabar(ism(u) + ' gulxonga o\'tin tashladi', 3000); } }); if (sv.n !== SV.n && sv.u && sv.u !== D.men && yq) Um.xabar(ism(sv.u) + ' davraga yangi savol berdi', 3500); }
    OT = ot; KZ = kz; SV = sv; birinchi = false; chiz(); if ((D.maydonHoz || String)() === 'gx' && D.ochiq() === 'maydon') D.yonChiz();
  }
  /* olov: faqat transform va opacity harakatlanadi, ekrandan chiqsa to'xtaydi */
  function shakl(n, r, i, f) { var d = '', k, a, q; for (k = 0; k < n * 2; k++) { a = k * Math.PI / n; q = k % 2 ? i : r * (.86 + (k * 37 % 5) * .06); d += (k ? 'L' : 'M') + (Math.cos(a) * q).toFixed(0) + ' ' + (Math.sin(a) * q).toFixed(0); } return '<svg viewBox="-150 -150 300 300"><path d="' + d + 'z" fill="' + f + '" stroke="' + f + '" stroke-width="26" stroke-linejoin="round"/></svg>'; }
  function chiz() {
    var e = $('gxo'); if (!e) { e = document.createElement('div'); e.id = 'gxo'; e.dataset.mj = 'gx'; e.innerHTML = '<i class="nr"></i><i class="a1">' + shakl(9, 118, 66, '#e2431e') + '</i><i class="a2">' + shakl(8, 92, 50, '#ff8a1f') + '</i><i class="a3">' + shakl(7, 64, 34, '#ffc93d') + '</i><i class="a4">' + shakl(6, 34, 18, '#fff3b8') + '</i>'; $('olam').insertBefore(e, $('taxta')); if (window.IntersectionObserver) new IntersectionObserver(function (l) { e.classList.toggle('yoqil', l[l.length - 1].isIntersecting); }, { root: $('sahna') }).observe(e); }
    e.hidden = !hovli(); if (e.hidden) return; var g = Zamin.gulxon(D.uzun()); e.style.left = g[0] + 'px'; e.style.top = g[1] + 'px'; e.style.setProperty('--k', (.8 + kuch() * .055).toFixed(2));
  }
  D.gxSurildi = chiz;
  function uchqun() { var e = $('gxo'), i, s; if (!e || e.hidden || !e.classList.contains('yoqil')) return; for (i = 0; i < 14; i++) { s = document.createElement('b'); s.className = 'uq'; s.style.cssText = '--x:' + Math.round((Math.random() - .5) * 620) + 'px;--y:' + Math.round((Math.random() - .5) * 620) + 'px;animation-delay:' + i * 25 + 'ms'; e.appendChild(s); setTimeout(function (z) { z.remove(); }, 1900, s); } }
  setInterval(function () { if (!document.hidden) chiz(); }, 60000);

  /* olov ovozi: qurilmaning o'zida hosil qilinadi, faqat o'zi yoqsa eshitiladi */
  function ovozQil() {
    if (ovoz) { clearTimeout(ovoz.t); ovoz.c.close(); ovoz = null; return; } var A = window.AudioContext || window.webkitAudioContext; if (!A) return Um.xabar('Bu qurilmada ovoz chiqmadi.'); var c = new A(), n = c.sampleRate * 2, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0), i, o = 0; for (i = 0; i < n; i++) { o = (o + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = o * 3.2; }
    var s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; s.loop = true; f.type = 'lowpass'; f.frequency.value = 520; g.gain.value = .16; s.connect(f).connect(g).connect(c.destination); s.start(); ovoz = { c: c };
    (function chirs() { if (!ovoz) return; var u = c.createBufferSource(), h = c.createBiquadFilter(), v = c.createGain(), t = c.currentTime; u.buffer = b; h.type = 'bandpass'; h.frequency.value = 900 + Math.random() * 2600; h.Q.value = 2.5; v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(.12 + Math.random() * .3, t + .004); v.gain.exponentialRampToValueAtTime(.0001, t + .03 + Math.random() * .07); u.connect(h).connect(v).connect(c.destination); u.start(t, Math.random()); u.stop(t + .14); ovoz.t = setTimeout(chirs, 60 + Math.random() * Math.random() * 900); })();
  }

  /* kartoshka: cho'g'ga ko'miladi, hidiga qarab o'z vaqtida olinadi */
  function kartQadam() { if (!KART) return; var t = (performance.now() - KART.b) / 1000, m = t < KART.p * .45 ? 'Cho\'g\' ostida qiziyapti…' : t < KART.p * .8 ? 'Po\'sti qovjirayapti…' : t < KART.p ? 'Hidi chiqa boshladi…' : t < KART.p + 4 ? 'Zo\'r hid keldi!' : 'Tutun chiqyapti!', e = $('gx-kh'); if (e) e.textContent = m; if (t > KART.p + 14) return kartOl(); KART.t = setTimeout(kartQadam, 200); }
  function kartOl() { var t = (performance.now() - KART.b) / 1000, h = t < KART.p * .92 ? 'x' : t < KART.p + 4.5 ? 'p' : 'k'; clearTimeout(KART.t); KART = null; Um.xabar(h === 'x' ? 'Hali xom ekan. Hidi kelganda oling.' : h === 'p' ? 'Ajoyib pishdi! Ichi momiq bo\'libdi.' : 'Kuyib qoldi. Sal ertaroq oling.', 5000); yoz('kz~', h + '~' + vaqt()).catch(D.xato); D.yonChiz(); }
  var KH = { x: 'xomroq oldi', p: 'ajoyib pishirdi', k: 'kuydirib qo\'ydi' };

  D.tur.gul = {
    html: function (j, m) {
      var k = kuch(), h = m ? '' : '<button type="button" class="tg a" data-gx="otir" style="width:100%;margin-bottom:14px">Gulxon atrofiga o\'tirish</button>';
      h += '<div class="gxs"><small>' + (SV.u ? esc(ism(SV.u)) + ' so\'radi' + (SV.u === D.men ? 'ngiz' : '') : 'Davra savoli') + '</small><b>' + SAVOL[SV.n % SAVOL.length] + '</b><button type="button" class="tg k" data-gx="savol">Boshqa savol</button></div>';
      h += '<form id="gx-f"><div class="mjf"><input class="mx" id="gx-g" maxlength="300" autocomplete="off" placeholder="Davraga gapiring…" aria-label="Davraga gapirish" required><button class="tg a">Yuborish</button></div></form><button type="button" class="tg" data-gx="suhbat" style="width:100%;margin-bottom:16px">Suhbat va ovozli gaplashish</button>';
      h += '<div class="gxt"><button type="button" data-gx="otin">O\'tin tashlash<small>' + (k ? (k > 7 ? 'Olov gurkirayapti' : 'Olov yaxshi yonyapti') : 'Olov pasaygan') + '</small></button><button type="button" data-gx="kart">' + (KART ? 'Kartoshkani olish<small id="gx-kh">Cho\'g\' ostida qiziyapti…</small>' : 'Kartoshka ko\'mish<small>Hidiga qarab oling</small>') + '</button><button type="button" data-gx="ovoz" class="' + (ovoz ? 'on' : '') + '">Olov ovozi<small>' + (ovoz ? 'Yoqilgan' : 'O\'chirilgan') + '</small></button></div>';
      h += '<form id="gx-q"><label class="yz" for="gx-y">Eski yil tashvishini yoqib yuborish</label><textarea class="mx" id="gx-y" rows="2" maxlength="200" required placeholder="2026-yilda qolib ketsin…"></textarea><button class="tg" style="width:100%;margin:8px 0 4px">Olovga tashlash</button></form><p>Yozganingiz hech qayerga saqlanmaydi, uni hech kim ko\'rmaydi.</p>';
      var kl = Object.keys(KZ).filter(function (u) { return B.vaqt() - KZ[u].t < 36e5; }); if (kl.length) h += '<span class="yz">Kartoshka pazandalari</span>' + kl.map(function (u) { return '<div class="qt"><div><b>' + esc(ism(u)) + '</b><small>' + (u === D.men ? { x: 'xomroq oldingiz', p: 'ajoyib pishirdingiz', k: 'kuydirib qo\'ydingiz' } : KH)[KZ[u].h] + '</small></div></div>'; }).join('');
      return h;
    },
    ulan: function (T) {
      $('gx-f').onsubmit = function (e) { e.preventDefault(); D.gapir($('gx-g')); };
      $('gx-q').onsubmit = function (e) { e.preventDefault(); var i = $('gx-y'); if (!i.value.trim()) return; var r = i.getBoundingClientRect(), q = document.createElement('div'), g = $('gxo').getBoundingClientRect(); q.className = 'gxq'; q.textContent = i.value; q.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;--x:' + Math.round(g.left + g.width / 2 - r.left - r.width / 2) + 'px;--y:' + Math.round(g.top + g.height / 2 - r.top - 30) + 'px'; document.body.appendChild(q); i.value = ''; setTimeout(function () { q.remove(); uchqun(); Um.xabar('Yonib ketdi. Yangi yilga yengil kiring!', 4500); }, 1500); };
    },
    bos: function (d) {
      if (!d.gx) return false; var p;
      if (d.gx === 'otir') { if (!D.otir('gx')) Um.xabar('Gulxon atrofida bo\'sh joy qolmadi.'); return true; } if (d.gx === 'suhbat') { D.yonOch('suhbat'); D.dok(); return true; } if (d.gx === 'ovoz') { ovozQil(); D.yonChiz(); return true; }
      if (d.gx === 'kart') { if (KART) kartOl(); else { KART = { b: performance.now(), p: 9 + Math.random() * 9 }; D.yonChiz(); kartQadam(); } return true; }
      if (band) return true; if (d.gx === 'savol') p = yoz('gs~', String((SV.n + 1) % 99999)); if (d.gx === 'otin') { if (B.vaqt() - (OT[D.men] || 0) < 5000) { Um.xabar('Shoshmang, o\'tin endi alangalanyapti'); return true; } p = yoz('ot~', vaqt()); } if (p) { band = true; p.catch(D.xato).then(function () { band = false; }); } return true;
    }
  };
  D.boshla.push(function () { B.och(D.P + '/yurak', function (v) { YU = v || {}; oqi(); }); });
  D.tugat.push(function () { if (ovoz) ovozQil(); });
})();
