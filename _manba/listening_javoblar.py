# -*- coding: utf-8 -*-
"""Lingvix Listening: faqat to'g'ri javoblar ko'rinadigan ochiq sahifa.

Ishga tushirish:  python -X utf8 _manba/listening_javoblar.py
Natija: lingvix-listening/javoblar/index.html (shifrlanmagan: havolani bilgan har kim ko'radi).
Saytning boshqa sahifalaridan unga havola berilmaydi va qidiruvga qo'shilmaydi (noindex).
O'qituvchi sahifasi (listening_oqituvchi.py) bundan alohida va yopiq qoladi.
"""
import html, os, sys

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from listening_oqituvchi import APP, malumot  # noqa: E402

URL = "https://eduhakimov.github.io/lingvix-listening/javoblar/"
HA_YOQ = {"A": "YES", "B": "NO"}


def e(s):
    return html.escape(str(s))


def javob(q):
    a = q["a"]
    if q["t"] == "y":
        return e(HA_YOQ.get(a, a))
    v = q.get("v")
    if q["t"] == "o" and v:
        juft = v.items() if isinstance(v, dict) else zip("ABCDEFGH", v)
        matn = dict(juft).get(a)
        if matn:
            return "%s <span>%s</span>" % (e(a), e(matn))
    return e(a)


def qism(p):
    ichi = ""
    bor = [q for q in p["q"] if q["a"]]
    if bor:
        ichi += "<ol>%s</ol>" % "".join('<li><i>%s</i><b>%s</b></li>' % (e(q["n"]), javob(q)) for q in bor)
    # javobi savolma-savol yozilmagan qismlar: kitobdagi kalitning o'zi
    if len(bor) < len(p["q"]) or not bor:
        ichi += '<div class="key">%s</div>' % p["key"] if p["key"] else ""
    ichi += "".join('<img loading="lazy" src="%s" alt="Javob rasmi">' % e(r) for r in p["ki"])
    if not ichi:
        ichi = '<p class="yoq">Bu qism uchun javob kaliti yo\'q.</p>'
    return "<h3>Part %s</h3>%s" % (e(p["no"]), ichi)


SAHIFA = """<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>Lingvix Listening · Javoblar</title>
<style>
:root{--bg:#f3f6fb;--card:#fff;--ink:#16222f;--dim:#5b6b7e;--line:#dde5ef;--acc:#1b6fd0;--ok:#167a4a}
@media(prefers-color-scheme:dark){:root{--bg:#0c1420;--card:#142031;--ink:#e9f0f9;--dim:#9db0c6;--line:#26384e;--acc:#63aeff;--ok:#62d69b}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 system-ui,"Segoe UI",sans-serif}
main{max-width:920px;margin:auto;padding:18px 14px 60px}h1{font-size:1.35rem;margin:0}h2{font-size:1.1rem;margin:0}
h3{font-size:.85rem;color:var(--dim);margin:14px 0 4px;text-transform:uppercase}
button{font:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:10px;padding:7px 12px;cursor:pointer;min-width:44px}
button.on{background:var(--acc);border-color:var(--acc);color:#fff}
.row{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin-top:14px}
ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:4px 14px}
li{display:flex;gap:10px;border-bottom:1px solid var(--line);padding:4px 0}li i{font-style:normal;color:var(--dim);min-width:22px}
li b{color:var(--ok)}li b span{font-weight:400;color:var(--ink)}
.key{overflow-x:auto}.key p{margin:3px 0}img{display:block;max-width:100%;background:#fff;border-radius:8px;margin-top:8px}
.yoq{color:var(--dim);margin:0}section,article{display:none}section.on,article.on{display:block}
@media print{.row{display:none}body{background:#fff}}
</style>
</head>
<body>
<main>
<h1>Lingvix Listening · Javoblar</h1>
<div class="row" id="lv">__DARAJA__</div>
__ICHI__
</main>
<script>
const S=[...document.querySelectorAll('section')];
function show(l,t){
  l=S[l]?l:0; const A=[...S[l].querySelectorAll('article')]; t=A[t]?t:0;
  S.forEach((s,i)=>s.classList.toggle('on',i===l));
  A.forEach((a,i)=>a.classList.toggle('on',i===t));
  document.querySelectorAll('#lv button').forEach((b,i)=>b.classList.toggle('on',i===l));
  S[l].querySelectorAll('.nums button').forEach((b,i)=>b.classList.toggle('on',i===t));
  history.replaceState(null,'','#'+l+'-'+t);
}
document.addEventListener('click',e=>{const b=e.target.closest('button'); if(!b) return;
  if(b.dataset.l!==undefined) show(+b.dataset.l,0); else show(S.indexOf(b.closest('section')),+b.dataset.t);});
const h=location.hash.slice(1).split('-').map(Number); show(h[0]||0,h[1]||0);
</script>
<script src="/eh-uy.js" defer></script>
</body>
</html>
"""


def main():
    darajalar, ichi, jami = malumot(), [], 0
    for lv in darajalar:
        tugma, test = [], []
        for i, t in enumerate(lv["t"]):
            nom = (t["topic"] + " · " if t["topic"] else "") + "Test %s" % t["num"]
            tugma.append('<button data-t="%d" title="%s">%d</button>' % (i, e(nom), i + 1))
            test.append('<article class="card"><h2>%s</h2>%s</article>' % (e(nom), "".join(map(qism, t["p"]))))
            jami += 1
        ichi.append('<section><div class="row nums">%s</div>%s</section>' % ("".join(tugma), "".join(test)))
    daraja = "".join('<button data-l="%d">%s · %s</button>' % (i, e(lv["id"]), e(lv["name"])) for i, lv in enumerate(darajalar))
    s = SAHIFA.replace("__DARAJA__", daraja).replace("__ICHI__", "\n".join(ichi))
    os.makedirs(os.path.join(APP, "javoblar"), exist_ok=True)
    with open(os.path.join(APP, "javoblar", "index.html"), "w", encoding="utf-8", newline="\n") as f:
        f.write(s)
    print("tayyor: %d test, %.2f MB; %s" % (jami, len(s.encode()) / 2**20, URL))


if __name__ == "__main__":
    main()
