// Mantiq sinovlari: node --test sinov/yadro.test.mjs
import test from 'node:test'; import assert from 'node:assert/strict'; import { createRequire } from 'node:module';
const rq = createRequire(import.meta.url), DJ = rq('../yadro.js'), I = rq('../ics.js'), O = rq('../oqi.js'), GG = rq('../google.js');
const L = { nom: 'Dars jadvali', tur: { maruza: "ma'ruza", amaliy: 'amaliy', lab: 'laboratoriya', seminar: 'seminar', mustaqil: 'mustaqil ish', imtihon: 'imtihon' } };
const eq = assert.equal, deq = assert.deepEqual;
// 2027-02-01 dushanba; 16 hafta, 2027-05-22 shanba
function asos() {
  const S = DJ.boshHolat(); Object.assign(S.semestrlar[0], { id: 'sem1', bosh: '2027-02-01', tug: '2027-05-22' }); S.sem = 'sem1'; S.andozalar[0].id = 'a1';
  S.fanlar = [{ id: 'f1', nom: 'Rangshunoslik', qisqa: 'Rang', rang: '#ff7a45' }, { id: 'f2', nom: "Shrift; kompozitsiya, uslub", qisqa: '', rang: '#3b9eff' }];
  S.guruhlar = [{ id: 'g1', nom: '301', son: 25 }, { id: 'g2', nom: '302', son: 28 }]; S.binolar = [{ id: 'b1', nom: '1-bino' }, { id: 'b2', nom: '2-bino' }];
  S.xonalar = [{ id: 'x1', nom: '214', bino: 'b1', sigim: 30 }, { id: 'x2', nom: '105', bino: 'b2', sigim: 60 }]; return S;
}
const d = (S, x) => { S.darslar.push({ id: 'd' + (S.darslar.length + 1), sem: 'sem1', fan: 'f1', tur: 'maruza', guruhlar: ['g1'], xona: 'x1', andoza: 'a1', para: 1, son: 1, v: null, izoh: '', hafta: 'har', danH: null, gachaH: null, ist: {}, kun: 1, ...x }); return S.darslar.at(-1); };
const sanalar = (S, id) => DJ.hodisalar(S).filter(o => o.id === id && DJ.sanaladi(o)).map(o => o.sana);
const korinish = S => DJ.hodisalar(S).filter(DJ.sanaladi).map(o => [o.sana, o.b, o.t, (S.fanlar.find(f => f.id === o.fan) || {}).nom, o.tur, (o.guruhlar || []).map(g => S.guruhlar.find(z => z.id === g).nom).join(), (S.xonalar.find(x => x.id === o.xona) || {}).nom || '', o.izoh].join('|')).sort();

test("sana amallari", () => { eq(DJ.hk('2027-02-01'), 1); eq(DJ.hk('2027-02-07'), 7); eq(DJ.dush('2027-02-07'), '2027-02-01'); eq(DJ.qosh('2028-02-28', 1), '2028-02-29'); eq(DJ.farq('2027-02-28', '2027-03-01'), 1); eq(DJ.sanami('2027-02-30'), false); eq(DJ.soat(DJ.daq('8:05')), '08:05'); eq(DJ.daq('25:00'), null); deq(DJ.toshkent(Date.UTC(2027, 1, 1, 20, 30, 5)), { sana: '2027-02-02', daq: 90, son: 5 }); });
test("qo'ng'iroqlar: biri o'zgarsa keyingilari suriladi", () => {
  const a = { ...DJ.nusxa(DJ.ANDOZA), qol: {} }; let q = DJ.qongiroq(a); eq(q.length, 6); eq(DJ.soat(q[0].t), '09:50'); eq(DJ.soat(q[3].b), '13:30');
  a.dav = 90; q = DJ.qongiroq(a); eq(DJ.soat(q[1].b), '10:10'); a.qol[1] = { b: DJ.daq('10:30') }; q = DJ.qongiroq(a); eq(DJ.soat(q[1].t), '12:00'); eq(DJ.soat(q[2].b), '12:10'); eq(q[1].qol, true); a.qol[1] = { b: 500 }; eq(DJ.qongiroq(a)[1].xato, true); });
test("semestr chegarasi: hafta o'rtasida boshlansa va tugasa", () => { const S = asos(); S.semestrlar[0].bosh = '2027-02-03'; S.semestrlar[0].tug = '2027-02-23'; d(S, { kun: 1 }); d(S, { kun: 3 }); deq(sanalar(S, 'd1'), ['2027-02-08', '2027-02-15', '2027-02-22']); deq(sanalar(S, 'd2'), ['2027-02-03', '2027-02-10', '2027-02-17']); eq(DJ.haftalar(S.semestrlar[0]), 4); });
test("toq va juft hafta, birinchi hafta juft bo'lganda ham", () => { const S = asos(); d(S, { hafta: 'toq' }); d(S, { hafta: 'juft', para: 2 }); eq(sanalar(S, 'd1').length, 8); eq(sanalar(S, 'd1')[1], '2027-02-15'); eq(sanalar(S, 'd2')[0], '2027-02-08'); const Y = DJ.nusxa(S); Y.semestrlar[0].birinchi = 'juft'; eq(sanalar(Y, 'd1')[0], '2027-02-08'); });
test("toq/juft yil almashganda ham adashmaydi", () => { const S = asos(); S.semestrlar[0].bosh = '2026-09-02'; S.semestrlar[0].tug = '2027-01-30'; d(S, { hafta: 'toq' }); const l = sanalar(S, 'd1'); l.forEach((s, i) => i && eq(DJ.farq(l[i - 1], s), 14)); });
test("bayram darsni chiqaradi, ko'chirilsa qaytadi, taxminiy bayram ta'sir qilmaydi", () => {
  let S = asos(); d(S, {}); S.bayramlar = [{ id: 'q', bosh: '2027-03-08', tug: '2027-03-08', nom: '8-mart' }, { id: 'z', bosh: '2027-05-17', tug: '2027-05-17', nom: 'Hayit', taxminiy: true }];
  eq(sanalar(S, 'd1').length, 15); eq(DJ.sanoq(S, { sana: '2027-03-20', daq: 0 })[0].yoqolgan.length, 1);
  S = DJ.ozgartir(S, 'd1', '2027-03-08', { sana: '2027-03-10', para: 3 }, 'bu'); eq(sanalar(S, 'd1').length, 16); assert(sanalar(S, 'd1').includes('2027-03-10')); });
test("bayram taklifi: yakshanbaga tushsa keyingi kun, hayit taxminiy", () => { const b = DJ.bayramTaklif('2027-02-01', '2027-06-30'); assert(b.some(x => x.bosh === '2027-03-22' && x.kochgan)); assert(b.some(x => x.bosh === '2027-05-10' && x.kochgan)); assert(b.filter(x => ['ramazon', 'qurbon'].includes(x.kalit)).every(x => x.taxminiy)); });
test("ko'chirish: faqat shu, keyingilari, hammasi", () => {
  const S = asos(); d(S, {});
  let Y = DJ.ozgartir(S, 'd1', '2027-02-15', { sana: '2027-02-17', para: 2 }, 'bu'); eq(sanalar(Y, 'd1').filter(s => DJ.hk(s) === 3).length, 1); eq(sanalar(Y, 'd1').length, 16); eq(sanalar(S, 'd1').filter(s => DJ.hk(s) === 3).length, 0, 'asl holat o\'zgarmaydi');
  Y = DJ.ozgartir(S, 'd1', '2027-02-15', { sana: '2027-02-17', para: 2 }, 'keyin'); eq(Y.darslar.length, 2); eq(sanalar(Y, 'd1').length, 2); const y = Y.darslar[1]; eq(sanalar(Y, y.id).length, 14); eq(sanalar(Y, y.id)[0], '2027-02-17'); eq(y.para, 2);
  Y = DJ.ozgartir(S, 'd1', '2027-02-15', { sana: '2027-02-17' }, 'hamma'); eq(Y.darslar.length, 1); assert(sanalar(Y, 'd1').every(s => DJ.hk(s) === 3)); eq(sanalar(Y, 'd1').length, 16);
  Y = DJ.ozgartir(S, 'd1', '2027-02-15', { sana: '2027-02-24' }, 'hamma'); eq(sanalar(Y, 'd1').filter(s => DJ.hk(s) === 3).length, 1, "boshqa haftaga faqat bittasi ko'chadi");
  Y = DJ.ozgartir(DJ.ozgartir(S, 'd1', '2027-02-15', { sana: '2027-02-17' }, 'bu'), 'd1', '2027-02-15', { sana: '2027-02-15' }, 'bu'); deq(Y.darslar[0].ist, {}); });
test("juft haftadagi qatorni bo'lish toq/juftni buzmaydi", () => { const S = asos(); d(S, { hafta: 'juft' }); const Y = DJ.ozgartir(S, 'd1', '2027-03-08', { sana: '2027-03-12' }, 'keyin'), hammasi = DJ.hodisalar(Y).map(o => o.sana); eq(hammasi.length, 8); hammasi.forEach(s => eq(DJ.toqmi(Y.semestrlar[0], DJ.hafta(Y.semestrlar[0], s)), false)); });
test("oldingi istisnolar bo'linganda o'z tomonida qoladi", () => { let S = asos(); d(S, {}); S = DJ.ochir(S, 'd1', '2027-02-08', 'bu'); S = DJ.ozgartir(S, 'd1', '2027-04-12', { xona: 'x2' }, 'bu'); S = DJ.ozgartir(S, 'd1', '2027-03-15', { sana: '2027-03-16' }, 'keyin'); deq(Object.keys(S.darslar[0].ist), ['2027-02-08']); deq(Object.keys(S.darslar[1].ist), ['2027-04-13']); });
test("o'chirish va tiklash", () => { const S = asos(); d(S, {}); eq(sanalar(DJ.ochir(S, 'd1', '2027-02-15', 'bu'), 'd1').length, 15); eq(sanalar(DJ.ochir(S, 'd1', '2027-02-15', 'keyin'), 'd1').length, 2); eq(DJ.ochir(S, 'd1', '2027-02-15', 'hamma').darslar.length, 0); eq(sanalar(DJ.tikla(DJ.ochir(S, 'd1', '2027-02-15', 'bu'), 'd1', '2027-02-15'), 'd1').length, 16); });
test("sanoq: raqam, reja, qo'shaloq para, qo'shimcha dars", () => {
  let S = asos(); d(S, { son: 2 }); S = DJ.qoshDars(S, { bir: '2027-02-04', fan: 'f1', tur: 'maruza', guruhlar: ['g1'], andoza: 'a1', para: 1 });
  const h = DJ.hodisalar(S); eq(h[0].n, 1); eq(h[1].n, 3); eq(h[2].n, 4); eq(h[0].jami, 33); S.reja = { [h[0].key]: 70 }; const Y = DJ.nusxa(S), s = DJ.sanoq(Y, { sana: '2027-02-01', daq: DJ.daq('11:20') })[0]; eq(s.otilgan, 2); eq(s.soatJami, 66); eq(s.farq, -4); eq(s.kerak, 2); eq(DJ.yuklama(Y, { sana: '2027-02-01', daq: 0 }).jami, 66); });
test("reja soati fan almashganda yo'qolmaydi", () => { const S = asos(); d(S, {}); const k = DJ.hodisalar(S)[0].key; S.reja[k] = 30; const Y = DJ.ozgartir(S, 'd1', '2027-02-01', { fan: 'f2' }, 'hamma'); eq(Y.reja[DJ.hodisalar(Y)[0].key], 30); });
test("to'qnashuv: vaqt, bino oralig'i, sig'im", () => { const S = asos(); d(S, {}); d(S, {}); d(S, { para: 2, xona: 'x2' }); d(S, { kun: 2, guruhlar: ['g1', 'g2'] }); d(S, { kun: 3, para: 3 }); d(S, { kun: 3, para: 4, xona: 'x2' }); const t = DJ.toqnash(S), g = k => (t.get(k) || []).map(x => x.tur).sort().join(); eq(g('d1|2027-02-01'), 'bino,vaqt'); eq(g('d4|2027-02-02'), 'sigim'); eq(g('d6|2027-02-03'), '', '40 daqiqalik tanaffus yetadi'); });
test("bo'sh joy taklifi to'qnashmaydi va bayramga tushmaydi", () => { const S = asos(); d(S, {}); d(S, { kun: 2, para: 2 }); d(S, { kun: 4, para: 1 }); S.bayramlar = [{ id: 'q', bosh: '2027-03-08', tug: '2027-03-09', nom: 'B' }]; const o = DJ.hodisalar(S).find(x => x.k === 'd1|2027-03-08'), j = DJ.boshJoylar(S, o, '2027-03-01', 6); eq(j.length, 6); j.forEach(x => { eq(DJ.joyTekshir(S, { ...o, ...x, son: 1, v: null }, o.k), null); assert(!DJ.bayramlar(S).has(x.sana) && DJ.hk(x.sana) < 7 && x.sana > '2027-03-01'); }); });
test("hozir: dars, tanaffus, keyingi", () => { const S = asos(); d(S, {}); d(S, { para: 2 }); let h = DJ.hozir(S, { sana: '2027-02-01', daq: 520 }); eq(h.dars.id, 'd1'); eq(h.keyingi.id, 'd2'); h = DJ.hozir(S, { sana: '2027-02-01', daq: 595 }); eq(h.dars, null); eq(h.tanaffus, true); eq(DJ.hozir(S, { sana: '2027-02-01', daq: 590 }).dars, null, 'tugash daqiqasida dars tugagan'); eq(DJ.hozir(S, { sana: '2027-05-22', daq: 900 }).keyingi, null); });

function murakkab() {
  let S = asos(); d(S, { izoh: "Birinchi qator\nikkinchi; vergul, bor \\ chiziq" }); d(S, { fan: 'f2', hafta: 'juft', kun: 3, para: 2, tur: 'amaliy', xona: 'x2' }); d(S, { kun: 5, para: 3, danH: 4, gachaH: 9, son: 2 }); d(S, { kun: 2, v: [1000, 1045], para: 5, tur: 'lab' });
  S.bayramlar = [{ id: 'q', bosh: '2027-03-08', tug: '2027-03-08', nom: '8-mart' }, { id: 'w', bosh: '2027-02-01', tug: '2027-02-02', nom: 'chet' }, { id: 'r', bosh: '2027-05-10', tug: '2027-05-10', nom: 'x' }];
  S = DJ.ozgartir(S, 'd1', '2027-02-15', { sana: '2027-02-17', para: 4, xona: 'x2' }, 'bu'); S = DJ.ozgartir(S, 'd1', '2027-05-10', { sana: '2027-05-13' }, 'bu'); S = DJ.ochir(S, 'd1', '2027-04-05', 'bu'); S = DJ.ozgartir(S, 'd2', '2027-02-10', { sana: '2027-02-11' }, 'bu');
  return DJ.qoshDars(S, { id: 'qosh1', bir: '2027-04-17', fan: 'f1', tur: 'imtihon', guruhlar: ['g1', 'g2'], andoza: 'a1', para: 2, xona: 'x2' });
}
test(".ics yozib qayta o'qish: bo'sh holatga ayni jadval tiklanadi", () => {
  const S = murakkab(), y = I.icsYoz(S, L, 0), r = I.icsOqi(y.matn); eq(r.xato, 0); const B = asos(); B.fanlar = []; B.guruhlar = []; B.xonalar = []; B.binolar = []; const q = I.qabul(B, r.tadbir, L); eq(q.yangi, 5); eq(q.tashqari, 0); deq(korinish(q.S), korinish(S));
  const B2 = asos(); B2.bayramlar = DJ.nusxa(S.bayramlar); deq(korinish(I.qabul(B2, r.tadbir, L).S), korinish(S), 'bayramlar kiritilgan holatda ham'); });
test(".ics takror kiritilsa hech narsa ko'paymaydi", () => { const S = murakkab(), r = I.icsOqi(I.icsYoz(S, L, 0).matn), q = I.qabul(S, r.tadbir, L); eq(q.bir, 5); eq(q.yangi + q.yangilandi, 0); const B = I.qabul(asos(), r.tadbir, L).S, q2 = I.qabul(B, r.tadbir, L); eq(q2.S.darslar.length, 5); eq(q2.yangi, 0); });
test(".ics shakli: UID barqaror, SEQUENCE o'sadi, qator 75 baytdan oshmaydi", () => {
  const S = murakkab(), a = I.icsYoz(S, L, 0), b = I.icsYoz(a.S, L, 0), u = t => [...t.matn.matchAll(/^UID:(.*)$/gm)].map(x => x[1]).join(); eq(u(a), u(b)); assert(b.matn.includes('SEQUENCE:2')); a.matn.split('\r\n').forEach(q => assert(Buffer.byteLength(q) <= 75, q)); assert(!/[^\r]\n/.test(a.matn));
  assert(a.matn.includes('TZID=Asia/Tashkent:20270208T083000')); assert(/RRULE:FREQ=WEEKLY;INTERVAL=2;WKST=MO;UNTIL=\d{8}T\d{6}Z;BYDAY=WE/.test(a.matn)); assert(a.matn.includes('TRIGGER:-PT10M')); eq(a.matn.match(/BEGIN:VEVENT/g).length, a.matn.match(/END:VEVENT/g).length); eq(a.matn.match(/RECURRENCE-ID/g).length, 3);
  const Y = DJ.ochir(a.S, 'd1', '2027-02-08', 'hamma'), c = I.icsYoz(Y, L, 0); assert(/UID:d1@[\s\S]*?STATUS:CANCELLED/.test(c.matn)); deq(I.icsOqi(c.matn).bekor, ['d1']); });
test("begona .ics: COUNT, ko'p kunli, UTC, boshqa zona, kun bo'yi", () => {
  const t = ['BEGIN:VCALENDAR', 'BEGIN:VEVENT', 'UID:a', 'DTSTART:20270201T033000Z', 'DTEND:20270201T045000Z', 'RRULE:FREQ=WEEKLY;COUNT=6;BYDAY=MO,WE', 'SUMMARY:Kompozitsiya (Lecture) 301\\, 302', 'LOCATION:214', 'END:VEVENT', 'BEGIN:VEVENT', 'UID:b', 'DTSTART;TZID="Europe/Moscow":20270205T100000', 'DURATION:PT1H30M', 'SUMMARY:Yig', ' `ilish', 'END:VEVENT', 'BEGIN:VEVENT', 'DTSTART;VALUE=DATE:20270308', 'SUMMARY:Bayram', 'END:VEVENT', 'BEGIN:VEVENT', 'UID:c', 'DTSTART:20290101T100000', 'SUMMARY:Uzoq', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const r = I.icsOqi(t); eq(r.kunlik, 1); eq(r.tadbir.length, 4); const q = I.qabul(asos(), r.tadbir, L); eq(q.tashqari, 1); const h = DJ.hodisalar(q.S); eq(h.length, 7); eq(h[0].b, 510); eq(h[0].v, null); eq(h[0].guruhlar.length, 2); eq(h.find(o => o.sana === '2027-02-05').b, 720); eq(I.icsOqi('salom'), null); });
test("jadval matnini o'qish: to'r va ro'yxat", () => {
  const q = DJ.qongiroq({ ...DJ.ANDOZA, qol: {} });
  let r = O.oqi("Para\tDushanba\tSeshanba\n1 (08:30)\t\"Rangshunoslik (ma'ruza)\n301-guruh\n214-xona\"\t-\n10:00\tShrift, amaliy, 302, 105-xona, juft hafta\tKompozitsiya", q); eq(r.tur, 'tor'); eq(r.darslar.length, 3); deq(r.darslar[0], { kun: 1, para: 1, fan: 'Rangshunoslik', tur: 'maruza', guruh: ['301'], xona: '214', hafta: 'har' }); eq(r.darslar[1].hafta, 'juft'); eq(r.darslar[1].tur, 'amaliy'); eq(r.darslar[1].xona, '105'); eq(r.darslar[2].para, 2);
  r = O.oqi("Kun\tPara\tFan\tTuri\tGuruh\tXona\nДушанба\t2\tDizayn\tЛаб\t301, 302\t12\nPayshanba\t3\tDizayn\tmaruza\t301\t12", q); eq(r.tur, 'royxat'); eq(r.darslar.length, 1); eq(O.oqi('salom dunyo', q), null);
  r = O.oqi("Hafta kuni\t1-para\t2-para\nДушанба\tA\tB\nВторник\tC\t", q); eq(r, null); r = O.oqi("День\t1 пара\t2 пара\nПонедельник\tA\tB\nВторник\tC\t", q); deq(r.darslar.map(x => [x.kun, x.para, x.fan]), [[1, 1, 'A'], [1, 2, 'B'], [2, 1, 'C']]); });
test("buzuq zaxira fayli qulatmaydi", () => { eq(DJ.tuzat(null), null); eq(DJ.tuzat({ andozalar: [], semestrlar: [], darslar: [] }), null); const S = murakkab(); deq(korinish(DJ.tuzat(DJ.nusxa(S))), korinish(S)); const y = DJ.nusxa(S); y.darslar.push({ id: '"><script>', fan: 'f1' }, { id: 'ok', fan: 'yoq' }, null); y.fanlar[0].rang = 'red;}'; const t = DJ.tuzat(y); eq(t.darslar.length, 5); assert(/^#/.test(t.fanlar[0].rang)); });

/* ---------- Google: soxta server bilan ---------- */
function soxta() {
  const E = new Map(), log = []; const K = 'abc123@group.calendar.google.com';
  return { E, log, K, fetch: async (u, o) => {
    const x = new URL(u), p = x.pathname.replace('/calendar/v3', ''), m = o.method, j = (s, b) => ({ ok: s < 300, status: s, json: async () => b, text: async () => JSON.stringify(b || '') }); log.push(m + ' ' + decodeURIComponent(p));
    if (p === '/calendars' && m === 'POST') return j(200, { id: K });
    const y = decodeURIComponent(p).split('/'); if (y[2] !== K) return j(403); const id = y[4];
    if (!id && m === 'GET') return j(200, { items: [...E.values()] });
    if (m === 'POST') { const e = JSON.parse(o.body); assert(/^[0-9a-v]{5,1024}$/.test(e.id)); if (E.has(e.id)) return j(409); E.set(e.id, e); return j(200, e); }
    if (m === 'PUT') { if (!E.has(id)) return j(404); E.set(id, { id, ...JSON.parse(o.body) }); return j(200, {}); }
    if (m === 'DELETE') { if (!E.has(id)) return j(410); E.delete(id); return j(204); } return j(400); } };
}
const hammasi = O => Object.fromEntries(O.map(o => [o.id, true]));
test("Google: chiqarish, qayta solishtirish, ikki tomonlama o'zgarish, o'chirish", async () => {
  const s = soxta(), m = GG.mijoz(async () => 'k', s.fetch); let S = murakkab(), asl = {}; const k = await m.yarat('Dars jadvali');
  const reja = async () => GG.rejala(I.tadbirlar(S, L), GG.kirish(await m.royxat(k)), asl);
  let O1 = await reja(); assert(O1.every(o => o.tur === 'chiq-yangi' && o.belgi)); let r = await GG.bajar(m, k, S, O1, hammasi(O1), asl, L); deq(r.xato, []); asl = r.asl; deq(await reja(), [], "ikkinchi marta hech narsa o'zgarmaydi"); eq(s.E.size, 5 + 3);
  // jadvalda o'zgarish -> Google'ga
  S = DJ.ozgartir(S, 'd1', '2027-03-15', { sana: '2027-03-16' }, 'bu'); O1 = await reja(); eq(O1.length, 1); eq(O1[0].tur, 'chiq-ozgar'); r = await GG.bajar(m, k, S, O1, hammasi(O1), asl, L); asl = r.asl; deq(await reja(), []);
  // Google'da vaqt va bitta dars surildi, bitta dars bekor qilindi -> jadvalga
  const e = s.E.get(GG.eid('d3')); s.E.set('inst1', { id: 'inst1', status: 'confirmed', recurringEventId: e.id, originalStartTime: e.start, summary: e.summary, location: e.location, start: { dateTime: '2027-02-27T10:00:00+05:00' }, end: { dateTime: '2027-02-27T11:20:00+05:00' } }); s.E.set('inst2', { id: 'inst2', status: 'cancelled', recurringEventId: e.id, originalStartTime: { dateTime: '2027-03-05T11:30:00+05:00' } });
  s.E.set('tashqi01', { id: 'tashqi01', status: 'confirmed', summary: 'Kafedra yig\'ilishi', start: { dateTime: '2027-02-04T09:00:00Z' }, end: { dateTime: '2027-02-04T10:00:00Z' } });
  O1 = await reja(); deq(O1.map(o => o.tur).sort(), ['kir-ozgar', 'kir-yangi']); r = await GG.bajar(m, k, S, O1, hammasi(O1), asl, L); S = r.S; asl = r.asl; deq(await reja(), []); assert(sanalar(S, 'd3').includes('2027-02-27')); assert(!sanalar(S, 'd3').includes('2027-03-05')); assert(DJ.hodisalar(S).some(o => o.sana === '2027-02-04' && o.b === 840));
  // ikki tomonda ham o'zgardi -> to'qnashuv, o'zi bajarilmaydi
  const g = s.E.get(GG.eid('qosh1')); g.summary = 'Boshqa nom'; S = DJ.ozgartir(S, 'qosh1', '2027-04-17', { para: 3 }, 'hamma'); O1 = await reja(); eq(O1[0].tur, 'toqnash'); eq(O1[0].belgi, false); r = await GG.bajar(m, k, S, O1, { qosh1: 'men' }, asl, L); asl = r.asl; deq(await reja(), []); assert(s.E.get(GG.eid('qosh1')).summary.startsWith('Rangshunoslik'));
  // jadvalda o'chirildi -> Google'dan o'chirish taklif qilinadi, belgilanmagan
  S = DJ.ochir(S, 'd1', '2027-02-08', 'hamma'); O1 = await reja(); eq(O1[0].tur, 'chiq-ochir'); eq(O1[0].belgi, false); r = await GG.bajar(m, k, S, O1, hammasi(O1), asl, L); asl = r.asl; assert(![...s.E.values()].some(x => x.extendedProperties && x.extendedProperties.private.dj === 'd1')); deq(await reja(), []);
  // Google'da o'chirildi -> jadvaldan o'chirish taklif qilinadi
  s.E.delete(GG.eid('d4')); O1 = await reja(); eq(O1[0].tur, 'kir-ochir'); eq(O1[0].belgi, false);
  assert(s.log.every(x => /^POST \/calendars$|\/calendars\/abc123@group/.test(x))); });
test("Google: boshqa kalendarga so'rov umuman ketmaydi", async () => { const s = soxta(), m = GG.mijoz(async () => 'k', s.fetch); await assert.rejects(async () => m.qoy('primary', 'dj1', {})); await assert.rejects(async () => m.ochir('men@gmail.com', 'x')); await assert.rejects(async () => m.royxat('')); eq(s.log.length, 0); });
test('Excel: bitta katakdagi aralash matn', () => {
  const k = s => { const x = globalThis.DJ_OQI.katak(s); return [x.fan, x.tur, x.guruh.join('+'), x.xona]; };
  deq(k("Falsafa (ma'ruza) 101-guruh 12-xona"), ['Falsafa', 'maruza', '101', '12']); deq(k('Mantiq 102-guruh aud. 14'), ['Mantiq', '', '102', '14']);
  deq(k('Философия (лекция) гр. 101 ауд. 12'), ['Философия', 'maruza', '101', '12']); deq(k('Rangshunoslik, amaliy, GD-21, 214'), ['Rangshunoslik', 'amaliy', 'GD-21', '214']); deq(k('Ingliz tili\n101-guruh\n3-xona'), ['Ingliz tili', '', '101', '3']);
});
test("muassasa: eski saqlangan jadval o'zgarmaydi, yangi maydon tekshiriladi", () => {
  const S = DJ.boshHolat(); Object.assign(S.semestrlar[0], { bosh: '2026-09-02', tug: '2027-01-23' }); S.fanlar.push({ id: 'f1', nom: 'Rangshunoslik', qisqa: '', rang: '#112233' }); delete S.otm;
  const y = DJ.tuzat(JSON.parse(JSON.stringify(S))); deq(y.otm, { tur: '', nom: '' }); deq(y.fanlar, S.fanlar); deq(y.semestrlar, S.semestrlar); deq(y.andozalar, S.andozalar);
  deq(DJ.tuzat({ ...S, otm: { tur: 'adu', nom: 5 } }).otm, { tur: 'adu', nom: '5' }); deq(DJ.tuzat({ ...S, otm: { tur: '<b>' } }).otm, { tur: '', nom: '' }); deq(DJ.tuzat({ ...S, otm: null }).otm, { tur: '', nom: '' });
});
test("o'quv reja: har yo'nalish, kurs va semestrda fan bor, shaxsiy ma'lumot yo'q", () => {
  globalThis.window = globalThis; rq('../otm/adu.js'); const O = rq('../otm.js'), A = globalThis.DJ_ADU; let n = 0;
  for (const d of ['b', 'm']) for (const sh of O.shakllar(A, d)) for (const yon of O.yonlar(A, d, sh)) for (const kurs of O.kurslar(A, { d, sh, yon })) { const m = O.moslash(A, { d, sh, yon, kurs, sem: null }, '2026-12-25'); assert(m.r && m.l.length, [d, sh, A.yon[yon], kurs].join()); for (const s of m.se) for (const f of O.fanlar(A, m.r, s)) { assert(f.nom && f.kr >= 0 && f.kr <= 30, JSON.stringify(f)); n++; } }
  assert(n > 3000); assert(A.fan.concat(A.yon).every(x => x === x.trim() && !/[А-Яа-я\\|<>]|xlsx|\d{8}/.test(x)));
  const m = O.moslash(A, { d: 'b', sh: 'k', yon: A.yon.indexOf('Dizayn'), kurs: 2, sem: null }, '2026-12-25'); eq(m.sem, 3); eq(m.qabul, 2025); eq(O.oquvYil('2027-02-01'), 2026);
  eq(O.moslash(A, { d: 'm', sh: 'k', yon: A.yon.indexOf('Dizayn') }, '2026-12-25').yon, null);
});
test("xonalar: bino bo'yicha va qidiruv, tashqi joylar oxirida", () => {
  const O = rq('../otm.js'), A = globalThis.DJ_ADU; eq(A.bino.length, 9); eq(A.bino[0][0], 'A. Asosiy bino'); deq(A.bino.map(b => b[1]), [0, 0, 0, 0, 0, 0, 1, 1, 1]);
  eq(O.xonalar(A, 0, '').length, A.bino[0][2].length); const q = O.xonalar(A, 0, 'dizayn'); assert(q.length >= 6 && q.every(x => x.bino.startsWith('D.'))); eq(O.xonalar(A, 0, 'yo‘q xona zzz').length, 0); assert(O.xonalar(A, 3, "ma’ruza").length > 0);
  for (const b of A.bino) { eq(new Set(b[2].map(x => x[0].toLowerCase())).size, b[2].length); assert(b[2].every(x => x[0] && 'malsb'.includes(x[1]) && x[2] >= 0)); }
  assert(!JSON.stringify(A).match(/professor|dotsent|assistent/i));
});
test("ADU para vaqtlari", () => {
  const O = rq('../otm.js'), v = O.VAQT.map(a => DJ.qongiroq({ ...a, qol: {} }).map(p => DJ.soat(p.b) + '-' + DJ.soat(p.t))); deq(v, [['08:30-09:50', '10:00-11:20', '11:30-12:50', '13:00-14:20', '14:30-15:50', '16:00-17:20', '17:30-18:50', '19:00-20:20'], ['09:00-10:20', '10:30-11:50']]); eq(O.vaqtmi(DJ.ANDOZA), -1); eq(O.vaqtmi({ ...O.VAQT[1], qol: {} }), 1); eq(O.vaqtmi({ ...O.VAQT[0], tan: [10, 20, 10, 10, 10, 10, 10] }), -1);
});
test("ADU guruhlari: takror va kod yo'q, kurs to'g'ri", () => {
  const O = rq('../otm.js'), A = globalThis.DJ_ADU, l = A.guruh.flatMap(f => f[1]); eq(new Set(l.map(x => x[0].toLowerCase())).size, l.length); assert(l.length > 650 && l.every(x => x[1] > 0 && !/_|\d{7}|[<>]/.test(x[0]) && 'kesm'.includes(x[3])), JSON.stringify(l.filter(x => /_|\d{7}/.test(x[0])).slice(0, 5)));
  const q = O.guruhlar(A, 0, 'kompyuter injiniringi 2024', '2026-12-25'); assert(q.length >= 2 && q.every(x => x.kurs === 3)); 
});
