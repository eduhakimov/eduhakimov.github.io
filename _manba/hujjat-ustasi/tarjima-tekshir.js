// Sahifadagi hamma matn 3 tilga tarjima qilinganini tekshiradi: node tarjima-tekshir.js [--royxat]
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..', '..'), K = path.join(R, 'hujjat-ustasi');
for (const f of ['til', 'docx', 'shablonlar']) require(path.join(K, f + '.js'));
const S = new Set(), q = s => s && S.add(s);
for (const s of HU.SHABLON) {
  [s.nom, s.nomNega, s.nomAsos[1], s.ogoh, ...s.keyin, ...s.variant.map(v => v.nom), ...(s.tekshir || []).map(t => t.xabar)].forEach(q);
  for (const k of s.qism) { [k.nom, k.nega, k.asos[1]].forEach(q); for (const m of k.maydon) { [m.nom, m.yordam, m.birlik, m.qosh].forEach(q); (m.tanlov || []).forEach(t => q(t[1])); } }
}
const J = fs.readFileSync(path.join(K, 'ilova.js'), 'utf8'), H = fs.readFileSync(path.join(K, 'index.html'), 'utf8');
for (const m of J.matchAll(/T\(\s*(?:x === 1 \? \(.*? \? )?"([^"]+)"/g)) q(m[1]);
for (const m of J.matchAll(/(?:rasmiy|qollanma|amaliyot|kafedra): "([^"]+)"|\['\w+', "([^"]+)", [\d.]+\]/g)) q(m[1] || m[2]);
q("Shu maydonni to'ldiring."); q("Shu joyni tanlang.");
for (const m of H.matchAll(/data-i18n(?:-attr)?="([^"]+)"/g)) q(m[1].split(':').pop());
if (process.argv[2] === '--royxat') { console.log([...S].join('\n')); process.exit(); }
let xato = 0; const L = {};
global.window = { I18N_D: [] };
require(path.join(R, 'i18n', 'hujjat-ustasi.js'));
Object.assign(L, window.I18N_D[0]);
for (const t of ['en', 'ru', 'zh']) for (const s of S) if (!(L[t] || {})[s]) { xato++; console.log(t, 'YO\'Q:', s); }
for (const t of ['en', 'ru', 'zh']) for (const s in L[t]) if (!S.has(s)) console.log(t, 'ortiqcha:', s);
console.log(S.size + ' matn, ' + xato + ' tarjimasiz'); process.exit(xato ? 1 : 0);
