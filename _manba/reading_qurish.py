# -*- coding: utf-8 -*-
"""Lingvix Reading (CD uslubi) sahifasini quradi: _manba/reading/test-1.md + .uz.json -> lingvix-reading/eski/index.html (zaxira; yangi sahifa ielts-reading-arxiv/resurs.html dan)

    python -X utf8 _manba/reading_qurish.py
"""
import io, os, re, json, html

M = os.path.dirname(os.path.abspath(__file__))
R = os.path.dirname(M)
t = io.open(os.path.join(M, "reading", "test-1.md"), encoding="utf-8").read().replace("\r", "")
uz = json.load(io.open(os.path.join(M, "reading", "test-1.uz.json"), encoding="utf-8"))
e = html.escape

sarlavha = re.search(r"^## (.+)$", t, re.M).group(1)
abzas = re.findall(r"^\*\*([A-G])\*\* (.+)$", t, re.M)
tf = re.findall(r"^([1-6])\. (.+)$", t, re.M)
notes = t[t.index("## Questions 7"):t.index("## Answer key")]
kalit = dict(re.findall(r"^\| (\d+) \| ([^|]+?) \|", t, re.M))
assert len(abzas) == 7 and len(tf) == 6 and len(kalit) == 13

matn = "".join(
    '<article class="ab" id="ab-%s"><p lang="en"><b class="harf">%s</b> %s</p><button class="trb" type="button">O\'zbekcha</button><p class="uz">%s</p></article>' % (k, k, e(v), e(uz["abzas"][k]))
    for k, v in abzas)
q = ['<div class="bosh"><h3>1–6 · Rostmi yoki yo\'q?</h3><p><b>TRUE</b> matnga mos · <b>FALSE</b> matnga zid · <b>NOT GIVEN</b> matnda aytilmagan</p></div>']
for n, s_ in tf:
    r = "".join('<label><input type="radio" name="q%s" value="%s"><span>%s</span></label>' % (n, v, v) for v in ("TRUE", "FALSE", "NOT GIVEN"))
    q.append('<div class="q" id="s%s"><p><i>%s</i><span lang="en">%s</span></p><div class="tf">%s</div></div>' % (n, n, e(s_), r))
q.append('<div class="bosh"><h3>7–13 · Bo\'sh joyni to\'ldiring</h3><p>Matndan <b>faqat bitta so\'z</b> yozing.</p></div>')
for line in notes.split("\n"):
    if line.startswith("**"):
        q.append('<h4 lang="en">%s</h4>' % e(line.strip("*")))
    elif line.startswith("- "):
        m = re.match(r"- (.*?)(\d+) _+(.*)$", line)
        n = m.group(2)
        q.append('<div class="q" id="s%s"><p><i>%s</i><span lang="en">%s<input type="text" name="q%s" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="next" aria-label="%s-savol">%s</span></p></div>'
                 % (n, n, e(m.group(1)), n, n, e(m.group(3))))
joy = {n: v[0] for n, v in uz["izoh"].items()}
x = json.load(io.open(os.path.join(M, "reading", "test-1.extra.json"), encoding="utf-8"))
par = dict(abzas)
for n, d in x["dalil"].items():
    assert d in par[joy[n]], ("dalil abzasda yo'q", n)
for w in x["lugat"]:
    assert re.search(r"\b%s\b" % w, " ".join(par.values()), re.I), ("lug'at so'zi matnda yo'q", w)
DATA = json.dumps({"k": kalit, "i": uz["izoh"], "p": joy, "l": x["lugat"], "d": x["dalil"], "m": x["maslahat"]},
                  ensure_ascii=False).replace("</", "<" + chr(92) + "/")
SAHIFA = io.open(os.path.join(M, "reading", "shablon.html"), encoding="utf-8").read()
for k, v in (("__TEMALAR__", io.open(os.path.join(M, "reading", "lingvix-temalar.css"), encoding="utf-8").read()), ("__SARLAVHA__", e(sarlavha)), ("__UZSARLAVHA__", e(uz["sarlavha"])), ("__MATN__", matn), ("__SAVOL__", "".join(q)), ("__QOSHIMCHA__", io.open(os.path.join(M, "reading", "qoshimcha.js"), encoding="utf-8").read()), ("__DATA__", DATA)):
    SAHIFA = SAHIFA.replace(k, v)
os.makedirs(os.path.join(R, "lingvix-reading", "eski"), exist_ok=True)
io.open(os.path.join(R, "lingvix-reading", "eski", "index.html"), "w", encoding="utf-8", newline="\n").write(SAHIFA)
print("tayyor:", len(SAHIFA), "belgi; savollar:", len(kalit))
