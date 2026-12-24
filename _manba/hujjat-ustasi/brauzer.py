"""Hujjat ustasini haqiqiy Chrome'da boshidan oxirigacha sinaydi: python brauzer.py <chiqish papkasi>
O'z serverini ochadi va yopadi. Rasm va yuklangan fayllar papkada qoladi."""
import sys, threading, functools, http.server, pathlib, json
from playwright.sync_api import sync_playwright
ILDIZ = pathlib.Path(__file__).resolve().parents[2]; OUT = pathlib.Path(sys.argv[1]); OUT.mkdir(parents=True, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(ILDIZ)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
ASOS = f'http://127.0.0.1:{srv.server_port}/hujjat-ustasi/'
xato = []
def tek(shart, nom):
    print(('OK   ' if shart else 'XATO ') + nom)
    if not shart: xato.append(nom)

def oyna(b, eni, boyi, tel=False):
    c = b.new_context(viewport={'width': eni, 'height': boyi}, accept_downloads=True, color_scheme='dark', has_touch=tel, is_mobile=tel, device_scale_factor=2 if tel else 1)
    c.route(lambda u: not u.startswith('http://127.0.0.1'), lambda r: r.abort())   # tashqi xizmatlar (hisoblagich) sinovdan bezovta bo'lmasin
    p = c.new_page(); p.add_init_script('window.print=()=>{window._ch=1}'); p.k = []
    p.on('console', lambda m: p.k.append(m.type + ': ' + m.text) if m.type in ('error', 'warning') else None)
    p.on('pageerror', lambda e: p.k.append('pageerror: ' + str(e)))
    p.on('response', lambda r: p.k.append(f'{r.status} {r.url}') if r.status >= 400 else None)
    return c, p

ARIZA = [('lavozim', 'Andijon davlat universiteti rektori'), ('rahbar', 'A. B. Karimov'), ('fish', "Rustamova Nodira Anvar qizi"),
         ('fakultet', 'Iqtisodiyot fakulteti'), ('kurs', '2'), ('guruh', '204'), ('sabab', 'Oilaviy sharoitim'), ('boshlanish', '2027-01-11'), ('tugash', '2027-01-15'), ('ilova', 'ota-onam arizasi, 1 varaq')]
def toldir(p, L):
    for k, q in L:
        e = p.locator('#m-' + k)
        e.select_option(q) if e.evaluate('e=>e.tagName') == 'SELECT' else e.fill(q)

with sync_playwright() as pw:
    b = pw.chromium.launch(channel='chrome')
    for eni, boyi, tel in ((1280, 860, False), (390, 844, True)):
        c, p = oyna(b, eni, boyi, tel); p.goto(ASOS + '#ariza', wait_until='load'); p.wait_for_timeout(1200)
        p.screenshot(path=OUT / f'{eni}-1-boshi.png')
        p.click('#ol'); tek(p.locator('#tayyor').evaluate('e=>!e.open'), f"{eni}: bo'sh forma bilan fayl bermaydi")
        tek(p.evaluate("document.activeElement.id") == 'm-lavozim', f'{eni}: birinchi xato maydonga olib boradi')
        p.wait_for_timeout(300); p.screenshot(path=OUT / f'{eni}-2-xato.png')
        toldir(p, ARIZA); p.wait_for_timeout(400); p.screenshot(path=OUT / f'{eni}-3-tola.png')
        p.fill('#m-tugash', '2027-01-05'); p.click('#ol'); tek('boshlanishdan oldin' in p.locator('#m-tugash-x').inner_text(), f'{eni}: sana tartibi xatosi')
        p.fill('#m-tugash', '2027-01-15')
        if tel: p.click('.hu-seg [data-oyna=varaq]'); p.wait_for_timeout(400)
        p.screenshot(path=OUT / f'{eni}-4-varaq.png')
        p.locator('.hu-ramka').first.screenshot(path=OUT / f'{eni}-varaq.png')
        p.locator('.hu-oqim p[data-q=kimga]').first.click(); p.wait_for_timeout(700)
        tek(p.evaluate("document.activeElement.id") == 'm-lavozim', f'{eni}: varaqdagi joy maydonni ochadi')
        c.set_offline(True)
        with p.expect_download() as d: p.click('#ol')
        nom = d.value.suggested_filename; d.value.save_as(OUT / f'{eni}-{nom}'); tek(nom == 'Ariza-Rustamova.docx', f'{eni}: oflayn yuklandi: {nom}')
        p.wait_for_timeout(300); p.screenshot(path=OUT / f'{eni}-5-tayyor.png'); p.click('#yop'); c.set_offline(False)
        p.reload(wait_until='load'); p.wait_for_timeout(800)
        tek(p.input_value('#m-sabab') == 'Oilaviy sharoitim' and p.input_value('#m-fish').startswith('Rustamova'), f'{eni}: yangilanganda qoralama turadi')
        tek(p.evaluate("Object.keys(localStorage).filter(k=>/hu-/.test(k)).every(k=>k.startsWith('__'))"), f'{eni}: kalitlar bulutga chiqmaydi')
        if not tel:
            p.click('#chop'); tek(p.evaluate("window._ch===1&&document.documentElement.classList.contains('eh-chop')"), 'chop etish himoya.js ruxsati bilan chaqirildi')
            p.wait_for_timeout(1100); p.evaluate("document.documentElement.classList.add('eh-chop')")
            p.pdf(path=OUT / 'chop.pdf', prefer_css_page_size=True)
        k = [x for x in p.k if 'ERR_INTERNET_DISCONNECTED' not in x and 'ERR_FAILED' not in x]; tek(not k, f'{eni}: konsol toza {k[:6]}')
        c.close()
    # hamma hujjat va variant: bo'sh va namuna bilan to'ldirilgan holat
    for eni, boyi, tel in ((1280, 860, False), (390, 844, True)):
        c, p = oyna(b, eni, boyi, tel); p.goto(ASOS); p.wait_for_timeout(600); BET = {}
        for sh, V in p.evaluate("HU.SHABLON.map(s=>[s.id,s.variant.map(v=>v.id)])"):
            p.goto(ASOS + '#' + sh); p.wait_for_timeout(250)
            for i, v in enumerate(V):
                len(V) > 1 and p.locator('#qismlar .hu-chip button').nth(i).click()
                p.evaluate("""([sh,v])=>{const S=HU.SHABLON.find(x=>x.id===sh);HU.maydonlar(S,v).filter(m=>!m.hosila).forEach(m=>{const n=HU.namuna(m,v);if(n==null)return;(Array.isArray(n)?n:[n]).forEach((x,j)=>{const e=document.getElementById('m-'+m.id+(j?'-'+j:''));e.value=x;e.dispatchEvent(new Event('input',{bubbles:true}))})})}""", [sh, v])
                with p.expect_download() as d: p.click('#ol')
                f = OUT / 'yuklangan' / f'{eni}-{sh}-{v}.docx'; d.value.save_as(f); p.click('#yop')
                if tel: p.click('.hu-seg [data-oyna=varaq]')
                n = p.locator('.hu-dasta .hu-ramka').count(); BET[f'{sh}-{v}'] = n
                L = p.locator('#manba li').count(); tek(L > 0 and p.locator('#manba').is_visible() if not tel else L > 0, f'{eni} {sh}/{v}: manba bloki, {L} ta')
                tek((n == 8 if sh == 'referat' else n < 4) and f.stat().st_size > 5000, f'{eni} {sh}/{v}: yuklandi, {n} bet')
                past = p.evaluate("[...document.querySelectorAll('.hu-dasta .hu-ramka')].every(r=>{const f=r.querySelector('.hu-oyoq');if(!f)return true;const R=r.getBoundingClientRect(),F=f.getBoundingClientRect();return (F.top-R.top)/R.height>.88&&(F.bottom-R.top)/R.height<.97})")
                tek(past, f'{eni} {sh}/{v}: varaq pastidagi yozuv joyida')
                if i in (0, 1): p.evaluate("scrollTo(0,document.getElementById('forma').offsetTop-80)"); p.wait_for_timeout(150); p.screenshot(path=OUT / f'h-{eni}-{sh}-{v}.png')
                if tel: p.click('.hu-seg [data-oyna=forma]')
            s = p.evaluate("document.documentElement.scrollWidth-innerWidth"); tek(s <= 0, f'{eni} {sh}: gorizontal siljish yo\'q')
        k = [x for x in p.k if 'ERR_FAILED' not in x]; tek(not k, f'{eni}: hamma hujjatda konsol toza {k[:5]}'); json.dump(BET, open(OUT / f'betlar-{eni}.json', 'w')); c.close()
    # katalog
    for eni, boyi, tel in ((1280, 860, False), (390, 844, True)):
        c, p = oyna(b, eni, boyi, tel); p.goto(ASOS); p.wait_for_timeout(900); N = p.evaluate('HU.KATALOG.length'); bor = lambda: p.locator('.hu-ka:visible').count()
        tek(bor() == N and p.locator('.hu-ka .hu-ks').evaluate_all('L=>L.every(e=>e.textContent.trim())'), f'{eni}: {N} kartochka, hammasida asosi bor')
        for s, k in (("tilxat", 5), ("o\u2018g\u2018irlik", 1), ("o'g'irlik", 1), ("arenda", 1), ("zzz", 0)):
            p.fill('#kizla', s); n = bor(); tek(n >= k and (k or not n), f'{eni}: "{s}" -> {n}')
        tek(p.locator('#kyoq').is_visible(), f'{eni}: topilmaganda yo\'l ko\'rsatadi'); p.fill('#kizla', ''); p.locator('#kbol button').nth(4).click(); tek(0 < bor() < N, f'{eni}: bo\'lim suzgichi {bor()}'); p.locator('#kbol button').first.click()
        k = p.locator('.hu-ka', has=p.locator('a[href="#ijara"]')); k.scroll_into_view_if_needed(); p.wait_for_timeout(400); y = p.evaluate('scrollY')
        with p.expect_download() as d: k.locator('button').click()
        d.value.save_as(OUT / f'{eni}-namuna.docx'); tek(d.value.suggested_filename.startswith('Namuna-Uy-ijarasi'), f'{eni}: namuna yuklandi {d.value.suggested_filename}')
        k.locator('a').click(); p.wait_for_timeout(500); tek(p.locator('#hnom').inner_text() == 'Uy ijarasi shartnomasi' and p.evaluate('scrollY') == 0, f'{eni}: kartochka hujjatni ochdi')
        p.go_back(); p.wait_for_timeout(500); tek(abs(p.evaluate('scrollY') - y) < 60, f'{eni}: orqaga qaytganda o\'sha joyda {y} {p.evaluate("scrollY")}'); c.close()
    # chekka holatlar: 12 band, kafedra o'lchami, qo'lda tuzatish, kattalashtirish, o'chirish
    c, p = oyna(b, 1280, 860); p.on('dialog', lambda d: d.accept()); p.goto(ASOS + '#referat'); p.wait_for_timeout(700)
    toldir(p, [('fan', 'Fizika'), ('mavzu', 'Yorug\'lik tezligi'), ('otm', 'Andijon davlat universiteti'), ('fakultet', 'Fizika'), ('kafedra', 'Umumiy fizika'), ('fish', 'Aliyev Vali'), ('kurs', '1'), ('guruh', '101'), ('ustoz', 'A.B.Karimov'), ('shahar', 'Andijon')])
    for i in range(12):
        e = p.locator('#m-reja' + (f'-{i}' if i else ''))
        if not e.count(): p.click('.hu-tk + .hu-ikki')
        e.fill(f'Bandning ancha uzun nomi: nazariy asoslari va amaliy ahamiyati, tajriba natijalari {i + 1}')
    tek(p.locator('.hu-tk + .hu-ikki').is_hidden(), '12 banddan keyin tugma yashirinadi')
    ek = p.locator('.hu-ramka').count(); toc = p.locator('.hu-ramka').first.locator('.hu-toc span:last-child').all_inner_texts()
    with p.expect_download() as d: p.click('#ol')
    d.value.save_as(OUT / 'yuklangan' / f'chekka-12band-{ek}.docx'); p.click('#yop'); tek(ek == 17 and toc[-1] == '17', f'12 band: ekranda {ek} bet, oxirgi raqam {toc[-1]}')
    ong = "(()=>{const r=document.querySelectorAll('.hu-ramka')[2],f=r.querySelector('.hu-oyoq'),g=document.createRange();g.selectNodeContents(f);const a=r.getBoundingClientRect(),b=g.getBoundingClientRect();return (b.left+b.width/2-a.left)/a.width})()"
    orta = p.evaluate(ong); tek(.51 < orta < .54, f'sahifa raqami odatda o\'rtada {orta:.2f}'); p.click('#soz summary'); p.select_option('#o-raqam', 'right')
    tek(p.evaluate(ong) > .87, "sahifa raqami o'ngga o'tdi"); p.locator('.hu-ramka').nth(2).scroll_into_view_if_needed(); p.screenshot(path=OUT / 'raqam.png')
    with p.expect_download() as d: p.click('#ol')
    d.value.save_as(OUT / 'yuklangan' / 'chekka-raqam-17.docx'); p.click('#yop'); p.reload(); p.wait_for_timeout(700)
    tek(p.input_value('#o-raqam') == 'right', 'tanlov yangilanishda turadi'); p.click('#soz summary'); p.click('#sozq'); tek(p.input_value('#o-raqam') == 'center' and p.evaluate(ong) < .54, 'odatdagiga qaytdi'); p.click('#soz summary')
    p.click('.hu-tk .ol >> nth=5'); tek(p.locator('.hu-tk input').count() == 11 and p.locator('.hu-ramka').count() == 16, "band o'chirilganda bet kamayadi")
    p.goto(ASOS + '#ariza'); p.wait_for_timeout(300); tek(not p.locator('#o-raqam').count(), "arizada raqam sozlamasi yo'q"); toldir(p, [x for x in ARIZA if x[0] not in ('fish',)])
    p.locator('.hu-q[data-q=matn] summary').click(); p.fill('#m-matn', "Meni 3 kunga ozod qilishingizni so'rayman."); tek('ozod qilishingizni so\u2018rayman' in p.locator('.hu-oqim').inner_text(), "qo'lda yozilgan matn varaqda")
    p.click('.hu-q[data-q=matn] [data-qayt]'); tek('Oilaviy sharoitim tufayli' in p.input_value('#m-matn'), 'avtomatik yozuvga qaytdi')
    p.click('#soz summary'); toldir(p, [('fish', 'Aliyev Vali')]); [p.fill('#o-' + k, q) for k, q in (('left', '2.5'), ('kegl', '12'), ('oraliq', '1.15'), ('top', '99'))]
    with p.expect_download() as d: p.click('#ol')
    d.value.save_as(OUT / 'yuklangan' / 'chekka-olcham-1.docx'); p.click('#yop'); p.locator('.hu-ramka').first.screenshot(path=OUT / 'olcham.png')
    tek(p.evaluate("HU.olcham({top:'99'}).top") == 2, "bo'lmag'ur o'lcham qabul qilinmaydi")
    p.click('#ochir'); p.wait_for_timeout(200); tek(p.input_value('#m-fish') == '' and p.evaluate("Object.keys(localStorage).filter(k=>/hu-/.test(k)).length") == 0, "ma'lumot butunlay o'chadi")
    k = [x for x in p.k if 'ERR_FAILED' not in x]; tek(not k, f'chekka holatlarda konsol toza {k[:3]}'); c.close()
    for til in ('en', 'ru', 'zh'):   # tarjima: telefonda sig'adi, yozilgani yo'qolmaydi
        c, p = oyna(b, 390, 844, True); p.goto(ASOS + '?lang=' + til + '#titul'); p.wait_for_timeout(900)
        t = p.locator('.hu-forma').inner_text(); r = p.evaluate("document.documentElement.scrollWidth-innerWidth")
        tek("Nega shunday" not in t and "Vazirlik" not in t and r <= 0, f'{til}: tarjima chiqdi, siljish {r}')
        p.fill('#m-fan', 'Fizika'); p.click('.i18n-g button:first-child'); p.wait_for_timeout(300)
        tek(p.input_value('#m-fan') == 'Fizika' and 'Vazirlik' in p.locator('.hu-forma').inner_text(), f"{til}: o'zbekchaga qaytganda yozilgani turadi")
        k = [x for x in p.k if 'ERR_FAILED' not in x]; tek(not k, f'{til}: konsol toza {k[:3]}')
        p.goto(ASOS + '?lang=' + til + '#ariza'); p.wait_for_timeout(700); p.screenshot(path=OUT / f'til-{til}.png'); c.close()
    for eni in (360, 390, 768, 1024, 1280, 1460):
        c, p = oyna(b, eni, 800, eni < 800)
        for yol in ('', '#ijara', '#obyektivka'):
         p.goto(ASOS + yol); p.wait_for_timeout(700)
         r = p.evaluate("""()=>{const W=innerWidth,D=document.documentElement;const kichik=[...document.querySelectorAll('.hu button,.hu a,.hu select,.hu input,.hu summary')].filter(e=>e.offsetParent&&!e.closest('h3')&&e.getBoundingClientRect().height<43.5).map(e=>e.className||e.textContent.slice(0,20));
          const shrift=[...document.querySelectorAll('.hu *')].filter(e=>!e.closest('.hu-dasta,.hu-kv')&&e.offsetParent&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())&&parseFloat(getComputedStyle(e).fontSize)<16).map(e=>e.className||e.tagName);
          return {s:D.scrollWidth-W,kichik,shrift,h:document.querySelector('header').scrollWidth-W}}""")
         tek(r['s'] <= 0 and not r['kichik'] and not r['shrift'], f'{eni}{yol}: siljish, tugma va shrift {r}')
        p.screenshot(path=OUT / f'eni-{eni}.png'); c.close()
    b.close()
srv.shutdown(); print('HAMMASI TO\'G\'RI' if not xato else f'{len(xato)} XATO: {xato}'); sys.exit(bool(xato))
