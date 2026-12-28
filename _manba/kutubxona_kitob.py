# -*- coding: utf-8 -*-
"""O'qish zalidagi O'ZIMIZNING kitoblar ma'lumoti: kutubxona/kitob/gm.json, gm-ru.json (Grammatika Metro darslari) va lx.json (Lingvix, 46 kunlik lug'at).
Manba saytlarning o'zi. Ishga tushirish: python _manba/kutubxona_kitob.py (playwright bor python).
Boshqa mualliflarning kitoblari bu yerga yozma ruxsatsiz qo'shilmaydi."""
import http.server, io, json, os, re, threading
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SAYT = os.path.dirname(ROOT); O = os.path.join(ROOT, "kutubxona", "kitob")
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a, **k): super().__init__(*a, directory=SAYT, **k)
    def log_message(s, *a): pass
v = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Q); threading.Thread(target=v.serve_forever, daemon=True).start(); B = f"http://127.0.0.1:{v.server_port}/"
def yoz(n, d): io.open(os.path.join(O, n), "w", encoding="utf-8", newline="\n").write(json.dumps(d, ensure_ascii=False, separators=(",", ":"))); print(n, os.path.getsize(os.path.join(O, n)) // 1024, "KB")
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome"); g = b.new_page()
    for l, n in (("index", "gm.json"), ("ru", "gm-ru.json")):
        g.goto(B + f"grammatika-metro/{l}.html"); g.wait_for_timeout(500)
        d = g.evaluate("({L:LESSONS.map(l=>{const {aud,...r}=l;return {...r,mn:MN[l.id]||''}}),N:Object.fromEntries(LINES.map(l=>[l.id,[l.n,l.t]])),T:TENSES.map(t=>[t.n,t.uz]),I:IRREG})"); yoz(n, d)
    import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from vocabulary_bolish import bloklar  # ma'lumot sahifada emas, malumot/ da
    D = g.evaluate("""(M)=>{const J=i=>M[i],DATA=M.testdata,X=J('lexdata'),R=new Map(J('rudata').w.map(w=>[w[0]+'|'+w[1],w[2]])),I=new Map(X.w.map((w,i)=>[w[0]+'|'+w[1],i]));
      return DATA.filter(x=>x.book.startsWith('Ustoz')).map(x=>({n:x.test_num,w:x.glossary.map(([e,u])=>{const k=e+'|'+u,i=I.get(k),z=i==null?[]:X.ex[i]||[];const q=x.questions.find(q=>q.en===e&&q.uz===u);return [e,i==null?'':X.w[i][2]||'',u,(q&&q.ru)||R.get(k)||'',z[0]||'',z[1]||'']}),q:x.questions.map(q=>[q.stem,Object.values(q.options),Object.keys(q.options).indexOf(q.answer),q.en])}))}""", bloklar()); b.close()
son = [0, 0, 0]
for x in D:
    n = len(x["q"]); t = [x["q"][i] for i in sorted({round(i * (n - 1) / 9) for i in range(10)})]; bor = {q[3] for q in t}; g = []
    for w in x["w"]:  # misol ichidan so'zning o'zi olib tashlanadi
        m = re.fullmatch(r"[A-Za-z][A-Za-z' -]+", w[0]) and re.search(r"(?<![\w'-])" + re.escape(w[0]) + r"(?![\w'-])", w[4], re.I)
        if m and w[0] not in bor: g.append([w[4][:m.start()] + "____" + w[4][m.end():], w[2], m.group(0)])
        son[0] += 1; son[1] += bool(w[4]); son[2] += bool(w[3])
    x["q"] = [q[:3] for q in t]; x["g"] = [g[i] for i in sorted({round(i * (len(g) - 1) / 7) for i in range(8)})] if len(g) > 8 else g
print("so'z, misolli, ruschali:", son, "bo'sh joy:", [len(x["g"]) for x in D]); yoz("lx.json", D)
