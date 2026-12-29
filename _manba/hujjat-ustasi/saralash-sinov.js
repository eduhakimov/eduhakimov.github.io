// Belgilar to'liqligi va qidiruv: node saralash-sinov.js
const path = require('path'), K = path.join(__dirname, '..', '..', 'hujjat-ustasi');
for (const f of ['til', 'docx', 'shablonlar', 'manba', 'katalog', 'ilmiy', 'cv', 'saralash']) require(path.join(K, f + '.js'));
let x = 0; const tek = (s, n) => { if (!s) { x++; console.log('XATO', n); } };
const T = new Set(HU.TUR.map(t => t[0])), Q = new Set(HU.KIM.map(t => t[0])), id = new Set(HU.KATALOG.map(k => k.s.id));
for (const k of HU.KATALOG) { const b = HU.belgi(k); tek(b && T.has(b.tur) && b.kim.length && b.kim.every(q => Q.has(q)), 'belgi: ' + k.s.id + '/' + k.v); }
for (const i in HU.BELGI) tek(id.has(i.split('/')[0]), 'ortiqcha belgi: ' + i);
const son = {}; HU.KATALOG.forEach(k => { const b = HU.belgi(k); son[b.tur] = (son[b.tur] || 0) + 1; b.kim.forEach(q => { son[q] = (son[q] || 0) + 1; }); }); console.log(son);
const M = HU.KATALOG.map(k => HU.norm([k.nom, k.q, k.soz, HU.BOLIM.find(b => b[0] === k.b)[1], HU.TUR.find(t => t[0] === HU.belgi(k).tur)[1]].join(' '))), izla = s => { const r = HU.izla(s, M); return { L: HU.KATALOG.filter((k, i) => r.mos[i]).map(k => k.s.id), y: r.yaqin }; };
for (const [s, kutilgan] of [['rezyume', 'rezyume'], ['resume', 'rezyume'], ['CV', 'rezyume'], ['резюме', 'rezyume'], ['rezyumme', 'rezyume'], ['obyektivka', 'obyektivka'], ['объективка', 'obyektivka'], ['obektivka', 'obyektivka'], ['spravka', 'ish-malumotnoma'], ['справка', 'malumotnoma'], ['dogovor', 'ijara'], ['договор', 'qarz-shartnoma'], ["o'qish", 'tiklash'], ['o‘qish', 'tiklash'], ['oqish', 'tiklash'], ['ўқиш', 'tiklash'], ["ta'til", 'tatil'], ['tatil', 'tatil'], ['таътил', 'tatil'], ['tilhat', 'tilxat-qarz'], ['tilxat', 'tilxat-qarz'], ['тилхат', 'tilxat-qarz'], ['tlixat', 'tilxat-qarz'], ['tilxatt', 'tilxat-qarz'], ['shartnma', 'ijara'], ['ishonchnma', 'ishonchnoma'], ['doverennost', 'ishonchnoma'], ['vasiyat', 'vasiyat'], ["da'vo", 'davo'], ['davo', 'davo'], ['ijara shartnomasi', 'ijara'], ['kreditni', 'bank'], ['ajrashish', 'ajrashish'], ['shikoyat', 'shikoyat'], ['жалоба', 'shikoyat'], ['raspiska', 'tilxat-buyum'], ['бўшаш', 'boshash'], ['uvolnenie', 'boshash'], ['yotoqxona', 'ariza'], ['ётоқхона', 'ariza']])
  { const r = izla(s); tek(r.L.includes(kutilgan), s + ' -> ' + r.L.slice(0, 6)); console.log(s.padEnd(20), r.L.length, r.y ? 'yaqin' : '', r.L.slice(0, 4).join(' ')); }
for (const s of ['zzzz', 'qwerty', 'мотоцикл']) { const r = izla(s); tek(!r.L.length, 'bekorga topildi: ' + s + ' ' + r.L); }
console.log(HU.KATALOG.length + ' hujjat, xato: ' + x); process.exit(x ? 1 : 0);
