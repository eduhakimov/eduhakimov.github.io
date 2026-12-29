"""CV dizaynlari: har birini sahifaning o'zidan Word va PDF qilib oladi, Word'da ochib bet sonini solishtiradi, yonma-yon rasm yasaydi.
python cv-sinov.py <papka> [--holat namuna,toliq,uzun,oz,bosh] [--faqat ats,yon] [--asos https://...]"""
import sys, threading, functools, http.server, pathlib, subprocess, json
from playwright.sync_api import sync_playwright
import pymupdf
from PIL import Image
A = lambda k, d=None: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
ILDIZ = pathlib.Path(__file__).resolve().parents[2]; OUT = pathlib.Path(sys.argv[1]).resolve(); OUT.mkdir(parents=True, exist_ok=True)
HOLAT = A('--holat', 'namuna,toliq,uzun,oz,bosh').split(',')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(ILDIZ))); threading.Thread(target=srv.serve_forever, daemon=True).start()
UY = A('--asos', f'http://127.0.0.1:{srv.server_port}/') + 'hujjat-ustasi/'; xato = []; F = []
QOY = """([v,h])=>{const D=HU.CV.DIZAYN.find(x=>x.id===v),n=HU.CV.SHAXS[D.shaxs||'moliya'],P=['fish','kasb','telefon','email','shahar'],p={},d={};
 let m=Object.assign({},n);delete m._;
 if(h==='uzun'){m.fish="Abdurahmonova-Mirzaxo'jayeva Sharofatxon Abdumalikjon qizi";m.kasb="Raqamli texnologiyalar va innovatsion loyihalarni boshqarish bo'limi boshlig'i";m.email='sharofatxon.abdurahmonova-mirzaxojayeva@example.com';for(const k of ['ishlagan','konikma'])m[k]=[].concat(m[k],m[k],m[k],m[k]).slice(0,k==='ishlagan'?9:11)}
 if(h==='oz')m={fish:'Karimov Anvar Salim o\\'g\\'li',kasb:'Sotuvchi',ozi:"Mas'uliyatli va tez o'rganaman.",oqigan:["Zarafshon shahridagi 5-maktab; 2014-2025-yillar; "]};
 if(h==='toliq'&&D.rasm){const c=document.createElement('canvas');c.width=540;c.height=720;const g=c.getContext('2d');g.fillStyle='#cfd8e0';g.fillRect(0,0,540,720);g.fillStyle='#8a5a44';g.beginPath();g.arc(270,290,130,0,7);g.fill();g.fillStyle='#2b4a6b';g.fillRect(90,470,360,250);p.rasm=c.toDataURL('image/jpeg',.9)}
 for(const k in m)(P.includes(k)?p:d)[k]=m[k];
 localStorage.setItem('__hu-profil',JSON.stringify({d:p,o:{}}));localStorage.setItem('__hu-qoralama-rezyume',JSON.stringify({v,d,q:{}}))}"""
with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome', args=['--mute-audio']); c = b.new_context(viewport={'width': 1280, 'height': 900}, accept_downloads=True); c.route(lambda u: not u.startswith(UY.replace('hujjat-ustasi/', '')), lambda r: r.abort())
    p = c.new_page(); p.add_init_script('window.print=()=>{}'); p.on('pageerror', lambda e: xato.append('JS: ' + str(e))); p.goto(UY + '#cv'); p.wait_for_timeout(800)
    D = [x for x in p.evaluate('HU.CV.DIZAYN.map(x=>x.id)') if not A('--faqat') or x in A('--faqat').split(',')]
    for v in D:
        for h in HOLAT:
            p.evaluate('localStorage.clear()') if h in ('namuna', 'bosh') else p.evaluate(QOY, [v, h]); p.goto('about:blank'); p.goto(UY + '#rezyume/' + v); p.wait_for_timeout(350)
            t = {'namuna': 'namuna', 'bosh': 'shablon'}.get(h, 'toliq'); f = f'{v}-{h}'; p.click('#ol'); p.click(f'#onima [data-t={t}]')
            with p.expect_download() as d: p.click('[data-format=word]')
            d.value.save_as(OUT / (f + '.docx')); p.click('#yop'); p.click('#ol'); p.click(f'#onima [data-t={t}]'); p.click('[data-format=pdf]'); p.wait_for_timeout(60)
            p.evaluate("document.documentElement.classList.add('eh-chop')"); p.pdf(path=OUT / (f + '-varaq.pdf'), prefer_css_page_size=True, print_background=True); F.append(f)
    b.close()
print(len(F), 'fayl olindi'); bu = pathlib.Path(__file__).parent; r = subprocess.run([sys.executable, bu / 'word-pdf.py'] + [str(OUT / (f + '.docx')) for f in F], capture_output=True, text=True, errors='ignore')
if r.returncode: sys.exit(r.stdout[-400:] + r.stderr[-800:])
def betlar(q): return [Image.frombytes('RGB', (z.width, z.height), z.samples) for z in (x.get_pixmap(dpi=64) for x in pymupdf.open(q))]
for h in HOLAT:
    R = []
    for f in [x for x in F if x.endswith('-' + h)]:
        w, e = betlar(OUT / (f + '.pdf')), betlar(OUT / (f + '-varaq.pdf'))
        if len(w) != len(e): xato.append(f'{f}: Word {len(w)} bet, sahifa {len(e)} bet')
        print(f'{f}: Word {len(w)}, sahifa {len(e)}'); n = max(len(w), len(e)); q = Image.new('RGB', (n * 2 * 536 + 12, 760), '#777')
        for i, z in enumerate(w): q.paste(z, (i * 536 + 4, 4))
        for i, z in enumerate(e): q.paste(z, (n * 536 + 8 + i * 536 + 4, 4))
        R.append(q)
    for k in range(0, len(R), 4):
        g = R[k:k + 4]; juft = [g[i:i + 2] for i in range(0, len(g), 2)]; W = max(sum(x.width + 14 for x in j) for j in juft); s = Image.new('RGB', (W, 770 * len(juft)), '#222')
        for i, j in enumerate(juft):
            x0 = 0
            for z in j: s.paste(z, (x0, i * 770)); x0 += z.width + 14
        s.save(OUT / f'yonma-{h}-{k // 4 + 1}.png')
print('XATOLAR:', len(xato)); print('\n'.join(xato)); srv.shutdown(); sys.exit(bool(xato))
