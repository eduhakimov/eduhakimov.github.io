/* Dublyaj asboblari: studiya va saralash sahifalari uchun umumiy qism (ZIP, xotira, belgilar). (c) Hakimov B.M. */
window.DB_ = (function () {
  'use strict';
  var HZ = 48000;
  var RANG = ['#ff9a5a', '#6ec6ff', '#ffd166', '#5fe3a1', '#ff7eb6', '#ffc46b', '#9fd8ff', '#b8e06a', '#7ce7e1', '#ff8c8c', '#c79bff', '#9fb0ff'];
  var HIS = { oddiy: ['Oddiy', '#5fe3a1'], jahl: ['Jahl', '#ff6b6b'], qorquv: ["Qo'rquv", '#9fb0ff'], kulgi: ['Kulgi', '#ffd166'], xitob: ['Xitob', '#ff9a5a'], quvonch: ['Quvonch', '#ffd166'], hayrat: ['Hayrat', '#7ce7e1'], gam: ["G'amgin", '#8fb7d9'], yalinish: ['Yalinish', '#c79bff'], kinoya: ['Kinoya', '#ff9a5a'], shubha: ['Shubha', '#c79bff'], mehr: ['Mehr', '#ff7eb6'], xotirjam: ['Xotirjam', '#5fe3a1'], qatiy: ["Qat'iy", '#ff9a5a'], ayyor: ['Ayyorona', '#b8e06a'], shivir: ['Shivirlab', '#aaa2bd'] };
  /* rol belgilari: o'zimiz chizgan oddiy ramzlar, hech qaysi asar dizayni emas */
  var SHAKL = {
    alanga: 'M12 3c1 3.500 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .3 1.500 1 2 1.700 2.200C10.500 8 10.800 5.500 12 3z',
    kosa: 'M3.500 11h17a8.500 8.500 0 0 1-5.500 8H9a8.500 8.500 0 0 1-5.500-8zM9 7.500c0-1.500 1.200-1.500 1.200-3M13.500 7.500c0-1.500 1.200-1.500 1.200-3',
    kitob: 'M12 6.500C10 5 7 4.500 4 5v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V5c-3-.5-6 0-8 1.500zM12 6.500v13',
    tog: 'M2.500 19 9 7.500l4 7 2.500-4 6 8.500zM7.300 10.500l1.700 1.400 1.600-1.500',
    gul: 'M12 12a2 2 0 1 0 0-.01M12 9.800c-2.600-2-2.200-5.300 0-6.300 2.200 1 2.600 4.300 0 6.300zM14 11.300c.8-3.200 4-4 5.700-2.300-.3 2.400-3.200 4-5.700 2.300zM13.300 13.800c3.200.2 4.700 3 3.700 5.200-2.400.5-4.700-1.800-3.700-5.200zM10.700 13.800c-3.200.2-4.700 3-3.700 5.200 2.400.5 4.700-1.800 3.700-5.200zM10 11.300C9.200 8.100 6 7.300 4.300 9c.3 2.400 3.200 4 5.700 2.300z',
    quyosh: 'M12 16.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400',
    tomchi: 'M12 3.500c3.500 4.500 6 7 6 10.500a6 6 0 0 1-12 0c0-3.500 2.500-6 6-10.500zM9.200 14.500a3 3 0 0 0 2.600 2.900',
    daraxt: 'M12 21v-8M12 16l-3-2.500M12 14.500l3-2.500M7.500 14a4 4 0 0 1-1-7.800A5.500 5.500 0 0 1 17 5.500 4.300 4.300 0 0 1 16.500 14',
    varrak: 'm12 3 6 7-6 7-6-7zM12 3v14M6 10h12M12 17c0 2 2 1.500 2 3s-1.500 1.500-2.500 1',
    koz: 'M2.500 12S6 6 12 6s9.500 6 9.500 6-3.500 6-9.500 6-9.500-6-9.500-6zM12 8.500c1.300 2 1.300 5 0 7-1.300-2-1.300-5 0-7z',
    pat: 'M20 4C12 4 7 8 6 15l-2 5M6 15c6 1 11-2 14-11M9 13l6-4',
    niqob: 'M4 6c5 1.500 11 1.500 16 0v5c0 5-4 8.500-8 9-4-.5-8-4-8-9zM7.500 10.500c1-1 2.500-1 3.500 0M13 10.500c1-1 2.500-1 3.500 0M8.500 14.500c2 2 5 2 7 0'
  };
  function sl(s) { return String(s).toLowerCase().replace(/['’‘ʻʼ`"]/g, '').normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'rol'; }
  function s1(x) { return Math.abs(x).toFixed(1).replace('.', ','); }
  function el(t, m, c) { var e = document.createElement(t); if (m != null) e.textContent = m; if (c) e.className = c; return e; }
  function ikon(d) { var n = 'http://www.w3.org/2000/svg', s = document.createElementNS(n, 'svg'), p = document.createElementNS(n, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', d); s.appendChild(p); return s; }
  function kut(ms) { return new Promise(function (h) { setTimeout(h, ms); }); }

  /* IndexedDB; ochilmasa (maxfiy rejim) xotirada ishlaydi. o.db yo'q bo'lsa hech narsa saqlanib qolmaydi */
  function baza(nom, stlar) {
    var X = {}, o = { db: null }; stlar.forEach(function (s) { X[s] = {}; });
    function amal(st, tur, ish) { return new Promise(function (h, x) { var t = o.db.transaction(st, tur), r = ish(t.objectStore(st)); t.oncomplete = function () { h(r && r.result); }; t.onerror = t.onabort = function () { x(t.error || new Error('xotira')); }; }); }
    var kech = false;
    o.tay = Promise.race([Promise.resolve().then(function () {
      return new Promise(function (h, x) { var r = indexedDB.open(nom, 1); r.onupgradeneeded = function () { stlar.forEach(function (s) { r.result.createObjectStore(s, { keyPath: 'id' }); }); }; r.onsuccess = function () { h(r.result); }; r.onerror = function () { x(r.error); }; });
    }).then(function (d) { if (kech) d.close(); else o.db = d; }), kut(5000)]).catch(function () { }).then(function () { kech = true; });
    o.ol = function (s, k) { return o.db ? amal(s, 'readonly', function (q) { return q.get(k); }) : Promise.resolve(X[s][k]); };
    o.qoy = function (s, v) { if (!o.db) { X[s][v.id] = v; return Promise.resolve(); } return amal(s, 'readwrite', function (q) { return q.put(v); }); };
    o.och = function (s, k) { if (!o.db) { delete X[s][k]; return Promise.resolve(); } return amal(s, 'readwrite', function (q) { return q.delete(k); }); };
    o.hamma = function (s) { return o.db ? amal(s, 'readonly', function (q) { return q.getAll(); }) : Promise.resolve(Object.keys(X[s]).map(function (k) { return X[s][k]; })); };
    o.uz = function () { o.db = null; };
    return o;
  }

  /* ZIP: yozish (siqilmagan) va o'qish. O'qishda butun fayl xotiraga olinmaydi, faqat kerakli bo'lagi */
  var J = new Uint32Array(256); for (var a = 0; a < 256; a++) { var c = a; for (var d = 0; d < 8; d++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; J[a] = c >>> 0; }
  function crc(u) { var c = 0xFFFFFFFF; for (var i = 0; i < u.length; i++) c = J[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(f) {                                              // [{nom, tana: Uint8Array}]
    var q = [], m = [], o = 0, ms = 0, sn = new Date(), kun = ((sn.getFullYear() - 1980) << 9) | ((sn.getMonth() + 1) << 5) | sn.getDate(), soat = (sn.getHours() << 11) | (sn.getMinutes() << 5) | (sn.getSeconds() >> 1);
    f.forEach(function (x) {
      var nom = new TextEncoder().encode(x.nom), uz = x.tana.length, k = crc(x.tana);
      function bosh(mrk) {
        var h = new DataView(new ArrayBuffer(mrk ? 46 : 30)), p = mrk ? 2 : 0;
        h.setUint32(0, mrk ? 0x02014b50 : 0x04034b50, true); if (mrk) h.setUint16(4, 20, true);
        h.setUint16(4 + p, 20, true); h.setUint16(6 + p, 0x800, true); h.setUint16(10 + p, soat, true); h.setUint16(12 + p, kun, true);
        h.setUint32(14 + p, k, true); h.setUint32(18 + p, uz, true); h.setUint32(22 + p, uz, true); h.setUint16(26 + p, nom.length, true);
        if (mrk) h.setUint32(42, o, true);
        return h.buffer;
      }
      q.push(bosh(false), nom, x.tana); m.push(bosh(true), nom); ms += 46 + nom.length; o += 30 + nom.length + uz;
    });
    var e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, f.length, true); e.setUint16(10, f.length, true); e.setUint32(12, ms, true); e.setUint32(16, o, true);
    return new Blob(q.concat(m, [e.buffer]), { type: 'application/zip' });
  }
  function bayt(b) { return b.arrayBuffer().then(function (x) { return new Uint8Array(x); }); }
  function unzip(B) {                                            // Blob → Promise<[{nom, ol() → Uint8Array, bolak(tur) → Blob}]>
    var N = B.size, bosh = Math.max(0, N - 65600);
    return bayt(B.slice(bosh)).then(function (u) {
      var v = new DataView(u.buffer), i = u.length - 22; while (i >= 0 && v.getUint32(i, true) !== 0x06054b50) i--;
      if (i < 0) throw new Error('zip');
      var son = v.getUint16(i + 10, true), hajm = v.getUint32(i + 12, true), p0 = v.getUint32(i + 16, true); if (p0 + hajm > N) throw new Error('zip');
      return bayt(B.slice(p0, p0 + hajm)).then(function (m) {
        var w = new DataView(m.buffer), p = 0, r = [];
        for (var k = 0; k < son; k++) {
          if (p + 46 > m.length || w.getUint32(p, true) !== 0x02014b50) throw new Error('zip');
          (function (usul, uz, joy, nom) {
            function xom() { return bayt(B.slice(joy, joy + 30)).then(function (h) { var q = new DataView(h.buffer); if (h.length < 30 || q.getUint32(0, true) !== 0x04034b50) throw new Error('zip'); var j = joy + 30 + q.getUint16(26, true) + q.getUint16(28, true); if (j + uz > N) throw new Error('zip'); return B.slice(j, j + uz); }); }
            function och(b) { if (usul === 0) return b; if (usul !== 8 || !window.DecompressionStream) throw new Error('siqilgan'); return new Response(b.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob(); }
            r.push({ nom: nom, ol: function () { return xom().then(och).then(bayt); }, bolak: function (tur) { return xom().then(och).then(function (b) { return b.slice(0, b.size, tur); }); } });
          })(w.getUint16(p + 10, true), w.getUint32(p + 20, true), w.getUint32(p + 42, true), new TextDecoder().decode(m.subarray(p + 46, p + 46 + w.getUint16(p + 28, true))));
          p += 46 + w.getUint16(p + 28, true) + w.getUint16(p + 30, true) + w.getUint16(p + 32, true);
        }
        return r.filter(function (x) { return !/(^|\/)(__MACOSX|\.)|\/$/.test(x.nom); });
      });
    });
  }
  function json(u) { return JSON.parse(new TextDecoder().decode(u).replace(/^\uFEFF/, '')); }
  function wav(x) {
    var b = new ArrayBuffer(44 + x.length * 2), v = new DataView(b), y = function (o, s) { for (var i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    y(0, 'RIFF'); v.setUint32(4, 36 + x.length * 2, true); y(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, HZ, true); v.setUint32(28, HZ * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); y(36, 'data'); v.setUint32(40, x.length * 2, true);
    for (var i = 0; i < x.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, x[i])) * 32767, true); return b;
  }
  function saqla(f, nom) { var a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = nom || f.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000); }
  return { HZ: HZ, RANG: RANG, HIS: HIS, SHAKL: SHAKL, BELGI: 'm5 12.5 4.5 4.5L19 7.5', QUTI: 'M5 7h14M10 7V5h4v2M7 7l1 12h8l1-12', sl: sl, s1: s1, el: el, ikon: ikon, kut: kut, baza: baza, crc: crc, zip: zip, unzip: unzip, json: json, wav: wav, saqla: saqla };
})();
