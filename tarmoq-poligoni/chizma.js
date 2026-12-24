/* Tarmoq poligoni: sahna. Qurilmalar, kabellar, xaritaga o'xshash zamin va yo'ldagi kadrlar SVG da chiziladi.
   Hech qanday tayyor rasm yoki ishlab chiqaruvchi belgisi ishlatilmagan, hammasi shu faylda chizilgan. (c) Hakimov B.M. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  function el(t, a, ich) { var e = document.createElementNS(NS, t), k; for (k in a || {}) { if (a[k] != null) { e.setAttribute(k, a[k]); } } (ich || []).forEach(function (x) { if (x) { e.appendChild(typeof x === 'string' ? document.createTextNode(x) : x); } }); return e; }
  function svg(s) { var g = el('g'); g.innerHTML = s; return g; }          // faqat shu fayldagi doimiy chizmalar uchun

  /* ---------- Qurilma shakllari: markaz (0,0) ---------- */
  var S = {
    pc: "<path class='soya' d='M-40 41h80l10 7h-100z'/><path class='yon' d='M-9 24h18l3 14h-24z'/><path class='ust' d='M-26 38h52l6 6h-64z'/><rect class='tana' x='-45' y='-34' width='90' height='60' rx='7'/><rect class='ekran' x='-39' y='-28' width='78' height='48' rx='3'/><path class='nur' d='M-39-25a3 3 0 0 1 3-3h36l-24 48h-12a3 3 0 0 1-3-3z'/><path class='chiziq' d='M-30 2h13l5-13 8 22 7-15 4 6h23'/>",
    server: "<path class='soya' d='M-30 46h64l9 7h-80z'/><path class='yon' d='M28-40l11-7v84l-11 9z'/><path class='ust' d='M-30-40l11-7h58l-11 7z'/><rect class='tana' x='-30' y='-40' width='58' height='86' rx='2'/><g class='tirqish'><path d='M-22-27h30M-22-20h30M-22 1h30M-22 8h30M-22 29h30M-22 36h30'/></g><path class='bol' d='M-30-12h58M-30 16h58'/><circle class='chiroq' cx='18' cy='-24' r='3.4'/><circle class='chiroq c2' cx='18' cy='4' r='3.4'/><circle class='chiroq c3' cx='18' cy='32' r='3.4'/>",
    'switch': "<path class='soya' d='M-80 21h160l10 8h-180z'/><path class='ust' d='M-78-14l14-13h128l14 13z'/><path class='gravyura' d='M-40-21h22m-7-4 7 4-7 4M40-19H18m7-4-7 4 7 4' transform='translate(0 0)'/><rect class='tana' x='-80' y='-14' width='160' height='35' rx='4'/>",
    router: "<path class='soya' d='M-52 24l22 20h60l22-20z'/><path class='yon' d='M-52-6v17l26 25h52l26-25V-6z'/><path class='tana' d='M-26 19v17h52V19z'/><path class='ust' d='M-52-6l26-25h52l26 25-26 25h-52z'/><path class='gravyura' d='M-30-6h60M-12-20l24 28M12-20-12 8'/><circle class='oq' cx='0' cy='-6' r='6'/>"
  };
  var OL = { pc: [0, -4, 100, 100], server: [4, 2, 92, 116], 'switch': [0, 0, 176, 74], router: [0, 4, 120, 92] };   // bosish maydoni: markaz va o'lcham
  var RAD = { pc: 56, server: 58, 'switch': 74, router: 58 }, PAST = { pc: 62, server: 70, 'switch': 46, router: 60 };
  function shakl(t) {
    var s = S[t], i;
    if (t === 'switch') { for (i = 0; i < 8; i++) { s += "<g class='port' data-p='" + i + "'><rect x='" + (-71 + i * 18) + "' y='0' width='13' height='12' rx='1.6'/><circle cx='" + (-64.5 + i * 18) + "' cy='-6.5' r='2.2'/></g>"; } }
    if (t === 'router') { for (i = 0; i < 4; i++) { s += "<g class='port' data-p='" + i + "'><rect x='" + (-22 + i * 11.6) + "' y='24' width='8.6' height='8' rx='1.2'/><circle cx='" + (-17.7 + i * 11.6) + "' cy='21' r='1.5'/></g>"; } }
    return s;
  }
  function belgi(t) { var o = OL[t], w = t === 'switch' ? 180 : 124; return "<svg class='qb' viewBox='" + (-w / 2) + ' ' + (o[1] - 62) + ' ' + w + " 124' aria-hidden='true'>" + shakl(t) + '</svg>'; }

  /* ---------- Zamin: balandlik chiziqlari (marshing kvadratlar) ---------- */
  function kontur() {
    var X0 = -1400, Y0 = -1100, Q = 50, W = 76, H = 58, T = [], y, x, k, d = '', sath, c = [[-500, 100, 420, 1], [350, -250, 380, .9], [980, 620, 460, 1.1], [1650, -100, 420, .8], [250, 900, 520, .9], [-900, 900, 420, .8], [600, 330, 230, -.5], [1500, 1100, 380, .7], [-800, -600, 420, .9], [900, -700, 420, .8]];
    function f(px, py) { var z = 0; c.forEach(function (g) { var a = px - g[0], b = py - g[1]; z += g[3] * Math.exp(-(a * a + b * b * 1.5) / (2 * g[2] * g[2])); }); return z + .05 * Math.sin(px / 130 + py / 210) + .04 * Math.cos(py / 95 - px / 260); }
    for (y = 0; y <= H; y++) { T.push([]); for (x = 0; x <= W; x++) { T[y].push(f(X0 + x * Q, Y0 + y * Q)); } }
    var asos = '', yirik = '';
    for (k = 1; k < 15; k++) {
      sath = k * .1; d = '';
      for (y = 0; y < H; y++) { for (x = 0; x < W; x++) {
        var a = T[y][x], b = T[y][x + 1], e = T[y + 1][x + 1], g = T[y + 1][x], n = [], px = X0 + x * Q, py = Y0 + y * Q;
        if ((a > sath) !== (b > sath)) { n.push([px + Q * (sath - a) / (b - a), py]); } if ((b > sath) !== (e > sath)) { n.push([px + Q, py + Q * (sath - b) / (e - b)]); }
        if ((g > sath) !== (e > sath)) { n.push([px + Q * (sath - g) / (e - g), py + Q]); } if ((a > sath) !== (g > sath)) { n.push([px, py + Q * (sath - a) / (g - a)]); }
        for (var i = 0; i + 1 < n.length; i += 2) { d += 'M' + n[i][0].toFixed(0) + ' ' + n[i][1].toFixed(0) + 'L' + n[i + 1][0].toFixed(0) + ' ' + n[i + 1][1].toFixed(0); }
      } }
      if (k % 4 === 0) { yirik += d; } else { asos += d; }
    }
    var kr = ''; for (y = -1000; y <= 1700; y += 200) { for (x = -1300; x <= 2300; x += 200) { kr += 'M' + (x - 5) + ' ' + y + 'h10M' + x + ' ' + (y - 5) + 'v10'; } }
    return [el('path', { 'class': 'kontur', d: asos }), el('path', { 'class': 'kontur yirik', d: yirik }), el('path', { 'class': 'krest', d: kr })];
  }

  var VR = ['#e2bd4b', '#3fc7b6', '#ff9472', '#8fb6ff', '#d695f5'];
  function vlanRang(v) { return v === 1 ? null : VR[(Math.floor(v / 10) + v) % 5]; }

  /* ---------- Sahna ---------- */
  function Sahna(quti, qayta) {
    this.quti = quti; this.q = qayta; this.k = { x: 0, y: 0, z: 1 }; this.sim = null; this.D = {}; this.K = {}; this.P = {}; this.tanlangan = null; this.kam = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
    this.svg = el('svg', { 'class': 'sahna', role: 'group' }); this.g = el('g'); this.gz = el('g', { 'class': 'zamin', 'aria-hidden': 'true' }, kontur()); this.gk = el('g'); this.gd = el('g'); this.gy = el('g', { 'class': 'yorliqlar', 'aria-hidden': 'true' }); this.gp = el('g'); this.gt = el('g', { 'class': 'taassurot', 'aria-hidden': 'true' });
    this.ipcha = el('path', { 'class': 'ipcha' }); [this.gz, this.gk, this.ipcha, this.gd, this.gy, this.gt, this.gp].forEach(function (x) { this.g.appendChild(x); }, this); this.svg.appendChild(this.g); quti.appendChild(this.svg); this.hodisalar();
  }
  Sahna.prototype = {
    /* Ekran va sahna koordinatalari */
    joy: function (e) { var r = this.svg.getBoundingClientRect(); return { x: (e.clientX - r.left - this.k.x) / this.k.z, y: (e.clientY - r.top - this.k.y) / this.k.z }; },
    ekranda: function (x, y) { return { x: x * this.k.z + this.k.x, y: y * this.k.z + this.k.y }; },
    kamera: function () {
      var z = this.k.z; this.g.setAttribute('transform', 'translate(' + this.k.x.toFixed(1) + ' ' + this.k.y.toFixed(1) + ') scale(' + z.toFixed(4) + ')');
      this.dk = Math.min(1.5, Math.max(1, .6 / z)); this.lk = Math.min(2.6, Math.max(.8, .92 / z)); this.svg.style.setProperty('--dk', this.dk.toFixed(3)); this.svg.style.setProperty('--lk', this.lk.toFixed(3)); this.svg.classList.toggle('uzoq', z < .62); if (this.q.kamera) { this.q.kamera(); }
    },
    kattalash: function (n, cx, cy) { var r = this.svg.getBoundingClientRect(), z = Math.min(2.4, Math.max(.22, this.k.z * n)); if (cx == null) { cx = r.width / 2; cy = r.height / 2; } this.k.x = cx - (cx - this.k.x) * z / this.k.z; this.k.y = cy - (cy - this.k.y) * z / this.k.z; this.k.z = z; this.kamera(); this.kabellar(); },
    sigdir: function () {
      var s = this.sim, r = this.svg.getBoundingClientRect(), a = [1e9, 1e9, -1e9, -1e9]; if (!s || !r.width) { return; } if (!s.tartib.length) { a = [250, 100, 750, 500]; }
      s.tartib.forEach(function (i) { var d = s.q[i]; a = [Math.min(a[0], d.x), Math.min(a[1], d.y), Math.max(a[2], d.x), Math.max(a[3], d.y)]; });
      /* yozuvlar ekranda deyarli bir xil o'lchamda qoladi, shuning uchun chet joyi piksel bilan olinadi */
      var tor = r.width < 560, cx = tor ? 116 : 170, ust = tor ? 64 : 76, past = tor ? 78 : 92, z = Math.max(.22, Math.min(1.25, (r.width - cx) / Math.max(60, a[2] - a[0]), (r.height - ust - past) / Math.max(60, a[3] - a[1] + 40)));
      this.k.z = z; this.k.x = r.width / 2 - (a[0] + a[2]) / 2 * z; this.k.y = ust + (r.height - ust - past) / 2 - (a[1] + a[3]) / 2 * z; this.kamera(); this.kabellar();
    },
    markaz: function () { var r = this.svg.getBoundingClientRect(); return { x: (r.width / 2 - this.k.x) / this.k.z, y: (r.height / 2 - this.k.y) / this.k.z }; },

    /* Tarmoqni to'liq chizish (tuzilma o'zgarganda) */
    chiz: function (sim) {
      var t = this, bor = {}; this.sim = sim;
      sim.tartib.forEach(function (id) {
        var d = sim.q[id], D = t.D[id]; bor[id] = 1;
        if (D && D.t !== d.t) { D.g.remove(); D.y.remove(); D = null; }
        if (!D) {
          var o = OL[d.t]; D = t.D[id] = { t: d.t, g: el('g', { 'class': 'qur q-' + d.t, tabindex: 0, role: 'button', 'data-id': id }), y: el('g', { 'class': 'yor' }) };
          var ich = svg(shakl(d.t)); ich.setAttribute('class', 'jism'); D.g.appendChild(el('rect', { 'class': 'halqa', x: o[0] - o[2] / 2, y: o[1] - o[3] / 2, width: o[2], height: o[3], rx: 16 })); D.g.appendChild(ich);
          D.nom = el('text', { 'class': 'nom', y: 0 }); D.ip = el('text', { 'class': 'ip', y: 17 }); D.yi = el('g', { 'class': 'yi' }, [D.nom, D.ip]); D.y.appendChild(D.yi); t.gd.appendChild(D.g); t.gy.appendChild(D.y); D.port = [].slice.call(D.g.querySelectorAll('.port'));
        }
      });
      Object.keys(this.D).forEach(function (id) { if (!bor[id]) { t.D[id].g.remove(); t.D[id].y.remove(); delete t.D[id]; } });
      this.yangila(); this.kabellar();
    },
    /* Yozuvlar, chiroqlar va joylashuv (tez-tez chaqiriladi) */
    yangila: function () {
      var t = this, s = this.sim; if (!s) { return; } var xs = s.tartib.map(function (i) { return s.q[i].x; }); this.orta = (Math.min.apply(0, xs) + Math.max.apply(0, xs)) / 2;
      s.tartib.forEach(function (id) {
        var d = s.q[id], D = t.D[id], m = t.q.yorliq(d), i; if (!D) { return; }
        D.g.setAttribute('transform', 'translate(' + d.x + ' ' + d.y + ')'); 
        /* Kabel pastga ketsa va tepa bo'sh bo'lsa, yozuv tepaga chiqadi */
        var pastda = false, tepada = false, qat = m.ip ? m.ip.split('\n').length : 0; d.ul.forEach(function (k, i2) { var o = k && s.narigi(d, i2), a2; if (o) { a2 = Math.atan2(o.d.y - d.y, o.d.x - d.x); if (Math.abs(a2 - 1.57) < .62) { pastda = true; } if (Math.abs(a2 + 1.57) < .62) { tepada = true; } } });
        D.tepa = pastda && !tepada ? (6 + qat * 15.5) * (t.lk || 1) : 0; var yonda = pastda && tepada && d.t === 'router' ? (d.x > t.orta ? -1 : 1) : 0, la = yonda ? yonda < 0 ? 'end' : 'start' : ''; if (D.la !== la) { D.la = la; D.nom.style.textAnchor = D.ip.style.textAnchor = la; }
        D.y.setAttribute('transform', 'translate(' + (d.x + yonda * 12 * (t.lk || 1)) + ' ' + (d.y + (D.tepa ? -44 * (t.dk || 1) - D.tepa : PAST[d.t] * (t.dk || 1))) + ')');
        if (D.nom.textContent !== d.nom) { D.nom.textContent = d.nom; } if (D.ipM !== m.ip) { D.ipM = m.ip; D.ip.textContent = ''; m.ip.split('\n').forEach(function (q, n) { D.ip.appendChild(el('tspan', { x: 0, dy: n ? 15 : 0 }, [q])); }); } D.ip.setAttribute('class', 'ip ' + (m.hol || '')); D.g.setAttribute('aria-label', m.aria); D.g.classList.toggle('tanl', t.tanlangan === id); D.y.classList.toggle('tanl', t.tanlangan === id); D.g.classList.toggle('yoniq', d.ul.some(function (k, i2) { return k && s.tirik(d, i2); }));
        for (i = 0; i < D.port.length; i++) { D.port[i].setAttribute('class', 'port' + (d.ul[i] ? s.tirik(d, i) ? d.st.blok[i] ? ' blok' : ' yon-on' : ' ochik' : '')); }
      });
    },
    yolChiz: function (k, n, jami) {
      var a = this.sim.q[k.a], b = this.sim.q[k.b], dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, s = jami > 1 ? (n - (jami - 1) / 2) * 56 : 0, cx = (a.x + b.x) / 2 - dy / L * s, cy = (a.y + b.y) / 2 + dx / L * s + (jami > 1 ? 0 : Math.min(34, L * .07));
      function nuq(t2) { var u = 1 - t2; return { x: u * u * a.x + 2 * u * t2 * cx + t2 * t2 * b.x, y: u * u * a.y + 2 * u * t2 * cy + t2 * t2 * b.y }; }
      var dk = this.dk || 1, ra = Math.min(.42, RAD[a.t] * dk * .92 / L), rb = Math.min(.42, RAD[b.t] * dk * .92 / L);
      return { d: 'M' + a.x + ' ' + a.y + 'Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + b.x + ' ' + b.y, nuq: nuq, ra: ra, rb: rb, L: L };
    },
    kabellar: function () {
      var t = this, s = this.sim, bor = {}, juft = {}, tart = {}; if (!s) { return; }
      Object.keys(s.k).forEach(function (i) { var k = s.k[i], j = [k.a, k.b].sort().join(); (juft[j] = juft[j] || []).push(i); });
      Object.keys(s.k).forEach(function (i) {
        var k = s.k[i], j = juft[[k.a, k.b].sort().join()], K = t.K[i], y = t.yolChiz(k, j.indexOf(i), j.length), a = s.q[k.a], b = s.q[k.b]; bor[i] = 1; if (k.a > k.b && j.length > 1) { y = t.yolChiz(k, j.length - 1 - j.indexOf(i), j.length); }
        if (!K) { K = t.K[i] = { g: el('g', { 'class': 'kab', 'data-k': i, tabindex: 0, role: 'button' }), n: [] }; K.t0 = el('path', { 'class': 'tegish' }); K.t1 = el('path', { 'class': 'kob' }); K.t2 = el('path', { 'class': 'sim' }); K.t3 = el('path', { 'class': 'ichki' }); [K.t0, K.t1, K.t2, K.t3].forEach(function (x) { K.g.appendChild(x); }); [0, 1].forEach(function () { var tx = el('text'), g = el('g', { 'class': 'uch' }, [el('rect', { rx: 9, height: 18, y: -9 }), tx]); K.n.push(g); K.g.appendChild(g); }); t.gk.appendChild(K.g); }
        K.y = y; [K.t0, K.t1, K.t2, K.t3].forEach(function (x) { x.setAttribute('d', y.d); });
        var up = s.tirik(a, k.pa), blok = a.st.blok[k.pa] || b.st.blok[k.pb], tr = false, rang = null; [[a, k.pa], [b, k.pb]].forEach(function (u) { if (u[0].t === 'switch') { var p = u[0].c.port[u[1]]; if (p.m === 'trunk') { tr = true; } else { rang = rang || vlanRang(p.v); } } }); if (tr) { rang = null; }
        K.g.setAttribute('class', 'kab' + (up ? '' : ' ochik') + (blok ? ' blok' : '') + (tr ? ' trunk' : '') + (t.tanlangan === i ? ' tanl' : '')); K.t2.style.stroke = rang || ''; K.g.setAttribute('aria-label', t.q.kabelNomi(k));
        [[a, k.pa, y.ra], [b, k.pb, 1 - y.rb]].forEach(function (u, n) {
          var g = K.n[n], tx = g.lastChild, d = u[0], p = d.c.port && d.c.port[u[1]], m = '', p2, w; if (Y.xost(d)) { g.style.display = 'none'; return; } g.style.display = '';
          m = String(u[1] + 1); if (d.t === 'switch') { m += p.m === 'trunk' ? ' T' : p.v !== 1 ? ' V' + p.v : ''; } var olch = Math.min(1.7, Math.max(.85, .85 / t.k.z));  if (d.st.blok[u[1]]) { m += ' STP'; }
          if (tx.textContent !== m) { tx.textContent = m; } w = 11 + m.length * 6.6; g.firstChild.setAttribute('width', w); g.firstChild.setAttribute('x', -w / 2); var uz = (n ? y.rb : y.ra) * 1.12 + (m.length > 6 ? (w / 2 * Math.abs(a.x - b.x) / y.L + 6) * olch / y.L : 9 / y.L); uz = Math.min(.46, uz); p2 = y.nuq(n ? 1 - uz : uz); g.setAttribute('transform', 'translate(' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1) + ') scale(' + olch.toFixed(2) + ')'); g.setAttribute('class', 'uch' + (d.st.blok[u[1]] ? ' blok' : '')); g.firstChild.style.stroke = d.t === 'switch' && p.m === 'access' && vlanRang(p.v) || '';
        });
      });
      Object.keys(this.K).forEach(function (i) { if (!bor[i]) { t.K[i].g.remove(); delete t.K[i]; } });
    },

    /* ---------- Yo'ldagi kadrlar: sim.yolda dan har kadrda o'qiladi ---------- */
    paketlar: function () {
      var t = this, s = this.sim, i, y, n = 0, bor = {}, yon = {}; if (!s) { return; }
      for (i in s.yolda) {
        y = s.yolda[i]; var K = this.K[y.k]; if (!K || ++n > 160) { continue; } bor[i] = 1; var P = this.P[i], tur = turi(y.kadr);
        if (!P) { P = this.P[i] = { g: el('g', { 'class': 'pk pk-' + tur, tabindex: 0, role: 'button', 'data-f': i, 'aria-label': t.q.kadrNomi(y) }) }; if (!this.kam) { P.iz = [el('circle', { 'class': 'iz', r: 6 }), el('circle', { 'class': 'iz i2', r: 4 })]; P.iz.forEach(function (x) { P.g.appendChild(x); }); } P.a = el('g', { 'class': 'pa' }, [el('circle', { 'class': 'pt', r: 26 }), el('circle', { 'class': 'hal', r: 15 }), el('path', { 'class': 'pf', d: PF[tur] }), el('text', { y: -19 }, [t.q.kadrQisqa(y.kadr)])]); P.g.appendChild(P.a); this.gp.appendChild(P.g); }
        var r = Math.max(0, Math.min(1, (s.t + (this.qoldiq || 0) - y.t0) / (y.t1 - y.t0))); if (this.kam) { r = .5; } r = r < .5 ? 2 * r * r * .35 + r * .825 : 1 - (2 * (1 - r) * (1 - r) * .35 + (1 - r) * .825);
        var old = s.k[y.k] && s.k[y.k].a === y.dan, u0 = old ? K.y.ra : 1 - K.y.rb, u1 = old ? 1 - K.y.rb : K.y.ra, kal = y.k + (old ? 'a' : 'b'), o = (yon[kal] = (yon[kal] || 0) + 1) - 1, p = K.y.nuq(u0 + (u1 - u0) * r); o = o ? (o % 2 ? 1 : -1) * Math.ceil(o / 2) * 9 : 0; P.u = r;
        P.a.setAttribute('transform', 'translate(' + p.x.toFixed(1) + ' ' + (p.y + o).toFixed(1) + ') scale(' + Math.min(2, Math.max(.9, .9 / this.k.z)).toFixed(2) + ')'); if (P.iz) { [.07, .14].forEach(function (q, j) { var z = K.y.nuq(u0 + (u1 - u0) * Math.max(0, r - q)); P.iz[j].setAttribute('cx', z.x.toFixed(1)); P.iz[j].setAttribute('cy', (z.y + o).toFixed(1)); }); }
      }
      for (i in this.P) { if (!bor[i]) { this.P[i].g.remove(); delete this.P[i]; } } this.gp.classList.toggle('kop', n > 24);
    },
    kadrTanla: function (id) { for (var i in this.P) { this.P[i].g.classList.toggle('tanl', i === String(id)); } },

    /* ---------- Qisqa taassurotlar: xalqa, yozuv ---------- */
    taassurot: function (id, sinf, matn) {
      var d = this.sim && this.sim.q[id]; if (!d || this.gt.childNodes.length > 14) { return; } var n = this.gt.querySelectorAll('[data-d="' + id + '"]').length, g = el('g', { 'class': 'ts ' + sinf, 'data-d': id, transform: 'translate(' + d.x + ' ' + d.y + ')' });
      if (!matn || sinf === 'xato') { g.appendChild(el('ellipse', { 'class': 'xal', rx: 60, ry: 42 })); }
      if (matn) { var w = 20 + matn.length * 7.1, b = el('g', { 'class': 'yz' }, [el('rect', { x: -w / 2, y: -13, width: w, height: 26, rx: 13 }), el('text', { y: 4.5 }, [matn])]); g.appendChild(el('g', { transform: 'translate(0 ' + (-64 * (this.dk || 1) - (this.D[id] && this.D[id].tepa ? this.D[id].tepa + 8 : 0) - n * 30 * (this.lk || 1)) + ') scale(' + (this.lk || 1).toFixed(2) + ')' }, [b])); }
      this.gt.appendChild(g); setTimeout(function () { g.remove(); }, matn ? 2300 : 750);
    },

    /* ---------- Sichqoncha, barmoq, klaviatura ---------- */
    hodisalar: function () {
      var t = this, bar = {}, h = null, s = this.svg;
      function nishon(e) { var x = e.target.closest ? e.target : null; if (!x) { return {}; } var p = x.closest('.pk'), d = x.closest('.qur'), k = x.closest('.kab'); return p ? { p: p.getAttribute('data-f') } : d ? { d: d.getAttribute('data-id') } : k ? { k: k.getAttribute('data-k') } : {}; }
      function ostida(e) { var x = document.elementFromPoint(e.clientX, e.clientY), d = x && x.closest && x.closest('.qur'); return d ? d.getAttribute('data-id') : null; }
      s.addEventListener('pointerdown', function (e) {
        if (e.button) { return; } bar[e.pointerId] = { x: e.clientX, y: e.clientY }; try { s.setPointerCapture(e.pointerId); } catch (x) { /* eski brauzer */ }
        var ids = Object.keys(bar); if (ids.length === 2) { h = { tur: 'chimdi', m: Math.hypot(bar[ids[0]].x - bar[ids[1]].x, bar[ids[0]].y - bar[ids[1]].y) }; return; }
        var n = nishon(e); h = { n: n, x: e.clientX, y: e.clientY, kx: t.k.x, ky: t.k.y, siljidi: false, tur: n.d ? (t.q.kabelda() ? 'ip' : 'qurilma') : n.p || n.k ? 'bosish' : 'kamera', j: t.joy(e) }; if (n.d) { h.dx = t.sim.q[n.d].x - h.j.x; h.dy = t.sim.q[n.d].y - h.j.y; }
      });
      s.addEventListener('pointermove', function (e) {
        var b = bar[e.pointerId], j; if (!b) { if (t.q.kabelda() && t.ipBoshi) { t.ipChiz(t.joy(e)); } return; } b.x = e.clientX; b.y = e.clientY; if (!h) { return; }
        if (h.tur === 'chimdi') { var i = Object.keys(bar), m = Math.hypot(bar[i[0]].x - bar[i[1]].x, bar[i[0]].y - bar[i[1]].y), r = s.getBoundingClientRect(); if (h.m > 0) { t.kattalash(m / h.m, (bar[i[0]].x + bar[i[1]].x) / 2 - r.left, (bar[i[0]].y + bar[i[1]].y) / 2 - r.top); } h.m = m; return; }
        if (!h.siljidi && Math.hypot(e.clientX - h.x, e.clientY - h.y) < 7) { return; }
        if (!h.siljidi) { h.siljidi = true; if (h.tur === 'qurilma') { t.q.surishBoshi(h.n.d); } if (h.tur === 'ip') { t.ipBoshi = h.n.d; } }
        if (h.tur === 'qurilma') { j = t.joy(e); var d = t.sim.q[h.n.d]; if (!d) { return; } d.x = Math.max(-1200, Math.min(2200, Math.round((j.x + h.dx) / 10) * 10)); d.y = Math.max(-900, Math.min(1600, Math.round((j.y + h.dy) / 10) * 10)); t.yangila(); t.kabellar(); }
        else if (h.tur === 'ip') { t.ipChiz(t.joy(e)); } else if (h.tur === 'kamera' || h.tur === 'bosish') { t.k.x = h.kx + e.clientX - h.x; t.k.y = h.ky + e.clientY - h.y; t.kamera(); }
      });
      function tugat(e) {
        if (!bar[e.pointerId]) { return; } delete bar[e.pointerId]; if (!h) { return; } var q = h; if (q.tur === 'chimdi') { if (!Object.keys(bar).length) { h = null; } return; } h = null;
        if (e.type === 'pointercancel') { if (q.tur === 'ip') { t.ipYoq(); } return; }
        if (!q.siljidi) { if (q.n.p) { t.q.kadr(q.n.p); } else if (q.n.d) { t.q.bos(q.n.d); } else if (q.n.k) { t.q.kabelBos(q.n.k, e); } else { t.q.bosh(); } return; }
        if (q.tur === 'qurilma') { t.q.surishOxiri(q.n.d); } if (q.tur === 'ip') { var g = ostida(e); t.ipYoq(); if (g && g !== q.n.d) { t.q.sudrabUla(q.n.d, g); } }
      }
      s.addEventListener('pointerup', tugat); s.addEventListener('pointercancel', tugat);
      s.addEventListener('wheel', function (e) { if (!e.ctrlKey && !t.q.toliq()) { return; } e.preventDefault(); var r = s.getBoundingClientRect(); t.kattalash(Math.exp(-e.deltaY * (e.ctrlKey ? .006 : .0015)), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
      s.addEventListener('keydown', function (e) {
        var n = nishon(e), d = n.d && t.sim.q[n.d], q = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
        if (e.key === 'Enter' || e.key === ' ') { if (n.p) { t.q.kadr(n.p); } else if (n.d) { t.q.bos(n.d); } else if (n.k) { t.q.kabelBos(n.k); } else { return; } e.preventDefault(); }
        else if (d && q) { e.preventDefault(); if (!e.repeat) { t.q.surishBoshi(n.d); } d.x += q[0]; d.y += q[1]; t.yangila(); t.kabellar(); t.q.surishOxiri(n.d); }
        else if (e.key === 'Delete' && (n.d || n.k)) { e.preventDefault(); t.q.ochir(n); }
      });
      if (window.ResizeObserver) { var w0 = 0; new ResizeObserver(function () { var w = s.getBoundingClientRect().width; if (Math.abs(w - w0) > 30) { w0 = w; t.sigdir(); } }).observe(s); }
    },
    ipChiz: function (j) { var d = this.sim.q[this.ipBoshi]; if (d) { this.ipcha.setAttribute('d', 'M' + d.x + ' ' + d.y + 'L' + j.x.toFixed(0) + ' ' + j.y.toFixed(0)); this.svg.classList.add('ulanmoqda'); } },
    ipYoq: function () { this.ipBoshi = null; this.ipcha.setAttribute('d', ''); this.svg.classList.remove('ulanmoqda'); }
  };

  /* Har protokolning o'z shakli bor: rang ajratmaydigan ko'z ham farqlaydi */
  var PF = { arp: 'M0-9 9 0 0 9-9 0z', icmp: 'M-8 0a8 8 0 1 0 16 0a8 8 0 1 0-16 0', dhcp: 'M-7-7h14v14h-14z', rip: 'M-9 0l4.5-8h9l4.5 8-4.5 8h-9z', xato: 'M0-9 9 7H-9z' };
  function turi(f) { return f.tur === 'arp' ? 'arp' : f.d.icmp ? (f.d.icmp.x ? 'xato' : 'icmp') : f.d.dhcp ? 'dhcp' : f.d.rip ? 'rip' : 'icmp'; }
  var Y = window.Yadro;
  window.Chizma = { Sahna: Sahna, belgi: belgi, turi: turi, PF: PF, vlanRang: vlanRang };
})();
