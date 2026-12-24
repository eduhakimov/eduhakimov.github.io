"""Sahifadagi varaqni PDF qiladi va shu hujjatning .docx faylini ham yozadi: python varaq-pdf.py <papka>
Keyin: word-pdf.py bilan Word PDF, solishtir.py bilan satrlar joyi solishtiriladi."""
import sys,threading,functools,http.server,pathlib
from playwright.sync_api import sync_playwright
S=pathlib.Path(sys.argv[1]); I=pathlib.Path(__file__).resolve().parents[2]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(I))); threading.Thread(target=srv.serve_forever,daemon=True).start()
S.mkdir(parents=True,exist_ok=True)
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chrome'); c=b.new_context(viewport={'width':1460,'height':900}); c.route(lambda u: not u.startswith('http://127.0.0.1'), lambda r:r.abort()); p=c.new_page()
    p.add_init_script('window.print=()=>{}')
    p.goto(f'http://127.0.0.1:{srv.server_port}/hujjat-ustasi/')
    for sh,V in p.evaluate('HU.SHABLON.map(s=>[s.id,s.variant.map(v=>v.id)])'):
        for v in V:
            p.goto(f'http://127.0.0.1:{srv.server_port}/hujjat-ustasi/#'+sh); p.reload(); p.wait_for_timeout(500)
            p.evaluate("""([sh,v])=>{const S=HU.SHABLON.find(x=>x.id===sh);document.querySelectorAll('.hu-chip button')[S.variant.findIndex(x=>x.id===v)].click();HU.maydonlar(S,v).filter(m=>!m.hosila).forEach(m=>{const n=HU.namuna(m,v);if(n==null)return;(Array.isArray(n)?n:[n]).forEach((x,j)=>{const e=document.getElementById('m-'+m.id+(j?'-'+j:''));e.value=x;e.dispatchEvent(new Event('input',{bubbles:true}))})})}""",[sh,v])
            with p.expect_download() as d: p.click('#ol')
            d.value.save_as(S/f'{sh}-{v}.docx'); p.click('#yop')
            p.click('#chop'); p.wait_for_timeout(1100); p.evaluate("document.documentElement.classList.add('eh-chop')")
            p.pdf(path=S/f'{sh}-{v}-varaq.pdf',prefer_css_page_size=True)
    b.close()
