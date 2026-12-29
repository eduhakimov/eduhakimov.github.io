// Sahifadagi hamma matn 3 tilga tarjima qilinganini tekshiradi: node tarjima-tekshir.js [--royxat]
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..', '..'), K = path.join(R, 'hujjat-ustasi');
for (const f of ['til', 'docx', 'shablonlar', 'manba', 'katalog', 'ilmiy', 'cv', 'cv-namuna', 'saralash']) require(path.join(K, f + '.js'));
const S = new Set(), q = s => s && S.add(s);
for (const s of HU.SHABLON) {
  [s.nom, s.nomNega, (s.nomAsos || [])[1], s.ogoh, ...(s.keyin || []), ...(s.variant.length > 1 && !s.galereya ? s.variant.map(v => v.nom) : []), ...(s.tekshir || []).map(t => t.xabar)].forEach(q);
  for (const k of s.qism) { [k.nom, k.nega, (k.asos || [])[1]].forEach(q); for (const m of k.maydon) { [m.nom, m.yordam, m.birlik, m.qosh].forEach(q); (m.tanlov || []).forEach(t => q(t[1])); (m.ust || []).forEach(u => q(u[0])); } }
}
for (const b of HU.BOLIM) q(b[1]);
for (const k of HU.KATALOG) { q(k.nom); q(k.q); for (const m of HU.manbalar(k.s.id, k.v)) { q(m.nom); q(m.izoh); for (const j of m.joy) { q(j[3]); if (!j[1]) q(j[0]); } } }
for (const p of HU.PORTAL) q(p[0]);
for (const x of ["{n}-modda", "{n}-band", "\u00ab{n}\u00bb bo'limi", "Nizomni ochish"]) q(x);
for (const x of HU.CV.DIZAYN) { q(x.nom); q(x.q); } for (const x of HU.CV.KASB) q(x[1]); for (const k in HU.CV.RANG) q(HU.CV.RANG[k][0]); for (const k of HU.CV.TARTIB) q(HU.CV.NOM.uz[k]); for (const x of HU.TUR.concat(HU.KIM)) q(x[1]);
{ const C = fs.readFileSync(path.join(K, 'cv-ilova.js'), 'utf8'), I = fs.readFileSync(path.join(K, 'ilova.js'), 'utf8'), n = C.slice(C.indexOf('function mos(')), ib = [C.indexOf('/* ---------- namunaviy iboralar'), C.indexOf('HU.cvUI = function')];
  for (const m of (C.slice(C.indexOf('function mos('), ib[0]) + C.slice(ib[1])).replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/"([^"\\]*(?:\\u[0-9a-f]{4}[^"\\]*)*)"/g)) if (/[A-Za-z]{2}/.test(m[1]) && !['English', '[data-y='].includes(m[1])) q(m[1]);
  for (const m of I.slice(I.indexOf('var FQ = '), I.indexOf('KAM = ')).matchAll(/"([^"]+)"/g)) q(m[1]); }
const J = fs.readFileSync(path.join(K, 'ilova.js'), 'utf8'), H = fs.readFileSync(path.join(K, 'index.html'), 'utf8');
for (const m of J.matchAll(/T\(\s*(?:x === 1 \? \(.*? \? )?"([^"]+)"/g)) q(m[1]);
for (const m of J.matchAll(/(?:rasmiy|qollanma|amaliyot|kafedra): "([^"]+)"|\['\w+', "([^"]+)", [\d.]+\]/g)) q(m[1] || m[2]);
for (const i in HU.USLUB) if (HU.SHABLON.some(z => z.variant.some(v => HU.shablon(z, v.id).model.blok.some(b => b.uslub === i || b.royxat && JSON.stringify(b).includes('"uslub":"' + i + '"'))))) q(HU.USLUB[i].nom === 'heading 1' ? "Bo'lim sarlavhasi" : HU.USLUB[i].nom);
for (const x of ["Jadval", "Ustunli qism", "Mundarija", "o'rtada", "o'ngda", "ikki cheti tekis", "chapga tekis", "Tanlang"]) q(x);
for (const n of ['NIMA', 'QOIDA']) { const t = J.slice(J.indexOf(n + ' = ')); for (const m of t.slice(0, t.indexOf('];')).matchAll(/"((?:[^"\\]|\\u[0-9a-f]{4})+)"/g)) q(JSON.parse('"' + m[1] + '"')); }
for (const m of J.slice(J.indexOf('function olModel'), J.indexOf('function chop')).matchAll(/"([^"]{20,})"/g)) q(m[1]);
q("Shu maydonni to'ldiring."); q("Shu joyni tanlang.");
for (const m of H.matchAll(/data-i18n(?:-attr)?="([^"]+)"/g)) q(m[1].split(':').pop());
for (const s of [...S]) if (s.includes("\\u")) S.delete(s);
if (process.argv[2] === '--royxat') { console.log([...S].join('\n')); process.exit(); }
let xato = 0; const L = {};
global.window = { I18N_D: [] };
require(path.join(R, 'i18n', 'hujjat-ustasi.js'));
Object.assign(L, window.I18N_D[0]);
for (const t of ['en', 'ru', 'zh']) for (const s of S) if (!(L[t] || {})[s]) { xato++; console.log(t, 'YO\'Q:', s); }
for (const t of ['en', 'ru', 'zh']) for (const s in L[t]) if (!S.has(s)) console.log(t, 'ortiqcha:', s);
console.log(S.size + ' matn, ' + xato + ' tarjimasiz'); process.exit(xato ? 1 : 0);
