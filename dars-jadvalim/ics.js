/* Dars jadvalim: kalendar tadbirlari. Holat -> tadbirlar -> .ics va orqaga; Google ulanishi ham shu tadbirlardan foydalanadi. (c) Hakimov B.M.
   Tadbir: {id, sarlavha, joy, izoh, sana, b, t, inter (0 bir marta, 1 har hafta, 2 hafta oralab), oxir, ex:[sana], alm:[{asl, sana, b, t, sarlavha, joy, izoh}], meta}
   Asos: RFC 5545. UID darsning o'z raqamidan olinadi, shuning uchun qayta import qilinganda yangilanadi, takrorlanmaydi. */
(function (G) {
  'use strict';
  const DJ = G.DJ || require('./yadro.js'), DOM = '@dars-jadvalim.eduhakimov.github.io', TZ = 'Asia/Tashkent';
  const { top, qosh, farq, hk, hafta, sanami } = DJ;

  /* ---------- holatdan tadbirlar ---------- */
  function matn(S, o, L) {
    const f = top(S.fanlar, o.fan) || { nom: '?' }, x = top(S.xonalar, o.xona), bi = x && top(S.binolar, x.bino), g = (o.guruhlar || []).map(i => (top(S.guruhlar, i) || {}).nom).filter(Boolean);
    const sarlavha = f.nom + ' (' + (L.tur[o.tur] || o.tur) + ')' + (g.length ? ' ' + g.join(', ') : ''), joy = [x && x.nom, bi && bi.nom].filter(Boolean).join(', ');
    return { sarlavha, joy, izoh: o.izoh || '', meta: { f: f.nom, t: o.tur, g, x: x ? x.nom : '', b: bi ? bi.nom : '', s: sarlavha, l: joy } };
  }
  function tadbirlar(S, L) {
    const m = new Map(), r = [];
    for (const o of DJ.hodisalar(S)) { if (!m.has(o.id)) m.set(o.id, new Map()); m.get(o.id).set(o.asl, o); }
    for (const d of S.darslar) {
      const h = m.get(d.id); if (!h) continue;
      const q = DJ.vaqt(S, d), a = [...h.keys()].sort(), T = { id: d.id, ...matn(S, d, L), sana: '', b: q.b, t: q.t, inter: 0, oxir: '', ex: [], alm: [] };
      if (d.bir) { T.sana = d.bir; T.oxir = d.bir; r.push(T); continue; }
      const yoq = a.filter(s => !DJ.sanaladi(h.get(s))), bor = a.filter(s => DJ.sanaladi(h.get(s)));
      if (!bor.length) continue;
      T.sana = bor[0]; T.oxir = bor[bor.length - 1]; T.inter = d.hafta === 'har' || !d.hafta ? 1 : 2;
      T.ex = yoq.filter(s => s > T.sana && s < T.oxir);
      for (const s of bor) { const o = h.get(s); if (o.holat !== 'kochgan' && o.holat !== 'ozgargan') continue; const x = matn(S, o, L); T.alm.push({ asl: s, sana: o.sana, b: o.b, t: o.t, ...x }); }
      r.push(T);
    }
    return r;
  }

  /* ---------- .ics yozish ---------- */
  const qoch = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  const p2 = n => String(n).padStart(2, '0');
  const lok = (s, m) => s.replace(/-/g, '') + 'T' + p2(Math.floor(m / 60)) + p2(m % 60) + '00';
  const utc = (s, m) => new Date(DJ.ms(s) + (m - 300) * 6e4).toISOString().replace(/[-:]|\.\d{3}/g, '');
  const KUNLAR = ['', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
  function bayt(c) { const k = c.codePointAt(0); return k < 128 ? 1 : k < 2048 ? 2 : k < 65536 ? 3 : 4; }
  function bukla(q) { let r = '', n = 0; for (const c of q) { const b = bayt(c); if (n + b > 75) { r += '\r\n '; n = 1; } r += c; n += b; } return r; }   // 75 baytdan uzun qator bo'linadi
  const qoida = T => 'FREQ=WEEKLY' + (T.inter > 1 ? ';INTERVAL=' + T.inter : '') + ';WKST=MO;UNTIL=' + utc(T.oxir, T.b) + ';BYDAY=' + KUNLAR[hk(T.sana)];
  function icsYoz(S, L, hz) {
    const T = tadbirlar(S, L), Q = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Eduhakimov//Dars jadvalim//UZ', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:' + qoch(L.nom), 'X-WR-TIMEZONE:' + TZ,
      'BEGIN:VTIMEZONE', 'TZID:' + TZ, 'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0500', 'TZOFFSETTO:+0500', 'TZNAME:+05', 'END:STANDARD', 'END:VTIMEZONE'];
    const muhr = new Date(hz == null ? Date.now() : hz).toISOString().replace(/[-:]|\.\d{3}/g, ''), seq = S.icsN + 1;
    const voqea = (uid, x, qosh) => {
      Q.push('BEGIN:VEVENT', 'UID:' + uid, 'DTSTAMP:' + muhr, 'LAST-MODIFIED:' + muhr, 'SEQUENCE:' + seq, ...qosh, `DTSTART;TZID=${TZ}:` + lok(x.sana, x.b), `DTEND;TZID=${TZ}:` + lok(x.sana, x.t), 'SUMMARY:' + qoch(x.sarlavha));
      if (x.joy) Q.push('LOCATION:' + qoch(x.joy)); if (x.izoh) Q.push('DESCRIPTION:' + qoch(x.izoh));
      if (x.meta) Q.push('X-DARS-JADVALIM:' + qoch(JSON.stringify(x.meta)));
    };
    const tugat = x => { Q.push('STATUS:CONFIRMED'); if (S.eslatma > 0) Q.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + qoch(x.sarlavha), 'TRIGGER:-PT' + S.eslatma + 'M', 'END:VALARM'); Q.push('END:VEVENT'); };
    for (const t of T) {
      const uid = t.id + DOM, q = [];
      if (t.inter) { q.push('RRULE:' + qoida(t)); if (t.ex.length) q.push(`EXDATE;TZID=${TZ}:` + t.ex.map(s => lok(s, t.b)).join(',')); }
      voqea(uid, t, q); tugat(t);
      for (const a of t.alm) { voqea(uid, a, [`RECURRENCE-ID;TZID=${TZ}:` + lok(a.asl, t.b)]); tugat(a); }
    }
    // avval chiqarilib, keyin o'chirilgan darslar: buni tushunadigan kalendarlar ularni ham olib tashlaydi
    for (const id in S.icsOldin || {}) if (!T.some(t => t.id === id)) { voqea(id + DOM, { ...S.icsOldin[id] }, []); Q.push('STATUS:CANCELLED', 'END:VEVENT'); }
    Q.push('END:VCALENDAR');
    const oldin = { ...(S.icsOldin || {}) }; for (const t of T) oldin[t.id] = { sana: t.sana, b: t.b, t: t.t, sarlavha: t.sarlavha };
    return { matn: Q.map(bukla).join('\r\n') + '\r\n', soni: T.length, S: { ...S, icsN: seq, icsOldin: oldin } };
  }

  /* ---------- .ics o'qish ---------- */
  const och = s => s.replace(/\\([\\;,nN])/g, (m, c) => c === 'n' || c === 'N' ? '\n' : c);
  // devor vaqtini Toshkent vaqtiga o'tkazadi
  function zona(y, mo, d, h, mi, tz) {
    const u = Date.UTC(y, mo - 1, d, h, mi);
    if (tz === 'Z') return u + 5 * 36e5;
    if (!tz || /Tashkent|Samarkand|West Asia/i.test(tz)) return u;
    try {
      const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' });
      const o = x => { const p = {}; f.formatToParts(x).forEach(i => { p[i.type] = +i.value; }); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - x; };
      let x = u - o(u); x = u - o(x); return x + 5 * 36e5;
    } catch (e) { return u; }
  }
  function vaqtOqi(v, tz) {
    const m = /^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z)?)?$/.exec(v.trim()); if (!m) return null;
    if (!m[4]) { const s = `${m[1]}-${m[2]}-${m[3]}`; return sanami(s) ? { sana: s, daq: 0, kun: true } : null; }
    const x = new Date(zona(+m[1], +m[2], +m[3], +m[4], +m[5], m[7] ? 'Z' : tz)); if (isNaN(x)) return null;
    return { sana: x.toISOString().slice(0, 10), daq: x.getUTCHours() * 60 + x.getUTCMinutes() };
  }
  function davom(v) { const m = /^P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:\d+S)?)?$/.exec(v || ''); return m ? (+m[1] || 0) * 10080 + (+m[2] || 0) * 1440 + (+m[3] || 0) * 60 + (+m[4] || 0) : 0; }
  function sanalar(R, sana, chek) {   // RRULE ni sanalarga yoyadi (kunlik, haftalik, oylik)
    const f = R.FREQ, n = Math.max(1, +R.INTERVAL || 1), son = +R.COUNT || 1e9, u = R.UNTIL ? vaqtOqi(R.UNTIL) : null, tug = u && u.sana < chek ? u.sana : chek, r = [];
    if (f === 'DAILY') for (let s = sana, k = 0; s <= tug && k < son && r.length < 500; s = qosh(s, n)) { if (R.BYDAY && !R.BYDAY.split(',').includes(KUNLAR[hk(s)])) continue; r.push(s); k++; }
    else if (f === 'WEEKLY') {
      const kun = (R.BYDAY ? R.BYDAY.split(',').map(x => KUNLAR.indexOf(x)) : [hk(sana)]).filter(x => x > 0).sort((a, b) => a - b); let k = 0;
      if (kun.length) for (let h = DJ.dush(sana); h <= tug && k < son && r.length < 500; h = qosh(h, 7 * n)) for (const x of kun) { const s = qosh(h, x - 1); if (s < sana || s > tug || k >= son) continue; r.push(s); k++; }
    } else if (f === 'MONTHLY' && !R.BYDAY) for (let i = 0, k = 0; k < son && i < 60; i += n) { const y = new Date(Date.UTC(+sana.slice(0, 4), +sana.slice(5, 7) - 1 + i, +sana.slice(8))).toISOString().slice(0, 10); if (y > tug) break; if (y.slice(8) === sana.slice(8)) { r.push(y); k++; } }
    else return null;
    return r;
  }
  function icsOqi(txt, chek) {
    const q = String(txt).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replace(/\n[ \t]/g, '').split('\n'), V = []; let e = null, ich = 0, bor = false;
    for (const s of q) {
      const m = /^([\w-]+)((?:;[^:;="]+=(?:"[^"]*"|[^:;"]*))*):([\s\S]*)$/.exec(s); if (!m) continue;
      const k = m[1].toUpperCase(), v = m[3], par = {}; m[2].replace(/;([^=]+)=("[^"]*"|[^;]*)/g, (a, b, c) => { par[b.toUpperCase()] = c.replace(/^"|"$/g, ''); });
      if (k === 'BEGIN' && v === 'VCALENDAR') bor = true;
      if (k === 'BEGIN' && v === 'VEVENT') { e = { ex: [] }; ich = 0; continue; }
      if (!e) continue;
      if (k === 'BEGIN') { ich++; continue; } if (k === 'END' && v !== 'VEVENT') { ich--; continue; } if (ich) continue;
      if (k === 'END') { V.push(e); e = null; continue; }
      if (k === 'EXDATE') v.split(',').forEach(x => { const t = vaqtOqi(x, par.TZID); if (t) e.ex.push(t.sana); });
      else if (k === 'DTSTART' || k === 'DTEND' || k === 'RECURRENCE-ID') e[k] = vaqtOqi(v, par.TZID);
      else if (['UID', 'SUMMARY', 'LOCATION', 'DESCRIPTION', 'STATUS', 'X-DARS-JADVALIM'].includes(k)) e[k] = och(v);
      else if (k === 'RRULE' || k === 'DURATION') e[k] = v;
    }
    if (!bor) return null;
    const R = { tadbir: [], kunlik: 0, xato: 0, bekor: [] };
    const asos = x => { const b = x.DTSTART; let t = x.DTEND ? farq(b.sana, x.DTEND.sana) * 1440 + x.DTEND.daq : b.daq + davom(x.DURATION); if (!(t > b.daq)) t = b.daq + 60; if (t > 1440) t = 1440;
      let meta = null; try { meta = JSON.parse(x['X-DARS-JADVALIM'] || 'null'); } catch (z) { /* o'qib bo'lmadi */ }
      return { sana: b.sana, b: b.daq, t, sarlavha: (x.SUMMARY || '?').trim(), joy: (x.LOCATION || '').trim(), izoh: (x.DESCRIPTION || '').trim(), meta }; };
    for (const x of V) {
      if (x['RECURRENCE-ID']) continue; if (!x.DTSTART) { R.xato++; continue; } if (x.DTSTART.kun) { R.kunlik++; continue; }
      const id = idOl(x.UID || (x.SUMMARY + x.DTSTART.sana + x.DTSTART.daq));
      if (x.STATUS === 'CANCELLED') { R.bekor.push(id); continue; }
      const a = asos(x), alm = V.filter(y => y['RECURRENCE-ID'] && y.UID === x.UID);
      R.tadbir.push(...yoy(id, a, x.RRULE, x.ex.concat(alm.filter(y => y.STATUS === 'CANCELLED').map(y => y['RECURRENCE-ID'].sana)), alm.filter(y => y.STATUS !== 'CANCELLED' && y.DTSTART && !y.DTSTART.kun).map(y => ({ asl: y['RECURRENCE-ID'].sana, ...asos(y) })), chek) || (R.xato++, []));
    }
    return R;
  }
  function idOl(uid) { if (uid.endsWith(DOM)) { const i = uid.slice(0, -DOM.length); if (/^[\w-]{1,80}$/.test(i)) return i; } let a = 2166136261, b = 5381; for (const c of uid) { const k = c.codePointAt(0); a = Math.imul(a ^ k, 16777619) >>> 0; b = (Math.imul(b, 33) + k) >>> 0; } return 'x' + a.toString(32) + b.toString(32); }
  // bitta takrorlanuvchi tadbirni hafta kunlari bo'yicha qatorlarga ajratadi; bir tekis bo'lmasa, alohida darslar qiladi
  function yoy(id, a, rr, ex, alm, chek) {
    if (!rr) return [{ id, ...a, inter: 0, oxir: a.sana, ex: [], alm: [] }];
    const R = {}; rr.split(';').forEach(p => { const [k, v] = p.split('='); R[k.toUpperCase()] = v; });
    const s = sanalar(R, a.sana, chek || '2100-01-01'); if (!s) return null;
    const g = {}; s.forEach(x => { (g[hk(x)] = g[hk(x)] || []).push(x); });
    const kun = Object.keys(g), r = [];
    for (const k of kun) {
      const l = g[k], f = l.length > 1 ? farq(l[0], l[1]) : 7, tekis = (f === 7 || f === 14) && l.every((x, i) => !i || farq(l[i - 1], x) === f), i0 = kun.length > 1 ? id + '-' + k : id;
      const e = l.filter(x => ex.includes(x)), m = alm.filter(x => l.includes(x.asl));
      if (tekis) r.push({ id: i0, ...a, sana: l[0], inter: f / 7, oxir: l[l.length - 1], ex: e, alm: m });
      else l.forEach(x => { if (e.includes(x)) return; const y = m.find(z => z.asl === x); r.push({ id: i0 + '-' + x, ...(y || { ...a, sana: x }), inter: 0, oxir: x, ex: [], alm: [] }); });
    }
    return r;
  }

  /* ---------- solishtirish izi va holatga qabul qilish ---------- */
  function iz(T) {
    const q = x => [x.sana, x.b, x.t, x.sarlavha, x.joy || '', x.izoh || ''], b1 = T.inter && T.sana === T.oxir ? 0 : T.inter;   // bitta darsli takrorlanish oddiy darsga teng
    return JSON.stringify([q(T), b1, T.oxir, T.ex.filter(s => s > T.sana && s < T.oxir).sort(), T.alm.map(a => [a.asl, ...q(a)]).filter(a => JSON.stringify(a.slice(1)) !== JSON.stringify([a[0], T.b, T.t, T.sarlavha, T.joy || '', T.izoh || ''])).sort((a, c) => a[0] < c[0] ? -1 : 1)]);
  }
  const past = s => String(s || '').toLowerCase().replace(/[’‘ʻʼ`´]/g, "'").replace(/\s+/g, ' ').trim();
  function nomdan(l, nom, yarat) { nom = String(nom || '').trim(); if (!nom) return ''; const x = l.find(i => past(i.nom) === past(nom)); if (x) return x.id; const y = yarat(nom); l.push(y); return y.id; }
  const TUR = [['maruza', /ma'?ruza|lecture|\blec\b|лекц|讲座|讲课|大课/], ['lab', /lab|лаб|实验/], ['amaliy', /amal|pract|практ|实践|练习/], ['seminar', /semin|семин|研讨/], ['mustaqil', /mustaqil|self.?study|самост|自习|自主/], ['imtihon', /imtih|exam|nazorat|экзам|зач[её]т|考试/]];
  function turTop(s) { s = past(s); const x = TUR.find(t => t[1].test(s)); return x ? x[0] : null; }
  function maydon(Y, x, eski) {   // matnlardan fan, tur, guruh va xonani topadi; yo'q bo'lsa ro'yxatga qo'shadi
    const m = x.meta && typeof x.meta === 'object' ? x.meta : null, r = {};
    const fan = n => nomdan(Y.fanlar, n, nom => ({ id: DJ.yangiId(), nom, qisqa: '', rang: DJ.RANGLAR[Y.fanlar.length % DJ.RANGLAR.length] }));
    const guruh = n => nomdan(Y.guruhlar, n, nom => ({ id: DJ.yangiId(), nom, son: 0 }));
    if (m && m.f && m.s === x.sarlavha) { r.fan = fan(m.f); r.tur = DJ.TURLAR.includes(m.t) ? m.t : 'maruza'; r.guruhlar = (Array.isArray(m.g) ? m.g : []).map(guruh).filter(Boolean); }
    else {
      const q = /^(.*?)\s*\(([^()]+)\)\s*(.*)$/.exec(x.sarlavha), t = q && turTop(q[2]);
      r.fan = fan(t ? q[1] : x.sarlavha); r.tur = t || turTop(x.sarlavha) || (eski && eski.tur) || 'maruza'; r.guruhlar = t && q[3] ? q[3].split(/\s*,\s*/).filter(Boolean).map(guruh) : (eski && eski.guruhlar) || [];
    }
    let xn = x.joy, bn = ''; if (m && m.l === x.joy) { xn = m.x; bn = m.b || ''; } else { const j = x.joy.split(/\s*,\s*/); if (j.length === 2) { xn = j[0]; bn = j[1]; } }
    const bi = nomdan(Y.binolar, bn, nom => ({ id: DJ.yangiId(), nom }));
    const xb = xn && Y.xonalar.find(i => past(i.nom) === past(xn) && (!bi || i.bino === bi));
    r.xona = xb ? xb.id : xn ? (Y.xonalar.push({ id: DJ.yangiId(), nom: xn, bino: bi, sigim: 0 }), Y.xonalar[Y.xonalar.length - 1].id) : '';
    r.izoh = x.izoh || ''; return r;
  }
  function qabul(S, T, L) {   // {S, yangi, yangilandi, bir, tashqari}: id bo'yicha, shuning uchun takror kiritilganda ikkilanmaydi
    const Y = DJ.nusxa(S), r = { yangi: 0, yangilandi: 0, bir: 0, tashqari: 0 }, bizda = new Map(tadbirlar(S, L).map(t => [t.id, iz(t)]));
    for (const t of T) {
      if (bizda.get(t.id) === iz(t)) { r.bir++; continue; }
      const i = Y.darslar.findIndex(d => d.id === t.id), eski = i >= 0 ? Y.darslar[i] : null;
      const sem = (eski && Y.semestrlar.find(s => s.id === eski.sem && t.sana <= s.tug && t.oxir >= s.bosh)) || Y.semestrlar.find(s => t.sana <= s.tug && t.oxir >= s.bosh);
      if (!sem) { r.tashqari++; continue; }
      const d = { id: t.id, sem: sem.id, ...maydon(Y, t, eski), ...DJ.paraTop(Y, t.b, t.t), hafta: 'har', danH: null, gachaH: null, ist: {} };
      // vaqt o'zgarmagan bo'lsa, darsning o'z andozasi saqlanadi
      if (eski) { const v = DJ.vaqt(S, eski); if (v.b === t.b && v.t === t.t) Object.assign(d, { andoza: eski.andoza, para: eski.para, son: eski.son, v: eski.v }); }
      if (!t.inter || (t.sana === t.oxir && !(eski && !eski.bir))) { const a = t.alm[0]; d.bir = a ? a.sana : t.sana; if (a) Object.assign(d, maydon(Y, a, d), DJ.paraTop(Y, a.b, a.t)); }
      else {
        d.kun = hk(t.sana); if (t.inter === 2) d.hafta = DJ.toqmi(sem, hafta(sem, t.sana)) ? 'toq' : 'juft';
        else if (eski && t.sana === t.oxir && eski.hafta) d.hafta = eski.hafta;
        const Z = { ...Y, darslar: [] }, hammasi = DJ.aslSanalar(Z, d), bay = DJ.bayramlar(Z), kerak = hammasi.filter(s => s >= t.sana && s <= t.oxir);
        // chetdagi bayramlar ham hisobga olinadi: qator semestrni to'liq qoplasa, hafta chegarasi qo'yilmaydi
        if (hammasi.some(s => s < t.sana && !bay.has(s))) d.danH = hafta(sem, t.sana);
        if (hammasi.some(s => s > t.oxir && !bay.has(s))) d.gachaH = hafta(sem, t.oxir);
        for (const s of kerak) {
          const a = t.alm.find(z => z.asl === s);
          if (a) { const e = { ...maydon(Y, a, d), ...DJ.paraTop(Y, a.b, a.t) }; for (const k in e) if (JSON.stringify(e[k] == null ? '' : e[k]) === JSON.stringify(d[k] == null ? '' : d[k])) delete e[k]; if (a.sana !== s || bay.has(s)) e.sana = a.sana; if (Object.keys(e).length) d.ist[s] = e; }
          else if (t.ex.includes(s)) { if (!bay.has(s)) d.ist[s] = { bekor: true }; }
          else if (bay.has(s)) d.ist[s] = { sana: s };              // kalendarda bayram kuni ham dars turibdi
        }
      }
      if (i >= 0) { Y.darslar[i] = d; r.yangilandi++; } else { Y.darslar.push(d); r.yangi++; }
    }
    r.S = Y; return r;
  }

  G.DJ_ICS = { DOM, TZ, tadbirlar, icsYoz, icsOqi, qabul, iz, yoy, lok, utc, qoida, turTop, nomdan, past, vaqtOqi };
  if (typeof module !== 'undefined' && module.exports) module.exports = G.DJ_ICS;
})(typeof globalThis !== 'undefined' ? globalThis : this);
