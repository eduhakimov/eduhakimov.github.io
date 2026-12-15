# -*- coding: utf-8 -*-
"""Amaliy (interaktiv) Word darslari: word/amaliy/<id>.html + modul kartochkalariga tugma.

Ishga tushirish (sayt ildizidan):  python _manba/word_amaliy.py
Tartib: word_qurish.py -> word_v2.py -> word_amaliy.py  (oxirgisi modul sahifalarini tugma bilan to'ldiradi).
Yangi mavzu: MAVZULAR ga lug'at qo'shing (ssenariy qoidalari: _manba/word-darslik/DAVOM-DIZAYN.md).
"""
import io, os, re, json, html

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WORD = os.path.join(ROOT, "word")
OUT = os.path.join(WORD, "amaliy")
SITE = "https://eduhakimov.github.io"
V = "4"


def T(n, t, sel, st=None):
    d = {"n": n, "t": t, "sel": sel}
    if st:
        d["st"] = st
    return d


MAVZULAR = [
    # ------------------------------------------------------------ lenta
    dict(
        id="a1-2.t1", mod="a1-2", t="t1", tag="A1 · Interfeys",
        title="Lentani yig'ish va qaytarish",
        goal="Lentani yig'ib, varaqqa joy ochish va uni yana qaytarishni o'rganasiz.",
        terms=[
            T("Lenta (Ribbon)", "Oyna tepasidagi asboblar paneli. Word'ning barcha buyruqlari shu yerda.", ".ww-ribbon"),
            T("Yorliq (Tab)", "Lentaning bo'limi: Home, Insert, View. Bir vaqtda bittasi ochiq turadi.", ".ww-tabs"),
            T("Guruh (Group)", "Bir-biriga yaqin tugmalar to'plami. Nomi pastda yoziladi.", ".rgrp"),
            T("Tugma (Button)", "Bitta buyruq. Bosilsa, ish darrov bajariladi.", ".rbn"),
            T("Hujjat varag'i", "Matn yoziladigan joy. Lenta yig'ilsa, varaq ko'proq ko'rinadi.", ".ww-canvas"),
        ],
        show=[
            dict(say="Lenta joy egallaydi. O'ng tomondagi ˄ belgisi uni yig'adi.", ev="btn:rbtn"),
            dict(say="Faqat yorliq nomlari qoldi. Varaq kattaroq ko'rinadi.", ev="tab:View"),
            dict(say="Yorliq bosilsa, lenta vaqtincha ochiladi. Varaqni bossangiz, yana yig'iladi.", ev="sheet"),
            dict(say="Lentani doimiy qaytarish: ˅ tugmasi yoki Ctrl+F1.", ev="key:ctrl+f1", cap="Ctrl + F1"),
        ],
        bajar=[
            dict(say="Yorliqlar qatorining o'ng chetidagi <b>˄</b> tugmasini bosing.", ev="btn:rbtn"),
            dict(say="Endi <b>View</b> yorlig'ini bosing. Lenta vaqtincha ochiladi.", ev="tab:View"),
            dict(say="Lentani doimiy qaytaring: <b>Ctrl+F1</b> tugmalarini bosing (pastdagi tugma ham bo'ladi).", ev="key:ctrl+f1", need="Ctrl+F1"),
        ],
        sina=dict(goal="Lentani yig'ing: faqat yorliq nomlari ko'rinsin.", want=dict(ribbon="tabs", peek=False), from_=dict(),
                  ok=["btn:rbtn", "key:ctrl+f1"], help="Yorliqlar qatorining o'ng chetida ˄ belgisi bor.", need="btn:rbtn"),
        takror=dict(goal="Endi lentani qaytaring: hamma tugma doim ko'rinsin.", want=dict(ribbon="full"), from_=dict(ribbon="tabs"),
                    ok=["btn:rbtn", "key:ctrl+f1"], help="Yorliqlar qatorining o'ng chetidagi tugma yoki Ctrl+F1.", need="btn:rbtn"),
        keys=[["Ctrl + F1", "key:ctrl+f1"]],
        cmp=dict(a=dict(ribbon="full"), b=dict(ribbon="tabs"), la="Lenta ochiq", lb="Lenta yig'ilgan"),
        recap="Lenta yig'ilsa, varaq ko'proq joy oladi. Qaytarish: ˅ tugmasi yoki Ctrl+F1.",
    ),
    # ------------------------------------------------------------ chizg'ich
    dict(
        id="a1-6.t2", mod="a1-6", t="t2", tag="A1 · Ko'rinish",
        title="Chizg'ichni ko'rsatish",
        goal="Hujjat tepasida va chetida o'lchov chizg'ichini yoqishni o'rganasiz.",
        terms=[
            T("Chizg'ich (Ruler)", "Sahifaning eni va bo'yini santimetrda ko'rsatadi. Kulrang qism — sahifa maydoni.", ".ww-rh", dict(ruler=True)),
            T("Ko'rinish (View)", "Hujjat qanday ko'rinishini boshqaradigan yorliq.", "[data-ev='tab:View']"),
            T("Show guruhi", "Ruler, Gridlines kabi yordamchi belgilar shu guruhda.", ".rgrp[data-g='Show']", dict(tab="View")),
            T("Print Layout", "Sahifa chop etilgandek ko'rinadigan rejim. Vertikal chizg'ich faqat shu rejimda chiqadi.", "[data-ev='view:print']"),
        ],
        show=[
            dict(say="Chizg'ich View yorlig'ida turadi.", ev="tab:View"),
            dict(say="Show guruhidagi Ruler katakchasini belgilaymiz.", ev="btn:ruler"),
            dict(say="Katakchani yana bossak, chizg'ich yashirinadi.", ev="btn:ruler"),
        ],
        bajar=[
            dict(say="<b>View</b> yorlig'ini bosing.", ev="tab:View"),
            dict(say="<b>Show</b> guruhidagi <b>Ruler</b> katakchasini belgilang.", ev="btn:ruler"),
        ],
        sina=dict(goal="Chizg'ichni ko'rsating.", want=dict(ruler=True), from_=dict(),
                  ok=["tab:View", "btn:ruler"], help="View yorlig'i, Show guruhi, Ruler katakchasi.", need="tab:View"),
        takror=dict(goal="Endi chizg'ichni yashiring.", want=dict(ruler=False), from_=dict(ruler=True, tab="View"),
                    ok=["tab:View", "btn:ruler"], help="Ruler katakchasidagi belgini oling.", need="btn:ruler"),
        keys=[],
        cmp=dict(a=dict(ruler=False), b=dict(ruler=True, tab="View"), la="Chizg'ichsiz", lb="Chizg'ich bilan"),
        recap="Chizg'ich: View › Show › Ruler. Belgi turgan bo'lsa, chizg'ich yoqilgan.",
    ),
    # ------------------------------------------------------------ masshtab
    dict(
        id="a1-9.t2", mod="a1-9", t="t2", tag="A1 · Navigatsiya",
        title="Masshtab: yaqinlashtirish va uzoqlashtirish",
        goal="Varaqni yaqinlashtirish, uzoqlashtirish va 100% ga qaytarishni o'rganasiz.",
        terms=[
            T("Masshtab (Zoom)", "Varaq qanchalik katta ko'rinishi. Matn o'lchami va chop etish o'zgarmaydi.", ".ww-zoomc"),
            T("Holat satri", "Oynaning eng pastki qatori. Sahifa soni, so'zlar va masshtab shu yerda.", ".ww-status"),
            T("Slayder", "Surgich: o'ngga — yaqinlashadi, chapga — uzoqlashadi. Yonida − va + tugmalari bor.", "input[type=range]"),
            T("100%", "Asl o'lcham. View yorlig'idagi tugma bilan bir bosishda qaytariladi.", "[data-ev='btn:zoom100']", dict(tab="View")),
        ],
        show=[
            dict(say="Slayderni o'ngga surilsa, varaq yaqinlashadi.", ev="zoomto:160"),
            dict(say="Chapga surilsa, uzoqlashadi.", ev="zoomto:70"),
            dict(say="Asl holatga qaytarish uchun View yorlig'iga o'tamiz.", ev="tab:View"),
            dict(say="Zoom guruhidagi 100% tugmasi masshtabni asl o'lchamga qaytaradi.", ev="btn:zoom100"),
        ],
        bajar=[
            dict(say="Slayderni taxminan <b>150%</b> ga suring (yoki + tugmasini bosing).", ev="zoom", z=[135, 175], low="Hozir 150% atrofida emas. Slayderni yana suring."),
            dict(say="<b>View</b> yorlig'ini bosing.", ev="tab:View"),
            dict(say="<b>Zoom</b> guruhida <b>100%</b> tugmasini bosing.", ev="btn:zoom100"),
        ],
        sina=dict(goal="Matn mayda ko'rinyapti: varaqni 150% dan kattaroq qiling.", want=dict(zoom=[150, 500]), from_=dict(),
                  ok=["zoom"], help="Holat satrining o'ng chetida slayder bor.", need="zoom"),
        takror=dict(goal="Endi butun sahifa oynaga sig'sin: View › Zoom › One Page.", want=dict(zoom="fit1"), from_=dict(zoom=200),
                    ok=["tab:View", "btn:zoom1p"], help="View yorlig'ida Zoom guruhidagi One Page tugmasi.", need="tab:View"),
        keys=[],
        cmp=dict(a=dict(zoom=100), b=dict(zoom=170), la="100%", lb="170%"),
        recap="Masshtab faqat ko'rinishni o'zgartiradi. Asl holat: View › Zoom › 100%. Ctrl + sichqoncha g'ildiragi ham ishlaydi.",
    ),
    # ------------------------------------------------------------ saqlash
    dict(
        id="a1-3.t3", mod="a1-3", t="t3", tag="A1 · Fayllar",
        title="Hujjatni saqlash",
        goal="Hujjatni birinchi marta nom bilan saqlash va keyin tez saqlashni o'rganasiz.",
        terms=[
            T("Fayl nomi", "Oyna tepasida ko'rinadi. «Hujjat1» — vaqtincha nom; saqlashda o'zgartiriladi.", ".ww-title b"),
            T("File menyusi", "Hujjat bilan ishlash bo'limi: saqlash, ochish, chop etish. Boshqa yorliqlardan farqli, butun oynani egallaydi.", "[data-ev='tab:File']"),
            T("Tezkor kirish paneli", "Chap yuqoridagi kichik tugmalar. Disketa belgisi — Save.", ".ww-qa"),
            T(".docx", "Word hujjatining oddiy fayl turi. Nomdan keyin shu kengaytma avtomatik qo'shiladi.", ".ww-title b"),
        ],
        show=[
            dict(say="Birinchi marta saqlash: File menyusini ochamiz.", ev="tab:File"),
            dict(say="Save ni bosamiz. Hujjat hali nomsiz, shuning uchun nom so'raladi.", ev="bs:save"),
            dict(say="Fayl nomini yozamiz.", ev="type:Hisobot"),
            dict(say="Save tugmasi hujjatni shu nom bilan saqlaydi.", ev="dlg:save"),
        ],
        bajar=[
            dict(say="Chap yuqoridagi <b>File</b> ni bosing.", ev="tab:File"),
            dict(say="<b>Save</b> ni tanlang.", ev="bs:save"),
            dict(say="Fayl nomi qutisiga <b>Hisobot</b> deb yozing.", ev="dlg:name", renamed=True, need="Fayl nomi qutisi"),
            dict(say="<b>Save</b> tugmasini bosing.", ev="dlg:save"),
        ],
        sina=dict(goal="Hujjatni «Hisobot» nomi bilan saqlang.", want=dict(saved=True, nm="hisobot"), from_=dict(),
                  ok=["tab:File", "bs:save", "bs:saveas", "dlg:name", "dlg:save", "qat:save", "key:ctrl+s"],
                  help="File › Save, so'ng nom yozib Save ni bosing. Tezroq: Ctrl+S.", need="tab:File"),
        takror=dict(goal="Hujjatga o'zgartirish kiritildi (nom yonida ●). Uni Ctrl+S bilan qayta saqlang.",
                    want=dict(dirty=False), from_=dict(saved=True, name="Hisobot", dirty=True),
                    ok=["key:ctrl+s", "qat:save", "tab:File", "bs:save"], help="Ctrl+S tugmalari yoki chap yuqoridagi disketa tugmasi.", need="qat:save"),
        keys=[["Ctrl + S", "key:ctrl+s"]],
        cmp=dict(a=dict(name="Hujjat1", saved=False), b=dict(name="Hisobot", saved=True), la="Saqlashdan oldin", lb="Saqlangandan keyin"),
        recap="Birinchi saqlashda nom so'raladi. Keyin Ctrl+S nomni so'ramay saqlaydi. Tez-tez saqlang.",
    ),
]


def esc(s):
    return html.escape(s, quote=True)


def card_src(tid):
    """Modul sahifasidagi kartochkaning manba havolalari (bor bo'lsa)."""
    mod = tid.split(".")[0]
    p = os.path.join(WORD, mod + ".html")
    if not os.path.exists(p):
        return []
    s = io.open(p, encoding="utf-8").read()
    m = re.search(r'data-id="%s".*?<section class="f src">(.*?)</section>' % re.escape(tid), s, re.S)
    if not m:
        return []
    return re.findall(r'<a href="(https?://[^"]+)"', m.group(1))


def head_footer():
    s = io.open(os.path.join(WORD, "a1-1.html"), encoding="utf-8").read()
    hd = re.search(r"<header class=\"top\">.*?</header>", s, re.S).group(0).replace('href="../"', 'href="../../"')
    return hd


def conf(m):
    c = {k: m[k] for k in ("id", "goal", "terms", "show", "bajar", "keys", "cmp", "recap")}
    for k in ("sina", "takror"):
        d = dict(m[k]); d["from"] = d.pop("from_"); c[k] = d
    c["init"] = m.get("init", {})
    c["link"] = "../%s.html#%s" % (m["mod"], m["t"])
    return c


def page(m, hd):
    fn = m["id"].replace(".", "-") + ".html"
    src = card_src(m["id"])
    srch = "".join('<a href="%s" target="_blank" rel="noopener noreferrer">%s</a>' % (esc(u), esc(re.sub(r"^https?://", "", u)[:60])) for u in src)
    title = "%s: amaliy dars" % m["title"]
    desc = "%s Soxta Word oynasida o'zingiz bosib o'rganing: ko'rsat, bajar, sinab ko'r." % m["goal"]
    cfg = json.dumps(conf(m), ensure_ascii=False).replace("</", "<\\/")
    return """<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>%(title)s | Word darslik | Hakimov B.M.</title>
<meta name="description" content="%(desc)s">
<meta name="author" content="Hakimov Bahtiyorjon Muzaffar o'g'li">
<link rel="canonical" href="%(site)s/word/amaliy/%(fn)s">
<meta property="og:title" content="%(title)s"><meta property="og:description" content="%(desc)s"><meta property="og:url" content="%(site)s/word/amaliy/%(fn)s"><meta property="og:image" content="%(site)s/photo.jpg">
<script>try{var t=localStorage.getItem('eduhakimov.theme');document.documentElement.setAttribute('data-theme',(t==='light')?'light':'dark');var r=localStorage.getItem('eduhakimov.rang');if(r)document.documentElement.setAttribute('data-rang',r)}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Unbounded:wght@600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap"><link rel="stylesheet" href="../../dizayn.css"><link rel="stylesheet" href="../word.css?v=3"><link rel="stylesheet" href="sim.css?v=%(v)s">
</head><body>
%(hd)s
<main class="w">
<nav class='bk'><a href='./'>← Amaliy darslar</a><a href='../%(mod)s.html#%(t)s'>Matnli variant</a><a href='../'>Word darslik</a></nav><span class='tag'>%(tag)s · Amaliy dars</span><h1>%(h1)s</h1><p class='lead'>%(goal)s</p>
<section class="am" id="am"><noscript><p>Bu dars JavaScript bilan ishlaydi. Matnli variant: <a href="../%(mod)s.html#%(t)s">shu yerda</a>.</p></noscript></section>
<p class="srcl">Manba: %(srch)s</p>
</main>
<script type="application/json" id="cfg">%(cfg)s</script>
<script src="../../i18n.js"></script><script src="../../mavzu.js"></script><script src="sim.js?v=%(v)s"></script><script>WordSim.start(document.getElementById('am'),JSON.parse(document.getElementById('cfg').textContent))</script>
</body></html>""" % dict(title=esc(title), desc=esc(desc), site=SITE, fn=fn, v=V, hd=hd, mod=m["mod"], t=m["t"], tag=esc(m["tag"]),
                         h1=esc(m["title"]), goal=esc(m["goal"]), srch=srch or "Microsoft Support", cfg=cfg)


def index(hd):
    items = "".join(
        "<a class='ci' href='%s.html'><b>%s</b><span>%s</span><em>%s</em></a>" % (m["id"].replace(".", "-"), esc(m["title"]), esc(m["goal"]), esc(m["tag"]))
        for m in MAVZULAR)
    return """<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Amaliy darslar | Word darslik | Hakimov B.M.</title>
<meta name="description" content="Soxta Word oynasida o'zingiz bosib bajaradigan darslar: ko'rsat, bajar, sinab ko'r, takrorla.">
<link rel="canonical" href="%(site)s/word/amaliy/">
<script>try{var t=localStorage.getItem('eduhakimov.theme');document.documentElement.setAttribute('data-theme',(t==='light')?'light':'dark');var r=localStorage.getItem('eduhakimov.rang');if(r)document.documentElement.setAttribute('data-rang',r)}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Unbounded:wght@600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap"><link rel="stylesheet" href="../../dizayn.css"><link rel="stylesheet" href="../word.css?v=3"><link rel="stylesheet" href="sim.css?v=%(v)s">
</head><body>
%(hd)s
<main class="w">
<nav class='bk'><a href='../'>← Word darslik</a><a href='../../'>Bosh sahifa</a></nav><span class='tag'>Amaliy darslar</span><h1>Bosib o'rganing</h1>
<p class='lead'>Har darsda soxta Word oynasi: avval ko'rasiz, keyin o'zingiz bajarasiz, so'ng yordamsiz sinaysiz.</p>
<div class="cl">%(items)s</div>
</main>
<script src="../../i18n.js"></script><script src="../../mavzu.js"></script>
</body></html>""" % dict(site=SITE, v=V, hd=hd, items=items)


def patch_modules():
    """Modul kartochkalariga «Amalda bajar» tugmasi (qayta ishga tushirishga chidamli)."""
    n = 0
    for m in MAVZULAR:
        p = os.path.join(WORD, m["mod"] + ".html")
        s = io.open(p, encoding="utf-8").read()
        s = re.sub(r"<a class=['\"]amb['\"][^>]*>.*?</a>", "", s)
        btn = "<a class='amb' href='amaliy/%s.html'>Amalda bajaring: simulyator ›</a>" % m["id"].replace(".", "-")
        pat = re.compile(r'(data-id="%s".*?<div class="tbd">)' % re.escape(m["id"]), re.S)
        s2, k = pat.subn(lambda mm: mm.group(1) + btn, s, count=1)
        if k:
            io.open(p, "w", encoding="utf-8", newline="\n").write(s2); n += 1
    return n


def main():
    os.makedirs(OUT, exist_ok=True)
    hd = head_footer()
    for m in MAVZULAR:
        io.open(os.path.join(OUT, m["id"].replace(".", "-") + ".html"), "w", encoding="utf-8", newline="\n").write(page(m, hd))
    io.open(os.path.join(OUT, "index.html"), "w", encoding="utf-8", newline="\n").write(index(hd))
    print("amaliy: %d dars, modul tugmalari: %d" % (len(MAVZULAR), patch_modules()))


if __name__ == "__main__":
    main()
