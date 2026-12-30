/* Yangi yil bo'limi: umumiy qismlar (kim ekani, sanoq, mushak va qor, xabar) */
window.Um = (function () {
  'use strict';
  var B = Bayram, BAYRAM = Date.UTC(2026, 11, 31, 19, 0, 0);   // 2027-yil 1-yanvar 00:00, Toshkent vaqti
  var BELGI = ['mushuk', 'panda', 'pingvin', 'robot', 'qorodam', 'bugu', 'ayiq', 'tuya', 'xoroz', 'dinozavr', 'qorbobo'], RANG = ['#d4213f', '#2f9d9b', '#7b3fb5', '#e07b1f', '#2d6cdf', '#c23b86', '#3f8f4a', '#8a5a2b'];
  function x(k, v) { try { if (v === undefined) return localStorage.getItem('bayram.' + k); if (v === null) localStorage.removeItem('bayram.' + k); else localStorage.setItem('bayram.' + k, v); } catch (e) { } return null; }
  function belgi(m) { var r = m && m.rang || RANG[0]; if (m && m.rasm && /^data:image\/(webp|png|jpeg);base64,[\w+\/=]+$/.test(m.rasm)) return '<img src="' + m.rasm + '" alt="">'; if (m && BELGI.indexOf(m.belgi) >= 0) return '<img class="b" src="' + Zy() + m.belgi + '.webp" alt="">'; return B.esc((m && m.ism || '?').charAt(0).toUpperCase()); }
  function Zy() { return '/yangi-yil/rasm/'; }
  var ut; function xabar(m, ms) { var e = document.querySelector('.ur'); if (!e) { e = document.createElement('div'); e.className = 'ur'; e.setAttribute('role', 'status'); document.body.appendChild(e); } e.textContent = m; e.hidden = false; clearTimeout(ut); ut = setTimeout(function () { e.hidden = true; }, ms || 3200); }
  function sanoq() { var d = BAYRAM - Date.now(); if (d <= 0) return null; var s = Math.floor(d / 1000), p = function (n) { return (n < 10 ? '0' : '') + n; }; return { kun: Math.floor(s / 86400), soat: p(Math.floor(s / 3600) % 24), daq: p(Math.floor(s / 60) % 60), son: p(s % 60), jami: s }; }
  /* mushak va qor: bitta canvas */
  function osmon(c, qorli) {
    var g = c.getContext('2d'), W, H, D = Math.min(devicePixelRatio || 1, 2), uch = [], qor = [], ishla = false, tinch = matchMedia('(prefers-reduced-motion:reduce)').matches, old = 0;
    function olch() { W = innerWidth; H = innerHeight; c.width = W * D; c.height = H * D; g.setTransform(D, 0, 0, D, 0, 0); } olch(); addEventListener('resize', olch);
    if (qorli && !tinch) for (var i = 0; i < (W < 700 ? 34 : 70); i++) qor.push({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 2.1, v: 12 + Math.random() * 26, f: Math.random() * 6 });
    function kadr(t) {
      var dt = Math.min(.05, (t - old) / 1000 || .016); old = t; g.clearRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.62)';
      qor.forEach(function (q) { q.y += q.v * dt; q.x += Math.sin(t / 1400 + q.f) * 9 * dt; if (q.y > H + 4) { q.y = -4; q.x = Math.random() * W; } g.beginPath(); g.arc(q.x, q.y, q.r, 0, 7); g.fill(); });
      g.globalCompositeOperation = 'lighter';
      uch = uch.filter(function (p) { p.t -= dt; if (p.t <= 0) return false; if (p.k > 0) { p.k -= dt; if (p.k > 0) { g.fillStyle = '#ffe9bd'; g.fillRect(p.x0 - 1.5, p.y0 + p.k * 620, 3, 13); } return true; } p.vx *= .982; p.vy = p.vy * .982 + 70 * dt; p.x += p.vx * dt; p.y += p.vy * dt; g.globalAlpha = Math.min(1, p.t); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); return true; });
      g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
      if (qor.length || uch.length) requestAnimationFrame(kadr); else ishla = false;
    }
    function yur() { if (!ishla) { ishla = true; old = performance.now(); requestAnimationFrame(kadr); } } yur();
    function mushak(X, Y) { if (tinch || uch.length > 2200) return; var r = [['#ff5a5f', '#ffd27a'], ['#5be0c2', '#fff'], ['#f6b93b', '#fff1c4'], ['#9a7bff', '#ff8ad6'], ['#6fc3ff', '#fff']][Math.random() * 5 | 0], n = 74, k = .42; for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, v = 70 + Math.random() * 210; uch.push({ x: X, y: Y, x0: X, y0: Y, k: k, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: k + 1 + Math.random() * .9, r: 1.3 + Math.random() * 1.6, c: r[i % 2] }); } yur(); }
    return { mushak: mushak, bayram: function (s) { var n = 0, t = setInterval(function () { mushak(W * (.12 + Math.random() * .76), H * (.12 + Math.random() * .42)); if (++n > s * 3) clearInterval(t); }, 330); } };
  }
  function qr(m, el) { var q = qrcode(0, 'M'); q.addData(m); q.make(); el.innerHTML = q.createSvgTag({ cellSize: 5, margin: 0, scalable: true }); var s = el.querySelector('svg'); s.style.width = '100%'; s.style.display = 'block'; }
  function nusxa(m) { return (navigator.clipboard ? navigator.clipboard.writeText(m) : Promise.reject()).catch(function () { var t = document.createElement('textarea'); t.value = m; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }); }
  function xatoMatn(e) { var k = String(e && (e.code || e.message) || ''); return /PERMISSION|permission/.test(k) ? "Bunga ruxsat yo'q: buni qo'ygan odam yoki xona egasi qila oladi." : /network|Failed to fetch|import/i.test(k) ? "Internetga ulanib bo'lmadi. Aloqani tekshirib, qayta urinib ko'ring." : e && /[a-z]\.$/.test(e.message || '') ? e.message : "Bajarilmadi. Yana bir marta urinib ko'ring."; }
  /* ism va belgi tanlash; mavjud qiymatlar shu qurilmada saqlanadi */
  function kimlik(joy, hozir) {
    var h = { ism: x('ism') || B.toza((B.ismi ? B.ismi() : '').split(' ')[0], 18), belgi: x('belgi') || BELGI[Math.random() * BELGI.length | 0], rasm: x('rasm') || '', rang: x('rang') || RANG[Math.random() * RANG.length | 0] };
    if (hozir) { h.ism = hozir.ism || h.ism; h.rasm = hozir.rasm || ''; h.belgi = BELGI.indexOf(hozir.belgi) >= 0 ? hozir.belgi : h.belgi; h.rang = /^#[0-9a-f]{6}$/.test(hozir.rang) ? hozir.rang : h.rang; }
    var gs = B.surat ? B.surat() : '', d = document.createElement('div'); d.innerHTML = '<label class="yz" for="km-i">Ismingiz</label><input class="mx" id="km-i" maxlength="18" autocomplete="given-name" placeholder="Masalan, Dilshod" required><div class="srt"><div class="belgi"></div><div><button type="button" class="tg k" data-yuk>Rasmimni qo\'yish</button>' + (gs ? '<button type="button" class="tg k" data-goo>Google suratimni olish</button>' : '') + '<button type="button" class="srt-x" data-ol hidden>Rasmni olib tashlash</button></div></div><span class="yz">Yoki belgi tanlang</span><div class="bt"></div>'; joy.appendChild(d);
    var i = d.querySelector('input'), b = d.querySelector('.bt'), k = d.querySelector('.srt'), f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.hidden = true; d.appendChild(f); i.value = h.ism;
    function chiz() { var q = k.querySelector('.belgi'); q.style.background = h.rang; q.innerHTML = belgi(h); k.querySelector('[data-ol]').hidden = !h.rasm; k.querySelector('[data-yuk]').textContent = h.rasm ? 'Boshqa rasm' : 'Rasmimni qo\'yish'; b.innerHTML = BELGI.map(function (n) { return '<button type="button" data-b="' + n + '" aria-label="' + n + '" class="' + (!h.rasm && h.belgi === n ? 'on' : '') + '"><img src="' + Zy() + n + '.webp" alt=""></button>'; }).join(''); }
    function qoy(fayl) { return B.rasm(fayl, 240, 38000, true).then(function (r) { h.rasm = r.d; chiz(); }, function (e) { xabar(e.message); }); }
    chiz(); b.onclick = function (e) { var t = e.target.closest('[data-b]'); if (t) { h.belgi = t.dataset.b; h.rasm = ''; chiz(); } };
    k.onclick = function (e) { var t = e.target.closest('button'); if (!t) { if (e.target.closest('.belgi')) f.click(); return; } if (t.dataset.ol !== undefined) { h.rasm = ''; chiz(); } else if (t.dataset.goo !== undefined) { t.disabled = true; fetch(gs, { credentials: 'omit', referrerPolicy: 'no-referrer' }).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(qoy).catch(function () { xabar('Google surati olinmadi. "Rasmimni qo\'yish" bilan tanlang.'); }).then(function () { t.disabled = false; }); } else f.click(); };
    f.onchange = function () { if (f.files[0]) qoy(f.files[0]); f.value = ''; };
    return function () { h.ism = B.toza(i.value, 18); if (!h.ism) { i.focus(); return null; } x('ism', h.ism); x('belgi', h.belgi); x('rasm', h.rasm || null); x('rang', h.rang); var o = { ism: h.ism, belgi: h.belgi, rang: h.rang }; if (h.rasm) o.rasm = h.rasm; return o; };
  }
  return { x: x, belgi: belgi, xabar: xabar, sanoq: sanoq, osmon: osmon, qr: qr, nusxa: nusxa, xatoMatn: xatoMatn, kimlik: kimlik, BAYRAM: BAYRAM, BELGI: BELGI };
})();
