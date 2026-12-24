/* Dars jadvalim: jadvalni rasm qilib chizish (PNG va chop etish uchun bitta chizma). (c) Hakimov B.M. */
(function (G) {
  'use strict';
  const FD = 'Unbounded, Manrope, system-ui, sans-serif', FB = 'Manrope, system-ui, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), ara = (a, b, k) => { a = rgb(a); b = rgb(b); return `rgb(${a.map((x, i) => Math.round(x * k + b[i] * (1 - k))).join()})`; };
  const p2 = m => String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  function kes(c, s, w) { if (c.measureText(s).width <= w) return s; while (s && c.measureText(s + '…').width > w) s = s.slice(0, -1); return s.trimEnd() + '…'; }
  function qatorla(c, s, w, n) { const r = []; let q = ''; for (const z of s.split(/\s+/)) { const y = q ? q + ' ' + z : z; if (c.measureText(y).width <= w || !q) q = y; else { r.push(q); q = z; } } r.push(q); if (r.length > n) { r[n - 1] = r.slice(n - 1).join(' '); r.length = n; } return r.map(x => kes(c, x, w)); }
  // dars turi to'ldirish usuli bilan ajraladi: ekrandagi jadval bilan bir xil
  function toldir(c, o, x, y, w, h, P) {
    const r = 12, yol = () => { c.beginPath(); c.roundRect(x, y, w, h, r); }; yol();
    if (o.tur === 'maruza') { const g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, ara(o.rang, '#101014', .72)); g.addColorStop(1, ara(o.rang, '#101014', .54)); c.fillStyle = g; c.fill(); return '#ffffff'; }
    if (o.tur === 'imtihon') { c.fillStyle = P.matn; c.fill(); c.save(); yol(); c.clip(); c.fillStyle = o.rang; c.fillRect(x, y, w, 7); c.restore(); return P.fon; }
    c.fillStyle = ara(o.rang, P.karta, o.tur === 'mustaqil' ? .05 : .2); c.fill(); c.save(); yol(); c.clip(); c.strokeStyle = c.fillStyle = ara(o.rang, P.karta, .42); c.lineWidth = 2;
    if (o.tur === 'lab') for (let i = -h; i < w; i += 13) { c.beginPath(); c.moveTo(x + i, y + h); c.lineTo(x + i + h, y); c.stroke(); }
    if (o.tur === 'seminar') for (let i = 8; i < w; i += 13) for (let j = 8; j < h; j += 13) { c.beginPath(); c.arc(x + i, y + j, 1.7, 0, 7); c.fill(); }
    c.restore(); c.strokeStyle = ara(o.rang, P.matn, .8); c.lineWidth = 2; if (o.tur === 'mustaqil') c.setLineDash([8, 6]); c.beginPath(); c.roundRect(x + 1, y + 1, w - 2, h - 2, r); c.stroke(); c.setLineDash([]); return P.matn;
  }
  async function chiz(M) {
    if (document.fonts && document.fonts.load) await Promise.all(['700 30px Unbounded', '700 20px Manrope', '500 16px Manrope'].map(f => document.fonts.load(f, M.nom + M.ism + M.dars.map(d => d.fan).join('')))).catch(() => { });
    const P = M.qora ? { fon: '#0b0b0f', karta: '#15151b', matn: '#f3f1ed', xira: '#a39e94', chiz: '#2a2a32' } : { fon: '#ffffff', karta: '#ffffff', matn: '#15151a', xira: '#55524d', chiz: '#d9d6cf' };
    const W = 2000, L = 64, chap = 124, tepa = 236, q = M.q, b = Math.min(q[0].b, ...M.dars.map(d => d.b)), t = Math.max(q[q.length - 1].t, ...M.dars.map(d => d.t)), px = Math.max(1.6, Math.min(2.1, 1010 / (t - b))), H = Math.round(tepa + (t - b) * px + 116);
    const cv = document.createElement('canvas'), k = M.chop ? 1.5 : 1; cv.width = W * k; cv.height = H * k; const c = cv.getContext('2d'); c.scale(k, k); c.fillStyle = P.fon; c.fillRect(0, 0, W, H);
    if (M.qora) { const g = c.createRadialGradient(W * .9, 0, 0, W * .9, 0, 1100); g.addColorStop(0, 'rgba(255,106,43,.2)'); g.addColorStop(1, 'rgba(255,106,43,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    c.textBaseline = 'alphabetic'; c.fillStyle = P.matn; c.font = '700 50px ' + FD; c.fillText(kes(c, M.ism || M.nom, W - 2 * L), L, 100); c.fillStyle = P.xira; c.font = '600 25px ' + FB; c.fillText(kes(c, (M.ism ? M.nom + ' · ' : '') + M.ost, W - 2 * L), L, 144);
    const cw = (W - 2 * L - chap) / M.kun.length, X = i => L + chap + i * cw, Y = m => tepa + (m - b) * px;
    M.kun.forEach((d, i) => { c.fillStyle = P.matn; c.font = '700 24px ' + FB; c.fillText(kes(c, d.nom, cw - 14), X(i) + 6, tepa - 28); if (d.sana) { c.fillStyle = P.xira; c.font = '600 18px ' + FB; const w = c.measureText(d.sana).width; c.fillText(d.sana, X(i) + cw - w - 10, tepa - 28); } });
    q.forEach(p => { c.fillStyle = M.qora ? 'rgba(255,255,255,.035)' : '#f5f3ef'; c.fillRect(L, Y(p.b), W - 2 * L, (p.t - p.b) * px); c.fillStyle = P.matn; c.font = '700 34px ' + FD; c.fillText(p.n, L + 14, Y(p.b) + 44); c.fillStyle = P.xira; c.font = '600 19px ' + FB; c.fillText(p2(p.b), L + 14, Y(p.b) + 76); c.fillText(p2(p.t), L + 14, Y(p.b) + 100); });
    c.strokeStyle = P.chiz; c.lineWidth = 1.5; for (let i = 0; i <= M.kun.length; i++) { c.beginPath(); c.moveTo(X(i), tepa - 60); c.lineTo(X(i), Y(t)); c.stroke(); }
    M.kun.forEach((d, i) => { const l = M.dars.filter(o => o.kun === d.k), y = M.yolak(l); l.forEach(o => {
      const z = y.get(o), w = (cw - 10) / z.n, x = X(i) + 5 + z.y * w, h = (o.t - o.b) * px - 4, yy = Y(o.b) + 2, m = toldir(c, o, x, yy, w - 3, h, P), iw = w - 27; let j = yy + 34;
      c.fillStyle = m; c.font = `700 ${z.n > 1 ? 19 : 23}px ` + FB; for (const s of qatorla(c, o.fan, iw, h > 120 && !(z.n > 1 && h < 150) ? 2 : 1)) { c.fillText(s, x + 13, j); j += 27; }
      c.font = '600 18px ' + FB; c.globalAlpha = .92; for (const s of o.qat) if (j < yy + h - (o.belgi ? 30 : 8)) { c.fillText(kes(c, s, iw), x + 13, j); j += 23; } if (o.belgi && h > 60) { c.font = '700 17px ' + FB; c.fillText(kes(c, o.belgi, iw), x + 13, yy + h - 13); } c.globalAlpha = 1; }); });
    let x = L; const y = H - 44; c.font = '600 19px ' + FB; for (const [k2, n] of M.turlar) { toldir(c, { tur: k2, rang: '#ff7a45' }, x, y - 21, 32, 26, P); c.fillStyle = P.xira; c.fillText(n, x + 42, y); x += 42 + c.measureText(n).width + 34; }
    c.fillStyle = P.xira; const w = c.measureText(M.sayt).width; if (x + w < W - L) c.fillText(M.sayt, W - L - w, y); return cv;
  }
  G.DJ_RASM = { chiz };
})(globalThis);
