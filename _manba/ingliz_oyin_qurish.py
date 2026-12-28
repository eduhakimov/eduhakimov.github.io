# ingliz-oyin.json: o'yinlar uchun so'zlar ro'yxati [so'z, uz, ru, zh, inglizcha izoh].
# Manba: kutubxona/kitob/lx.json (o'zimizning lug'at kitobi) va Lingvix Vocabulary tarjimalari.
import json, re, io
K = json.load(io.open('kutubxona/kitob/lx.json', encoding='utf-8'))
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vocabulary_bolish import yigilgan
s = yigilgan()
def tar(i):
    return json.loads(re.search(r'<script id="%s"[^>]*>(.*?)</script>' % i, s, re.S)[1])['w']
qis = lambda t, b: re.split(r'[,;/，；、]', t)[0].strip()[:b + 1]
def jad(i):
    d = {}
    for en, uz, tr in tar(i): d.setdefault(en.lower().strip(), []).append((uz, tr))
    return d
Z, E = jad('zhdata'), jad('endata')
def top(d, en, uz):
    x = d.get(en, [])
    if len(x) == 1: return x[0][1]
    a = set(re.findall(r"[a-z']{4,}", uz.lower()))
    y = [t for u, t in x if a & set(re.findall(r"[a-z']{4,}", u.lower()))]
    return y[0] if len(y) >= 1 else ''
R, bor, uzb = [], set(), set()
for kun in K:
    for q in kun['w']:
        en, uz, ru = q[0].strip().lower(), qis(q[2], 22), qis(q[3], 24)
        if not re.fullmatch(r'[a-z]{4,9}', en) or en in bor: continue
        zh, d = qis(top(Z, en, q[2]), 8), top(E, en, q[2]).strip()
        if not (uz and ru and zh and d) or re.search(r'[()…\[\]]|\bsb\b|\bsth\b', uz + ru + zh + d): continue
        if len(uz) > 22 or len(ru) > 24 or len(d) > 60 or re.search(r'\b%s' % en[:5], d.lower()): continue
        if {uz.lower(), ru.lower(), zh} & uzb: continue
        bor.add(en); uzb |= {uz.lower(), ru.lower(), zh}; R.append([en, uz.lower(), ru.lower(), zh, d])
io.open('ingliz-oyin.json', 'w', encoding='utf-8', newline='\n').write('[' + ',\n'.join(json.dumps(r, ensure_ascii=False) for r in R) + ']')
print(len(R), "so'z")
