/* Dars jadvalim: Excel, Word yoki Google Sheets'dan nusxalangan jadvalni o'qish. (c) Hakimov B.M.
   Ikki ko'rinishni taniydi: 1) to'r (ustunlar hafta kunlari, qatorlar paralar yoki aksincha); 2) ro'yxat (har qatorda bitta dars, sarlavhali). */
(function (G) {
  'use strict';
  const I = G.DJ_ICS || require('./ics.js'), past = I.past;
  const KUN = [[/^(dush|du$|mon|пон|пн|周一|星期一)/, 1], [/^(sesh|se$|tue|вт|周二|星期二)/, 2], [/^(chor|cho$|ch$|wed|ср|周三|星期三)/, 3], [/^(pay|pa$|thu|чет|чт|周四|星期四)/, 4], [/^(jum|ju$|fri|пят|пт|周五|星期五)/, 5], [/^(shan|sha$|sh$|sat|суб|сб|周六|星期六)/, 6], [/^(yak|ya$|sun|вос|вс|周日|星期日)/, 7]];
  const kunTop = s => { s = past(s).replace(/[.:]/g, ''); const k = KUN.find(x => x[0].test(s)); return k && s.length < 14 ? k[1] : 0; };
  const HAFTA = s => /surat|toq|\bodd\b|неч[её]т|числит|单周/.test(s) ? 'toq' : /maxraj|mahraj|juft|\beven\b|ч[её]тн|знамен|双周/.test(s) ? 'juft' : null;
  function kataklar(t) {   // qo'shtirnoq ichidagi yangi qatorlarni ham tushunadi
    const r = [[]]; let c = '', q = false; t = String(t).replace(/\r\n?/g, '\n').replace(/\n+$/, '');
    const sep = t.includes('\t') ? '\t' : t.split('\n')[0].includes(';') ? ';' : '\t';
    for (let i = 0; i < t.length; i++) {
      const x = t[i];
      if (q) { if (x === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; }
      else if (x === '"' && !c) q = true; else if (x === sep) { r[r.length - 1].push(c.trim()); c = ''; } else if (x === '\n') { r[r.length - 1].push(c.trim()); r.push([]); c = ''; } else c += x;
    }
    r[r.length - 1].push(c.trim()); return r;
  }
  const paraTop = (s, q) => { s = past(s); const v = /(\d{1,2})[:.](\d\d)/.exec(s); if (v) { const m = +v[1] * 60 + +v[2]; let y = 0; q.forEach((p, i) => { if (Math.abs(p.b - m) < Math.abs(q[y].b - m)) y = i; }); return y + 1; } const r = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8 }[s.replace(/[^ivx]/g, '')], n = /^\D{0,8}(\d{1,2})\b/.exec(s); return n && +n[1] >= 1 && +n[1] <= 14 ? +n[1] : r || 0; };
  const XONA = /xona|\baud|auditoriya|ауд|каб|\broom|\bhall|zal\b|教室|室$/, GURUH = /guruh|group|груп|гр\.|班|^[a-zа-яё]{0,6}\s?-?\s?\d{2,4}(\s?-\s?\d{1,3})?[a-zа-яё]?$/i;
  function katak(s) {   // bitta katakdagi matn: fan, tur, guruh, xona, hafta
    const o = { fan: '', tur: '', guruh: [], xona: '', hafta: 'har' }, h = HAFTA(past(s)); if (h) o.hafta = h;
    o.tur = I.turTop(s) || '';
    const q = s.replace(/\(([^)]*)\)/g, '\n$1\n')
      .replace(/((?:aud\.|ауд\.|каб\.|room|гр\.|группа|group) ?№? ?\d[\d\p{L}-]*)/giu, '\n$1\n').replace(/((?:\p{L}{1,6}-?)?\d[\d\p{L}-]*? ?-? ?(?:guruh|xona|auditoriya|кабинет|教室|班)(?!\p{L}))/giu, '\n$1\n')   // bitta qatorda bo'lsa ham guruh va xona ajraladi
      .split(/[\n;|/,]+/).map(x => x.trim()).filter(Boolean), qolgan = [];
    for (const x of q) {
      const p = past(x);
      if (HAFTA(p) && p.length < 16) continue;
      if (I.turTop(x) && p.split(' ').length <= 2 && p.length < 22) continue;
      if (XONA.test(p)) { o.xona = x.replace(/[\s-]*(xona|auditoriya|aud\.?|ауд\.?|каб\.?|room)\s*/i, ' ').trim() || x; continue; }
      if (qolgan.length && GURUH.test(p)) { o.guruh.push(x.replace(/^(гр\.|группа|group)\s*/i, '').replace(/\s*-?\s*guruh\s*$/i, '').trim()); continue; }
      qolgan.push(x);
    }
    o.fan = qolgan.shift() || ''; if (!o.xona && qolgan.length && /^\d{1,4}[a-zа-я]?$/i.test(qolgan[qolgan.length - 1])) o.xona = qolgan.pop();
    if (!o.xona && o.guruh.length > 1 && /^\d{1,4}$/.test(o.guruh[o.guruh.length - 1]) && !/^\d+$/.test(o.guruh[0])) o.xona = o.guruh.pop();
    return o;
  }
  const SAR = { kun: /^(kun|hafta kuni|day|день|星期)/, para: /^(para|juftlik|vaqt|soat|time|period|пара|время|节)/, fan: /^(fan|dars|subject|course|предмет|дисц|课程|科目)/, tur: /^(tur|type|вид|тип|类型)/, guruh: /^(guruh|group|груп|班)/, xona: /^(xona|aud|room|каб|教室)/, hafta: /^(hafta|week|недел|周)/ };
  function oqi(matn, q) {   // -> {tur:'tor'|'royxat', darslar:[{kun, para, fan, tur, guruh, xona, hafta}]} yoki null
    const K = kataklar(matn), r = []; if (!K.length || (K.length < 2 && K[0].length < 2)) return null;
    for (let i = 0; i < Math.min(4, K.length); i++) {                                     // ro'yxat
      const u = {}; K[i].forEach((x, j) => { const p = past(x); for (const k of ['kun', 'para', 'fan', 'tur', 'guruh', 'xona', 'hafta']) if (!(k in u) && SAR[k].test(p)) { u[k] = j; break; } });
      if (!('kun' in u && 'para' in u && 'fan' in u)) continue;
      let kun = 0; for (const s of K.slice(i + 1)) { const g = k => (k in u ? s[u[k]] || '' : ''); kun = kunTop(g('kun')) || (g('kun') ? 0 : kun); const p = paraTop(g('para'), q), f = g('fan'); if (kun && p && f) r.push({ kun, para: p, fan: f, tur: I.turTop(g('tur')) || I.turTop(f) || 'maruza', guruh: g('guruh').split(/\s*[,;]\s*/).filter(Boolean), xona: g('xona'), hafta: HAFTA(past(g('hafta'))) || 'har' }); }
      return r.length ? { tur: 'royxat', darslar: r } : null;
    }
    const yoz = (kun, para, s) => { if (!s || /^[-–—.\s]*$/.test(s)) return; const x = katak(s); if (x.fan) r.push({ kun, para, ...x, tur: x.tur || 'maruza' }); };
    for (let i = 0; i < Math.min(5, K.length); i++) {                                     // to'r: kunlar tepada
      const u = K[i].map(kunTop); if (u.filter(Boolean).length < 2) continue;
      let p = 0; for (const s of K.slice(i + 1)) { const c = s.slice(0, u.findIndex(Boolean)); let y = 0; for (const z of c) y = y || paraTop(z, q); p = y || p + 1; s.forEach((x, j) => { if (u[j]) yoz(u[j], p, x); }); }
      return r.length ? { tur: 'tor', darslar: r } : null;
    }
    const kl = K.map(s => kunTop(s[0] || ''));                                            // to'r: kunlar yonda
    if (kl.filter(Boolean).length >= 2) {
      const b = kl.findIndex(Boolean), sar = b > 0 ? K[b - 1] : []; let kun = 0;
      K.slice(b).forEach((s, i) => { kun = kl[b + i] || kun; s.forEach((x, j) => { if (j) yoz(kun, paraTop(sar[j] || '', q) || j, x); }); });
      return r.length ? { tur: 'tor', darslar: r } : null;
    }
    return null;
  }
  G.DJ_OQI = { oqi, kataklar, katak, kunTop };
  if (typeof module !== 'undefined' && module.exports) module.exports = G.DJ_OQI;
})(typeof globalThis !== 'undefined' ? globalThis : this);
