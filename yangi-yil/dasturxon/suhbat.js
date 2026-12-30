/* Kamera, ovoz va ekran ulashish (brauzerdan brauzerga, serversiz) hamda yozma suhbat. */
(function () {
  var B = Bayram, esc = B.esc, $ = function (i) { return document.getElementById(i); }, D = window.DX, CHEK = D.chek || 8;
  var ich = false, s = '', efir = {}, ulash = {}, mik = null, kam = null, ekr = null, ekrA = null, biz = false, gap = {}, korildi = 0, birinchi = true;
  var ICE = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun.cloudflare.com:3478'] }];
  B.band = function () { return ich; };
  function P() { return D.P; }
  function ism(u) { return (D.mehmon[u] || {}).ism || 'Mehmon'; }

  /* ---------- xabar almashish ---------- */
  function yubor(u, o) { o.s = s; o.q = (efir[u] || {}).s; if (!o.q) return; B.qoy('aloqa/' + D.X + '/' + u + '/' + B.navbatKalit(), { f: D.men, d: JSON.stringify(o) }).catch(function (e) { console.warn('aloqa', e.code); }); }
  function yoz() { if (ich) B.qoy(P() + '/efir/' + D.men, { s: s, m: !!(mik && mik.enabled), k: !!kam, e: ekr ? '1' : '', t: B.ST }).catch(function () { }); }
  /* Har ulanishda to'rtta doimiy yo'l bor: ovoz, kamera, ekran, ekran ovozi. Tugmalar faqat yo'l ichidagi oqimni almashtiradi, qayta kelishuv kerak bo'lmaydi. */
  function yollar(c) { return c.pc.getTransceivers(); }
  function berish(c) { var t = yollar(c), q = D.eshitsin && !D.eshitsin(c.u) ? [null, null, null, null] : [mik, kam, ekr, ekrA]; t.slice(0, 4).forEach(function (x, i) { if (x.sender.track !== q[i]) x.sender.replaceTrack(q[i]).catch(function () { }); }); [1, 2].forEach(function (i) { if (!t[i]) return; try { var p = t[i].sender.getParameters(); if (!p.encodings || !p.encodings.length) return; p.encodings[0].maxBitrate = i === 1 ? 220000 : 1500000; t[i].sender.setParameters(p).catch(function () { }); } catch (e) { } }); }
  function hammaga() { Object.keys(ulash).forEach(function (u) { berish(ulash[u]); }); yoz(); chiz(); }
  function yangi(u) {
    var c = { pc: new RTCPeerConnection({ iceServers: ICE, bundlePolicy: 'max-bundle' }), s: efir[u].s, kut: [], ice: [], bosh: D.men < u, urin: 0, u: u }; ulash[u] = c;
    c.pc.onicecandidate = function (e) { if (!e.candidate) return; c.ice.push(e.candidate.toJSON()); clearTimeout(c.it); c.it = setTimeout(function () { yubor(u, { i: c.ice.splice(0) }); }, 200); };
    c.pc.ontrack = function () { bogla(u); };
    c.pc.onconnectionstatechange = function () { if (ulash[u] !== c) return; var h = c.pc.connectionState; if (h === 'connected') c.urin = 0; if (h === 'failed' && c.bosh && c.urin++ < 3) taklif(u, true); chiz(); };
    if (c.bosh) { ['audio', 'video', 'video', 'audio'].forEach(function (k) { c.pc.addTransceiver(k, { direction: 'sendrecv' }); }); berish(c); taklif(u); }
    return c;
  }
  async function taklif(u, qayta) { var c = ulash[u]; try { await c.pc.setLocalDescription(await c.pc.createOffer({ iceRestart: !!qayta })); yubor(u, { d: c.pc.localDescription.sdp, x: 'offer' }); } catch (e) { console.warn(e); } }
  async function qabul(u, o) {
    if (!ich || o.q !== s || !efir[u] || efir[u].s !== o.s) return; var c = ulash[u]; if (!c || c.s !== o.s) { if (c) uz(u); c = yangi(u); }
    if (o.x === 'offer') { await c.pc.setRemoteDescription({ type: 'offer', sdp: o.d }); yollar(c).forEach(function (t) { t.direction = 'sendrecv'; }); berish(c); await c.pc.setLocalDescription(await c.pc.createAnswer()); yubor(u, { d: c.pc.localDescription.sdp, x: 'answer' }); bogla(u); }
    else if (o.x === 'answer' && c.pc.signalingState === 'have-local-offer') { await c.pc.setRemoteDescription({ type: 'answer', sdp: o.d }); berish(c); bogla(u); }
    if (o.i) c.kut = c.kut.concat(o.i); if (c.pc.remoteDescription) { var k = c.kut.splice(0); for (var i = 0; i < k.length; i++) try { await c.pc.addIceCandidate(k[i]); } catch (e) { } }
  }
  function uz(u) { var c = ulash[u]; if (!c) return; delete ulash[u]; c.pc.close(); ['a-', 'e-'].forEach(function (p) { var e = $(p + u); if (e) e.remove(); }); }
  function bogla(u) { var c = ulash[u]; if (!c) return; var t = yollar(c); [[0, 'a-'], [3, 'e-']].forEach(function (z) { if (!t[z[0]]) return; var e = $(z[1] + u), r = t[z[0]].receiver.track; if (!e) { e = document.createElement('audio'); e.id = z[1] + u; e.autoplay = true; $('ovozlar').appendChild(e); } if (!e.srcObject || e.srcObject.getTracks()[0] !== r) { e.srcObject = new MediaStream([r]); var p = e.play(); if (p) p.catch(function () { }); } }); chiz(); }

  /* ---------- kirish va chiqish ---------- */
  async function kir(kamera) {
    if (ich || biz) return; if (!window.RTCPeerConnection || !navigator.mediaDevices) return Um.xabar('Bu brauzer suhbatni qo\'llamaydi. Chrome yoki Safari\'ning yangi nusxasida oching.', 6000);
    if (Object.keys(efir).length >= CHEK) return Um.xabar('Suhbatda ' + CHEK + ' kishi bor, joy to\'lgan. Ko\'pchilik bo\'lsangiz, egasi Meet yoki Telegram havolasini qo\'ysin.', 7000);
    biz = true; try { var m = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); mik = m.getAudioTracks()[0]; } catch (e) { Um.xabar('Mikrofonsiz kirdingiz: siz eshitasiz, sizni eshitishmaydi. Ruxsatni manzil satridagi belgidan yoqasiz.', 7000); }
    if (kamera) await kamYoq(); s = B.kalit(8); ich = true; biz = false; B.uzilsa(P() + '/efir/' + D.men, null); yoz(); moslash(); chiz(); panel();
  }
  function chiq() { if (!ich) return; ich = false; Object.keys(ulash).forEach(uz); [mik, kam, ekr, ekrA].forEach(function (t) { if (t) t.stop(); }); mik = kam = ekr = ekrA = null; B.qoy(P() + '/efir/' + D.men, null).catch(function () { }); B.qoy('aloqa/' + D.X + '/' + D.men, null).catch(function () { }); chiz(); panel(); }
  async function kamYoq() { try { var m = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 320 }, height: { ideal: 240 }, frameRate: { ideal: 18, max: 24 }, facingMode: 'user' } }); kam = m.getVideoTracks()[0]; kam.onended = function () { kam = null; hammaga(); }; } catch (e) { Um.xabar('Kamera ochilmadi. Ruxsat berilganini va boshqa dastur band qilmaganini tekshiring.', 6000); } }
  async function ekran() {
    if (ekr) { [ekr, ekrA].forEach(function (t) { if (t) t.stop(); }); ekr = ekrA = null; return hammaga(); } if (!navigator.mediaDevices.getDisplayMedia) return Um.xabar('Ekranni faqat kompyuterdan ko\'rsatish mumkin.');
    if (!ich) await kir(false); if (!ich) return; if (Object.keys(efir).some(function (u) { return u !== D.men && efir[u].e; })) return Um.xabar('Hozir boshqa kishi ekranini ko\'rsatyapti.');
    try { var m = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: { ideal: 20, max: 30 }, width: { max: 1280 } }, audio: true }); ekr = m.getVideoTracks()[0]; ekrA = m.getAudioTracks()[0] || null; ekr.onended = function () { ekr = ekrA = null; hammaga(); }; hammaga(); } catch (e) { }
  }
  D.ekran = ekran;
  function moslash() { if (!ich) return; Object.keys(ulash).forEach(function (u) { if (!efir[u] || efir[u].s !== ulash[u].s) uz(u); }); Object.keys(efir).forEach(function (u) { if (u !== D.men && !ulash[u] && D.men < u) yangi(u); }); }

  /* ---------- ko'rinish ---------- */
  function vid(k, tr, t) { var v = t.querySelector('video'); if (!tr) { if (v) v.remove(); return; } if (!v) { v = document.createElement('video'); v.autoplay = v.muted = v.playsInline = true; t.insertBefore(v, t.firstChild); } if (!v.srcObject || v.srcObject.getTracks()[0] !== tr) { v.srcObject = new MediaStream([tr]); v.play().catch(function () { }); } }
  function plita(id, u, tr, katta) { var e = $(id); if (!e) { e = document.createElement('div'); e.id = id; e.innerHTML = '<div class="belgi"></div><b></b>'; $('efir-r').appendChild(e); if (katta) e.onclick = function () { var v = e.querySelector('video'); if (v && v.requestFullscreen) v.requestFullscreen().catch(function () { }); else e.classList.toggle('yirik'); }; } var c = ulash[u], h = u === D.men || !c ? '' : c.pc.connectionState; e.className = 'pl' + (katta ? ' ek' : '') + (u === D.men && !katta ? ' oz' : ''); var g = D.mehmon[u] || {}, k = g.ism + g.belgi + (g.rasm || '').length; if (e.dataset.k !== k) { e.dataset.k = k; var bl = e.querySelector('.belgi'); bl.style.background = /^#[0-9a-f]{6}$/.test(g.rang) ? g.rang : '#d4213f'; bl.innerHTML = Um.belgi(g); } e.querySelector('b').textContent = katta ? ism(u) + ' ekrani' : (u === D.men ? 'Siz' : ism(u)) + (h === 'failed' ? ': tarmoq ulamadi' : u !== D.men && h !== 'connected' ? ': ulanmoqda' : ''); e.classList.toggle('jim', !(efir[u] || {}).m && !katta); vid(id, tr, e); e.dataset.bor = 1; }
  D.qongiroq = { kir: kir, chiq: chiq, tugma: tugma, yangila: hammaga, get ich() { return ich; }, get efir() { return efir; }, get mik() { return !!(mik && mik.enabled); }, get kam() { return kam; }, ulandi: function (u) { return ulash[u] && ulash[u].pc.connectionState; }, tasvir: function (u) { if (u === D.men) return kam; var t = ulash[u] && yollar(ulash[u])[1]; return efir[u] && efir[u].k && t ? t.receiver.track : null; }, vid: vid };
  function chiz() {
    if (D.chizQ) return D.chizQ();
    var q = $('efir'), l = Object.keys(efir); q.hidden = !ich; if (!ich) { $('efir-r').innerHTML = ''; return; }
    [].forEach.call($('efir-r').children, function (e) { e.dataset.bor = ''; });
    l.forEach(function (u) { if (u !== D.men && efir[u].e && ulash[u]) { var t = yollar(ulash[u])[2]; plita('ek-' + u, u, t && t.receiver.track, true); } }); plita('pl-' + D.men, D.men, kam);
    l.forEach(function (u) { if (u === D.men) return; var t = ulash[u] && yollar(ulash[u])[1]; plita('pl-' + u, u, efir[u].k && t ? t.receiver.track : null); });
    [].slice.call($('efir-r').children).forEach(function (e) { if (!e.dataset.bor) e.remove(); });
    $('efir-b').innerHTML = [['mik', mik && mik.enabled ? 'mk' : 'mx', mik && mik.enabled ? 'Ovozni o\'chirish' : 'Ovozni yoqish', !(mik && mik.enabled)], ['kam', kam ? 'km' : 'kx', kam ? 'Kamerani o\'chirish' : 'Kamerani yoqish', !kam], navigator.mediaDevices.getDisplayMedia ? ['ekr', 'ek', ekr ? 'Ekranni to\'xtatish' : 'Ekranni ko\'rsatish', false, ekr] : 0, ['chiq', 'cq', 'Suhbatdan chiqish', false, 0, 1]].filter(Boolean).map(function (b) { return '<button type="button" data-s="' + b[0] + '" title="' + b[2] + '" aria-label="' + b[2] + '" class="' + (b[3] ? 'och ' : '') + (b[4] ? 'fa ' : '') + (b[5] ? 'qz' : '') + '">' + D.ik(b[1]) + '</button>'; }).join('');
  }
  async function tugma(n) { if (n === 'chiq') return chiq(); if (n === 'ekr') return ekran(); if (n === 'mik') { if (mik) mik.enabled = !mik.enabled; else try { mik = (await navigator.mediaDevices.getUserMedia({ audio: true })).getAudioTracks()[0]; } catch (e) { Um.xabar('Mikrofonga ruxsat berilmadi.'); } } if (n === 'kam') { if (kam) { kam.stop(); kam = null; } else await kamYoq(); } hammaga(); }
  /* kim gapirayotgani: dasturxondagi suratining atrofi yonadi */
  setInterval(function () { if (!ich) return; Object.keys(ulash).forEach(function (u) { var t = yollar(ulash[u])[0], a = 0; try { a = (t.receiver.getSynchronizationSources()[0] || {}).audioLevel || 0; } catch (e) { } [$('o-' + u), $('pl-' + u)].forEach(function (e) { if (e) e.classList.toggle('gapir', a > .02); }); }); }, 250);

  /* ---------- yozma suhbat ---------- */
  function panel() { if (D.ochiq() === 'suhbat') D.yonChiz(); D.dok(); }
  function gapL() { return Object.keys(gap).sort(function (a, b) { return gap[a].t - gap[b].t; }); }
  function gapChiz() {
    chatChiz(); gapQoy($('gaplar'));
  }
  function gapQoy(e) {
    if (!e) return; var past = e.scrollHeight - e.scrollTop - e.clientHeight < 60 || !e.dataset.b, old = '', cl = D.cheklov; e.dataset.b = 1;
    e.innerHTML = gapL().filter(function (k) { return !((cl[gap[k].u] || {}).b) || gap[k].u === D.men || D.egasi; }).map(function (k) { var g = gap[k], m = g.u === D.men, y = g.u !== old; old = g.u; var d = new Date(g.t); return '<div class="gp' + (m ? ' m' : '') + '">' + (y && !m ? '<b style="color:' + (/^#[0-9a-f]{6}$/.test((D.mehmon[g.u] || {}).rang) ? 'color-mix(in srgb,' + D.mehmon[g.u].rang + ' 45%,#fff)' : '#fff') + '">' + esc(ism(g.u)) + '</b>' : '') + '<span>' + esc(g.m) + '</span><small>' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + (m || D.egasi ? ' <button type="button" data-gx="' + k + '">O\'chirish</button>' : '') + '</small></div>'; }).join('') || '<p style="text-align:center;margin:26px 0">Hali hech kim yozmadi. Birinchi bo\'lib salom bering.</p>'; if (past) e.scrollTop = 1e6;
  }
  D.oyna.suhbat = function (T) {
    var n = Object.keys(efir).length, v = $('gm') ? $('gm').value : '', f = document.activeElement && document.activeElement.id === 'gm'; korildi = Date.now(); D.sanoq.suhbat = 0; if (chYangi) { chYangi = 0; chatChiz(); }
    T.innerHTML = '<div class="sq1">' + (ich ? '<p>Siz suhbatdasiz. Kamera va ovoz tugmalari ekranning chap tomonida.</p><button class="tg k" data-c="chiq">Suhbatdan chiqish</button>' : '<p>' + (n ? n + ' kishi gaplashyapti: ' + Object.keys(efir).map(function (u) { return esc(ism(u)); }).join(', ') + '.' : 'Dasturxon ustida jonli gaplashing, ' + CHEK + ' kishigacha.') + '</p><div><button class="tg a" data-c="ovoz">Ovoz bilan kirish</button><button class="tg k" data-c="kam">Kamera bilan</button></div><p class="kch">Ovoz va tasvir to\'g\'ridan-to\'g\'ri qurilmalar orasida ketadi, hech qayerda saqlanmaydi. Buning uchun suhbatdoshlar qurilmasi bir-birining internet manzilini biladi: faqat tanishlaringiz bilan gaplashing.</p>') + '</div><div id="gaplar"></div><form id="gf"><input class="mx" id="gm" maxlength="300" placeholder="Xabar yozing" autocomplete="off"><button class="tg a">Yuborish</button></form>';
    T.classList.add('gpt'); $('gm').value = v; if (f) $('gm').focus(); gapChiz(); T.querySelector('.sq1').onclick = function (e) { var b = e.target.closest('[data-c]'); if (!b) return; if (b.dataset.c === 'chiq') chiq(); else { b.disabled = true; kir(b.dataset.c === 'kam').then(function () { b.disabled = false; if (innerWidth < 760 && ich) D.yonYop(); }); } };
    $('gaplar').onclick = function (e) { var b = e.target.closest('[data-gx]'); if (b) B.qoy(P() + '/gap/' + b.dataset.gx, null).catch(D.xato); };
    $('gf').onsubmit = function (e) { e.preventDefault(); yoz2($('gm')); };
  };
  function yoz2(i) { var m = B.toza(i.value, 300); if (!m) return; i.value = ''; B.qoy(P() + '/gap/' + B.navbatKalit(), { u: D.men, m: m, t: B.ST }).catch(function (e) { if (!i.value) i.value = m; D.xato(e); }); }
  /* ekranda doim turadigan chat: kompyuterda oyna, yig'ilganda va telefonda oxirgi xabar qatori */
  var chYig = Um.x('chyig') === null ? innerWidth < 1100 : Um.x('chyig') === '1', chYangi = 0;
  function tor() { return innerWidth < 760; }
  function chOchiq() { return !tor() && !chYig && $('ch') && getComputedStyle($('ch')).display !== 'none'; }
  function chatChiz() {
    if (!D.men || D.gapsiz) return; var e = $('ch');
    if (!e) {
      e = document.createElement('section'); e.id = 'ch'; e.setAttribute('aria-label', 'Chat'); e.innerHTML = '<div class="ch-n"><b>Chat</b><button type="button" id="ch-k" aria-label="Chatni yig\'ish">−</button></div><div id="ch-g"></div><form><input class="mx" id="ch-i" maxlength="300" placeholder="Xabar yozing" autocomplete="off" aria-label="Xabar"><button class="tg a" aria-label="Yuborish"><svg class="svg"><path d="M4 12l16-7-6 15-3-6z"/></svg></button></form><button type="button" id="ch-q"></button>'; document.body.appendChild(e);
      e.querySelector('form').onsubmit = function (x) { x.preventDefault(); yoz2($('ch-i')); }; $('ch-k').onclick = function () { chYig = true; Um.x('chyig', '1'); chatChiz(); };
      $('ch-q').onclick = function () { chYangi = 0; if (tor()) return D.yonOch('suhbat'); chYig = false; Um.x('chyig', '0'); D.sanoq.suhbat = 0; D.dok(); chatChiz(); $('ch-g').scrollTop = 1e6; $('ch-i').focus(); };
      $('ch-g').onclick = function (x) { var b = x.target.closest('[data-gx]'); if (b) B.qoy(P() + '/gap/' + b.dataset.gx, null).catch(D.xato); }; addEventListener('resize', chatChiz);
      var n = e.querySelector('.ch-n'), a = null; n.onpointerdown = function (x) { if (x.target.closest('button')) return; var r = e.getBoundingClientRect(); a = [x.clientX - r.left, x.clientY - r.top]; n.setPointerCapture(x.pointerId); }; n.onpointermove = function (x) { if (!a) return; e.style.left = Math.max(6, Math.min(innerWidth - e.offsetWidth - 6, x.clientX - a[0])) + 'px'; e.style.top = Math.max(6, Math.min(innerHeight - e.offsetHeight - 6, x.clientY - a[1])) + 'px'; e.style.right = e.style.bottom = 'auto'; }; n.onpointerup = n.onpointercancel = function () { a = null; };
    }
    var y = tor() || chYig; if (y) e.style.cssText = ''; e.classList.toggle('yig', y); if (!y) return gapQoy($('ch-g'));
    var l = gapL().filter(function (k) { return !(D.cheklov[gap[k].u] || {}).b; }), g = gap[l[l.length - 1]]; $('ch-q').innerHTML = '<svg class="svg"><path d="M4 5h16v11H10l-5 4v-4H4z"/></svg><span>' + (g ? '<b>' + esc(ism(g.u)) + '</b> ' + esc(g.m) : 'Chatga yozing') + '</span>' + (chYangi ? '<em>' + chYangi + '</em>' : '');
  }


  D.boshla.push(function () {
    var q = document.createElement('div'); q.id = 'efir'; q.hidden = true; q.innerHTML = '<div id="efir-r"></div><div id="efir-b"></div><div id="ovozlar" hidden></div>'; document.body.appendChild(q); $('efir-b').onclick = function (e) { var b = e.target.closest('[data-s]'); if (b) tugma(b.dataset.s); };
    B.och(P() + '/efir', function (v) { var old = Object.keys(efir).length; efir = v || {}; if (ich && !efir[D.men]) yoz(); if (ich && Object.keys(efir).sort(function (a, b) { return efir[a].t - efir[b].t; }).indexOf(D.men) >= CHEK) { chiq(); Um.xabar('Suhbatda joy to\'lib qoldi.'); } moslash(); chiz(); D.sanoq.efir = Object.keys(efir).length; if (old !== D.sanoq.efir) { if (!ich && old === 0 && !D.chizQ) Um.xabar(ism(Object.keys(efir)[0]) + ' suhbat boshladi: pastdagi "Suhbat" ni oching'); panel(); } });
    B.bola('aloqa/' + D.X + '/' + D.men, function (t, k, v) { if (t !== 'q') return; B.qoy('aloqa/' + D.X + '/' + D.men + '/' + k, null).catch(function () { }); try { var o = JSON.parse(v.d), u = v.f; navbat = navbat.then(function () { return qabul(u, o); }).catch(function (e) { console.warn('qabul', e); }); } catch (e) { } });
    if (!D.gapsiz) B.oxirgi(P() + '/gap', 80, function (v) { var eski = gap; gap = v || {}; if (!birinchi) Object.keys(gap).forEach(function (k) { if (!eski[k] && gap[k].u !== D.men && D.ochiq() !== 'suhbat' && !(D.cheklov[gap[k].u] || {}).b && !chOchiq()) { chYangi++; D.sanoq.suhbat = (+D.sanoq.suhbat || 0) + 1; } }); birinchi = false; gapChiz(); D.dok(); });
    B.aloqa(function (b) { if (b && ich) { B.uzilsa(P() + '/efir/' + D.men, null); yoz(); } });
  });
  var navbat = Promise.resolve(); D.tugat.push(chiq); addEventListener('pagehide', chiq);
})();
