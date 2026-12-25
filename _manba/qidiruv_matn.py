# -*- coding: utf-8 -*-
"""Sahifalar ICHIDAGI matn bo'yicha qidiruv ko'rsatkichi. qidiruv_qurish.py dan KEYIN ishga tushiriladi.
  python -X utf8 _manba/qidiruv_matn.py
Natija: qidiruv/matn-uz.json, matn-en.json, matn-ru.json = {"u": [manzillar], "p": [qo'shimcha yozuvlar], "w": {so'z: "id farqlari (36 lik)"}}
Xitoy tili (so'zlar bo'sh joysiz) hozircha faqat nomlar bo'yicha qidiriladi."""
import glob, html, io, json, os, re
from urllib.parse import quote, unquote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAYTLAR = os.path.dirname(ROOT)
OLIB = re.compile(r"data:[^\"'\s)]+|<!--.*?-->|<style\b.*?</style>|<svg\b.*?</svg>", re.S | re.I)
SKRIPT = re.compile(r"<script\b[^>]*>(.*?)</script>", re.S | re.I)
SATR = re.compile(r'"((?:[^"\\\n]|\\.){4,1500})"|\'((?:[^\'\\\n]|\\.){4,1500})\'|`((?:[^`\\]|\\.){4,3000})`')
TEG = re.compile(r"<[^<>]{0,2000}>")
SOZ = re.compile(r"[^\W_](?:[\w']{1,28})[^\W_]")


def fayl(url):
    q = unquote(url.split("#")[0].split("?")[0]).lstrip("/")
    for asos in (ROOT, SAYTLAR):
        f = os.path.join(asos, *q.split("/"))
        if os.path.isdir(f):
            f = os.path.join(f, "index.html")
        if os.path.isfile(f):
            return f


def sozlar(f):
    s = OLIB.sub(" ", io.open(f, encoding="utf-8", errors="replace").read())
    qism = []
    for m in SKRIPT.finditer(s):
        for a in SATR.finditer(m.group(1)):
            t = a.group(1) or a.group(2) or a.group(3) or ""
            if " " in t:
                qism.append(t.replace("\\n", " ").replace("\\'", "'"))
    qism.append(SKRIPT.sub(" ", s))
    t = html.unescape(TEG.sub(" ", " ".join(qism))).lower()
    t = re.sub("[’‘ʻʼ`´]", "'", t)
    return {w for w in SOZ.findall(t) if not w.isdigit() or len(w) < 7}


def b36(n):
    a = "0123456789abcdefghijklmnopqrstuvwxyz"
    r = ""
    while True:
        n, k = divmod(n, 36)
        r = a[k] + r
        if not n:
            return r


for til in ("uz", "en", "ru"):
    asos = json.load(io.open(os.path.join(ROOT, "qidiruv", til + ".json"), encoding="utf-8"))
    urls = [y[3] for y in asos if y[3].startswith("/") and "#" not in y[3]]
    qoshimcha = []
    # asosiy ko'rsatkichda yo'q o'z sahifalarimiz
    for f in glob.glob(os.path.join(ROOT, "index.html")) + glob.glob(os.path.join(ROOT, "*", "index.html")):
        rel = os.path.relpath(os.path.dirname(f), ROOT).replace("\\", "/")
        u = "/" if rel == "." else "/%s/" % quote(rel)
        if u not in urls and not rel.startswith("_"):
            m = re.search(r"<title>([^<]*)</title>", io.open(f, encoding="utf-8").read())
            qoshimcha.append([2, html.unescape(m.group(1)) if m else rel, "eduhakimov.github.io", u])
            urls.append(u)
    idx, yoq = {}, 0
    for i, u in enumerate(urls):
        f = fayl(u)
        if not f:
            yoq += 1
            continue
        for w in sozlar(f):
            idx.setdefault(w, []).append(i)
    chegara = len(urls) * 0.6
    w = {}
    for k in sorted(idx):
        v = idx[k]
        if len(v) > chegara:
            w[k] = "*"  # deyarli hamma sahifada bor
        else:
            w[k] = ",".join(b36(x - (v[j - 1] if j else 0)) for j, x in enumerate(v))
    p = os.path.join(ROOT, "qidiruv", "matn-%s.json" % til)
    io.open(p, "w", encoding="utf-8", newline="\n").write(
        json.dumps({"u": urls, "p": qoshimcha, "w": w}, ensure_ascii=False, separators=(",", ":")))
    print(til, "sahifa", len(urls), "topilmadi", yoq, "so'z", len(w), os.path.getsize(p) // 1024, "KB", flush=True)
