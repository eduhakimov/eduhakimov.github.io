"""Dars jadvalim: brauzer sinovi. Yashirin Chrome, tasodifiy port.  python sinov/brauzer.py [skrinshotlar papkasi]"""
import sys, re, json, http.server, threading, functools, pathlib, datetime
from playwright.sync_api import sync_playwright
ILDIZ = pathlib.Path(__file__).resolve().parents[2]
OUT = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
xato, soni = [], 0
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
def tek(nom, shart, qoshimcha=''):
    global soni; soni += 1
    print(('OK   ' if shart else 'XATO ') + nom, '' if shart else qoshimcha)
    if not shart: xato.append(nom)
def rasm(pg, nom, full=True):
    if OUT: OUT.mkdir(parents=True, exist_ok=True); pg.evaluate("document.querySelector('#xabar').classList.remove('on');scrollTo(0,0)"); pg.wait_for_timeout(350); pg.screenshot(path=OUT / (nom + '.png'), full_page=full)
konsol = []
def och(b, port, w=1440, h=900, mavzu='dark', til='uz', soat='2026-12-24T10:35:20+05:00', mobil=False, sw='allow'):
    c = b.new_context(viewport={'width': w, 'height': h}, has_touch=mobil, is_mobile=mobil, device_scale_factor=2 if mobil else 1, timezone_id='Asia/Tashkent', accept_downloads=True, service_workers=sw)
    c.add_init_script(f"if(!localStorage.getItem('eduhakimov.theme')){{localStorage.setItem('eduhakimov.theme','{mavzu}');localStorage.setItem('eduhakimov.lang','{til}')}}")
    c.add_init_script("localStorage.setItem('__dj-adu','sinov')")   # kod bosqichi alohida sinaladi: _yangi-loyihalar/dars-jadvalim/himoya
    # saytning umumiy kirish eslatmasi tugmalarni to'sib, sinovni tasodifiy to'xtatadi
    c.add_init_script("addEventListener('DOMContentLoaded',()=>{const e=document.createElement('style');e.textContent='#eh-eslat{display:none!important}';document.head.append(e)})")
    pg = c.new_page(); pg.set_default_timeout(5000); pg.clock.install(time=datetime.datetime.fromisoformat(soat))
    # tashqi hisoblagich bu sahifani hali bilmaydi (404): sayt chiqquncha kutilgan holat
    pg.on('console', lambda m: m.type in ('error', 'warning') and 'goatcounter' not in str(m.location.get('url', '')) and konsol.append(m.text + ' ' + str(m.location.get('url', ''))))
    pg.on('pageerror', lambda e: konsol.append('PAGEERROR ' + str(e)))
    pg.goto(f'http://127.0.0.1:{port}/dars-jadvalim/'); pg.wait_for_timeout(700); return pg
S = lambda pg: pg.evaluate('DJ_ILOVA.holat()')
bos = lambda pg, a, v=None: pg.click(f'[data-a="{a}"]' + (f'[data-v="{v}"]' if v is not None else ''))
def sudra(pg, dan, ga, dx=20, dy=14, tugma=None):
    a, b = dan.bounding_box(), ga.bounding_box()
    if tugma: pg.keyboard.down(tugma)
    pg.mouse.move(a['x'] + dx, a['y'] + dy); pg.mouse.down(); pg.mouse.move(a['x'] + dx + 12, a['y'] + dy + 6); pg.mouse.move(b['x'] + dx, b['y'] + dy, steps=8); pg.mouse.up()
    if tugma: pg.keyboard.up(tugma)
    pg.wait_for_timeout(150)
katak = lambda pg, sana, para: pg.locator(f'.katak[data-sana="{sana}"][data-para="{para}"]').first
dars = lambda pg, sana: pg.locator(f'.dars[data-s="{sana}"]')

with sync_playwright() as p:
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(ILDIZ))); threading.Thread(target=srv.serve_forever, daemon=True).start()
    port = srv.server_port; b = p.chromium.launch(channel='chrome', headless=True, args=['--disable-gpu'])
    try:
        # ---- sozlash yo'li ----
        pg = och(b, port, soat='2026-09-08T09:00:00+05:00'); bos(pg, 'krBosh'); rasm(pg, 'sozlash1', False)
        pg.locator('[data-c="kr"][data-m="dav"]').fill('90'); pg.keyboard.press('Tab'); bos(pg, 'krOldin'); rasm(pg, 'sozlash2', False)
        pg.locator('[data-c="krS"][data-m="bosh"]').fill('2026-09-07'); pg.locator('[data-c="krS"][data-m="tug"]').fill('2026-12-26'); bos(pg, 'krOldin'); rasm(pg, 'sozlash3', False)
        for m, t in (('fan', 'Chizmachilik, Dizayn asoslari'), ('guruh', '301-guruh'), ('xona', '15')):
            pg.locator(f'[data-c="krS"][data-m="{m}"]').fill(t)
        bos(pg, 'krOldin'); pg.wait_for_timeout(200); s = S(pg)
        tek("sozlash: semestr, para va ro'yxat saqlandi", s and s['andozalar'][0]['dav'] == 90 and len(s['fanlar']) == 2 and s['semestrlar'][0]['bosh'] == '2026-09-07', s and str(s)[:300])
        # ---- dars qo'shish ----
        katak(pg, '2026-09-08', 2).click(); pg.wait_for_timeout(300); pg.locator('#oyna [data-a="xFan"]').first.click(); pg.locator('#oyna [data-a="xGur"]').first.click(); pg.locator('#oyna [data-a="xXon"]').first.click(); bos(pg, 'xHafta', 'toq'); rasm(pg, 'oyna-yangi', False); bos(pg, 'xSaqla'); pg.wait_for_timeout(200)
        d = S(pg)['darslar']; tek("dars qo'shildi (toq hafta)", len(d) == 1 and d[0]['kun'] == 2 and d[0]['para'] == 2 and d[0]['hafta'] == 'toq', str(d))
        bos(pg, 'yur', '1'); tek("juft haftada ko'rinmaydi", pg.locator('.dars').count() == 0); bos(pg, 'yur', '-1')
        pg.reload(); pg.wait_for_timeout(500); tek('qayta ochilganda saqlangan', pg.locator('.dars').count() == 1)
        # ---- namuna: sudrash ----
        pg = och(b, port); bos(pg, 'krNamuna'); pg.wait_for_timeout(300); n0 = len(S(pg)['darslar'])
        sudra(pg, dars(pg, '2026-12-25').first, katak(pg, '2026-12-25', 6)); tek("sudrashda ko'lam so'raldi", pg.locator('#sorov[open]').count() == 1); rasm(pg, 'kolam', False)
        pg.locator('#sorov [data-w="bu"]').click(); pg.wait_for_timeout(150); tek("faqat shu dars ko'chdi", any(i.get('para') == 6 for x in S(pg)['darslar'] for i in x['ist'].values()))
        pg.keyboard.press('Control+z'); tek('orqaga qaytdi', not any(i.get('para') == 6 for x in S(pg)['darslar'] for i in x['ist'].values())); pg.keyboard.press('Control+y')
        sudra(pg, dars(pg, '2026-12-24').first, katak(pg, '2026-12-24', 1)); pg.locator('#sorov [data-w="keyin"]').click(); pg.wait_for_timeout(150); tek("shundan keyingilari: dars ikkiga bo'lindi", len(S(pg)['darslar']) == n0 + 1)
        el = pg.locator('.dars[data-s="2026-12-24"]').first; el.hover(); c = el.locator('.choz').bounding_box(); q2 = katak(pg, '2026-12-24', 2).bounding_box()
        pg.mouse.move(c['x'] + 40, c['y'] + 5); pg.mouse.down(); pg.mouse.move(c['x'] + 40, c['y'] + 30); pg.mouse.move(c['x'] + 40, q2['y'] + q2['height'] - 4, steps=5); pg.mouse.up(); pg.locator('#sorov [data-w="hamma"]').click(); pg.wait_for_timeout(150)
        tek("cho'zildi: 2 para", sum(x['son'] == 2 for x in S(pg)['darslar']) >= 2, str([x['son'] for x in S(pg)['darslar']]))
        k = len(S(pg)['darslar']); sudra(pg, dars(pg, '2026-12-22').first, katak(pg, '2026-12-22', 6), tugma='Control'); tek('Ctrl bilan sudrash nusxaladi', len(S(pg)['darslar']) == k + 1)
        el = dars(pg, '2026-12-25').first; el.focus(); pg.keyboard.press('Enter'); pg.wait_for_timeout(300); rasm(pg, 'oyna-dars', False); bos(pg, 'xNusxa'); katak(pg, '2026-12-26', 6).click(); tek("nusxa bo'sh katakka qo'yildi", len(S(pg)['darslar']) == k + 2); bos(pg, 'nusTug')
        # boshqa haftaga bir martalik ko'chirish: oy ko'rinishida
        bos(pg, 'kor', 'oy'); pg.wait_for_timeout(150); rasm(pg, 'oy-1440'); pg.evaluate("document.querySelector('.oy-t').scrollIntoView({block:'end'})"); pg.wait_for_timeout(300); sudra(pg, pg.locator('.oy-k[data-sana="2026-12-25"] .dars').first, pg.locator('.oy-k[data-sana="2026-12-31"]'), 10, 6); tek("oyda boshqa haftaga ko'chirildi", any(i.get('sana') == '2026-12-31' for x in S(pg)['darslar'] for i in x['ist'].values()))
        bos(pg, 'kor', 'semestr'); pg.wait_for_timeout(150); rasm(pg, 'semestr-1440'); bos(pg, 'kor', 'kun'); pg.wait_for_timeout(150); rasm(pg, 'kun-1440'); bos(pg, 'kor', 'hafta')
        # ---- ics ----
        for q in ('sanoq', 'sozlash', 'ulash'): bos(pg, 'bolim', q); pg.wait_for_timeout(200); rasm(pg, q + '-1440')
        with pg.expect_download() as f: bos(pg, 'icsYukla')
        ics = pathlib.Path(f.value.path()).read_bytes(); t = ics.decode('utf-8'); tek('ics shakli', t.startswith('BEGIN:VCALENDAR\r\n') and 'TZID=Asia/Tashkent' in t and 'RRULE' in t and 'EXDATE' in t and all(len(x) <= 75 for x in ics.split(b'\r\n')))
        if OUT: (OUT / 'namuna.ics').write_bytes(ics)
        k = len(S(pg)['darslar']); inp = 'input[data-c="icsFayl"]'; pg.set_input_files(inp, {'name': 'a.ics', 'mimeType': 'text/calendar', 'buffer': ics}); pg.wait_for_timeout(300)
        tek('oʻz faylini qayta olish takror bermaydi', len(S(pg)['darslar']) == k and pg.locator('#oyna[open]').count() == 0, pg.inner_text('#xabar'))
        beg = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\nBEGIN:VEVENT\r\nUID:x1@test\r\nDTSTART;TZID=Asia/Tashkent:20261130T150000\r\nDTEND;TZID=Asia/Tashkent:20261130T162000\r\nRRULE:FREQ=WEEKLY;COUNT=3\r\nSUMMARY:Tarix\r\nLOCATION:5\r\nEND:VEVENT\r\nEND:VCALENDAR\r\n"
        pg.set_input_files(inp, {'name': 'b.ics', 'mimeType': 'text/calendar', 'buffer': beg.encode()}); pg.wait_for_timeout(300); rasm(pg, 'ics-olish', False); bos(pg, 'impQoy'); pg.wait_for_timeout(200); tek("begona ics qo'shildi", len(S(pg)['darslar']) == k + 1)
        # ---- Excel ----
        bos(pg, 'bolim', 'ulash'); pg.fill('#excel', "Para\tDushanba\tSeshanba\n1\tFalsafa (ma'ruza) 101-guruh 12-xona\t\n2\t\tMantiq (amaliy) 102-guruh 14-xona"); bos(pg, 'excel'); pg.wait_for_timeout(300); rasm(pg, 'excel', False); bos(pg, 'impQoy'); pg.wait_for_timeout(200); tek('Excel jadvali kirdi, bor guruhlar takrorlanmadi', len(S(pg)['darslar']) == k + 3 and len(S(pg)['guruhlar']) == 3, str(S(pg)['guruhlar']))
        # ---- Google tugmasi, zaxira, rasm, chop ----
        bos(pg, 'bolim', 'ulash'); tek("Google: kalitsiz holat ko'rinadi", pg.locator('#g-hol').is_visible() and len(pg.inner_text('#g-hol')) > 20)
        with pg.expect_download() as f: bos(pg, 'zaxira')
        z = pathlib.Path(f.value.path()).read_bytes(); eski = S(pg)
        with pg.expect_download() as f: bos(pg, 'png')
        png = pathlib.Path(f.value.path()).read_bytes(); tek('PNG chiqdi', png[:4] == b'\x89PNG' and len(png) > 50000)
        if OUT: (OUT / 'rasm-png.png').write_bytes(png)
        pg.evaluate('void(window.print=()=>{window.__p=(window.__p||0)+1})'); bos(pg, 'chop'); pg.wait_for_timeout(1500); tek('chop oynasi chaqirildi', pg.evaluate('window.__p') == 1 and pg.locator('#chop img').count() == 1)
        if OUT: pg.evaluate("document.documentElement.classList.add('eh-chop')"); pdf = pg.pdf(prefer_css_page_size=True, print_background=True); (OUT / 'chop.pdf').write_bytes(pdf); tek('chop: bitta varaq', len(re.findall(rb'/Type\s*/Page[^s]', pdf)) == 1)
        bos(pg, 'tozala'); pg.locator('#sorov [data-w="ha"]').click(); pg.wait_for_timeout(200); tek('tozalandi', S(pg) is None)
        pg.set_input_files('input[data-c="zaxFayl"]', {'name': 'z.json', 'mimeType': 'application/json', 'buffer': z}); pg.wait_for_timeout(300); tek('zaxiradan tiklandi', S(pg) and S(pg)['darslar'] == eski['darslar'])
        pg.set_input_files('input[data-c="zaxFayl"]', {'name': 'z.json', 'mimeType': 'application/json', 'buffer': b'{"a":1}'}) if pg.locator('input[data-c="zaxFayl"]').count() else None
        # ---- qo'ng'iroq o'zgarsa darslar suriladi ----
        bos(pg, 'bolim', 'sozlash'); e = pg.locator('[data-c="and"][data-m="bosh"]').first; e.fill('09:00'); pg.keyboard.press('Tab'); pg.wait_for_timeout(150); tek("birinchi para o'zgardi, qolganlari hisoblandi", pg.locator('.qg-l input[type=time]').nth(2).input_value() == '10:30', pg.locator('.qg-l input[type=time]').nth(2).input_value())
        # ---- internetsiz ----
        pg.clock.run_for(3000); pg.wait_for_timeout(2500); pg.context.set_offline(True); n = len(konsol); pg.reload(); pg.wait_for_timeout(1500); tek('internetsiz ochildi', pg.locator('.dars').count() > 3); del konsol[n:]; pg.context.close()
        # ---- ta'lim muassasasi va o'quv reja ----
        yuk = lambda pg: pg.evaluate("performance.getEntriesByType('resource').filter(r=>r.name.includes('otm/adu.js')).length")
        for w, m in ((1440, False), (375, True)):
            pg = och(b, port, w, 812 if m else 900, soat='2026-09-08T09:00:00+05:00', mobil=m); bos(pg, 'krBosh'); bos(pg, 'krOldin'); bos(pg, 'krOldin'); pg.wait_for_timeout(200)
            tek(f'{w}px: muassasa tanlanmaguncha baza yo\'q', pg.locator('[data-a="otmOch"]').count() == 0 and yuk(pg) == 0); rasm(pg, f'otm-kirish0-{w}', False)
            bos(pg, 'otmTur', 'boshqa'); pg.locator('[data-c="otmNom"]').fill('Sinov instituti'); pg.keyboard.press('Tab'); rasm(pg, f'otm-boshqa-{w}', False); tek(f'{w}px: boshqa muassasada baza chiqmaydi', pg.locator('[data-a="otmOch"]').count() == 0 and yuk(pg) == 0)
            bos(pg, 'otmTur', 'adu'); bos(pg, 'otmOch'); pg.wait_for_selector('[data-c="otmYon"]'); rasm(pg, f'otm-oyna0-{w}', False)
            pg.locator('[data-c="otmYon"]').select_option(label='Dizayn'); bos(pg, 'otmT', 'kurs:2'); pg.wait_for_timeout(150); l = pg.locator('.imp input[type=checkbox]'); jami = l.count(); l.nth(0).click(); l.nth(1).click(); pg.wait_for_timeout(100)
            nomlar = [l.nth(i).get_attribute('value') for i in (0, 1)]; tek(f'{w}px: reja fanlari chiqdi, ikkitasi belgilandi', jami > 4 and pg.locator('.imp input:checked').count() == 2, str(jami)); rasm(pg, f'otm-oyna-{w}', False)
            tek(f'{w}px: oynada yon surilish yo\'q', not pg.evaluate("(()=>{const t=document.querySelector('.on-t');return t.scrollWidth>t.clientWidth+1})()") and pg.evaluate('document.documentElement.scrollWidth<=innerWidth'))
            bos(pg, 'otmQosh'); pg.wait_for_timeout(200); bos(pg, 'xonOch'); pg.locator('.imp input').nth(2).click(); bos(pg, 'xonQosh'); pg.wait_for_timeout(200); rasm(pg, f'otm-kirish1-{w}', False); pg.locator('[data-c="krS"][data-m="fan"]').fill('Mehnat muhofazasi'); bos(pg, 'krOldin'); pg.wait_for_timeout(200); s = S(pg)
            tek(f'{w}px: fanlar jadvalga tushdi', [f['nom'] for f in s['fanlar']] == nomlar + ['Mehnat muhofazasi'] and s['otm'] == {'tur': 'adu', 'nom': ''}, str((s['otm'], s['fanlar'])))
            bos(pg, 'bolim', 'sozlash'); pg.wait_for_timeout(150); rasm(pg, f'otm-sozlash-{w}'); bos(pg, 'otmOch'); pg.wait_for_selector('[data-c="otmYon"]'); pg.locator('[data-c="otmYon"]').select_option(label='Dizayn'); bos(pg, 'otmT', 'kurs:2')
            tek(f'{w}px: bor fan qayta qo\'shilmaydi', pg.locator('.imp input:disabled').count() == 2); pg.locator('.imp input:not(:disabled)').first.click(); bos(pg, 'otmQosh'); pg.wait_for_timeout(200); tek(f'{w}px: sozlashdan ham qo\'shiladi', len(S(pg)['fanlar']) == 4)
            bos(pg, 'otmTur', 'boshqa'); pg.wait_for_timeout(100); tek(f'{w}px: boshqaga o\'tsa fanlar turadi, baza yashirinadi', len(S(pg)['fanlar']) == 4 and pg.locator('[data-a="otmOch"]').count() == 0)
            # para vaqtlari
            bos(pg, 'otmTur', 'adu'); a = [(x['nom'], x['bosh'], x['son'], x['namuna']) for x in S(pg)['andozalar']]; tek(f'{w}px: ADU para vaqtlari bilan ochildi', a == [('ADU', '08:30', 8, False)] and pg.locator('[data-a="otmVaqt"][data-v="1"]').count() == 1, str(a)); rasm(pg, f'vaqt-{w}')
            bos(pg, 'otmVaqt'); pg.wait_for_timeout(150); a = [(x['bosh'], x['son']) for x in S(pg)['andozalar']]; tek(f'{w}px: dual vaqti qo\'shildi', a == [('08:30', 8), ('09:00', 2)] and pg.locator('[data-a="otmVaqt"]').count() == 0, str(a))
            # guruhlar
            n0 = len(S(pg)['guruhlar']); bos(pg, 'gurOch'); pg.wait_for_selector('#xon-l li'); rasm(pg, f'gur-oyna-{w}', False); pg.locator('[data-c="xonQ"]').press_sequentially('kompyuter injiniringi 2024', delay=10); pg.locator('.imp input').first.click(); rasm(pg, f'gur-qidir-{w}', False); bos(pg, 'xonQosh'); pg.wait_for_timeout(200); g = S(pg)['guruhlar']; tek(f'{w}px: guruh talaba soni bilan qo\'shildi', len(g) == n0 + 1 and 'injiniringi 2024' in g[-1]['nom'] and g[-1]['son'] > 0, str(g))
            # xonalar
            bos(pg, 'otmTur', 'adu'); n0 = len(S(pg)['xonalar']); bos(pg, 'xonOch'); pg.wait_for_selector('#xon-l li'); pg.locator('.imp input').nth(1).click(); rasm(pg, f'xon-oyna-{w}', False); pg.locator('[data-c="xonQ"]').press_sequentially('dizayn', delay=20); nq = pg.locator('#xon-l li').count(); qq = pg.locator('[data-c="xonQ"]').input_value(); pg.locator('.imp input').first.click(); rasm(pg, f'xon-qidir-{w}', False); yon = pg.evaluate("(()=>{const t=document.querySelector('.on-t');return t.scrollWidth>t.clientWidth+1})()"); bos(pg, 'xonQosh'); pg.wait_for_timeout(200); s = S(pg)
            tek(f'{w}px: xona bino bilan qo\'shildi, qidiruv ishladi', len(s['xonalar']) == n0 + 2 and nq >= 6 and qq == 'dizayn' and not yon and all(x['bino'] for x in s['xonalar'][-2:]) and {'A. Asosiy bino', 'D. Sport va madaniyat'} <= {x['nom'] for x in s['binolar']}, str((nq, qq, yon, s['xonalar'], s['binolar'])))
            bos(pg, 'xonOch'); pg.wait_for_selector('#xon-l li'); tek(f'{w}px: bor xona belgilangan', pg.locator('.imp input:disabled').count() == 2); bos(pg, 'yop')
            # eski jadval: otm maydoni yo'q
            e0 = S(pg); pg.evaluate("(()=>{const k=Object.keys(localStorage).find(k=>k.endsWith('dars-jadvalim'));const x=JSON.parse(localStorage[k]);delete x.otm;localStorage[k]=JSON.stringify(x)})()"); pg.reload(); pg.wait_for_timeout(600); s = S(pg); tek(f'{w}px: eski jadval saqlandi', s['fanlar'] == e0['fanlar'] and s['semestrlar'] == e0['semestrlar'] and s['otm'] == {'tur': '', 'nom': ''}); pg.context.close()
        n = len(konsol); pg = och(b, port, soat='2026-09-08T09:00:00+05:00', sw='block'); pg.route('**/otm/adu.js*', lambda r: r.abort()); bos(pg, 'krBosh'); bos(pg, 'krOldin'); bos(pg, 'krOldin'); bos(pg, 'otmTur', 'adu'); bos(pg, 'otmOch'); pg.wait_for_timeout(500); qayta = pg.locator('#oyna [data-a="otmOch"], dialog[open] [data-a="otmOch"]').count(); pg.unroute('**/otm/adu.js*'); pg.locator('dialog[open] [data-a="otmOch"]').click(); pg.wait_for_selector('[data-c="otmYon"]'); tek("reja yuklanmasa xabar va qayta urinish", qayta >= 1); del konsol[n:]; pg.context.close()
        # ---- hozirgi dars ----
        pg = och(b, port, soat='2026-12-24T12:00:30+05:00'); bos(pg, 'krNamuna'); pg.wait_for_timeout(200); tek('hozir: tugashiga qoldi', '49:30' in pg.inner_text('#hz-vaqt') or '49:2' in pg.inner_text('#hz-vaqt'), pg.inner_text('#hz-vaqt')); pg.context.close()
        # ---- telefon ----
        pg = och(b, port, 360, 780, mobil=True); bos(pg, 'krNamuna'); pg.wait_for_timeout(300); pg.locator('.tor').scroll_into_view_if_needed(); el = dars(pg, '2026-12-24').first; el.evaluate("e=>e.scrollIntoView({block:'center'})"); pg.wait_for_timeout(200); bb = el.bounding_box(); g = katak(pg, '2026-12-24', 2).bounding_box()
        cdp = pg.context.new_cdp_session(pg); tch = lambda t, x=0, y=0: cdp.send('Input.dispatchTouchEvent', {'type': t, 'touchPoints': [] if t == 'touchEnd' else [{'x': x, 'y': y}]})
        x, y = bb['x'] + 90, bb['y'] + 25; tch('touchStart', x, y); pg.clock.run_for(500); pg.wait_for_timeout(500)
        for i in range(1, 7): tch('touchMove', x, y + (g['y'] - bb['y']) * i / 6); pg.wait_for_timeout(30)
        rasm_ok = pg.locator('.soya').count() == 1; tch('touchEnd'); pg.wait_for_timeout(200); tek('barmoq bilan sudrash', rasm_ok and pg.locator('#sorov[open]').count() == 1); pg.locator('#sorov [data-w=""]').click() if pg.locator('#sorov[open]').count() else None
        pg.context.close()
        # ---- kenglik, til, mavzu ----
        for mavzu in ('dark', 'light'):
            for w, h, m in ((360, 780, True), (390, 844, True), (768, 1024, True), (1024, 768, False), (1440, 900, False)):
                pg = och(b, port, w, h, mavzu, mobil=m); toshdi = []
                q = lambda n: toshdi.append((n, pg.evaluate('document.documentElement.scrollWidth-innerWidth'))) if pg.evaluate('document.documentElement.scrollWidth>innerWidth') else None
                q('kirish'); bos(pg, 'krNamuna'); pg.wait_for_timeout(150)
                for kor in ('kun', 'hafta', 'oy', 'semestr'): bos(pg, 'kor', kor); pg.wait_for_timeout(80); q(kor); rasm(pg, f'{kor}-{w}-{mavzu}') if w in (360, 1440) else None
                for bo in ('sanoq', 'sozlash', 'ulash'): bos(pg, 'bolim', bo); pg.wait_for_timeout(80); q(bo); rasm(pg, f'{bo}-{w}-{mavzu}') if w in (360, 1440) else None
                bos(pg, 'bolim', 'jadval'); bos(pg, 'kor', 'kun'); pg.locator('.dars').first.click(); pg.wait_for_timeout(350); toshdi += [('oyna', 1)] if pg.evaluate("(()=>{const t=document.querySelector('.on-t');return t.scrollWidth>t.clientWidth+1})()") else []; rasm(pg, f'oyna-{w}-{mavzu}', False) if w in (360, 1440) else None
                tek(f'{w}px {mavzu}: yon surilish yo\'q', not toshdi, str(toshdi)); pg.context.close()
        for til in ('ru', 'en', 'zh'):
            for w, m in ((1440, False), (360, True)):
                pg = och(b, port, w, 800, til=til, mobil=m); bos(pg, 'krNamuna'); matn = ''; yon = 0
                for bo in ('jadval', 'sanoq', 'sozlash', 'ulash'): bos(pg, 'bolim', bo); pg.wait_for_timeout(120); matn += pg.inner_text('#dj'); yon = max(yon, pg.evaluate('document.documentElement.scrollWidth-innerWidth')); rasm(pg, f'{til}-{bo}-{w}') if w == 360 or bo == 'jadval' else None
                qol = re.findall(r'\bdj\.[a-z]\w*|\{\w\}', matn); tek(f'{til} {w}px: tarjima to\'liq, sig\'adi', not qol and yon <= 0, str((qol[:4], yon))); pg.context.close()
        tek("konsolda xato yo'q", not konsol, str(sorted(set(konsol))[:6]))
    finally: b.close(); srv.shutdown()
print(f'\n{soni - len(xato)}/{soni}'); sys.exit(1 if xato else 0)
