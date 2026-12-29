// CV dizaynlarining hammasini .docx qiladi: node cv-yasa.js <papka> [holat]
// holat: namuna, bosh (bo'sh shablon), uzun (ikki betdan oshiqroq), oz (bir-ikki maydon), rasm (rasm bilan)
const fs = require('fs'), path = require('path'), K = path.join(__dirname, '..', '..', 'hujjat-ustasi');
for (const f of ['til', 'docx', 'shablonlar', 'manba', 'katalog', 'ilmiy', 'cv', 'cv-namuna']) require(path.join(K, f + '.js'));
const out = process.argv[2], H = process.argv[3] ? process.argv[3].split(',') : ['namuna', 'bosh', 'uzun', 'oz']; fs.mkdirSync(out, { recursive: true });
const sh = HU.SHABLON.find(s => s.id === 'rezyume'), RASM = process.argv[4] ? 'data:image/jpeg;base64,' + fs.readFileSync(process.argv[4]).toString('base64') : '';
for (const d of HU.CV.DIZAYN) {
  const n = HU.CV.namuna(d.id) || HU.CV.SHAXS.moliya, S = {
    namuna: () => HU.tayyorla(sh, d.id, n), bosh: () => HU.shablon(sh, d.id), rasm: () => HU.tayyorla(sh, d.id, { ...n, rasm: RASM }),
    uzun: () => HU.tayyorla(sh, d.id, { ...n, _: {}, fish: "Abdurahmonova-Mirzaxo'jayeva Sharofatxon Abdumalikjon qizi", kasb: "Raqamli texnologiyalar va innovatsion loyihalarni boshqarish bo'limi boshlig'i", ishlagan: [].concat(n.ishlagan, n.ishlagan, n.ishlagan, n.ishlagan).slice(0, 9), konikma: [].concat(n.konikma, n.konikma, n.konikma).slice(0, 12) }),
    oz: () => HU.tayyorla(sh, d.id, { fish: 'Karimov Anvar', kasb: 'Sotuvchi', ozi: "Mas'uliyatli va tez o'rganaman.", oqigan: ["Zarafshon shahridagi 5-maktab; 2014-2025-yillar;"] }) };
  for (const h of H) fs.writeFileSync(path.join(out, d.id + '-' + h + '.docx'), HU.docx(S[h]().model));
}
console.log(HU.CV.DIZAYN.length + ' dizayn, ' + H.join(', '));
