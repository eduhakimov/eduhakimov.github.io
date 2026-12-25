"""Hujjat sahifalari sinovi: python -X utf8 sahifa-sinov.py <rasm papkasi> [--asos https://eduhakimov.github.io/]"""
import sys, threading, functools, http.server, pathlib, json, re
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parents[2]; O = pathlib.Path(sys.argv[1]); O.mkdir(parents=True, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(R))); threading.Thread(target=srv.serve_forever, daemon=True).start()
U = sys.argv[sys.argv.index('--asos') + 1] if '--asos' in sys.argv else f'http://127.0.0.1:{srv.server_port}/'
L = json.loads((R / 'hujjat-ustasi/royxat.json').read_text(encoding='utf-8')); xato = []
def tek(s, n):
    if not s: xato.append(n); print('XATO', n)
M = {'title': {}, 'desc': {}, 'h1': {}}; manzil = {x['m'] for x in L}; kirish = {m: 0 for m in manzil}
for x in L:
    s = (R / 'hujjat-ustasi' / x['m'] / 'index.html').read_text(encoding='utf-8'); u = 'https://eduhakimov.github.io/hujjat-ustasi/' + x['m'] + '/'
    for k, q in (('title', r'<title>(.*?)</title>'), ('desc', r'name="description" content="(.*?)"'), ('h1', r'<h1>(.*?)</h1>')):
        v = re.search(q, s)[1]; tek(v not in M[k], f'{k} takror: {v}'); M[k][v] = 1
    tek(f'rel="canonical" href="{u}"' in s, 'canonical ' + x['m']); tek(json.loads(re.search(r'ld\+json">(.*?)</script>', s)[1])['itemListElement'][2]['item'] == u, 'json-ld ' + x['m'])
    tek(not re.search(r'undefined|NaN|[\ue000-\ue002]|\[(yil|F\.I)', s), 'matnda chala joy ' + x['m']); tek((R / 'sitemap-asosiy.xml').read_text(encoding='utf-8').count(f'<loc>{u}</loc>') == 1, 'sitemap ' + x['m'])
    for m in re.findall(r'href="\.\./([a-z-]+)/"', s): tek(m in manzil, 'uzilgan havola ' + m); kirish[m] = kirish.get(m, 0) + 1
print('hech qaysi o\'xshash ro\'yxatida yo\'q:', [m for m, n in kirish.items() if not n])
with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome')
    for eni, boyi in ((360, 740), (390, 844), (768, 1024), (1024, 768), (1280, 860), (1460, 900)):
        c = b.new_context(viewport={'width': eni, 'height': boyi}, color_scheme='dark'); p = c.new_page(); k = []
        c.route(lambda u: not u.startswith(U), lambda r: r.abort()); p.on('pageerror', lambda e: k.append(str(e))); p.on('console', lambda m: k.append(m.text) if m.type == 'error' and 'ERR_FAILED' not in m.text else None)
        for x in L if eni in (360, 1280) else L[::9]:
            r = p.goto(U + 'hujjat-ustasi/' + x['m'] + '/'); tek(r.status == 200, f'{r.status} ' + x['m'])
            d = p.evaluate("""()=>({s:document.documentElement.scrollWidth-innerWidth,til:!document.querySelector('#til').hidden,k:[...document.querySelectorAll('.hs a')].filter(a=>a.offsetParent&&a.getBoundingClientRect().height<30).map(a=>a.textContent),f:[...document.querySelectorAll('.hs *')].filter(e=>e.childElementCount==0&&e.textContent.trim()&&parseFloat(getComputedStyle(e).fontSize)<16).length,q:[...document.querySelectorAll('.hs-qogoz')].filter(e=>e.scrollWidth>e.clientWidth+1).length})""")
            tek(d['s'] <= 0 and not d['til'] and not d['k'] and not d['f'] and not d['q'], f'{eni} {x["m"]} {d}')
        tek(not k, f'{eni} konsol {k[:3]}'); c.close()
    c = b.new_context(java_script_enabled=False, viewport={'width': 1280, 'height': 860}); p = c.new_page(); p.goto(U + 'hujjat-ustasi/')
    n = p.locator('#kroy a').count(); tek(n == len(L), f'skriptsiz katalog {n}'); p.goto(U + 'hujjat-ustasi/qarz-tilxati/'); tek('qarzga oldim' in p.inner_text('.hs-qogoz'), 'skriptsiz namuna'); c.close()
    c = b.new_context(viewport={'width': 1280, 'height': 860}, color_scheme='dark'); p = c.new_page(); p.goto(U + 'hujjat-ustasi/'); p.wait_for_selector('.hu-ka a')
    h = p.eval_on_selector_all('.hu-ka a', 'a=>a.map(x=>x.getAttribute("href"))'); tek(len(h) == len(L) and all(x[:-1] in manzil for x in h), f'kartochka havolasi {h[:3]}')
    p.locator('.hu-ka a').first.click(); p.wait_for_timeout(400); tek(p.url.endswith('#bogcha') and p.locator('#hnom').inner_text() != '', 'kartochka shu yerda ochiladi ' + p.url)
    p.go_back(); p.wait_for_timeout(300); tek(p.locator('#kroy').is_visible(), 'orqaga: katalog')
    for x in L:
        p.goto('about:blank'); p.goto(U + 'hujjat-ustasi/#' + x['h']); tek(p.locator('#hnom').inner_text() == x['k'], 'eski # havola ' + x['h'])
    p.goto(U + 'hujjat-ustasi/qarz-tilxati/'); p.click('.hs-asosiy'); p.wait_for_selector('#qismlar input'); tek(p.locator('#hnom').inner_text() == 'Qarz olganlik tilxati', "To'ldirish tugmasi")
    p.goto(U + 'hujjat-ustasi/darsdan-ruxsat-arizasi/'); p.click('.hs-ikki'); p.wait_for_selector('#olish[open]'); tek('ruxsat' in p.locator('#ohnom').inner_text(), 'shablon tugmasi')
    with p.expect_download() as w: p.click('[data-format=word]')
    tek(w.value.suggested_filename.startswith('Shablon'), 'shablon fayli ' + w.value.suggested_filename)
    p.goto(U + 'hujjat-ustasi/qarz-tilxati/'); p.click('[data-lang=ru]'); p.wait_for_timeout(300); tek(p.locator('#til a').is_visible(), 'rus tili havolasi'); p.click('#til a'); p.wait_for_function("document.querySelector('#hnom')&&/[а-я]/.test(document.querySelector('#hnom').textContent)"); print('ruscha:', p.url, p.locator('#hnom').inner_text())
    p.goto(U + 'hujjat-ustasi/?lang=ru'); p.wait_for_selector('.hu-ka a'); p.wait_for_timeout(500); tek('#' in p.locator('.hu-ka a').first.get_attribute('href'), 'ruscha katalog havolasi'); c.close()
    for eni, boyi, tema, nomlar in ((1280, 860, 'dark', ('qarz-tilxati', 'cv-rezyume', 'ilmiy-ishlar-royxati')), (390, 844, 'dark', ('darsdan-ruxsat-arizasi', 'uy-ijarasi-shartnomasi')), (1280, 860, 'light', ('aliment-arizasi',))):
        c = b.new_context(viewport={'width': eni, 'height': boyi}); p = c.new_page(); p.add_init_script(f"localStorage.setItem('eduhakimov.theme','{tema}')")
        for m in nomlar: p.goto(U + 'hujjat-ustasi/' + m + '/'); p.wait_for_timeout(700); p.screenshot(path=str(O / f'{eni}-{tema}-{m}.png'), full_page=True)
        c.close()
    b.close()
print('XATOLAR:', len(xato))
