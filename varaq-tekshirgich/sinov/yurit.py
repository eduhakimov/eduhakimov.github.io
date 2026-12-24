"""Aniqlik sinovi: sun'iy "surat"larni brauzerda yasab, sahifadagi omr.js bilan o'qitadi.
Ishlatish: python yurit.py <nechta> <boshlang'ich urug'> [natija.json] [oqimlar]"""
import sys, json, time, pathlib, http.server, threading, functools
from concurrent.futures import ThreadPoolExecutor
from playwright.sync_api import sync_playwright
ILDIZ = pathlib.Path(__file__).resolve().parent.parent
class Jim(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        if self.path == '/bosh':
            self.send_response(200); self.send_header('Content-Type', 'text/html'); self.end_headers(); self.wfile.write(b'<!doctype html><meta charset=utf-8>'); return
        super().do_GET()
def server():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Jim, directory=str(ILDIZ))); threading.Thread(target=s.serve_forever, daemon=True).start(); return s
def ish(a):
    port, urlar = a; r = []
    with sync_playwright() as p:
        b = p.chromium.launch(channel='msedge', headless=True); pg = b.new_page(); pg.goto(f'http://127.0.0.1:{port}/bosh')
        for f in ('maket.js', 'omr.js', 'namuna.js', 'sinov/olchov.js'): pg.add_script_tag(url='/' + f)
        for u in urlar: r.append(pg.evaluate('u => Olchov.bir(u)', u))
        b.close()
    return r
if __name__ == '__main__':
    n, bosh = int(sys.argv[1]), int(sys.argv[2]); oq = int(sys.argv[4]) if len(sys.argv) > 4 else 4; s = server(); t = time.time()
    with ThreadPoolExecutor(oq) as ex: R = [x for l in ex.map(ish, [(s.server_port, list(range(bosh + i, bosh + n, oq))) for i in range(oq)]) for x in l]
    if len(sys.argv) > 3: json.dump(R, open(sys.argv[3], 'w'))
    for d in ('oson', 'orta', 'ogir', 'juda', 'hammasi'):
        A = [x for x in R if d in (x['daraja'], 'hammasi')]; ok = [x for x in A if x['ok']]; y = [x for x in ok if x['ishonch'] == 'yaxshi']
        def yig(X, k): return sum(x.get(k, 0) for x in X)
        sv = yig(ok, 'savol')
        print(f"{d:8} rasm {len(A)} oqildi {len(ok)} ishonchli {len(y)} | savol {sv} togri {yig(ok,'togri')} bayroq {yig(ok,'bayroq')} JIM XATO {yig(ok,'jim')} (ishonchlida {yig(y,'jim')}/{yig(y,'savol')}) | xatosiz varaq {sum(x['jim']==0 for x in y)}/{len(y)} | raqam togri {yig(ok,'raqamTogri')} jim xato {yig(ok,'raqamJim')} | cfg xato {yig(ok,'cfgXato')} | ms {sum(x['ms'] for x in A)/max(1,len(A)):.0f}")
    print('sabablar', {k: sum(k in x.get('sabab', []) or x.get('sabab') == k for x in R) for k in ('burchak','kod','chet','mayda','langar','kontrast','xira','egik','shubha')})
    print(f'{time.time()-t:.0f} s')
