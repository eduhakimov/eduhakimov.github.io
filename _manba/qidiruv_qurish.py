# -*- coding: utf-8 -*-
"""Shaxsiy sayt qidiruv ko'rsatkichi: darsliklar, darslar va ishlar (4 tilda).
  python _manba/qidiruv_qurish.py
Natija: qidiruv/uz.json, en.json, ru.json, zh.json. Yozuv: [guruh, nom, izoh, manzil]
guruh: 0 - darslik, 1 - dars, 2 - ish/loyiha. Yangi kurs yoki dars chiqqanda qayta ishga tushiring."""
import glob, html, io, json, os, re, sys
from urllib.parse import quote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SAYTLAR = os.path.dirname(ROOT)
TILLAR = ("uz", "en", "ru", "zh")
rd = lambda p: io.open(p, encoding="utf-8", errors="replace").read()


def matn(s):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>|:ik-[a-z-]+:", " ", s or ""))).strip()


def sarlavha(s):
    m = re.search(r"<title>(.*?)</title>", s, re.S)
    return matn(m.group(1)).split(" — ")[0].strip() if m else ""


def izoh(s):
    m = re.search(r'<meta name="description" content="([^"]*)"', s)
    return matn(m.group(1))[:140] if m else ""


def kartalar(sahifa, sinf, asos):
    """(manzil, nom, izoh, i18n_nom_kaliti, i18n_izoh_kaliti) ro'yxati."""
    s = rd(os.path.join(ROOT, sahifa))
    out = []
    for m in re.finditer(r'<a class="%s[^"]*" href="([^"]+)"[^>]*>(.*?)</a>' % sinf, s, re.S):
        url, ich = m.group(1), m.group(2)
        n = re.search(r'<b data-i18n="([^"]+)">(.*?)</b>', ich, re.S) or re.search(r"<b()>(.*?)</b>", ich, re.S)
        if not n:
            continue
        d = re.search(r'class="kd"[^>]*data-i18n="([^"]+)">(.*?)</span>', ich, re.S) or re.search(r'<p[^>]*data-i18n="([^"]+)"[^>]*>(.*?)</p>', ich, re.S)
        if not url.startswith("http"):
            url = "/" + asos + url
        out.append((url.replace("https://eduhakimov.github.io", ""), matn(n.group(2)), matn(d.group(2))[:140] if d else "",
                    n.group(1), d.group(1) if d else ""))
    return out


def lugatlar():
    """i18n/*.js ichidagi {"en": {...}} lug'atlarini yig'adi: til -> kalit -> matn."""
    out = {l: {} for l in TILLAR}
    dec = json.JSONDecoder()
    for f in glob.glob(os.path.join(ROOT, "i18n", "*.js")) + [os.path.join(ROOT, "ishlar", "index.html")]:
        s = rd(f)
        for m in re.finditer(r'\{\s*"(?:en|ru|zh|uz)"\s*:\s*\{', s):
            try:
                d, _ = dec.raw_decode(s, m.start())
            except ValueError:
                continue
            for l, v in d.items():
                if l in out and isinstance(v, dict):
                    out[l].update(v)
    return out


LUG = lugatlar()
darsliklar = kartalar("index.html", "kc", "")
ishlar = kartalar(os.path.join("ishlar", "index.html"), "c", "ishlar/")
slugs = [u.strip("/") for u, *_ in darsliklar if u.count("/") == 2]
for qoshimcha in ("indesign", "figma", "3ds-max"):
    if qoshimcha not in slugs:
        slugs.append(qoshimcha)

for til in TILLAR:
    yozuv, bor = [], set()

    def qosh(g, nom, d, url):
        if nom and url not in bor:
            bor.add(url)
            yozuv.append([g, nom, d, url])

    for g, royxat in ((0, darsliklar), (2, ishlar)):
        for url, nom, d, kn, kd in royxat:
            t = LUG.get(til, {})
            kalit = lambda k: t.get(k) or t.get(k.split(".", 1)[-1])
            qosh(g, matn(kalit(kn) if kn and kalit(kn) else nom), matn(kalit(kd) if kd and kalit(kd) else d)[:140], url)
    for slug in slugs:
        asos = os.path.join(SAYTLAR, slug)
        if not os.path.isdir(asos):
            continue
        bosh = os.path.join(asos, "index.html") if os.path.exists(os.path.join(asos, "index.html")) else None
        if slug in ("indesign", "figma", "3ds-max") and bosh:
            s = rd(bosh)
            qosh(0, sarlavha(s), izoh(s), "/%s/" % slug)
        fayllar = {}
        for pre in ("", til + "/") if til != "uz" else ("",):
            for f in glob.glob(os.path.join(asos, pre + "[0-9]*", "*.html")):
                rel = os.path.relpath(f, os.path.join(asos, pre)).replace("\\", "/")
                fayllar[rel] = (f, pre + rel)  # tarjimasi bo'lsa o'zbekchaning o'rniga o'tadi
        nom_kurs = ""
        for u, n, d, kn, kd in darsliklar:
            if u.strip("/") == slug:
                nom_kurs = LUG.get(til, {}).get(kn) or LUG.get(til, {}).get(kn.split(".", 1)[-1]) or n
        if not nom_kurs and bosh:
            nom_kurs = sarlavha(rd(bosh))
        for rel in sorted(fayllar):
            f, url = fayllar[rel]
            if os.path.basename(f).startswith("00"):
                continue
            s = rd(f)
            qosh(1, sarlavha(s), matn(nom_kurs), "/%s/%s" % (slug, quote(url)))
    # Hujjat ustasi: har hujjat (hujjat-ustasi/royxat.json ni _manba/hujjat-ustasi/sahifa-yasa.js yasaydi).
    # Alohida sahifalar faqat o'zbekcha, boshqa tillarda tarjima qilingan ustaxonaning o'zi ochiladi.
    hu = {q[0]: q[TILLAR.index(til)] for q in map(json.loads, re.findall(r'^(\["(?:[^"\\]|\\.)*"(?:,"(?:[^"\\]|\\.)*"){3}\]),?\s*$', rd(os.path.join(ROOT, "i18n", "hujjat-ustasi.js")), re.M))}
    for h in json.loads(rd(os.path.join(ROOT, "hujjat-ustasi", "royxat.json"))):
        if til == "uz":
            qosh(2, h["n"], h["q"][:140], "/hujjat-ustasi/%s/" % h["m"])
        elif hu.get(h["k"]):
            qosh(2, hu[h["k"]], hu.get(h["q"], "")[:140], "/hujjat-ustasi/#" + h["h"])
    os.makedirs(os.path.join(ROOT, "qidiruv"), exist_ok=True)
    p = os.path.join(ROOT, "qidiruv", til + ".json")
    io.open(p, "w", encoding="utf-8", newline="\n").write(json.dumps(yozuv, ensure_ascii=False, separators=(",", ":")))
    print(til, len(yozuv), "yozuv;", "darslik", sum(1 for y in yozuv if y[0] == 0), "dars", sum(1 for y in yozuv if y[0] == 1),
          "ish", sum(1 for y in yozuv if y[0] == 2), os.path.getsize(p) // 1024, "KB")
