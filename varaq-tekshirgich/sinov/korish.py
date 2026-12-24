"""Sun'iy suratlarni ko'zdan kechirish: python korish.py chiqish.png urug1 urug2 ..."""
import sys, base64, json
from yurit import server, sync_playwright
s = server()
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge', headless=True); pg = b.new_page(viewport={'width': 1700, 'height': 800}); pg.goto(f'http://127.0.0.1:{s.server_port}/bosh')
    for f in ('maket.js', 'omr.js', 'namuna.js', 'sinov/olchov.js'): pg.add_script_tag(url='/' + f)
    for u in sys.argv[2:]:
        r = pg.evaluate('''async u => { var a = await Olchov.rasm(u), r = await Olchov.bir(u); a.c.style.cssText='height:760px;margin:4px'; document.body.append(a.c); r.sh=undefined; return r }''', int(u)); print(json.dumps(r)[:1500])
    pg.screenshot(path=sys.argv[1], full_page=True); b.close()
