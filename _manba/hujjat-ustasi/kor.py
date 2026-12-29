"""Sahifani bir necha o'lchamda rasmga oladi: python kor.py <papka> <hash> <eni,...> [--toliq] [--js "kod"]"""
import sys, threading, functools, http.server, pathlib
from playwright.sync_api import sync_playwright
ILDIZ = pathlib.Path(__file__).resolve().parents[2]; OUT = pathlib.Path(sys.argv[1]); OUT.mkdir(parents=True, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(ILDIZ))); threading.Thread(target=srv.serve_forever, daemon=True).start()
UY = f'http://127.0.0.1:{srv.server_port}/'
with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome', args=['--mute-audio'])
    for e in map(int, sys.argv[3].split(',')):
        c = b.new_context(viewport={'width': e, 'height': 844 if e < 500 else 900}, is_mobile=e < 800, has_touch=e < 800, color_scheme='dark'); c.route(lambda u: not u.startswith(UY), lambda r: r.abort())
        p = c.new_page(); p.on('pageerror', lambda x: print('XATO', x)); p.on('console', lambda m: print(m.type, m.text) if m.type == 'error' and 'ERR_FAILED' not in m.text else None)
        p.goto(UY + 'hujjat-ustasi/' + sys.argv[2], wait_until='load'); p.wait_for_timeout(1200)
        if '--js' in sys.argv: print(p.evaluate(sys.argv[sys.argv.index('--js') + 1])); p.wait_for_timeout(1200)
        if '--toliq' in sys.argv:
            for y in range(0, p.evaluate('document.documentElement.scrollHeight'), 600): p.evaluate(f'scrollTo(0,{y})'); p.wait_for_timeout(120)
            p.evaluate('scrollTo(0,0)'); p.wait_for_timeout(400)
        n = OUT / ((sys.argv[2].strip('#').replace('/', '-').replace('?', '') or 'bosh') + f'-{e}.png'); p.screenshot(path=n, full_page='--toliq' in sys.argv); print(n, 'siljish', p.evaluate('document.documentElement.scrollWidth-innerWidth'), 'boyi', p.evaluate('document.documentElement.scrollHeight')); c.close()
    b.close()
