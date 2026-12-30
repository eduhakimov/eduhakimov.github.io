/* Suratxona: har bir joyning tiniq surati, dasturxon panoramasi va hammasi bitta ZIP (surat, ma'lumot, internetsiz ochiladigan sahifa).
   Ekrandan nusxa emas: hammasi asl rasmlardan kerakli kattalikda qayta chiziladi. */
(function () {
  'use strict';
  var B = Bayram, esc = B.esc, D = window.DX, $ = function (i) { return document.getElementById(i); }, URLM = {}, RAS = {}, band = false, TEL = /iPhone|iPad|Android/i.test(navigator.userAgent), CHEK = TEL ? 16e6 : 46e6;
  function yukla(s) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = s; }); }
  function ras(s) { return RAS[s] || (RAS[s] = yukla(s)); }
  function data(h) { return URLM[h] || (URLM[h] = fetch(h).then(function (r) { return r.ok ? r.blob() : Promise.reject(); }).then(function (b) { return new Promise(function (ok) { var r = new FileReader(); r.onload = function () { ok(r.result); }; r.readAsDataURL(b); }); }).catch(function () { delete URLM[h]; return ''; })); }
  function hovli() { return (D.info || {}).fon === 'hovli'; }
  function berk(u) { return (D.cheklov[u] || {}).b; }

  /* suratga olinadigan joylar: [kalit, nomi, izoh, x, y, eni, bo'yi, ko'zlangan kenglik (px)] */
  function TL(s) { return window.Til ? Til.t(s) : s; }
  function joylar() {
    var n = D.uzun(), W = n * 240, l = [['panorama', 'Dasturxon panoramasi', 'Boshidan oxirigacha', -W / 2 - 420, -560, W + 840, 1120, 12000]], i, q, son = Math.max(2, Math.ceil((W + 200) / 980)), e = 1060, q0 = -W / 2 - 130, qad = son > 1 ? (W + 260 - e) / (son - 1) : 0;
    for (i = 0; i < son; i++) l.push(['yaqin-' + (i + 1), 'Yaqindan, ' + (i + 1) + '-qism', 'Taomlar va narsalar', q0 + i * qad, -331, e, 662, 5000]);
    if (!hovli()) { q = Zamin.chegara((D.info || {}).fon || 'ochiq', n); if ((D.info || {}).fon === 'uy') l.push(['uy', 'Butun uy', 'Hamma xonalar', q[0], q[1], q[2], q[3], 7680]); return l; }
    l.push(['hovli', 'Hovlimiz', 'Dasturxon, basseyn va maydonlar', -W / 2 - 3200, -2500, W + 5700, 5600, 7680]);
    Zamin.joylar('hovli', n).slice(2).forEach(function (j) {
      if (j[0] === 'Mehmon supalari') { Zamin.supa.forEach(function (s) { var a = Zamin.supaQ(s), nm = D.supaNomi && D.supaNomi('sp' + (s + 1)); if (nm) l.push(['supa-' + (s + 1), nm, 'Mehmon supasi', a[0] - 30, a[1] - 24, a[2] + 60, a[3] + 60, 5000]); }); return; }
      l.push([j[0].toLowerCase().replace(/[^a-z]+/g, '-'), j[0], { Gulxon: 'Olov atrofidagi davra', 'Kompyuter zali': 'Yig\'ilgan kompyuterlar', 'Shinam zal': 'Yig\'ilgan kompyuterlar', Archazor: 'Tilak archalari', Uylar: 'Mahalladagi uylar' }[j[0]] || 'Mahalladagi joy', j[1] - 80, j[2] - (j[0] === 'Gulxon' ? 80 : 320), j[3] + 160, j[4] + (j[0] === 'Gulxon' ? 160 : 400), 7680]);
    });
    q = Zamin.atrof('hovli', n, 1); l.push(['mahalla', 'Butun mahalla', 'Tepadan umumiy ko\'rinish', q[0], q[1], q[2], q[3], 7680]); return l;
  }
  function chetOrin(m) { var n = D.uzun(), k = (Math.abs(m.x) - 100) / 240; return Math.abs(m.y) < 2 && k >= 2 && k < n && k % 2 === 0 ? { x: (m.x < 0 ? -1 : 1) * (n * 240 + 100), y: m.y } : m; }

  /* bitta joyni w px kenglikda chizish */
  async function chizma(j, w, yozuvli) {
    var x0 = j[3], y0 = j[4], jw = j[5], jh = j[6], k = Math.min(w / jw, Math.sqrt(CHEK / (jw * jh)), 16000 / jw, 16000 / jh), W = Math.round(jw * k), H = Math.round(jh * k), pas = yozuvli ? Math.round(Math.max(54, Math.min(W, H * 1.7) * .034)) : 0, c = document.createElement('canvas'), g = c.getContext('2d'); c.width = W; c.height = H + pas;
    g.imageSmoothingQuality = 'high'; g.fillStyle = '#0d1236'; g.fillRect(0, 0, W, H + pas); var X = function (v) { return (v - x0) * k; }, Y = function (v) { return (v - y0) * k; }, ichida = function (x, y, r) { return x + r > x0 && x - r < x0 + jw && y + r > y0 && y - r < y0 + jh; };
    await document.fonts.ready;
    /* yer, supa, maydonlar */
    var z = Zamin.svg((D.info || {}).fon || 'ochiq', D.uzun(), D.zaminBosh, hovli()), s = z.s.replace(/viewBox="[^"]*" width="[^"]*" height="[^"]*"/, 'viewBox="' + [x0, y0, jw, jh].join(' ') + '" width="' + W + '" height="' + H + '"'), nom = {}; (s.match(/href="[^"]+"/g) || []).forEach(function (h) { nom[h.slice(6, -1)] = 1; });
    var f = await data('../../fonts/unbounded-latin.woff2'); await Promise.all(Object.keys(nom).map(async function (h) { nom[h] = await data(h); })); s = s.replace(/href="([^"]+)"/g, function (_, h) { return 'href="' + nom[h] + '"'; }).replace('<defs>', '<defs><style>@font-face{font-family:Unbounded;font-weight:200 900;src:url(' + f + ')}</style>');
    var su = URL.createObjectURL(new Blob([s], { type: 'image/svg+xml' })), zi = await yukla(su); if (zi) { if (zi.decode) await zi.decode().catch(function () { }); g.drawImage(zi, 0, 0, W, H); } URL.revokeObjectURL(su);
    /* yig'ilgan kompyuterlar */
    if (hovli() && window.PQ && D.pcRoyxat) { var S = D.pcRoyxat(), J = Zamin.stollar(D.uzun()); for (var n in S) { var p = J[n - 1], b = PQ.oqi(S[n].m); if (!b || !ichida(p[0] + 380, p[1] + 300, 460)) continue; var ku = URL.createObjectURL(new Blob([PQ.svg(b).replace(/^<svg /, '<svg width="' + Math.ceil(820 * k) + '" height="' + Math.ceil(660 * k) + '" ')], { type: 'image/svg+xml' })), ki = await yukla(ku) || await yukla(URL.createObjectURL(new Blob([PQ.svg(b)], { type: 'image/svg+xml' }))); if (ki) g.drawImage(ki, X(p[0] - 30), Y(p[1] - 30), 820 * k, 660 * k); URL.revokeObjectURL(ku); belgi(g, (D.mehmon[S[n].u] || {}).ism || '', X(p[0] + 380), Y(p[1] - 34), 34 * k); } }
    /* olov */
    if (hovli()) { var gx = Zamin.gulxon(D.uzun()); if (ichida(gx[0], gx[1], 300)) { g.save(); g.translate(X(gx[0]), Y(gx[1])); g.scale(k, k); var nr = g.createRadialGradient(0, 0, 40, 0, 0, 620); nr.addColorStop(0, 'rgba(255,170,70,.55)'); nr.addColorStop(1, 'rgba(255,120,30,0)'); g.fillStyle = nr; g.beginPath(); g.arc(0, 0, 620, 0, 7); g.fill(); [[9, 150, 84, '#e2431e', 0], [8, 116, 64, '#ff8a1f', .3], [7, 82, 44, '#ffc93d', .1], [6, 44, 24, '#fff3b8', .5]].forEach(function (o) { g.beginPath(); for (var i = 0; i < o[0] * 2; i++) { var a = i * Math.PI / o[0] + o[4], r = i % 2 ? o[2] : o[1] * (.86 + (i * 37 % 5) * .06); g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fillStyle = g.strokeStyle = o[3]; g.lineJoin = 'round'; g.lineWidth = 24; g.fill(); g.stroke(); }); g.restore(); } }
    /* narsalar: pastdagisidan ustidagisiga */
    var N = D.narsa, l = Object.keys(N).map(function (q) { return N[q]; }).filter(function (n) { return !berk(n.u) && (n.k === 'matn' || n.k === 'foto' || D.KAT[n.k]) && ichida(n.x, n.y, n.w); }).sort(function (a, b) { return (a.z || 0) - (b.z || 0); });
    var R = await Promise.all(l.map(async function (n) { if (n.k === 'matn') return null; if (n.k === 'foto') { var d = await D.foto(n.u, n.f).catch(function () { }); return d ? ras(d) : null; } return ras('../rasm/' + D.KAT[n.k].f); }));
    l.forEach(function (n, i) {
      g.save(); g.translate(X(n.x), Y(n.y)); g.rotate((n.r || 0) * Math.PI / 180);
      if (n.k === 'matn') { var fs = 32 * (n.n || 1) * k, st = '', qt = []; g.font = '700 ' + fs + 'px Unbounded,Manrope,sans-serif'; String(n.m || '').split(/\s+/).forEach(function (w) { if (st && g.measureText(st + ' ' + w).width > n.w * k) { qt.push(st); st = w; } else st = st ? st + ' ' + w : w; }); qt.push(st); g.textAlign = 'center'; g.textBaseline = 'middle'; g.shadowColor = '#0007'; g.shadowBlur = fs * .18; g.fillStyle = n.c || '#f7f2e6'; qt.forEach(function (t, q) { g.fillText(t, 0, (q - (qt.length - 1) / 2) * fs * 1.25); }); }
      else if (R[i]) { var w = n.w * k, h = w * R[i].height / R[i].width; if (n.a) g.scale(-1, 1); g.shadowColor = 'rgba(20,10,5,.42)'; g.shadowBlur = Math.min(60, 7 * k); g.shadowOffsetX = 2 * k; g.shadowOffsetY = 4 * k; g.drawImage(R[i], -w / 2, -h / 2, w, h); }
      g.restore();
    });
    /* mehmonlar o'z o'rnida */
    var U = Object.keys(D.mehmon).filter(function (u) { return !berk(u); }), son = 0;
    for (var i = 0; i < U.length; i++) { var m = D.mehmon[U[i]], o = (D.joyi && D.joyi(U[i])) || chetOrin(m); if (!ichida(o.x, o.y, 60)) continue; son++; var im = m.rasm ? await ras(m.rasm) : Um.BELGI.indexOf(m.belgi) >= 0 ? await ras('../rasm/' + m.belgi + '.webp') : null, r = 46 * k, a = m.rasm ? r : r * .74; g.save(); g.beginPath(); g.arc(X(o.x), Y(o.y), r, 0, 7); g.fillStyle = m.rang || '#e8463f'; g.shadowColor = '#0007'; g.shadowBlur = 6 * k; g.fill(); g.shadowColor = 'transparent'; g.save(); g.clip(); if (im) g.drawImage(im, X(o.x) - a, Y(o.y) - a, a * 2, a * 2); g.restore(); g.lineWidth = 5 * k; g.strokeStyle = o.b || '#f7f2e6'; g.stroke(); g.restore(); belgi(g, m.ism, X(o.x), Y(o.y) + r * 1.22, 17 * k); }
    if (pas) { g.fillStyle = '#0d1236'; g.fillRect(0, H, W, pas); g.textBaseline = 'middle'; g.fillStyle = '#f7f2e6'; g.font = '700 ' + pas * .4 + 'px Unbounded,Manrope,sans-serif'; g.textAlign = 'left'; g.fillText(TL(j[1]), pas * .5, H + pas * .53, W * .52); g.textAlign = 'right'; g.fillStyle = '#f6b93b'; g.font = '700 ' + pas * .32 + 'px Manrope,sans-serif'; g.fillText((D.info.nom || '') + ', ' + TL('Yangi yil') + ' 2027', W - pas * .5, H + pas * .53, W * .4); }
    c.son = son; c.soni = l.length; return c;
  }
  function belgi(g, t, x, y, f) { if (!t || f < 3) return; g.save(); g.font = '800 ' + f + 'px Manrope,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; var w = g.measureText(t).width + f * 1.1, h = f * 1.5; g.fillStyle = '#f7f2e6'; g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, h / 2); g.fill(); g.fillStyle = '#1a1433'; g.fillText(t, x, y + f * .05); g.restore(); }
  function blob(c, s) { return new Promise(function (ok, no) { c.toBlob(function (b) { c.width = c.height = 1; b ? ok(b) : no(new Error('surat')); }, 'image/jpeg', s || .93); }); }
  function tushir(b, n) { var u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = n; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 60000); }
  function fayl(j, i) { return (i < 9 ? '0' : '') + (i + 1) + '-' + j[0] + '.jpg'; }

  /* oddiy ZIP: siqilmaydi, chunki JPEG allaqachon siqilgan */
  var CT = null; function crc(b) { if (!CT) { CT = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CT[n] = c >>> 0; } } var r = -1; for (var i = 0; i < b.length; i++) r = CT[(r ^ b[i]) & 255] ^ (r >>> 8); return (r ^ -1) >>> 0; }
  async function zip(L) {
    var q = [], bosh = [], joy = 0, d = new Date(), vq = d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1, sn = d.getFullYear() - 1980 << 9 | d.getMonth() + 1 << 5 | d.getDate();
    for (var i = 0; i < L.length; i++) { var n = new TextEncoder().encode(L[i][0]), b = new Uint8Array(await L[i][1].arrayBuffer()), k = crc(b), h = new DataView(new ArrayBuffer(30)), m = new DataView(new ArrayBuffer(46)); h.setUint32(0, 0x04034b50, true); m.setUint32(0, 0x02014b50, true); m.setUint16(4, 20, true); [[h, 4], [m, 6]].forEach(function (z) { var v = z[0], o = z[1]; v.setUint16(o, 20, true); v.setUint16(o + 2, 0x800, true); v.setUint16(o + 6, vq, true); v.setUint16(o + 8, sn, true); v.setUint32(o + 10, k, true); v.setUint32(o + 14, b.length, true); v.setUint32(o + 18, b.length, true); v.setUint16(o + 22, n.length, true); }); m.setUint32(42, joy, true); q.push(h.buffer, n, L[i][1]); bosh.push(m.buffer, n); joy += 30 + n.length + b.length; }
    var o = bosh.reduce(function (s, x) { return s + x.byteLength; }, 0), e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, L.length, true); e.setUint16(10, L.length, true); e.setUint32(12, o, true); e.setUint32(16, joy, true); return new Blob(q.concat(bosh, [e.buffer]), { type: 'application/zip' });
  }
  function sahifa(l) {
    var t = []; Object.keys(D.tilak || {}).forEach(function (u) { if (berk(u)) return; var a = D.tilak[u] || {}; Object.keys(a).forEach(function (k) { var m = typeof a[k] === 'string' ? a[k] : (a[k] || {}).m || (a[k] || {}).matn; if (m) t.push([(D.mehmon[u] || {}).ism || 'Mehmon', m]); }); });
    return new Blob(['<!doctype html><html lang="uz"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(D.info.nom) + ', Yangi yil 2027</title><style>body{margin:0;background:linear-gradient(160deg,#1a1f5a,#0a0f2c 60%,#3a0f2e) fixed;color:#f7f2e6;font:500 17px/1.6 system-ui,sans-serif}main{max-width:1140px;margin:auto;padding:48px 20px 80px}h1{font-size:clamp(32px,6vw,58px);line-height:1.1;margin:0 0 8px}h2{margin:52px 0 16px}p{color:#c6cdec}img{width:100%;display:block;border-radius:16px}figure{margin:0 0 28px}figcaption{padding:10px 2px;font-weight:700}.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:22px}.t{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}.t div{padding:16px;border-radius:14px;background:#ffffff14;overflow-wrap:anywhere}.t b{display:block;color:#f6b93b}</style><main><h1>' + esc(D.info.nom) + '</h1><p>Yangi yil 2027. ' + Object.keys(D.mehmon).length + ' mehmon, ' + Object.keys(D.narsa).length + ' ta narsa. Saqlangan kun: ' + new Date().toLocaleDateString('uz-Latn-UZ') + '</p><figure><a href="' + fayl(l[0], 0) + '"><img src="' + fayl(l[0], 0) + '" alt=""></a><figcaption>' + esc(l[0][1]) + '</figcaption></figure><div class="g">' + l.slice(1).map(function (j, i) { return '<figure><a href="' + fayl(j, i + 1) + '"><img loading="lazy" src="' + fayl(j, i + 1) + '" alt=""></a><figcaption>' + esc(j[1]) + '</figcaption></figure>'; }).join('') + '</div><h2>Mehmonlar</h2><p>' + Object.keys(D.mehmon).map(function (u) { return esc(D.mehmon[u].ism); }).join(', ') + '</p>' + (t.length ? '<h2>Tilaklar</h2><div class="t">' + t.map(function (z) { return '<div><b>' + esc(z[0]) + '</b>' + esc(z[1]) + '</div>'; }).join('') + '</div>' : '') + '</main></html>'], { type: 'text/html' });
  }

  function holat(t) { var e = $('sxh'); if (e) e.textContent = t; }
  async function bitta(j, i, el) { if (band) return; band = true; el.classList.add('yk'); try { var c = await chizma(j, j[7], true), o = c.width + '×' + c.height, b = await blob(c); tushir(b, fayl(j, i)); holat(j[1] + ' saqlandi: ' + o + ' nuqta, ' + (b.size / 1048576).toFixed(1) + ' MB'); } catch (e) { console.warn(e); holat('Bu surat chiqmadi. Kompyuterda urinib ko\'ring.'); } el.classList.remove('yk'); band = false; }
  async function hammasi() {
    if (band) return; band = true; var l = joylar(), F = [], i, bt = $('sxz'); if (bt) bt.disabled = true;
    try { for (i = 0; i < l.length; i++) { holat('Tayyorlanmoqda: ' + l[i][1] + ' (' + (i + 1) + '/' + l.length + ')'); F.push([fayl(l[i], i), await blob(await chizma(l[i], TEL ? Math.min(4000, l[i][7]) : l[i][7], true))]); await new Promise(function (r) { setTimeout(r, 40); }); }
      F.push(['esdalik.html', sahifa(l)]); if (D.egasi) { holat('Ma\'lumotlar nusxasi olinmoqda'); var to = await B.ol(D.P).catch(function () { return null; }); if (to) F.push(['dasturxon-nusxasi.json', new Blob([JSON.stringify({ x: D.X, sana: new Date().toISOString(), xona: to })], { type: 'application/json' })]); }
      holat('ZIP yig\'ilmoqda'); var z = await zip(F); tushir(z, 'yangi-yil-dasturxoni-2027.zip'); holat('Tayyor: ' + l.length + ' ta surat, ' + (z.size / 1048576).toFixed(0) + ' MB. ZIP ichidagi esdalik.html internetsiz ham ochiladi.'); D.sxNatija = z;
    } catch (e) { console.warn(e); holat('ZIP chiqmadi. Suratlarni bittalab saqlang yoki kompyuterda urinib ko\'ring.'); } band = false; if ($('sxz')) $('sxz').disabled = false;
  }
  D.suratxona = function (T) {
    var l = joylar(); T.innerHTML = '<p>Har bir joy asl rasmlardan qayta chiziladi, shuning uchun kattalashtirsangiz ham tiniq turadi. Kerakligini bosing, darrov saqlanadi.</p><button type="button" class="tg a" id="sxz" style="width:100%">Hammasini bitta ZIP qilib olish</button><p id="sxh" role="status" class="sxh"></p><div class="sx">' + l.map(function (j, i) { return '<button type="button" data-i="' + i + '"' + (i ? '' : ' class="kt"') + '><span></span><b>' + esc(j[1]) + '</b><small>' + esc(j[2]) + '</small></button>'; }).join('') + '</div>';
    $('sxz').onclick = hammasi; T.querySelector('.sx').onclick = function (e) { var b = e.target.closest('button'); if (b) bitta(l[+b.dataset.i], +b.dataset.i, b); };
    (async function () { for (var i = 0; i < l.length; i++) { while (band) await new Promise(function (r) { setTimeout(r, 300); }); var s = T.querySelector('[data-i="' + i + '"] span'); if (!s || !s.isConnected) return; try { var c = await chizma(l[i], i ? 420 : 760); if (!s.isConnected) return; s.appendChild(c); } catch (e) { console.warn(e); } await new Promise(function (r) { setTimeout(r, 30); }); } })();
  };
  D.sxJoylar = joylar; D.sxChizma = chizma; D.sxHammasi = hammasi;
})();
