// node sinov/tahlil.test.mjs
import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import vm from 'node:vm';
for (const f of ['maket.js', 'tahlil.js', 'xlsx.js', 'omr.js']) vm.runInThisContext(readFileSync(new URL('../' + f, import.meta.url), 'utf8'));
const h = (s, n = 5, k = 4) => { const r = Tahlil.kalitMatn(s, n, k); return r.k.map(x => x == null ? '-' : 'ABCDE'[x]).join(''); };
assert.equal(h('1-A 2-B 3-C 4-D 5-A'), 'ABCDA'); assert.equal(h('1) a\n2) b\n3) c\n4) d\n5) a'), 'ABCDA'); assert.equal(h('abcda'), 'ABCDA'); assert.equal(h('A B C D A'), 'ABCDA'); assert.equal(h('A,B;C D\nA'), 'ABCDA');
assert.equal(h('1.A 3.C 5.D'), 'A-C-D'); assert.equal(h('1А 2В 3С 4Д 5Е', 5, 5), 'ABCDE'); assert.equal(h('А Б В Г Д', 5, 5), 'ABCDE'); assert.equal(h('Javoblar kaliti: ABCDA'), 'ABCDA'); assert.equal(h('AB*DA'), 'AB-DA'); assert.equal(h(''), '-----');
assert.equal(h('1A2B3C4D5A'), 'ABCDA'); assert.equal(Tahlil.kalitMatn('ABCDAB', 5, 4).ortiqcha, 1); assert.equal(h('1-E 2-A', 5, 4), '-A---');
assert.deepEqual(Tahlil.royxatMatn('Aliyev Ali\n\n5. Valiyev Vali\n3 Karimov K.\nSobirov S'), [{ r: 1, ism: 'Aliyev Ali' }, { r: 5, ism: 'Valiyev Vali' }, { r: 3, ism: 'Karimov K.' }, { r: 2, ism: 'Sobirov S' }]);
// ball
const A = (j, hh) => ({ j, h: hh || 'aniq' }), t = { n: 4, k: 4, kalit: [[0, 1, 2, null]], natija: [] };
let b = Tahlil.ball(t, { variant: 0, javob: [A(0), A(2), A(-1, 'bosh'), A(1)] }); assert.deepEqual([b.togri, b.xato, b.bosh, b.jami, b.kalitsiz, b.kutadi, b.baho], [1, 1, 1, 3, 1, false, 2]);
b = Tahlil.ball(t, { variant: 0, javob: [A(0), A(1, 'shubha'), A(-1, 'ikki'), A(1)] }); assert.equal(b.kutadi, true); assert.equal(b.baho, null); assert.equal(b.togri, 1);
assert.equal(Tahlil.ball(t, { variant: 0, ishonchsiz: true, javob: [A(0), A(1), A(2), A(1)] }).baho, null);
assert.equal(Tahlil.baho({}, 90), 5); assert.equal(Tahlil.baho({}, 89.99), 4); assert.equal(Tahlil.baho({}, 59.9), 2); assert.equal(Tahlil.baho({ chegara: [86, 71, 56] }, 71), 4);
// savollar tahlili: 1-savolni faqat kuchlilar, 2-savolni faqat kuchsizlar topgan
const T = { n: 6, k: 4, kalit: [[0, 0, 0, 0, 0, 0]], natija: [] };
for (let i = 0; i < 20; i++) { const kuchli = i < 10; T.natija.push({ variant: 0, javob: [A(kuchli ? 0 : 1), A(kuchli ? 1 : 0), A(kuchli ? 0 : 2), A(kuchli ? 0 : 2), A(0), A(kuchli ? 0 : 3)] }); }
const R = Tahlil.tahlil(T, 0); assert.equal(R.N, 20); assert.equal(R.savol[0].p, 0.5); assert.equal(R.savol[0].D, 1); assert.equal(R.savol[1].D, -1); assert.equal(R.savol[1].hukm, 'teskari'); assert.equal(R.savol[4].hukm, 'juda-oson'); assert.ok(R.savol[0].r > 0.9 && R.savol[1].r < -0.9); assert.deepEqual(R.savol[0].tan, [10, 10, 0, 0, 0]);
// KR-20 qo'lda: p*q = .25*5+0 = 1.25; ballar 5 va 2, dispersiya 2.25 -> 6/5*(1-1.25/2.25)
assert.ok(Math.abs(R.kr20 - 1.2 * (1 - 1.25 / 2.25)) < 1e-9); assert.equal(Tahlil.tahlil({ ...T, natija: [] }, 0).N, 0);
// kadrlarni birlashtirish
const kd = (j, r = 1) => ({ cfg: { n: 20 }, raqam: [A(r)], variant: A(0), javob: Array.from({ length: 20 }, (_, i) => A(i ? 0 : j)) });
assert.equal(Tahlil.birlashtir(kd(0), kd(0))[0].h, 'aniq'); assert.equal(Tahlil.birlashtir(kd(0), kd(1))[0].h, 'shubha'); assert.equal(Tahlil.birlashtir(kd(0), kd(0, 2)), null);
// varaq kodi: hamma sozlama qaytadan o'qiladi, 1-2 bit buzilsa rad etiladi
for (let n = 10; n <= 100; n++) for (let k = 3; k <= 5; k++) { const c = { n, k, idr: n % 7, vr: n % 4 + 1, kod: n * 97 % 1024 }, q = Maket.kodla(c), o = Maket.ochKod(q); assert.deepEqual([o.n, o.k, o.idr, o.vr, o.kod], [c.n, c.k, c.idr, c.vr, c.kod]); for (let i = 0; i < 40; i++) { const z = q.slice(); z[i] ^= 1; assert.equal(Maket.ochKod(z), null); z[(i + 7) % 40] ^= 1; assert.equal(Maket.ochKod(z), null); } }
// maket: hech bir doiracha boshqasiga, langarga yoki varaq chetiga tegmaydi
for (let n = 10; n <= 100; n++) for (let k = 3; k <= 5; k++) {
  const m = Maket.joyla({ n, k, idr: 6, vr: 4, kod: 1 }), D = [...m.savol.flat().map(p => [...p, m.r]), ...m.id.flat().map(p => [...p, m.idr]), ...m.variant.map(p => [...p, 2.8])];
  assert.equal(m.savol.length, n); for (let i = 0; i < D.length; i++) { assert.ok(D[i][0] - D[i][2] > 19.5 && D[i][0] + D[i][2] < 193 && D[i][1] + D[i][2] < 276, `chet n=${n} k=${k}`); for (let j = i + 1; j < D.length; j++) assert.ok(Math.hypot(D[i][0] - D[j][0], D[i][1] - D[j][1]) > D[i][2] + D[j][2] + 0.6, `ustma-ust n=${n} k=${k}`); for (const l of m.langar) assert.ok(Math.hypot(Math.max(0, Math.abs(D[i][0] - l[0]) - 1.2), Math.max(0, Math.abs(D[i][1] - l[1]) - 1.2)) > D[i][2] + 0.7, `langar n=${n} k=${k} ${l} ${D[i]}`); }
}
// xlsx
import { writeFileSync } from 'node:fs'; if (process.argv[2]) writeFileSync(process.argv[2], Xlsx.yasa([{ nom: "Natija: A/B", eni: [10, 20], muzlat: { x: 1, y: 1 }, q: [[{ v: 'Ism', s: 'bosh' }, { v: 'Ball', s: 'bosh' }], ["O'g'iloy <&>", { v: 0.85, s: 'foiz' }]] }, { nom: 'Kalit', eni: [5], q: [[1, 'A']] }]));
console.log('hammasi to\'g\'ri');
