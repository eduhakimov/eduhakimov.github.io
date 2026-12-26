/* Ovoz berish: yozuvlar faqat shu qurilmada (IndexedDB) turadi, oxirida bitta ZIP fayl bo'lib chiqadi. */
(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); };
  var M = window.OVOZ_MATN, K = M.kartalar, KAL = '_odam';   // ism localStorage ga YOZILMAYDI: sso.js uni hisob bilan bulutga ko'chiradi
  var bor = {}, odam = null, n = 0, db, ctx, oqim, manba, tugun, bolak = [], uzun = 0, yoz = false, band = false, tayyor = null, audio = new Audio(), uyqu;

  // ---- hisoblar (ustoz/studiya.py va ustoz/shablon.py bilan bir xil mantiq; telefon uchun chegarasi yumshoqroq)
  function hijo(m) { return (m.toLowerCase().match(/o'|[aeiou]/g) || []).length; }
  function olcha(t, hz) {
    var q = Math.floor(hz / 50), e = [], kes = 0, i, j, s;
    for (i = 0; i + q <= t.length; i += q) { s = 0; for (j = i; j < i + q; j++) { s += t[j] * t[j]; if (Math.abs(t[j]) > .985) kes++; } e.push(Math.sqrt(s / q) + 1e-6); }
    e.sort(function (a, b) { return a - b; });
    var db20 = function (p) { return 20 * Math.log10(e[Math.min(e.length - 1, Math.floor(e.length * p))] || 1e-6); };
    return { uzun: +(t.length / hz).toFixed(2), nutq: Math.round(db20(.85)), shovqin: Math.round(db20(.05)), kesik: kes };
  }
  function xulosa(k, o) {
    if (o.uzun < .5) return "Juda qisqa. Yana bir marta yozing.";
    if (o.nutq < -52) return "Ovoz eshitilmadi. Mikrofonni qo'lingiz bilan yopib qo'ymadingizmi?";
    if (o.kesik > 20) return "Juda baland chiqdi. Telefonni biroz uzoqroq tuting.";
    if (o.nutq < -42) return "Ovoz past. Telefonni og'zingizga yaqinroq tuting.";
    if (o.nutq - o.shovqin < 18) return "Orqada shovqin bor. Tinchroq joyda qayta yozing.";
    if (k.tur === 'erk') return o.uzun >= 25 ? null : "Biroz qisqa. Bir daqiqacha gapirib bering.";
    var t = hijo(k.matn) / Math.max(.3, o.uzun - .6);
    return t > 9.5 ? "Juda tez yoki oxirigacha aytilmadi. Yana bir marta ayting." : t < 2.2 ? "Biroz cho'zilib ketdi. Ko'z yugurtirib, qayta ayting." : null;
  }
  function wav(t, hz) {
    var b = new ArrayBuffer(44 + t.length * 2), v = new DataView(b), y = function (o, s) { for (var i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    y(0, 'RIFF'); v.setUint32(4, 36 + t.length * 2, true); y(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, hz, true); v.setUint32(28, hz * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); y(36, 'data'); v.setUint32(40, t.length * 2, true);
    for (var i = 0; i < t.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, t[i])) * 32767, true);
    return b;
  }
  var J = new Uint32Array(256); for (var a = 0; a < 256; a++) { var c = a; for (var d = 0; d < 8; d++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; J[a] = c >>> 0; }
  function crc(b) { var u = new Uint8Array(b), c = 0xFFFFFFFF; for (var i = 0; i < u.length; i++) c = J[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(f) {                                            // siqilmagan ZIP: [{nom, tana(ArrayBuffer), crc}]
    var q = [], m = [], o = 0, ms = 0;
    f.forEach(function (x) {
      var nom = new TextEncoder().encode(x.nom), uz = x.tana.byteLength;
      var bosh = function (mrk) {
        var h = new DataView(new ArrayBuffer(mrk ? 46 : 30)), p = mrk ? 2 : 0;
        h.setUint32(0, mrk ? 0x02014b50 : 0x04034b50, true); if (mrk) h.setUint16(4, 20, true);
        h.setUint16(4 + p, 20, true); h.setUint16(6 + p, 0x800, true); h.setUint16(12 + p, 0x21, true);
        h.setUint32(14 + p, x.crc, true); h.setUint32(18 + p, uz, true); h.setUint32(22 + p, uz, true); h.setUint16(26 + p, nom.length, true);
        if (mrk) h.setUint32(42, o, true);
        return h.buffer;
      };
      q.push(bosh(false), nom, x.tana); m.push(bosh(true), nom); ms += 46 + nom.length; o += 30 + nom.length + uz;
    });
    var e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, f.length, true); e.setUint16(10, f.length, true); e.setUint32(12, ms, true); e.setUint32(16, o, true);
    return new Blob(q.concat(m, [e.buffer]), { type: 'application/zip' });
  }

  // ---- saqlash
  function och() {
    return new Promise(function (h, x) { var r = indexedDB.open('ovoz-berish', 1); r.onupgradeneeded = function () { r.result.createObjectStore('y', { keyPath: 'id' }); }; r.onsuccess = function () { h(r.result); }; r.onerror = function () { x(r.error); }; });
  }
  // Xotira ochilmasa (maxfiy oyna, ba'zi ilova ichidagi brauzerlar) yozuvlar sahifa yopilguncha shu yerda turadi
  var X = {}, vaqtincha = {
    put: function (o) { X[o.id] = o; return {}; }, get: function (i) { return { result: X[i] }; },
    getAll: function () { return { result: Object.keys(X).map(function (i) { return X[i]; }) }; }, clear: function () { X = {}; return {}; }
  };
  function baza(tur, ish) {
    if (!db) return Promise.resolve().then(function () { return ish(vaqtincha).result; });
    return new Promise(function (h, x) { var t = db.transaction('y', tur), r = ish(t.objectStore('y')); t.oncomplete = function () { h(r && r.result); }; t.onerror = t.onabort = function () { x(t.error); }; });
  }

  // ---- ko'rinish
  function sahifa(i) { ['kirish', 'yozish', 'yuborish'].forEach(function (s) { $(s).hidden = s !== i; }); scrollTo(0, 0); }
  function xabar(m, t) { $('xabar').textContent = m || ''; $('xabar').className = 'ob-xabar ' + (t || ''); }
  function rozimi() {                                          // shovqin yoki past ovoz yo'lni to'smaydi, faqat chala o'qilgan rozilik to'sadi
    var y = bor['roz-01']; return !!y && (y.yaxshi || hijo(y.matn) / Math.max(.3, y.uzun - .6) <= 9.5);
  }
  function chiz() {
    var k = K[n], b = M.bolimlar.filter(function (x) { return x[0] === k.tur; })[0], s = Object.keys(bor).length;
    $('bol').textContent = b[1]; $('son').textContent = s + ' / ' + K.length; $('chiz').style.width = 100 * s / K.length + '%';
    $('usul').textContent = b[2]; $('kay').textContent = k.kayfiyat; $('kay').hidden = !k.kayfiyat; $('matn').textContent = k.matn;
    $('esl').innerHTML = ''; k.eslatma.forEach(function (e) { var l = document.createElement('li'); l.textContent = e; $('esl').appendChild(l); });
    var N = window.OVOZ_NAMUNA, m = N[k.id] || N[k.kayfiyat] || N[k.tur];
    $('nam').hidden = !m; if (m) { $('tas').textContent = m[0]; $('juft').hidden = !m[1]; $('ha').textContent = m[1] || ''; $('yoq').textContent = m[2] || ''; }
    var y = bor[k.id]; $('tingla').hidden = !y; $('old').disabled = n === 0; $('key').disabled = n === K.length - 1 || !rozimi(); $('tugat').disabled = !rozimi();
    $('yoz').querySelector('span').textContent = y ? 'Qayta' : 'Yozish';
    y ? xabar(y.yaxshi ? 'Yozilgan.' : y.xulosa, y.yaxshi ? 'yaxshi' : 'yomon') : xabar(n ? '' : "Shu matnni o'qing, oxirida ism, familiya va bugungi sanani ayting.");
  }
  function ot(i) { if (yoz || band) return; audio.pause(); if (scrollY > 90) scrollTo(0, 0); n = Math.max(0, Math.min(K.length - 1, i)); chiz(); }
  function yakun() {
    var s = Object.keys(bor).length, q = K.length - s; tayyor = null; $('fayl').textContent = 'Faylni tayyorlash';
    $('yh').textContent = q ? s + ' ta yozuv tayyor' : 'Hammasi yozildi, rahmat!';
    $('yp').textContent = q ? "Yana " + q + " ta matn qoldi. Qaytib tugatsangiz yaxshi, lekin shu holatda ham yuborsa bo'ladi." : "Endi yozuvlarni bitta fayl qilib yuborasiz.";
    sahifa('yuborish');
  }

  // ---- yozish
  function mikrofon() {
    if (oqim && ctx && oqim.getAudioTracks()[0].readyState === 'live') return ctx.resume();
    if (!navigator.mediaDevices || !window.AudioWorkletNode) return Promise.reject({ name: 'eski' });
    return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false, channelCount: 1 } }).then(function (s) {
      oqim = s; ctx = new (window.AudioContext || window.webkitAudioContext)();
      return ctx.audioWorklet.addModule('yozgich.js?v=1');
    }).then(function () {
      manba = ctx.createMediaStreamSource(oqim); tugun = new AudioWorkletNode(ctx, 'yozgich'); manba.connect(tugun); tugun.connect(ctx.destination);
      tugun.port.onmessage = function (e) {
        if (!yoz) return; var x = e.data, m = 0; bolak.push(x); uzun += x.length;
        for (var i = 0; i < x.length; i += 8) m = Math.max(m, Math.abs(x[i]));
        if (bolak.length % 10 === 0) { $('yoz').style.setProperty('--d', Math.min(1, m * 2.5).toFixed(2)); xabar('Yozilyapti: ' + Math.floor(uzun / ctx.sampleRate) + ' soniya'); }
        if (uzun > 180 * ctx.sampleRate) toxta();
      };
      return ctx.resume();
    });
  }
  function yop() { if (oqim) oqim.getTracks().forEach(function (t) { t.stop(); }); if (ctx) ctx.close(); oqim = ctx = null; }
  function boshla() {
    if (band) return; band = true; clearTimeout(uyqu); audio.pause(); xabar('Mikrofon ochilyapti');
    mikrofon().then(function () { bolak = []; uzun = 0; yoz = true; $('yoz').classList.add('on'); $('yoz').querySelector('span').textContent = "To'xtatish"; xabar('Gapiring'); })
      .catch(function (e) {
        yop();
        xabar(ICHKI || e.name === 'eski' ? "Bu yerda mikrofon ishlamaydi. Havolani nusxalab, Chrome yoki Safari brauzerida oching: " + location.host + location.pathname : e.name === 'NotAllowedError' ? "Mikrofonga ruxsat berilmadi. Manzil yonidagi belgini bosib, mikrofonni yoqing va qayta bosing." : e.name === 'NotFoundError' ? 'Mikrofon topilmadi.' : "Mikrofon ochilmadi (" + (e.name || 'xato') + "). Boshqa ilovani yopib, qayta bosing.", 'yomon');
      }).then(function () { band = false; });
  }
  function toxta() {
    if (!yoz) return; yoz = false; band = true; $('yoz').classList.remove('on'); $('yoz').style.setProperty('--d', 0);
    var t = new Float32Array(uzun), o = 0, hz = ctx.sampleRate, k = K[n]; bolak.forEach(function (x) { t.set(x, o); o += x.length; }); bolak = [];
    var y = olcha(t, hz), x = xulosa(k, y), w = wav(t, hz);
    y.id = k.id; y.fayl = k.id + '-1.wav'; y.tur = k.tur; y.matn = k.matn; y.kayfiyat = k.kayfiyat; y.vaqt = new Date().toISOString(); y.yaxshi = !x; y.xulosa = x || 'Yaxshi yozildi.'; y.hz = hz;
    if (y.uzun < .5 || y.nutq < -52) { band = false; chiz(); xabar(x, 'yomon'); return; }           // bo'sh yozuv saqlanmaydi
    baza('readwrite', function (s) { return s.put({ id: k.id, meta: y, wav: w, crc: crc(w) }); }).then(function () {
      bor[k.id] = y; band = false; chiz();
      if (y.yaxshi && n < K.length - 1) { xabar('Yaxshi yozildi.', 'yaxshi'); setTimeout(function () { if (!yoz && !band && K[n] === k) ot(n + 1); }, 900); }
      else if (y.yaxshi) yakun();
      else xabar(y.xulosa + (k.id === 'roz-01' && rozimi() ? " Bo'lmasa, › bilan davom eting." : ''), 'yomon');
    }).catch(function () { band = false; chiz(); xabar("Saqlanmadi: telefonda joy yetmagan bo'lishi mumkin. Joy bo'shatib, qayta yozing.", 'yomon'); });
    clearTimeout(uyqu); uyqu = setTimeout(function () { if (!yoz && !band) yop(); }, 120000);
  }

  // ---- fayl
  function yigish() {
    return baza('readonly', function (s) { return s.getAll(); }).then(function (r) {
      r = r.filter(function (x) { return x.meta; });
      var j = new TextEncoder().encode(JSON.stringify({ shakl: 1, odam: odam, qurilma: navigator.userAgent, yozuvlar: r.map(function (x) { return x.meta; }) }, null, 1)).buffer;
      var f = [{ nom: 'royxat.json', tana: j, crc: crc(j) }].concat(r.map(function (x) { return { nom: x.meta.fayl, tana: x.wav, crc: x.crc }; }));
      var nom = 'ovoz-' + (odam.ism.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'yozuv') + '.zip';
      return new File([zip(f)], nom, { type: 'application/zip' });
    });
  }
  function yubor() {
    if (!tayyor) {
      $('fayl').disabled = true; $('fayl').textContent = 'Tayyorlanyapti';
      return yigish().then(function (f) { tayyor = f; $('fayl').textContent = 'Yuborish yoki saqlash (' + (f.size / 1048576).toFixed(1) + ' MB)'; })
        .catch(function () { $('fayl').textContent = 'Chiqmadi, qayta bosing'; }).then(function () { $('fayl').disabled = false; });
    }
    if (navigator.canShare && navigator.canShare({ files: [tayyor] })) { navigator.share({ files: [tayyor] }).catch(function (e) { if (e.name !== 'AbortError') saqla(); }); } else saqla();
  }
  function saqla() {
    var a = document.createElement('a'); a.href = URL.createObjectURL(tayyor); a.download = tayyor.name; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
    $('yp').textContent = '«' + tayyor.name + "» yuklanmalar papkasiga saqlandi. Endi uni Telegramda fayl qilib yuboring.";
  }

  // ---- ulash
  $('rozi').addEventListener('submit', function (e) {
    e.preventDefault(); var yo = +$('yosh').value;
    var x = !$('ism').value.trim() ? ['ism', 'Ism va familiyangizni yozing.'] : !yo ? ['yosh', 'Yoshingizni raqam bilan yozing.'] : yo < 18 ? ['yosh', "Kechirasiz, tadqiqotda faqat 18 yoshdan kattalar qatnashadi."] : yo > 99 ? ['yosh', "Yoshingizni to'g'ri yozing."]
      : !$('jins').value ? ['jins', 'Jinsingizni tanlang.'] : !$('joy').value.trim() ? ['joy', "Qayerda katta bo'lganingizni yozing."] : !$('b1').checked ? ['b1', "Davom etish uchun rozilik belgisini qo'ying."] : null;
    $('fx').textContent = x ? x[1] : ''; if (x) { $(x[0]).focus(); return; }
    odam = { ism: $('ism').value.trim(), yosh: +$('yosh').value, jins: $('jins').value, joy: $('joy').value.trim(), rozilik: new Date().toISOString(), shart: Array.prototype.map.call(document.querySelectorAll('#shart li'), function (l) { return l.textContent; }) };
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
    var b = $('rozi').querySelector('button'); b.disabled = true; b.textContent = 'Ochilyapti';
    TAY.then(function () { return baza('readwrite', function (s) { return s.put({ id: KAL, odam: odam }); }); }).catch(function () { db = null; vaqtincha.put({ id: KAL, odam: odam }); }).then(function () { n = 0; sahifa('yozish'); chiz(); if (!db) xabar("Bu brauzer yozuvni saqlab qolmaydi: tugatib, faylni yubormaguncha sahifani yopmang.", 'yomon'); });
  });
  $('yoz').onclick = function () { yoz ? toxta() : boshla(); };
  $('old').onclick = function () { ot(n - 1); }; $('key').onclick = function () { ot(n + 1); };
  $('tingla').onclick = function () { if (yoz || band) return; baza('readonly', function (s) { return s.get(K[n].id); }).then(function (r) { if (audio.src) URL.revokeObjectURL(audio.src); audio.src = URL.createObjectURL(new Blob([r.wav], { type: 'audio/wav' })); audio.play(); }); };
  $('tugat').onclick = function () { if (!yoz && !band) yakun(); };
  $('qayt').onclick = function () { var i = K.findIndex(function (k) { return !bor[k.id]; }); n = i < 0 ? 0 : i; sahifa('yozish'); chiz(); };
  $('fayl').onclick = yubor;
  $('ochir').onclick = function () { if (confirm("Hamma yozuvlar shu telefondan o'chiriladi. Fayl yetib borganiga ishonchingiz komilmi?")) baza('readwrite', function (s) { return s.clear(); }).then(function () { location.reload(); }); };
  document.addEventListener('visibilitychange', function () { if (document.hidden) { if (yoz) toxta(); yop(); } });
  addEventListener('beforeunload', function (e) { if (yoz) e.preventDefault(); });

  // iPhone va ilova ichidagi brauzerlarda xotira ba'zan umuman javob bermaydi: 5 soniya kutib, vaqtincha xotira bilan ishlaymiz
  var ICHKI = /; wv\)/.test(navigator.userAgent) || !!window.TelegramWebviewProxy || (/iPhone|iPad/.test(navigator.userAgent) && !/Safari\//.test(navigator.userAgent));
  $('ichki').hidden = !ICHKI; $('nus').onclick = function () { var h = location.origin + location.pathname; navigator.clipboard.writeText(h).then(function () { $('nus').textContent = 'Nusxalandi'; }, function () { prompt('Havola', h); }); };
  var kech = false, TAY = Promise.race([och().then(function (x) { if (kech) { x.close(); return; } db = x; }), new Promise(function (h) { setTimeout(h, 5000); })]).catch(function () { }).then(function () { kech = true; });
  TAY.then(function () { return baza('readonly', function (s) { return s.getAll(); }); }).then(function (r) {
    r.forEach(function (x) { if (x.meta) bor[x.id] = x.meta; else odam = x.odam; });
    var E = 'eduhakimov.ovozBerish';                          // oldingi nusxada yozishni boshlaganlar ishini yo'qotmasin
    if (!odam && r.length) { try { odam = JSON.parse(localStorage.getItem(E)); } catch (e) { odam = null; } if (odam) baza('readwrite', function (s) { return s.put({ id: KAL, odam: odam }); }); }
    try { localStorage.removeItem(E); } catch (e) { }
    if (odam) { var i = K.findIndex(function (k) { return !bor[k.id]; }); if (i < 0) yakun(); else { n = i; sahifa('yozish'); chiz(); } }
  }).catch(function () { });
  window.OVOZ_SINOV = { olcha: olcha, xulosa: xulosa, wav: wav, crc: crc, zip: zip, yigish: yigish };
})();
