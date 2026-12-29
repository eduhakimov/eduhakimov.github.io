// Har hujjatga alohida statik sahifa: node _manba/hujjat-ustasi/sahifa-yasa.js [--sinov]
// Manba: shablonlar.js, katalog.js, ilmiy.js, manba.js va sahifa-matn.txt. Yasalgan sahifalarni qo'lda o'zgartirmang.
// Yozadi: hujjat-ustasi/<manzil>/index.html, hujjat-ustasi/manzil.js, index.html dagi ro'yxat, sitemap-asosiy.xml, royxat.json (ichki qidiruv uchun).
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..', '..'), K = path.join(R, 'hujjat-ustasi'), HOST = 'https://eduhakimov.github.io/hujjat-ustasi/';
for (const f of ['til', 'docx', 'shablonlar', 'manba', 'katalog', 'ilmiy', 'cv', 'cv-namuna']) require(path.join(K, f + '.js'));
const e = s => String(s).replace(/[\ue000\ue001]/g, '').replace(/\ue002/g, '').replace(/\u2011/g, '-').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const bugun = new Date(Date.now() + 5 * 36e5).toISOString().slice(0, 10), kunS = s => s.split('-').reverse().join('.');
/* namunadagi sanalar har yasashda o'zgarib, 95 sahifa bekorga yangilanmasin: kun qotirilgan */
{ const D = Date, T0 = D.parse('2026-12-25T07:00:00Z'); globalThis.Date = class extends D { constructor(...a) { if (a.length) super(...a); else super(T0); } static now() { return T0; } }; }
const NEGA = {}; HU.SHABLON.forEach(z => z.qism.forEach(q => { NEGA[q.nega] = (NEGA[q.nega] || 0) + 1; }));   /* ko'p hujjatda takrorlanadigan izoh sahifaga chiqmaydi */
const kalit = k => k.s.id + (k.s.variant.length > 1 && !k.s.galereya || ['titul', 'referat', 'malumotnoma'].includes(k.s.id) ? '/' + k.v : ''), hash = k => k.s.id + (k.s.variant.length > 1 && !k.s.galereya ? '/' + k.v : '');
const MATN = {};
fs.readFileSync(path.join(__dirname, 'sahifa-matn.txt'), 'utf8').split(/\r?\n/).filter(x => x && x[0] !== '#').forEach(x => { const q = x.split(' | '); if (q.length !== 5) throw new Error('ustun soni: ' + x); MATN[q[0]] = { manzil: q[1], nom: q[2], kimga: q[3], esda: q[4] }; });
const imlo = s => s.replace(/([oOgG])'/g, '$1‘').replace(/'/g, '’').replace(/"([^"]*)"/g, '“$1”');   /* hujjat matni: o‘, g‘, tutuq ’ */
fs.readFileSync(path.join(__dirname, 'sahifa-variant.txt'), 'utf8').split(/\r?\n/).filter(x => x && x[0] !== '#').forEach(x => { const q = x.split(' | '), m = MATN[q[0]]; if (!m) throw new Error('variant: ' + q[0]); m.variant = q.slice(1).map(z => { const i = z.indexOf(': '); return [z.slice(0, i), imlo(z.slice(i + 2))]; }); });
const L = HU.KATALOG.map(k => { const m = MATN[kalit(k)]; if (!m) throw new Error('matn yo\'q: ' + kalit(k)); return Object.assign({ k, man: HU.manbalar(k.s.id, k.v) }, m); });
if (new Set(L.map(x => x.manzil)).size !== L.length || Object.keys(MATN).length !== L.length) throw new Error('takror yoki ortiqcha manzil');
const VERS = (fs.readFileSync(path.join(K, 'index.html'), 'utf8').match(/uslub\.css\?v=(\d+)/) || [])[1];

/* namuna: hujjat modelining o'zi, telefonda ham o'qiladigan oddiy matn bo'lib */
function namuna(k) {
  const d = {}; HU.maydonlar(k.s, k.v).forEach(m => { if (!m.hosila) { const n = HU.namuna(m, k.v); if (n != null && n !== '') d[m.id] = n; } });
  const M = HU.tayyorla(k.s, k.v, d).model, o = HU.olcham({}, M.sahifa), son = {};
  const abz = b => {
    const u = HU.hisob(b.uslub, o), t = b.matn || '', c = [];
    if (!t.trim() && !b.boshi) return '';
    if (u.tekis === 'center') c.push('o'); else if (u.tekis === 'right') c.push('n'); else if (u.chap > 6) c.push('s'); else if (u.birinchi > 0) c.push('x');
    if (u.qalin) c.push('q'); if (u.kursiv) c.push('k'); if (u.oldin >= 18) c.push('b');
    let bosh = b.raqam ? b.raqam + '. ' : '';
    if (u.raqam > 1) { son[u.raqam] = (son[u.raqam] || 0) + 1; }
    const cl = c.length ? ' class="' + c.join(' ') + '"' : '', st = b.boshi ? '<strong>' + e(b.boshi) + '</strong> ' : '';
    if (t.includes('\t')) return t.split('\n').map(s => '<p class="' + ['t'].concat(c.filter(z => z !== 'o')).join(' ') + '">' + s.split('\t').map(z => '<span>' + e(z) + '</span>').join(' ') + '</p>').join('\n');
    return '<p' + cl + '>' + st + bosh + e(t).replace(/\n/g, '<br>') + '</p>';
  };
  const H = M.blok.map(b => {
    if (b.tur === 'mundarija') return '<p class="o q">Mundarija</p>\n<ol>' + M.blok.filter(x => x.nishon).map(x => '<li>' + e(x.matn) + '</li>').join('') + '</ol>';
    if (b.tur !== 'jadval') return abz(b);
    if (!b.chegara) return '<div class="u">' + b.qator.map(q => q.map(c => HU.satrlar(c).map(abz).join('\n')).filter(Boolean).map(z => '<div>' + z + '</div>').join('\n')).join('\n') + '</div>';
    return '<div class="j" tabindex="0"><table>' + b.qator.map((q, i) => '<tr>' + q.map(c => { const g = i ? 'td' : 'th'; return '<' + g + (q.length === 1 && b.eni.length > 1 ? ' colspan="' + b.eni.length + '"' : '') + '>' + HU.satrlar(c).map(z => (z.boshi ? '<b>' + e(z.boshi) + '</b> ' : '') + e(z.matn || '')).join('<br>') + '</' + g + '>'; }).join('') + '</tr>').join('') + '</table></div>';
  }).filter(Boolean);
  return { html: H.join('\n'), M, o };
}
function olchamlar(M, o) {
  const v = n => String(+(+n).toFixed(2)).replace('.', ','), r = [];
  if ((M.sahifa || {}).qatiq) r.push(['Varaq', 'A4, hoshiyasiz: chap ustun rangi varaq chetigacha boradi.'], ['Shrift', "Calibri, asosiy matn 10-11 pt."]);
  else {
    r.push(['Varaq', 'A4' + (M.sahifa && M.sahifa.yotiq ? ', yotiq' : '') + '. Hoshiyalar: yuqori ' + v(o.top) + ', pastki ' + v(o.bottom) + ', chap ' + v(o.left) + ", o'ng " + v(o.right) + ' sm.'], ['Shrift', 'Times New Roman, ' + v(o.kegl) + " pt. Satrlar oralig'i " + v(o.oraliq) + ', xatboshi ' + v(o.xatboshi) + ' sm.']);
  }
  const bor = {}; M.blok.filter(b => !b.tur || b.tur === 'abzas').forEach(b => { bor[b.uslub] = HU.hisob(b.uslub, o); });
  const S = Object.keys(bor), sh = S.find(i => bor[i].chap > 6 && bor[i].tekis !== 'center'), nm = M.blok.find(b => (!b.tur || b.tur === 'abzas') && b.matn && bor[b.uslub].tekis === 'center' && bor[b.uslub].qalin);
  if (sh) r.push(['Shapka', "Varaqning o'ng tomonida, chapdan " + v(bor[sh].chap) + ' sm ichkarida.']);
  if (nm) r.push(['Sarlavha', "O'rtada, qalin, " + v(bor[nm.uslub].kegl) + ' pt, oxiriga nuqta qo\'yilmaydi.']);
  const jd = M.blok.filter(b => b.tur === 'jadval' && b.chegara); if (jd.length) r.push(['Jadval', jd.map(b => b.eni.length + ' ustunli').join(', ') + ", chizig'i 0,5 pt."]);
  if (M.raqam) r.push(['Sahifa raqami', 'Pastda, birinchi betga yozilmaydi.']);
  const im = M.blok.find(b => /^SanaImzo/.test(b.uslub || '')); if (im) r.push(['Imzo satri', "Ism bilan sana bitta satrda turadi, ora probel bilan emas, Tab bilan ochiladi."]);
  return r;
}
/* o'xshash hujjatlar: umumiy qonun moddasi, qidiruv so'zi va bo'lim bo'yicha */
function oxshash(x) {
  const js = z => new Set(z.man.filter(m => m.k).flatMap(m => m.joy.map(j => m.k + j[0]))), so = z => new Set((z.k.nom + ' ' + z.k.soz).toLowerCase().split(/[^a-z'‘’]+/).filter(w => w.length > 3)), A = js(x), B = so(x), i0 = L.indexOf(x);
  return L.filter(y => y !== x).map(y => ({ y, n: [...js(y)].filter(z => A.has(z) && !/^(murojaat|vm140)/.test(z)).length * 3 + [...so(y)].filter(z => B.has(z)).length * 2 + (y.k.b === x.k.b ? 2.5 : 0) - Math.abs(L.indexOf(y) - i0) / 100 })).sort((a, b) => b.n - a.n).slice(0, 6).map(z => z.y);
}
const BOSH = `<script>try{var t=localStorage.getItem('eduhakimov.theme');document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark');var r=localStorage.getItem('eduhakimov.rang');if(r)document.documentElement.setAttribute('data-rang',r)}catch(e){document.documentElement.setAttribute('data-theme','dark')}</script>`;
const HEAD = fs.readFileSync(path.join(K, 'index.html'), 'utf8').match(/<header class="top">[\s\S]*?<\/header>/)[0].replace('href="../"', 'href="../../"');
const MAQ = { rasmiy: 'Rasmiy talab', qollanma: "Qo'llanma", amaliyot: 'Amaliyot', kafedra: 'Kafedradan aniqlang' };
function qisqa(s, n) { if (s.length <= n) return s; s = s.slice(0, n + 1); return s.slice(0, s.lastIndexOf(' ')).replace(/[,.:;]$/, '') + '...'; }
function sahifa(x) {
  const { k, man } = x, s = k.s, N = namuna(k), url = HOST + x.manzil + '/', bol = HU.BOLIM.find(b => b[0] === k.b)[1], app = '../#' + (s.galereya ? 'cv' : hash(k)), rasmiy = man.some(m => m.maqom === 'rasmiy');
  const sar = x.nom + (/word/i.test(x.nom) ? '' : x.nom.length < 46 ? ', Word shablon' : ' | Word');
  const tav = qisqa(k.q + ' ' + (/shablon/i.test(k.q) ? '' : "To'ldirilgan namuna matni" + (rasmiy ? ', qonuniy asosi' : ', yozilish tartibi') + ' va Word shablon.'), 158);
  const ld = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['Eduhakimov', 'https://eduhakimov.github.io/'], ['Hujjat ustasi', HOST], [x.nom, url]].map((q, i) => ({ '@type': 'ListItem', position: i + 1, name: q[0], item: q[1] })) };
  const qism = s.qism.map(q => ({ q, M: q.maydon.filter(m => (!m.v || m.v.includes(k.v)) && !m.hosila && m.tur !== 'rasm') })).filter(z => z.M.length);
  return `<!doctype html>
<!-- Yasalgan sahifa: _manba/hujjat-ustasi/sahifa-yasa.js -->
<html lang="uz">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${e(sar)}</title>
<meta name="description" content="${e(tav)}">
<meta name="author" content="Hakimov Bahtiyorjon Muzaffar o'g'li">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Eduhakimov"><meta property="og:title" content="${e(x.nom)}"><meta property="og:description" content="${e(tav)}"><meta property="og:url" content="${url}"><meta property="og:image" content="https://eduhakimov.github.io/logo/og-bosh.png">
<script type="application/ld+json">${JSON.stringify(ld).replace(/<\//g, '<\\/')}</script>
${BOSH}
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="stylesheet" href="../../fonts/fonts.css"><link rel="stylesheet" href="../../dizayn.css"><link rel="stylesheet" href="../sahifa.css?v=${VERS}">
</head>
<body class="hs-b">
${HEAD}
<main class="wrap hs" lang="uz">
<nav class="hs-yol" aria-label="Yo'l"><ol><li><a href="../../">Bosh sahifa</a></li><li><a href="../">Hujjat ustasi</a></li><li aria-current="page">${e(k.nom)}</li></ol></nav>
<p class="hs-til" id="til" hidden><a href="../#${e(hash(k))}"></a></p>
<div class="hs-bosh"><h1>${e(x.nom)}</h1><p>${e(k.q)}</p>
<div class="hs-t"><a class="hs-asosiy" href="${e(app)}">To'ldirish</a><a class="hs-ikki" href="../?ol=1#${e(hash(k))}">Bo'sh shablonni olish</a></div><p class="hs-iz">Word, PDF yoki Google Docs. Bepul, yozganlaringiz faqat qurilmangizda qoladi.</p></div>
${s.galereya ? `<section class="hs-w"><h2>${HU.CV.DIZAYN.length} ta tayyor dizayn</h2><dl>\n${HU.CV.DIZAYN.map(z => `<div><dt>${e(z.nom)}</dt><dd>${e(z.q)}</dd></div>`).join('\n')}\n</dl></section>\n` : ''}${s.ogoh ? `<p class="hs-ogoh"><b>Diqqat.</b> ${e(s.ogoh)}</p>\n` : ''}<div class="hs-g">
<div class="hs-m">
<section><h2>Kimga beriladi</h2><p>${e(x.kimga)}</p></section>
<section><h2>Nimaga e'tibor berish kerak</h2><p>${e(x.esda)}</p></section>
<section><h2>Nimalar yoziladi</h2><ol class="hs-q">
${qism.map(({ q, M }) => `<li><h3>${e(q.nom)}</h3><p>${e(M.map((m, i) => i && !/^[A-Z]{2}/.test(m.nom) ? m.nom[0].toLowerCase() + m.nom.slice(1) : m.nom).join('; '))}.</p>${NEGA[q.nega] < 6 ? `<p class="hs-n">${e(q.nega)}</p>` : ''}</li>`).join('\n')}
</ol></section>
</div>
<figure class="hs-v"><figcaption><h2>To'ldirilgan namuna</h2><p>Ism, raqam va manzillar o'ylab topilgan.</p></figcaption>
<div class="hs-qogoz${(N.M.sahifa || {}).qatiq ? ' cv' : ''}">
${N.html}
</div></figure>
</div>
${x.variant ? `<section class="hs-w"><h2>Matnning boshqa variantlari</h2><dl>\n${x.variant.map(z => `<div><dt>${e(z[0])}</dt><dd>${e(z[1])}</dd></div>`).join('\n')}\n</dl></section>\n` : ''}<section class="hs-o"><h2>O'lchami va joylashuvi</h2><dl>
${olchamlar(N.M, N.o).map(q => `<div><dt>${e(q[0])}</dt><dd>${e(q[1])}</dd></div>`).join('\n')}
</dl></section>
<section class="hs-a"><h2>${rasmiy ? 'Qonuniy asosi' : 'Nimaga asoslangan'}</h2><ul>
${man.map(m => `<li><p><b>${e(m.nom)}</b><small>${e([MAQ[m.maqom], m.rek, m.tahrir ? 'amaldagi tahrir: ' + kunS(m.tahrir) : ''].filter(Boolean).join(', '))}</small></p><div>${m.joy.map(j => { const n = j[1] ? (j[0] ? j[0] + (j[1] === 'modda' ? '-modda' : '-band') : 'Nizomni ochish') : `“${j[0]}” bo'limi`; return `<p>${j[2] ? `<a href="${e(j[2])}" target="_blank" rel="noopener">${e(n)}</a>` : `<b>${e(n)}</b>`}${j[3] ? ' ' + e(j[3]) : ''}</p>`; }).join('')}${m.izoh ? `<p>${e(m.izoh)}</p>` : ''}</div></li>`).join('\n')}
</ul>${man.some(m => m.url) ? `<p class="hs-iz">Qonun matni lex.uz bilan ${kunS(HU.MANBA_KUN)} kuni solishtirilgan.</p>` : ''}</section>
<section class="hs-x"><h2>O'xshash hujjatlar</h2><ul>
${oxshash(x).map(y => `<li><a href="../${y.manzil}/"><b>${e(y.k.nom)}</b><span>${e(y.k.q)}</span></a></li>`).join('\n')}
</ul><p><a href="../">Hamma ${L.length} ta hujjat</a></p></section>
</main>
<script src="../../i18n.js"></script><script src="../../mavzu.js"></script><script src="../sahifa.js?v=${VERS}"></script>
</body>
</html>
`;
}
const YOZ = !process.argv.includes('--sinov'), H = L.map(x => [x, sahifa(x)]);
function yoz(p, s) { let bor = ''; try { bor = fs.readFileSync(p, 'utf8'); } catch (_) { /* yangi */ } if (bor === s) return 0; if (YOZ) { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); } return 1; }
let n = 0; const ozg = new Set(); H.forEach(([x, s]) => { if (yoz(path.join(K, x.manzil, 'index.html'), s)) { n++; ozg.add(x.manzil); } });
yoz(path.join(K, 'manzil.js'), "/* Yasalgan fayl: _manba/hujjat-ustasi/sahifa-yasa.js */\n(typeof globalThis !== 'undefined' ? globalThis : window).HU.MANZIL = " + JSON.stringify(Object.fromEntries(L.map(x => [hash(x.k), x.manzil])), null, 1) + ';\n');
yoz(path.join(K, 'royxat.json'), JSON.stringify(L.map(x => ({ h: hash(x.k), m: x.manzil, n: x.nom, k: x.k.nom, q: x.k.q }))) + '\n');
/* katalog sahifasidagi skriptsiz ham ko'rinadigan havolalar */
{ const p = path.join(K, 'index.html'), s = fs.readFileSync(p, 'utf8'), nl = s.includes('\r\n') ? '\r\n' : '\n';
  const r = HU.BOLIM.map(b => `<section><h2>${e(b[1])}</h2><ul class="hu-oddiy">` + L.filter(x => x.k.b === b[0]).map(x => `<li><a href="${x.manzil}/">${e(x.k.nom)}</a></li>`).join('') + '</ul></section>').join(nl);
  const t = s.replace(/<div id="kroy">[\s\S]*?<\/div>(?=\s*<section class="hu-port")/, () => '<div id="kroy">' + nl + r + nl + '</div>'); if (!t.includes('hu-oddiy')) throw new Error('kroy topilmadi'); yoz(p, t); }
/* sitemap */
{ const p = path.join(R, 'sitemap-asosiy.xml'), s = fs.readFileSync(p, 'utf8'), nl = s.includes('\r\n') ? '\r\n' : '\n', eski = {};
  for (const m of s.matchAll(/<loc>([^<]*\/hujjat-ustasi\/[^<]+)<\/loc><lastmod>([^<]+)/g)) eski[m[1]] = m[2];
  const t = s.replace(/[ \t]*<url><loc>[^<]*\/hujjat-ustasi\/[^<]*<\/loc>.*?<\/url>\r?\n/g, ''), q = [`  <url><loc>${HOST}</loc><lastmod>${bugun}</lastmod></url>`].concat(L.map(x => { const u = HOST + x.manzil + '/'; return `  <url><loc>${u}</loc><lastmod>${ozg.has(x.manzil) || !eski[u] ? bugun : eski[u]}</lastmod></url>`; }));
  yoz(p, t.replace(/([ \t]*<url><loc>[^<]*\/huquq\/)/, () => q.join(nl) + nl + RegExp.$1)); }
/* sitemap.xml dagi sana: asosiy ro'yxatdagi eng yangi kun */
{ const p = path.join(R, 'sitemap.xml'), kun = [...fs.readFileSync(path.join(R, 'sitemap-asosiy.xml'), 'utf8').matchAll(/<lastmod>([^<]+)/g)].map(m => m[1]).sort().pop(); yoz(p, fs.readFileSync(p, 'utf8').replace(/(sitemap-asosiy\.xml<\/loc><lastmod>)[^<]+/, (_, a) => a + kun)); }
/* takror tekshiruvi: ikki sahifaning asosiy matni qanchalik bir xil (3 so'zlik bo'laklar) */
const T = H.map(([x, s]) => { const w = s.slice(s.indexOf('<div class="hs-bosh">'), s.indexOf('<section class="hs-x">')).replace(/<[^>]+>/g, ' ').toLowerCase().split(/\s+/), g = new Set(); for (let i = 0; i < w.length - 2; i++) g.add(w.slice(i, i + 3).join(' ')); return [x.manzil, g, w.length]; });
const J = []; T.forEach((a, i) => T.slice(i + 1).forEach(b => { let c = 0; a[1].forEach(z => { if (b[1].has(z)) c++; }); J.push([c / (a[1].size + b[1].size - c), a[0], b[0]]); })); J.sort((a, b) => b[0] - a[0]);
console.log('60% dan yuqori juftlik: ' + J.filter(j => j[0] > .6).length + '; eng qisqa: ' + T.slice().sort((a, b) => a[2] - b[2]).slice(0, 5).map(t => t[0] + ' ' + t[2]).join(', '));
console.log((YOZ ? 'yozildi: ' : 'sinov: ') + n + ' / ' + L.length + "; so'z soni eng kami " + Math.min(...T.map(t => t[2])) + ', o\'rtacha ' + Math.round(T.reduce((a, t) => a + t[2], 0) / T.length));
console.log('eng o\'xshash: ' + J.slice(0, 6).map(j => Math.round(j[0] * 100) + '% ' + j[1] + ' ~ ' + j[2]).join('; '));
const uz = H.map(([x, s]) => [s.match(/<title>(.*?)<\/title>/)[1].replace(/&\w+;/g, '"'), x.manzil]).filter(z => z[0].length > 70); if (uz.length) console.log('uzun sarlavha:', uz.map(z => z[0].length + ' ' + z[0]).join('\n'));
