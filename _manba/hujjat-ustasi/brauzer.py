"""Hujjat ustasini haqiqiy Chrome'da boshidan oxirigacha sinaydi: python brauzer.py <chiqish papkasi> [--tez] [--asos https://...]
O'z serverini ochadi va yopadi. <papka>/hujjat ichida har hujjatning .docx va -varaq.pdf fayli qoladi (word-pdf.py va solishtir.py uchun)."""
import sys, threading, functools, http.server, pathlib
from playwright.sync_api import sync_playwright
ILDIZ = pathlib.Path(__file__).resolve().parents[2]; OUT = pathlib.Path(sys.argv[1]); (OUT / 'hujjat').mkdir(parents=True, exist_ok=True)
TEZ = '--tez' in sys.argv
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(ILDIZ)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
UY = sys.argv[sys.argv.index('--asos') + 1] if '--asos' in sys.argv else f'http://127.0.0.1:{srv.server_port}/'
ASOS = UY + 'hujjat-ustasi/'
xato = []
def tek(shart, nom):
    print(('OK   ' if shart else 'XATO ') + nom)
    if not shart: xato.append(nom)
def oyna(b, eni, boyi, tel=False, rang='dark'):
    c = b.new_context(viewport={'width': eni, 'height': boyi}, accept_downloads=True, color_scheme=rang, has_touch=tel, is_mobile=tel, device_scale_factor=2 if tel else 1)
    c.route(lambda u: not u.startswith(UY), lambda r: r.abort())   # tashqi xizmatlar (hisoblagich) sinovdan bezovta bo'lmasin
    p = c.new_page(); p.add_init_script("window.print=()=>{window._ch=(window._ch||0)+1};try{localStorage.setItem('eduhakimov.theme','%s')}catch(e){}" % rang); p.k = []
    p.on('console', lambda m: p.k.append(m.type + ': ' + m.text) if m.type in ('error', 'warning') else None)
    p.on('pageerror', lambda e: p.k.append('pageerror: ' + str(e)))
    return c, p
def toza(p, nom): tek(not [x for x in p.k if 'ERR_FAILED' not in x and 'ERR_INTERNET' not in x], f'{nom}: konsol toza {p.k[:4]}')
def olish(p, tur, f):
    p.click(f'#onima [data-t={tur}]')
    if f == 'pdf': p.click('[data-format=pdf]'); return None
    with p.expect_download() as d: p.click(f'[data-format={f}]')
    return d.value
ARIZA = [('lavozim', 'Zarafshon davlat universiteti rektori'), ('rahbar', 'A. B. Karimov'), ('fish', "Rustamova Nodira Anvar qizi"), ('fakultet', 'Iqtisodiyot fakulteti'), ('kurs', '2'), ('guruh', '204'),
         ('sabab', 'Oilaviy sharoitim'), ('boshlanish', '2027-01-11'), ('tugash', '2027-01-15'), ('ilova', 'ota-onam arizasi, 1 varaq')]
def toldir(p, L):
    for k, q in L:
        e = p.locator('#m-' + k)
        e.select_option(q) if e.evaluate('e=>e.tagName') == 'SELECT' else e.fill(q)

with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome', args=['--mute-audio'])
    # 1. bitta hujjatning to'liq yo'li, kompyuter va telefonda
    for eni, boyi, tel in ((1280, 860, False), (390, 844, True)):
        c, p = oyna(b, eni, boyi, tel); p.goto(ASOS + '#ariza', wait_until='load'); p.wait_for_timeout(900)
        varaqqa = lambda: (p.click('.hu-seg [data-oyna=varaq]'), p.wait_for_timeout(300)) if tel else None
        varaqqa(); t = p.locator('.hu-dasta .hu-ramka').first.inner_text()
        tek('Familiya, ism' in t and 'Rustamova' not in t, f"{eni}: bo'sh varaqda nima yozilishi turadi"); p.screenshot(path=OUT / f'{eni}-bosh.png')
        p.click('[data-tur=namuna]'); p.wait_for_timeout(200); tek('Rustamova' in p.locator('.hu-dasta').inner_text(), f'{eni}: namuna ko\'rinadi'); p.click('[data-tur=shablon]')
        p.click('#ol'); p.wait_for_timeout(300); p.screenshot(path=OUT / f'{eni}-olish.png')
        d = olish(p, 'shablon', 'word'); tek(d.suggested_filename.startswith('Shablon-'), f'{eni}: bo\'sh shablon: {d.suggested_filename}'); p.wait_for_timeout(200); p.screenshot(path=OUT / f'{eni}-tayyor.png'); p.click('#yop')
        p.click('#ol'); p.click('#onima [data-t=toliq]'); p.click('[data-format=word]')
        tek(p.evaluate("document.activeElement.id") == 'm-lavozim' and not p.locator('#tayyor').evaluate('e=>e.open'), f"{eni}: to'ldirilmagan bo'lsa birinchi maydonga olib boradi")
        toldir(p, ARIZA); p.fill('#m-tugash', '2027-01-05'); p.click('#ol'); p.click('[data-format=word]')
        tek('boshlanishdan oldin' in p.locator('#m-tugash-x').inner_text(), f'{eni}: sana tartibi xatosi'); p.fill('#m-tugash', '2027-01-15')
        varaqqa(); t = p.locator('.hu-dasta .hu-ramka').first.inner_text(); tek('A.B.Karimovga' in t and not p.locator('.hu-dasta .joy').count(), f'{eni}: to\'lganda qavsli joy qolmaydi, ism probelsiz'); p.screenshot(path=OUT / f'{eni}-tola.png')
        p.locator('.hu-oqim [data-q=kimga]').first.click(); p.wait_for_timeout(600); tek(p.evaluate("document.activeElement.id") == 'm-lavozim', f'{eni}: varaqdagi joy maydonni ochadi')
        c.set_offline(True); p.click('#ol'); d = olish(p, 'toliq', 'word'); tek(d.suggested_filename == 'Ariza-Rustamova.docx', f'{eni}: internetsiz yuklandi: {d.suggested_filename}'); p.click('#yop')
        p.click('#ol'); olish(p, 'toliq', 'google'); tek(p.locator('#drive').is_visible(), f'{eni}: Google Drive havolasi'); p.wait_for_timeout(200); p.screenshot(path=OUT / f'{eni}-google.png'); p.click('#yop'); c.set_offline(False)
        p.click('#ol'); olish(p, 'toliq', 'pdf'); tek(p.evaluate("window._ch===1&&document.documentElement.classList.contains('eh-chop')&&document.title==='Ariza-Rustamova'"), f'{eni}: PDF oynasi ochiladi, nomi to\'g\'ri')
        p.reload(wait_until='load'); p.wait_for_timeout(700); tek(p.input_value('#m-sabab') == 'Oilaviy sharoitim', f'{eni}: qoralama turadi')
        tek(p.evaluate("Object.keys(localStorage).filter(k=>/hu-/.test(k)).every(k=>k.startsWith('__'))"), f'{eni}: kalitlar bulutga chiqmaydi')
        if not tel: p.click('#tartib summary'); p.locator('#tartib').scroll_into_view_if_needed(); p.wait_for_timeout(200); p.screenshot(path=OUT / 'tartib.png'); tek(p.locator('#tartibt li').count() >= 5, 'yozilish tartibi chiqadi')
        toza(p, eni); c.close()
    # 2. kengliklar
    for rang in ('dark', 'light'):
        for eni in (360, 390, 768, 1024, 1280, 1460):
            c, p = oyna(b, eni, 860, eni < 800, rang)
            for h in ('', '#ilmiy-ishlar', '#maqola', '#cv', '#rezyume/yon'):
                p.goto('about:blank'); p.goto(ASOS + h, wait_until='load'); p.wait_for_timeout(500)
                tek(p.evaluate('''document.documentElement.scrollWidth<=innerWidth&&![...document.querySelectorAll("main *")].some(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>innerWidth+1&&!e.closest(".hu-kbol,.hu-dasta,.hu-kv,.hu-yash,.hu-cvq,.hu-cvtr")})'''), f'{rang} {eni} {h or "katalog"}: siljish yo\'q')
                if eni in (360, 1280): p.screenshot(path=OUT / f'{rang}-{eni}-{h[1:] or "katalog"}.png')
            kichik = p.evaluate("[...document.querySelectorAll('main button,main a,main summary')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&r.height<43.5}).map(e=>e.textContent.trim().slice(0,30))")
            tek(not kichik, f'{rang} {eni}: tugmalar 44 px {kichik[:4]}'); toza(p, f'{rang} {eni}'); c.close()
    # 3. hamma hujjat: kartochkadan shablon va namuna, Word va PDF
    c, p = oyna(b, 1280, 860); p.goto(ASOS, wait_until='load'); p.wait_for_timeout(600)
    K = p.evaluate("HU.KATALOG.map(k=>k.s.id+(k.s.variant.length>1&&!k.s.galereya?'/'+k.v:''))"); p.evaluate("document.querySelectorAll('.hu-yana:not([hidden])').forEach(b=>b.click())"); print(len(K), 'hujjat')
    if not TEZ:
        for i, k in enumerate(K):
            f = k.replace('/', '+'); kn = p.locator(f'.hu-ka:has(a[data-h="#{k}"]) button')
            for t in ('namuna', 'shablon'):
                kn.click(); d = olish(p, t, 'word'); d.save_as(OUT / 'hujjat' / f'{f}-{t}.docx'); p.click('#yop')
                kn.click(); olish(p, t, 'pdf'); p.evaluate("document.documentElement.classList.add('eh-chop')"); p.pdf(path=OUT / 'hujjat' / f'{f}-{t}-varaq.pdf', prefer_css_page_size=True)
        toza(p, 'hamma hujjat')
    c.close()
    # 4. tillar
    for til in ('en', 'ru', 'zh'):
        c, p = oyna(b, 1280, 860); p.add_init_script(f"try{{localStorage.setItem('eduhakimov.til','{til}');localStorage.setItem('eduhakimov.lang','{til}')}}catch(e){{}}"); p.goto(ASOS + '#tavsiyanoma', wait_until='load'); p.wait_for_timeout(900)
        if p.evaluate('I18N.lang()') != til: p.evaluate(f"I18N.set&&I18N.set('{til}')"); p.wait_for_timeout(900)
        tek(p.evaluate('I18N.lang()') == til and p.inner_text('#hnom') != 'Tavsiyanoma', f'{til}: tarjima {p.inner_text("#hnom")}'); p.screenshot(path=OUT / f'til-{til}.png'); toza(p, til); c.close()
    # 5. ajratish, qidiruv, CV yo'li: kompyuter va telefonda
    for eni, tel in ((1280, False), (360, True)):
        c, p = oyna(b, eni, 800, tel); p.goto(ASOS, wait_until='load'); p.wait_for_timeout(700); son = lambda: p.locator('.hu-ka:visible').count(); N = p.evaluate('HU.KATALOG.length')
        tek(p.evaluate('document.documentElement.scrollHeight') < (11000 if tel else 9000), f"{eni}: ro'yxat yig'iq, balandlik {p.evaluate('document.documentElement.scrollHeight')}")
        if tel: tek(p.evaluate("new Set([...document.querySelectorAll('#filtr>*')].filter(e=>e.offsetParent).map(e=>e.offsetTop)).size") <= 2, f'{eni}: filtr 2 qatordan oshmaydi')
        def tanla(f, x):
            if tel or f != 'b': p.click(f'[data-fq={f}] .hu-fb'); p.wait_for_timeout(150); p.click(f'#fp-{f} [data-x={x}]')
            else: p.click(f'#kbol [data-x={x}]')
            p.wait_for_timeout(150)
        p.click('[data-fq=t] .hu-fb'); p.wait_for_timeout(200); p.screenshot(path=OUT / f'filtr-{eni}.png'); tek(p.evaluate("document.activeElement.closest('.hu-fp')!==null"), f'{eni}: panel ochildi, fokus ichida'); p.keyboard.press('Escape'); tek(p.locator('#fp-t').is_hidden(), f'{eni}: Esc yopadi')
        tanla('b', 'ish'); a = son(); tanla('t', 'ariza'); b2 = son(); tanla('k', 'otaona'); d2 = son(); tek(a == 15 and 0 < b2 < a and d2 == 1, f'{eni}: uch filtr birga: {a} > {b2} > {d2}')
        tek(all(x in p.url for x in ('b=ish', 't=ariza', 'k=otaona')), f'{eni}: tanlov manzilda'); tek(p.evaluate("[...document.querySelectorAll('#fp-t [data-x]')].every(b=>b.disabled===(b.querySelector('i').textContent==='0'&&b.getAttribute('aria-pressed')!=='true'))"), f"{eni}: natijasiz tugma bosilmaydi")
        p.reload(wait_until='load'); p.wait_for_timeout(700); tek(son() == 1, f'{eni}: ulashilgan manzil shu tanlovni ochadi'); p.click('#ftoza'); p.wait_for_timeout(150); tek('b=' not in p.url and p.locator('#tez').is_visible(), f'{eni}: Tozalash')
        for s, k in (('резюме', 'rezyume'), ('tlixat', 'tilxat-qarz'), ('ўқиш', 'tiklash'), ('dogovor', 'ijara')): p.fill('#kizla', s); p.wait_for_timeout(260); tek(p.locator(f'.hu-ka:visible a[data-h="#{k}"]').count() == 1, f'{eni}: qidiruv {s} -> {k}')
        p.fill('#kizla', 'zzzz'); p.wait_for_timeout(260); tek(p.locator('#kyoq').is_visible(), f'{eni}: topilmasa yo\'l ko\'rsatadi'); p.fill('#kizla', ''); p.wait_for_timeout(260)
        p.click('#cvt'); p.wait_for_timeout(900); D = p.evaluate('HU.CV.DIZAYN.length'); tek(p.locator('.hu-cvk:visible').count() == D and D >= 13, f'{eni}: galereyada {D} dizayn'); p.click('[data-k=rasm][data-z="1"]'); tek(p.locator('.hu-cvk:visible').count() == p.evaluate('HU.CV.DIZAYN.filter(x=>x.rasm).length') and 'cv-rasm=1' in p.url, f'{eni}: rasmli filtri')
        p.click('[data-k=rasm][data-z=""]'); p.click('[data-v=talaba] a'); p.wait_for_timeout(900); toldir(p, [('fish', 'Karimov Anvar Salimovich'), ('kasb', 'Dasturchi'), ('ozi', "Uch yildan beri veb-saytlar yozaman. Tez ishlaydigan sahifalar qilaman."), ('ishlagan', 'Dasturchi, katta'), ('ishlagan-0-1', 'Raqam; Soft'), ('ishlagan-0-2', '2023-2026-yillar'), ('ishlagan-0-3', 'Sahifa 3 baravar tez ochiladi\nSinov yozdim'), ('oqigan', 'Zarafshon universiteti')]); p.wait_for_timeout(900)
        x = p.evaluate("JSON.parse(localStorage.getItem('__hu-qoralama-rezyume'))"); tek(x['v'] == 'talaba' and x['d']['ishlagan'][0].startswith('Dasturchi, katta,\u2060 Raqam, Soft; 2023'), f"{eni}: ish joyi saqlandi")
        tek(p.locator('.hu-mj3 b').first.inner_text() in ('IT mutaxassis', 'Oddiy'), f"{eni}: kasbga mos taklif: {p.locator('.hu-mj3 b').all_inner_texts()}"); tek(p.locator('.hu-tay li').count() > 0, f'{eni}: tayyorlik ro\'yxati')
        p.locator('.hu-mj3 button').first.click(); p.wait_for_timeout(700); tek(p.input_value('#m-ishlagan') == 'Dasturchi, katta' and p.input_value('#m-ishlagan-0-1') == 'Raqam, Soft', f'{eni}: dizayn almashdi, yozilgani turibdi ({p.url.split("#")[1]})')
        p.click('.hu-cs.rang button:nth-child(3)'); p.wait_for_timeout(300); p.locator('.hu-trq summary').click(); p.locator('.hu-tr li').nth(1).locator('[data-y="-1"]').click(); p.wait_for_timeout(300); y = p.evaluate("JSON.parse(localStorage.getItem('__hu-qoralama-rezyume')).d._"); tek(y['rang'] == 'olcha' and y['tartib'].index('ish') < y['tartib'].index('ozi'), f'{eni}: rang va bo\'lim tartibi')
        p.locator('.hu-tr li').nth(1).locator('input').uncheck(); p.wait_for_timeout(500); p.click('.hu-seg [data-oyna=varaq]') if tel else None; p.wait_for_timeout(400); t = p.locator('.hu-dasta').inner_text(); tek('Uch yildan beri' not in t and 'Raqam, Soft' in t, f"{eni}: belgisi olingan bo'lim chiqmaydi"); p.screenshot(path=OUT / f'cv-{eni}.png')
        tek(p.evaluate('document.documentElement.scrollWidth<=innerWidth'), f'{eni}: CV oynasida siljish yo\'q'); k = p.evaluate("[...document.querySelectorAll('main button,main a,main summary')].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&r.height<43.5}).map(e=>e.className+e.textContent.trim().slice(0,30))"); tek(not k, f'{eni}: CV tugmalari 44 px {k[:4]}')
        p.click('#ol'); d = olish(p, 'toliq', 'word'); tek(d.suggested_filename == 'CV-rezyume-Karimov.docx', f'{eni}: CV fayli {d.suggested_filename}'); toza(p, f'{eni} CV'); c.close()
    b.close()
srv.shutdown(); print('XATOLAR:', len(xato)); sys.exit(bool(xato))
