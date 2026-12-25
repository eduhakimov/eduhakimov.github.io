/* Dars jadvalim: ADU o'qituvchisi o'z darslarini olishi. Kodni ham, ruxsatni ham server qoidasi tekshiradi:
   bu faylda kod ham, o'qituvchilar ro'yxati ham yo'q va bo'lmasligi kerak. (c) Hakimov B.M. */
(function (G) {
  'use strict';
  const YOL = 'projects/tez-yozish/databases/(default)/documents', KEY = '__dj-adu', w = typeof window !== 'undefined';
  let API = 'https://firestore.googleapis.com/v1/';
  if (w && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) { API = ''; try { const s = localStorage.getItem('__ehk:sinov'); if (s) API = s.split('projects/')[0]; } catch (e) { /* xotira yopiq */ } }   // mahalliy sinov jonli bazaga chiqmaydi
  const xato = (k, m) => Object.assign(new Error(m || 'http ' + k), { kod: k });
  // yozuv nomi: "O‘RINOV A. B." -> "orinov-a-b". baza/ustoz_yasash.py dagi qoida bilan bir xil
  const nomId = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f'"ʻʼ’‘`´]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const kod = () => { try { return localStorage.getItem(KEY) || ''; } catch (e) { return ''; } };
  // to'g'ri kodga server "hujjat yo'q" (404), xatosiga "ruxsat yo'q" (403) deb javob beradi
  async function kodTekshir(k) {
    if (!/^[0-9A-Za-z-]{3,40}$/.test(k)) return false;
    const r = await fetch(API + YOL + '/adukirish/' + encodeURIComponent(k), { cache: 'no-store' });
    if (r.status === 404 || r.ok) { try { localStorage.setItem(KEY, k); } catch (e) { /* bu safar ishlaydi, keyin qayta so'raladi */ } return true; }
    if (r.status === 403) return false; throw xato(r.status);
  }
  function kodUnut() { try { localStorage.removeItem(KEY); } catch (e) { /* xotira yopiq */ } }
  const son = f => f && +(f.integerValue || 0), mat = f => f && f.stringValue || '';
  async function bog() {   // null: hali bog'lanmagan
    try { const f = (await G.SSO.baza('/ustozbog/' + G.SSO.user.uid)).fields; return { i: mat(f.i), h: mat(f.h) }; } catch (e) { if (e.kod === 404) return null; throw e; }
  }
  async function bogla(id) {   // ikki hujjat bitta amalda: biri o'tmasa, ikkinchisi ham yozilmaydi
    const u = G.SSO.user, m = s => ({ stringValue: s }), yangi = { exists: false };
    await G.SSO.baza(':commit', { writes: [
      { update: { name: YOL + '/ustozbog/' + u.uid, fields: { i: m(id), k: m(kod()), h: m('ok'), e: m((u.email || '').toLowerCase()), n: m(String(u.name || '').slice(0, 60)), t: { integerValue: String(Date.now()) } } }, currentDocument: yangi },
      { update: { name: YOL + '/ustozegasi/' + id, fields: { u: m(u.uid) } }, currentDocument: yangi }] });
  }
  async function darslar(id) { const f = (await G.SSO.baza('/ustozdars/' + id)).fields; return ochish({ n: mat(f.n), f: mat(f.f), s: mat(f.s), d: mat(f.d), t: son(f.t) }); }
  // d: [[kun, para, dual, fan, tur, [[guruh, son]], xona, bino, haftalar biti], ...]
  function ochish(x) {
    let l = []; try { l = JSON.parse(x.d); } catch (e) { /* buzuq yozuv: bo'sh ro'yxat */ }
    const hafta = x.s.split(',').filter(s => /^\d{4}-\d\d-\d\d$/.test(s)), M = (s, n) => String(s == null ? '' : s).slice(0, n || 200);
    return { nom: x.n, kafedra: x.f, hafta, dars: (Array.isArray(l) ? l : []).filter(q => Array.isArray(q) && q[0] >= 1 && q[0] <= 7 && q[1] >= 1 && q[1] <= 14 && q[3]).slice(0, 200).map(q => ({ kun: +q[0], para: +q[1], dual: q[2] ? 1 : 0, fan: M(q[3]), tur: ['maruza', 'amaliy', 'lab', 'seminar'].includes(q[4]) ? q[4] : 'maruza', guruhlar: (Array.isArray(q[5]) ? q[5] : []).slice(0, 30).map(g => ({ nom: M(g[0]), sigim: +g[1] || 0 })), xona: M(q[6]), bino: M(q[7]), h: hafta.filter((_, i) => q[8] >> i & 1) })) };
  }
  // hamma haftada bo'lgan dars "har", bittasida bo'lgani o'sha haftaning toq yoki juftligi. Bu taxmin: o'qituvchi tasdiqlaydi
  function takror(DJ, sem, d, hammasi) {
    if (!d.h.length || d.h.length === hammasi.length) return 'har';
    const l = new Set(d.h.map(s => DJ.toqmi(sem, DJ.hafta(sem, s)))); return l.size > 1 ? 'har' : l.has(true) ? 'toq' : 'juft';
  }
  G.DJ_U = { kod, kodTekshir, kodUnut, bog, bogla, darslar, ochish, nomId, takror };
  if (typeof module !== 'undefined' && module.exports) module.exports = G.DJ_U;
})(typeof globalThis !== 'undefined' ? globalThis : this);
