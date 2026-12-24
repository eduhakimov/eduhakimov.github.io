# -*- coding: utf-8 -*-
"""Qidiruv tizimlari uchun <head> teglarini to'ldiradi (canonical, hreflang, description, Open Graph, Course JSON-LD).

    python _manba/seo_qurish.py            # hisobot, hech narsa yozilmaydi
    python _manba/seo_qurish.py --yoz      # yozadi
    python _manba/seo_qurish.py --yoz --faqat=grafika,animatsiya

Boshqa hamma quruvchidan KEYIN ishga tushiriladi: ular sahifani qayta yozsa, bu blok yo'qoladi.
Faqat YETISHMAYDIGAN teglar <!--eh-seo-->...<!--/eh-seo--> blokiga qo'yiladi, shuning uchun qayta-qayta
ishga tushirish xavfsiz. Sahifalar ro'yxati sitemap fayllaridan olinadi.
Istisno (boshqa quruvchi yoki boshqa ish egasi): ishlar/, maxfiylik/, statistika/, lingvix-vocabulary/, hujjat-ustasi/."""
import html, json, os, re, sys
from urllib.parse import unquote, quote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PARENT = os.path.dirname(ROOT)
HOST = "https://eduhakimov.github.io/"
RASM = HOST + "logo/og-bosh.png"
TILLAR = ("uz", "en", "ru", "zh")
TEGMA = ("ishlar/", "maxfiylik/", "statistika/", "lingvix-vocabulary/", "hujjat-ustasi/")
ODAM = {"@type": "Person", "name": "Bahtiyorjon Hakimov", "alternateName": "Hakimov Bahtiyorjon Muzaffar o'g'li",
        "url": HOST + "haqida/"}
BLOK = re.compile(r"<!--eh-seo-->.*?<!--/eh-seo-->(\r?\n)?", re.S)

# Sahifada description umuman bo'lmagan joylar uchun (matn sahifaning o'zidagi ma'lumotdan)
TAVSIF = {
    "grafika/": "Kompyuter grafikasi fanidan interaktiv darslar: 15 ta ma'ruza va 21 ta amaliy mashg'ulot. Photoshop, Illustrator, CorelDRAW va InDesign, testlar va trenajyorlar bilan.",
    "grafika/en/": "Interactive computer graphics course: 15 lectures and 21 practical classes. Photoshop, Illustrator, CorelDRAW and InDesign with quizzes and simulators.",
    "grafika/ru/": "Интерактивный курс компьютерной графики: 15 лекций и 21 практическое занятие. Photoshop, Illustrator, CorelDRAW и InDesign, тесты и тренажёры.",
    "grafika/zh/": "计算机图形学互动课程：15 次讲座和 21 节实践课。涵盖 Photoshop、Illustrator、CorelDRAW 和 InDesign，配有测验和练习器。",
    "animatsiya/": "Kompyuter animatsiyasi fanidan interaktiv darslar: 15 ta ma'ruza va 21 ta laboratoriya ishi. After Effects, 3D asoslari va rigging, testlar va trenajyorlar bilan.",
    "animatsiya/en/": "Interactive computer animation course: 15 lectures and 21 lab works. After Effects, 3D basics and rigging with tests and trainers.",
    "animatsiya/ru/": "Интерактивный курс компьютерной анимации: 15 лекций и 21 лабораторная работа. After Effects, основы 3D и риггинг, тесты и тренажёры.",
    "animatsiya/zh/": "计算机动画互动课程：15 次讲座和 21 个实验。涵盖 After Effects、3D 基础和角色绑定，配有测验和练习器。",
    "grammatika-metro/": "Ingliz tili grammatikasi o'zbek tilida, bekatma-bekat: 14 yo'nalish, 43 dars va 231 ta mashq. Bepul, telefonda ham ishlaydi.",
    "kompyuter-ustasi-3d/": "Kompyuter ta'mirlash ustasi rolidagi 3D simulyator (demo): qurilmani oching, nosozlikni toping va tuzating.",
    "servis-laboratoriya/": "Kompyuter qurilmalari va ularga xizmat ko'rsatish: darslar, 480 dan ortiq qurilmali 3D atlas, mashqlar va nosozlik topish trenajyori.",
}


def fayl(rel):
    """URL yo'li -> diskdagi fayl (asosiy ombor yoki qo'shni ombor)."""
    p = unquote(rel)
    if p == "" or p.endswith("/"):
        p += "index.html"
    for asos in (ROOT, PARENT):
        q = os.path.join(asos, p)
        if os.path.isfile(q):
            return q
    q = os.path.join(PARENT, p.replace("naqsh-ustasi/", "naqsh-ustasi/nashr/", 1))
    return q if os.path.isfile(q) else None


def royxat():
    """Hamma sitemap'dagi URL yo'llari; .../index.html -> .../"""
    fs = [os.path.join(ROOT, "sitemap-asosiy.xml")]
    idx = open(os.path.join(ROOT, "sitemap.xml"), encoding="utf-8").read()
    kurs = [m for m in re.findall(re.escape(HOST) + r"([\w-]+)/sitemap\.xml", idx)]
    fs += [os.path.join(PARENT, k, "sitemap.xml") for k in kurs]
    out = []
    for f in fs:
        for u in re.findall(r"<loc>(.*?)</loc>", open(f, encoding="utf-8").read()):
            u = html.unescape(u.strip())[len(HOST):]
            out.append(re.sub(r"(^|/)index\.html$", r"\1", u))
    return list(dict.fromkeys(out)), set(kurs)


def meta(h, nom):
    m = re.search(r'<meta[^>]*(?:name|property)="%s"[^>]*content="([^"]*)"' % re.escape(nom), h) or \
        re.search(r'<meta[^>]*content="([^"]*)"[^>]*(?:name|property)="%s"' % re.escape(nom), h)
    return html.unescape(m.group(1)) if m else ""


def til_ajrat(rel):
    """'grafika/en/x.html' -> ('grafika/', 'en', 'x.html')"""
    k, _, q = rel.partition("/")
    m = re.match(r"(en|ru|zh)/(.*)", q)
    return (k + "/", m.group(1), m.group(2)) if m else (k + "/", "uz", q)


def ishla(rel, kurslar, bor):
    p = fayl(rel)
    if not p:
        return "fayl yo'q", None, None
    s = open(p, encoding="utf-8", newline="").read()
    nl = "\r\n" if "\r\n" in s[:3000] else "\n"
    t = BLOK.sub("", s)
    i = t.find("</head>")
    if i < 0:
        return "head yo'q", None, None
    url = HOST + rel
    kurs, til, qism = til_ajrat(rel)
    kurs_bosh = kurs[:-1] in kurslar and qism == ""
    # savodxonlik: tarjima bosh sahifalari canonical/og:url/JSON-LD da o'zbekcha sahifani ko'rsatib qolgan
    if rel in ("savodxonlik/en/", "savodxonlik/ru/", "savodxonlik/zh/"):
        h = t[:i]
        h = h.replace('href="%ssavodxonlik/"' % HOST, 'href="%s"' % url).replace('content="%ssavodxonlik/"' % HOST, 'content="%s"' % url)
        h = h.replace('"url": "%ssavodxonlik/"' % HOST, '"url": "%s"' % url).replace('"inLanguage": "uz"', '"inLanguage": "%s"' % til)
        for a in (" In Uzbek.", ", in Uzbek", " На узбекском языке.", ", на узбекском языке", "乌兹别克语。"):
            h = h.replace(a, "")
        t = h + t[i:]
        i = len(h)
    h = t[:i]
    q = lambda v: html.escape(v, quote=True)
    b = []
    sarlavha = html.unescape(re.sub(r"\s+", " ", (re.search(r"<title[^>]*>(.*?)</title>", h, re.S) or [0, ""])[1]).strip())
    tavsif = meta(h, "description")
    if not tavsif and rel in TAVSIF:
        tavsif = TAVSIF[rel]
        b.append('<meta name="description" content="%s">' % q(tavsif))
    if not re.search(r'rel=["\']?canonical', h):
        b.append('<link rel="canonical" href="%s">' % q(url))
    if "hreflang=" not in h and kurs[:-1] in kurslar:
        v = {l: kurs + ("" if l == "uz" else l + "/") + qism for l in TILLAR}
        v = {l: r for l, r in v.items() if r in bor}
        if len(v) > 1 and "uz" in v:
            b += ['<link rel="alternate" hreflang="%s" href="%s">' % (l, q(HOST + r)) for l, r in v.items()]
            b.append('<link rel="alternate" hreflang="x-default" href="%s">' % q(HOST + v["uz"]))
    # Open Graph: bosh va bo'lim sahifalari (havola ulashilganda rasm va matn chiqishi uchun)
    if (rel.endswith("/") and (kurs_bosh or rel.count("/") == 1)) and tavsif:
        for k, v in (("og:type", "website"), ("og:site_name", "Eduhakimov"), ("og:title", sarlavha),
                     ("og:description", tavsif), ("og:url", url), ("og:image", RASM)):
            if not meta(h, k):
                b.append('<meta property="%s" content="%s">' % (k, q(v)))
    if kurs_bosh and "ld+json" not in h and kurs != "tez-yozish/":
        nom = re.split(r"\s+[—–|]\s+|——", sarlavha)[0]
        d = {"@context": "https://schema.org", "@type": "Course", "name": nom, "description": tavsif, "url": url,
             "inLanguage": til, "isAccessibleForFree": True, "provider": ODAM, "author": ODAM}
        b.append('<script type="application/ld+json">%s</script>' % json.dumps(d, ensure_ascii=False).replace("</", "<\\/"))
    if b:
        t = t[:i] + "<!--eh-seo-->" + nl + nl.join(b) + nl + "<!--/eh-seo-->" + nl + t[i:]
    return ("o'zgardi" if t != s else "bir xil"), p, t


def sitemap_tozala(kurs, yoz):
    """.../index.html -> .../ (canonical bilan bir xil manzil bo'lsin)"""
    f = os.path.join(PARENT, kurs, "sitemap.xml")
    s = open(f, encoding="utf-8", newline="").read()
    t = s.replace("/index.html</loc>", "/</loc>")
    if t != s and yoz:
        open(f, "w", encoding="utf-8", newline="").write(t)
    return t != s


def main():
    yoz = "--yoz" in sys.argv
    faqat = next((a[8:].split(",") for a in sys.argv if a.startswith("--faqat=")), None)
    urls, kurslar = royxat()
    bor, hisob, omborlar = set(urls), {}, {}
    for rel in urls:
        if rel.startswith(TEGMA) or (faqat and rel.split("/")[0] not in faqat):
            continue
        h, p, t = ishla(rel, kurslar, bor)
        hisob[h] = hisob.get(h, 0) + 1
        if p is None:
            print("  !", h, rel)
        elif h == "o'zgardi":
            omborlar[rel.split("/")[0]] = omborlar.get(rel.split("/")[0], 0) + 1
            if yoz:
                open(p, "w", encoding="utf-8", newline="").write(t)
    for k in sorted(kurslar):
        if (not faqat or k in faqat) and sitemap_tozala(k, yoz):
            print("sitemap tozalandi:", k)
    print(("yozildi: " if yoz else "sinov: "), hisob)
    print(omborlar)


if __name__ == "__main__":
    main()
