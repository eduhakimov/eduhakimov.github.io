// Har shablon, variant va chegaraviy holat uchun .docx yasaydi: node namuna-yasa.js <papka>
const fs = require('fs'), path = require('path'), K = path.join(__dirname, '..', '..', 'hujjat-ustasi');
for (const f of ['til', 'docx', 'shablonlar', 'manba', 'katalog', 'ilmiy', 'cv', 'cv-namuna', 'saralash']) require(path.join(K, f + '.js'));
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const UZUN = "Abdurahmonova-Mirzaxo'jayeva Sharofatxon Abdumalikjon qizi", YOMON = `A <b>&amp; "C" & D's 😀 \u0007 ]]>`;
const royxat = [];
for (const sh of HU.SHABLON) for (const v of sh.variant) {
  const M = HU.maydonlar(sh, v.id), toliq = {}, uzun = {}, yomon = {};
  for (const m of M) {
    if (m.hosila) continue;
    const n = HU.namuna(m, v.id);
    toliq[m.id] = m.tur === 'sana' ? n || HU.bugun() : n;
    uzun[m.id] = m.id === 'fish' ? UZUN : /^(lavozim|imzolavozim)$/.test(m.id) ? "Andijon davlat universitetining o'quv ishlari va raqamli texnologiyalar bo'yicha birinchi prorektori vazifasini bajaruvchi" : m.id === 'mavzu' ? "Oliy ta'lim muassasalarida raqamli ta'lim muhitini shakllantirish sharoitida talabalarning mustaqil ishlash ko'nikmalarini rivojlantirishning pedagogik asoslari va amaliy usullari" : m.tur === 'takror' ? Array.from({ length: 12 }, (_, i) => `Bandning juda uzun nomi: tadqiqotning nazariy asoslari va amaliy ahamiyati, ${i + 1}-qism`) : toliq[m.id];
    yomon[m.id] = m.tur === 'matn' || m.tur === 'uzun' ? YOMON : m.tur === 'takror' ? [YOMON] : toliq[m.id];
  }
  for (const [nom, d] of Object.entries({ toliq, uzun, yomon })) {
    const r = HU.tayyorla(sh, v.id, d), f = `${sh.id}-${v.id}-${nom}.docx`;
    fs.writeFileSync(path.join(out, f), HU.docx(r.model));
    royxat.push({ f, sahifa: r.model.sahifa || null, holat: nom, id: sh.id, xato: r.xato, sarlavha: r.model.blok.filter(b => b.nishon).length, titul: r.model.blok.some(b => b.titul), matn: r.model.blok.flatMap(b => b.qator ? b.qator.flat().flatMap(k => HU.satrlar(k).map(m => m.matn)) : [b.matn]).filter(Boolean), bet: r.model.betlar || 0 });
  }
}
fs.writeFileSync(path.join(out, 'royxat.json'), JSON.stringify(royxat));

// til qoidalari jadvali
const t = HU.til, B = [
  [t.ga('pedagog'), 'pedagogga'], [t.ga("Ulug'"), 'Ulug‘ga'], [t.ga('Malik'), 'Malikka'], [t.ga('Toliq'), 'Toliqqa'], [t.ga('Karimov'), 'Karimovga'], [t.dan("Anvar o'g'li"), 'Anvar o‘g‘lidan'],
  [t.tutuq("o`g'il ta'til so’ra Oʻzbek ma`no"), 'o‘g‘il ta’til so‘ra O‘zbek ma’no'], [t.tutuq(t.tutuq("so'ra ta'lim")), 'so‘ra ta’lim'],
  [t.oraliq('2027-01-11', '2027-01-15'), '2027-yil 11-yanvardan 15-yanvargacha'], [t.oraliq('2027-12-30', '2028-01-02'), '2027-yil 30-dekabrdan 2028-yil 2-yanvargacha'], [t.oraliq('2027-01-11', '2027-01-11'), '2027-yil 11-yanvar kuni'],
  [t.qisqa('Rustamova Nodira Anvar qizi'), 'N.Rustamova'], [t.qisqa("G'ulomova O'g'iloy"), 'O‘.G‘ulomova'], [t.qisqa('Karimov Sherzod'), 'Sh.Karimov'], [t.qisqa('A.B.Karimov'), 'A.B.Karimov'], [t.ismOldin('Karimov Anvar Salimovich'), 'Anvar Salimovich Karimov'], [t.ismOldin('Rustamova Nodira Anvar qizi'), 'Rustamova Nodira Anvar qizi'], [t.ismOldin('A. B. Karimov'), 'A. B. Karimov'], [t.toza('salom , dunyo  .'), 'salom, dunyo.']];
const x = B.filter(([a, b]) => a !== b); if (x.length) { console.error('TIL XATO', x); process.exit(1); } console.log('til: ' + B.length + ' misol to\'g\'ri; fayl: ' + royxat.length);
