# -*- coding: utf-8 -*-
"""Dasturlarning ilmiy maqola, qo'llanma va uslubiy ko'rsatmalari: saytda faqat o'qiladigan sahifalar.
ishlar/hujjat/<slug>-maqola.html, -qollanma.html, -uslubiy.html. ishlar_qurish.py (DQ.sahifalar) chaqiradi.

Manba: "Yangi dasturiy loyihalar/<papka>/docs/materiallar/*.md" (yopiq). Manba fayllar o'zgarmaydi: eski
yuklab olish yo'riqnomasi (GitHub Releases, ZIP) shu yerda hozirgisiga almashtiriladi. hujjatlar/IMA hech qachon o'qilmaydi.
"""
import html as H
import os
import re
from dasturlar import IKKI

LOYIHA = "D:/4. Loyihalar/2. Dasturlar/Yangi dasturiy loyihalar/"
PAPKA = {
    "adabiyotlar-royxati": "Adabiyotlar royxati generatori", "shablon-toldirgich": "Ariza va shablon to'ldirgich",
    "avto-saralovchi": "Avto-saralovchi", "avtomatik-subtitr": "Avtomatik subtitr", "bmi-formatlovchi": "BMI formatlovchi",
    "birlik-konvertori": "Birlik konvertori", "bootable-usb": "Bootable USB yordamchisi", "chizma-shtamp": "Chizma shtamp",
    "dars-jadvali": "Dars jadvali", "diagnostika-hisoboti": "Diagnostika hisoboti", "discord-bot-panel": "Discord bot paneli",
    "disk-tahlilchisi": "Disk tahlilchisi", "drayver-zaxira": "Drayver zaxiralovchi", "video-konvertor": "FFmpeg qobig'i",
    "fokus-rejimi": "Fokus rejimi", "hujjat-cheklisti": "Hujjat cheklisti", "ish-vaqti": "Ish vaqti hisobchisi",
    "kunlik-zaxira": "Kunlik zaxira", "lotin-kirill": "Lotin kirill konvertori", "buyurtmalar-daftari": "Mijoz buyurtmalari daftari",
    "ochirish-menejeri": "Ochirish uchun menejeri", "ommaviy-nom": "Ommaviy nom o'zgartiruvchi", "ovozli-yordamchi": "Ovozli yordamchi",
    "pdf-asboblari": "PDF asboblari", "prezentatsiya-shablonchisi": "Prezentatsiya shablonchisi", "printer-ulash": "Printer ulash",
    "proyekt-papkasi": "Proyekt papkasi yaratuvchi", "qurilish-kalkulyatori": "Qurilish kalkulyatori", "rington-yasovchi": "Rington yasovchi",
    "servis-jurnali": "Servis jurnali", "shrift-korgazmasi": "Shrift ko'rgazmasi", "skan-arxivi": "Skan hujjatlar arxivi",
    "soz-kartochkalari": "Soz kartochkalari", "takroriy-fayllar": "Takroriy fayl topuvchi", "tarmoq-skaneri": "Tarmoq skaneri",
    "xarajatlar-hisobchisi": "Xarajatlar hisobchisi", "xona-maydoni": "Xona maydoni", "yangi-kompyuter": "Yangi kompyuter o'rnatuvchisi",
}
TUR = [  # fayl, url qo'shimchasi, UI kaliti (dasturlar_qurish.UI)
    ("ILMIY-MAQOLA.md", "maqola", "dst.doc.m"),
    ("FOYDALANISH-QOLLANMASI.md", "qollanma", "dst.doc.q"),
    ("USLUBIY-KORSATMA.md", "uslubiy", "dst.doc.u"),
]
ORNATGICH = {"avtomatik-subtitr", "ovozli-yordamchi", "video-konvertor", "rington-yasovchi", "skan-arxivi"}
MODELLI = {"avtomatik-subtitr", "ovozli-yordamchi"}

CSS = """
.hj{max-width:1140px;margin:0 auto;padding:36px 20px 64px}
.hh{position:relative;overflow:hidden;border:1px solid var(--line);border-radius:24px;padding:30px clamp(20px,4vw,44px) 28px;margin:14px 0 30px;background:radial-gradient(90% 150% at 0 0,color-mix(in srgb,var(--acc) 26%,transparent),transparent 62%),radial-gradient(70% 140% at 100% 100%,color-mix(in srgb,#7a4fb5 26%,transparent),transparent 66%),var(--card)}
.hh .k{margin:0 0 12px;font:700 12.5px/1.3 var(--fb);color:var(--acct)}
.hh h1{margin:0;font:800 clamp(22px,2.9vw,34px)/1.22 var(--fd);letter-spacing:-.025em;text-wrap:balance;overflow-wrap:anywhere}
.hh .m{margin:14px 0 0;color:var(--mut);font-size:14px;line-height:1.6}
.ht{display:flex;flex-wrap:wrap;gap:8px;margin:22px 0 0}
.ht a{padding:11px 17px;border:1px solid var(--line2);border-radius:999px;color:var(--fg);text-decoration:none;font:600 14px/1.2 var(--fb);background:color-mix(in srgb,var(--card) 80%,transparent)}
.ht a:hover{border-color:var(--acc)}.ht a[aria-current]{background:var(--acc);border-color:var(--acc);color:var(--bg)}
.hg{display:grid;grid-template-columns:264px minmax(0,1fr);gap:48px;align-items:start}
.hm{position:sticky;top:84px;max-height:calc(100vh - 110px);overflow:auto;font-size:13.5px;line-height:1.45;scrollbar-width:thin}
.hm summary{cursor:pointer;font:700 14px/1.3 var(--fd);padding:8px 0;list-style:none}.hm summary::-webkit-details-marker{display:none}
.hm ol{list-style:none;margin:6px 0 0;padding:0}.hm li{margin:0}
.hm li a{display:block;padding:7px 12px;border-radius:10px;color:var(--mut);text-decoration:none}
.hm li a:hover{color:var(--fg);background:var(--card)}.hm li a.on{color:var(--fg);background:color-mix(in srgb,var(--acc) 16%,transparent)}
.hx{max-width:760px;font-size:16.5px;line-height:1.78;overflow-wrap:break-word}
.hx p{margin:0 0 18px;text-wrap:pretty}.hx h2{margin:52px 0 16px;scroll-margin-top:84px;font:700 clamp(20px,2.2vw,26px)/1.25 var(--fd);letter-spacing:-.02em;text-wrap:balance}
.hx h2:first-child{margin-top:0}.hx ul,.hx ol{margin:0 0 20px;padding-left:24px}.hx li{margin:0 0 9px}.hx li::marker{color:var(--acct);font-weight:700}
.hx a{color:var(--acct);overflow-wrap:anywhere}
.hx .f{margin:4px 0 22px;padding:16px 18px;border-radius:14px;background:var(--card);border:1px solid var(--line);text-align:center;white-space:pre-wrap;font:italic 500 16px/1.75 Cambria,"Cambria Math","STIX Two Text",Georgia,serif;overflow-x:auto}
.hx pre{margin:4px 0 22px;padding:18px 20px;border-radius:14px;background:var(--card);border:1px solid var(--line);font:500 13.5px/1.7 Consolas,"Cascadia Mono",monospace;overflow-x:auto;tab-size:4}
.hx figure{margin:26px 0}.hx figure img{display:block;width:100%;height:auto;border-radius:14px;border:1px solid var(--line)}
.hx figcaption{margin-top:10px;color:var(--mut);font-size:14px;line-height:1.55}.hx .r{color:var(--mut);font-size:14.5px}
.hi{height:3px;position:fixed;left:0;top:0;z-index:60;width:100%;transform:scaleX(0);transform-origin:0 0;background:linear-gradient(90deg,var(--acc),#b07cf0)}
@media(max-width:900px){.hj{padding-top:22px}.hg{grid-template-columns:minmax(0,1fr);gap:22px}.hm{position:static;max-height:none;border:1px solid var(--line);border-radius:16px;padding:8px 16px;background:var(--card)}.hx{font-size:16px;max-width:none}.hx .f{font-size:14.5px;padding:14px 12px}.ht a{padding:13px 16px}.hm li a{padding:11px 8px}}
"""
JS = ("<script>(function(){var b=document.querySelector('.hi'),d=document.querySelector('.hm'),a=[].slice.call(document.querySelectorAll('.hm li a')),"
      "h=a.map(function(x){return document.getElementById(x.getAttribute('href').slice(1))}),q=0;"
      "if(innerWidth<901)d.removeAttribute('open');"
      "function y(){q=0;var r=document.documentElement,m=r.scrollHeight-innerHeight,k=0;b.style.transform='scaleX('+(m>0?Math.min(1,scrollY/m):0)+')';"
      "h.forEach(function(e,i){if(e.getBoundingClientRect().top<140)k=i});a.forEach(function(e,i){e.classList.toggle('on',i===k)})}"
      "addEventListener('scroll',function(){if(!q)q=requestAnimationFrame(y)},{passive:true});y()})();</script>\n")

UI = {
    "hj.back": ("← Dastur sahifasi", "← Program page", "← Страница программы", "← 软件页面"),
    "hj.toc": ("Mundarija", "Contents", "Содержание", "目录"),
    "hj.note": ("Muallif: Bahtiyorjon Hakimov. Hujjat faqat shu sahifada o‘qiladi, ko‘chirib tarqatish taqiqlanadi.",
                "Author: Bahtiyorjon Hakimov. The document is in Uzbek and is for reading on this page only; copying and redistribution are not allowed.",
                "Автор: Бахтиёржон Хакимов. Документ на узбекском языке, предназначен только для чтения на этой странице; копирование и распространение запрещены.",
                "作者：Bahtiyorjon Hakimov。本文档为乌兹别克语，仅供在本页阅读，禁止复制和传播。"),
}


def yangila(s, slug, exe):
    """Eski tarqatish usuli (GitHub, Releases, ZIP, PyInstaller, ochiq kod) haqidagi gaplarni hozirgi holatga keltiradi."""
    sahifa = "https://eduhakimov.github.io/ishlar/d-%s.html" % slug
    yuk = ("Dastur sahifasini oching (%s) va “Yuklab olish” tugmasini bosing: " % sahifa)
    if slug in IKKI:      # o'rnatgichi ham, o'rnatmasdan ishlatiladigan fayli ham bor
        yuk = yuk.replace("Yuklab olish", "O‘rnatmasdan ishlatish")
    out, orn, bosh = [], False, False
    for q in s.split("\n"):
        if q.startswith("## "):
            orn = bool(re.search(r"rnatish|ishga tushir", q)) and not bosh
            bosh = bosh or orn
            birinchi = True
            if slug in IKKI and "O‘rnatish va ishga tushirish" in q and "1-usul" not in s:
                out += [q, "", "**1-usul. O‘rnatgich bilan**", "",
                        "1. Dastur sahifasini oching (%s) va “O‘rnatish” tugmasini bosing: %s fayli yuklanadi." % (sahifa, IKKI[slug]),
                        "2. Faylni oching, tilni tanlang va “Davom etish” ni bosing. Administrator huquqi kerak emas.",
                        "3. Papka va ish stolidagi yorliqni xohishingizga ko‘ra o‘zgartiring, so‘ng “O‘rnatish” ni bosing.",
                        "4. Keyin dasturni “Pusk” menyusidan ochasiz. Yangi versiya chiqsa, uning o‘rnatgichini ustidan ishga tushirish kifoya: sozlama va ma’lumotlaringiz saqlanadi.",
                        "", "**2-usul. O‘rnatmasdan ishlatish**", ""]
                continue
        if orn and re.match(r"\d+\. ", q):
            m = re.match(r"\d+\. (.*)", q).group(1)
            if birinchi and "1-usul" not in s and re.search(r"GitHub|github|Releases|muallifdan oling", m):
                birinchi = False
                if slug in ORNATGICH:
                    out += ["1. " + yuk + "%s-ornatgich.exe fayli yuklanadi." % exe,
                            "2. O‘rnatgichni ikki marta bosing, tilni tanlang va litsenziya shartlari bilan tanishing. Administrator huquqi kerak emas."
                            + (" O‘rnatish paytida nutqni aniqlash modeli internetdan yuklanadi, shuning uchun faqat shu bosqichda internet kerak bo‘ladi." if slug in MODELLI else ""),
                            "3. O‘rnatish tugagach, dasturni “Pusk” menyusidan oching."]
                else:
                    out.append("1. " + yuk + "%s.exe fayli yuklanadi." % exe)
                continue
            if re.search(r"Releases|versiyadagi \w+\.exe|versiyadan \w+\.exe", m):
                continue
            if slug in ORNATGICH and re.search(r"[Aa]rxivni qulay|Arxiv(dan| ichidagi) .*\.exe|^Faylni qulay papkaga", m):
                continue
        if q.startswith("Dasturni arxiv ichidan ochilmagan"):
            continue
        out.append(q)
    s = "\n".join(out)
    orn_matn = "Dastur sahifasidan o‘rnatgichni qayta yuklab, dasturni qayta o‘rnating."
    for a, b in [
        (r"ZIP arxivni qayta to‘liq oching( va dasturni arxivdan chiqarilgan papkadan ishga tushiring)?\.", orn_matn),
        (r"Arxivni qayta to‘liq oching\.", orn_matn),
        (r"Dasturni yangilash uchun Releases bo‘limidan", "Dasturni yangilash uchun dastur sahifasidan"),
        (r"rasmiy manbadan, ya’ni muallifning GitHub sahifasidagi Releases bo‘limidan", "rasmiy manbadan, ya’ni muallifning saytidagi dastur sahifasidan"),
        (r"(muallifning |uning |dasturning )?rasmiy GitHub sahifasi(dagi “?Releases”? bo‘limi)?dan", r"\1rasmiy sahifasidan"),
        (r"shu faylni GitHub sahifasi orqali muallifga yuboring", "shu faylni saytdagi aloqa havolalari orqali muallifga yuboring"),
        (r"GitHub sahifasidan yangi versiyani", "dastur sahifasidan yangi versiyani"),
        (r"Dastur faylini faqat muallifdan oling", "Dastur faylini faqat muallifning rasmiy sahifasidan oling"),
        (r"PyInstaller", "Nuitka"),
        (r"Internet: talab qilinmaydi\. Nutqni aniqlash modellari \(small va base\) va FFmpeg dastur bilan birga keladi",
         "Internet: faqat o‘rnatish paytida kerak, chunki nutqni aniqlash modellari (small va base) shu vaqtda yuklanadi. Keyin dastur internetsiz ishlaydi, FFmpeg dastur bilan birga keladi"),
        (r"Internet: nutqni aniqlash uchun talab qilinmaydi, model dastur bilan birga keladi\. Faqat Google qidiruvi",
         "Internet: o‘rnatish paytida kerak, chunki nutqni aniqlash modeli shu vaqtda yuklanadi. Keyin nutq internetsiz aniqlanadi, faqat Google qidiruvi"),
        (r"nutqni aniqlash modeli va barcha kutubxonalar dastur bilan birga keladi",
         "barcha kutubxonalar dastur bilan birga keladi, nutqni aniqlash modelini o‘rnatgich internetdan yuklaydi"),
        (r"dasturning ochiq manba kodi", "dasturning tuzilishi"),
        (r"- Dasturning GitHub sahifasidagi manba kodi bilan tanishing: mantiq moduli va testlarni o‘rganib, avtomatik testlar",
         "- Ilmiy maqoladagi algoritmlar va sinovlar tavsifi bilan tanishing: avtomatik testlar"),
        (r"Uning manba kodi bilan ishlash talabaga real loyiha ichida nazariy tushunchalarni ko‘rish imkonini beradi",
         "Uning ilmiy maqolada bayon qilingan modeli va algoritmlari talabaga nazariy tushunchalarni real loyihada ko‘rish imkonini beradi"),
    ]:
        s = re.sub(a, b, s)
    if slug in MODELLI:
        s = s.replace("Internet talab qilinmaydi", "Internet faqat dasturni o‘rnatishda kerak (nutq modeli yuklanadi), mashg‘ulot paytida talab qilinmaydi")
    return s


def _ich(t):
    """Qator ichi: **qalin**, *kursiv*, `kod`, http havolalar."""
    t = H.escape(H.unescape(t), quote=False)
    t = re.sub(r"\*{3,}", lambda m: "&#42;" * len(m.group(0)), t)  # niqob belgilari (******)
    t = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", t)
    t = re.sub(r"(?<![\w*])\*(?!\s)([^*]+?)(?<!\s)\*(?![\w*])", r"<i>\1</i>", t)
    t = re.sub(r"`([^`]+)`", r"<code>\1</code>", t)

    def hav(m):
        u = m.group(0)
        q = re.search(r"[.,;:]+$", u)
        q = q.group(0) if q else ""
        u = u[:len(u) - len(q)] if q else u
        return '<a href="%s" target="_blank" rel="noopener">%s</a>%s' % (u, u, q)
    return re.sub(r"https?://[^\s<>()“”]+(?:\([^\s<>()]*\)[^\s<>()“”]*)?", hav, t)


def html_qil(s, slug, nom, olcham):
    """(sarlavha, tana_html, [(id, bo'lim)])"""
    q, out, mund, i = s.split("\n"), [], [], 0
    sarl = nom
    adab = False
    while i < len(q):
        x = q[i].rstrip()
        if not x.strip():
            i += 1
        elif x.startswith("```"):
            j = i + 1
            while not q[j].startswith("```"):
                j += 1
            out.append("<pre>%s</pre>" % H.escape("\n".join(q[i + 1:j]), quote=False))
            i = j + 1
        elif x.startswith("# "):
            sarl = x[2:].strip()
            i += 1
        elif re.match(r"##+ ", x):
            t = x.lstrip("#").strip()
            adab = "adabiyot" in t.lower() and "tahlil" not in t.lower()
            mund.append(("b%d" % (len(mund) + 1), t))
            out.append('<h2 id="%s">%s</h2>' % (mund[-1][0], _ich(t)))
            i += 1
        elif x.startswith("<p align"):
            m = re.match(r'<p align="center">(.*)</p>\s*$', x)
            t = re.sub(r"^<i>|</i>$", "", m.group(1))
            out.append('<p class="f">%s</p>' % H.escape(H.unescape(t), quote=False))
            i += 1
        elif x.startswith("!["):
            alt, yol = re.match(r"!\[(.*?)\]\((.*?)\)", x).groups()
            r = os.path.splitext(os.path.basename(yol))[0].replace("_", "-") + ".webp"
            j = i + 1
            while j < len(q) and not q[j].strip():
                j += 1
            izoh = ""
            if j < len(q) and re.match(r"\*\d+-rasm.*\*\s*$", q[j]):
                izoh, i = q[j].strip()[1:-1], j
            en, bo = olcham(slug, r)
            out.append('<figure><img src="../dasturlar/%s/%s" width="%d" height="%d" loading="lazy" alt="%s"><figcaption>%s</figcaption></figure>'
                       % (slug, r, en, bo, H.escape(izoh or alt, quote=True), _ich(izoh or alt)))
            i += 1
        elif re.match(r"(- |\d+\. )", x):
            tur = "ul" if x.startswith("- ") else "ol"
            p = r"- (.*)" if tur == "ul" else r"\d+\. (.*)"
            li = []
            while i < len(q) and re.match(p, q[i]):
                li.append("<li>%s</li>" % _ich(re.match(p, q[i]).group(1)))
                i += 1
            out.append("<%s%s>%s</%s>" % (tur, ' class="r"' if adab else "", "".join(li), tur))
        else:
            out.append("<p>%s</p>" % _ich(x.strip()))
            i += 1
    return sarl, "\n".join(out), mund


def sahifalar(OUT, g, dasturlar, ui_doc):
    """Hujjati bor dasturlar uchun sahifalar. Qaytaradi: URL lar."""
    from PIL import Image
    e, LANGS = g["e"], tuple(g["TL"])
    ild = os.path.join(OUT, "hujjat")
    os.makedirs(ild, exist_ok=True)
    keshr = {}

    def olcham(slug, r):
        p = os.path.join(OUT, "dasturlar", slug, r)
        if p not in keshr:
            with Image.open(p) as im:
                keshr[p] = im.size
        return keshr[p]

    def el(L, tag, key, v, attrs=""):
        return L.el(tag, key, v[0], {l: v[k + 1] for k, l in enumerate(LANGS)}, attrs=attrs)

    urls = []
    for d in dasturlar:
        slug = d["slug"]
        if not d.get("hujjat"):
            continue
        manba = LOYIHA + PAPKA[slug] + "/docs/materiallar/"
        exe = os.path.basename(d["fayl"])[:-4].replace("-ornatgich", "")
        for fayl, qosh, kal in TUR:
            with open(manba + fayl, encoding="utf-8") as f:
                s = yangila(f.read().replace("\r\n", "\n"), slug, exe)
            nom = d["nom"]["uz"]
            sarl, tana, mund = html_qil(s, slug, nom, olcham)
            tnom = ui_doc[kal]
            if qosh != "maqola":  # "Dastur: Foydalanish qo'llanmasi" -> dastur nomi (tur yuqorida yozilgan)
                sarl = re.sub(r":\s*(Foydalanish qo‘llanmasi|Uslubiy ko‘rsatma)\s*$", "", sarl)
            L = g["Lugat"]()
            url = g["BASE"] + "hujjat/%s-%s.html" % (slug, qosh)
            tit = nom + ": " + tnom[0].lower()
            tr = {l: d["nom"][l] + ": " + tnom[k + 1].lower() for k, l in enumerate(LANGS)}
            desc = tnom[0] + ": " + d["qisqa"]["uz"]
            b = g["bosh"](L, "hj.title", tit, tr, "hj.desc", desc,
                          {l: tnom[k + 1] + ": " + d["qisqa"][l] for k, l in enumerate(LANGS)}, url, "")
            b = b.replace("</style></head>", CSS + "</style></head>").replace('<div class="w">\n', '<div class="hi"></div><div class="hj">\n')
            tan = ('<nav>' + el(L, "a", "hj.back", UI["hj.back"], ' href="../d-%s.html"' % e(slug)) + "</nav>\n"
                   '<div class="hh">' + L.el("p", "hj.tur", tnom[0] + " · " + nom, {l: tnom[k + 1] + " · " + d["nom"][l] for k, l in enumerate(LANGS)}, attrs=' class="k"')
                   + '<h1 lang="uz">%s</h1>' % _ich(sarl) + el(L, "p", "hj.note", UI["hj.note"], ' class="m"')
                   + '<div class="ht">' + "".join(
                       el(L, "a", k2, ui_doc[k2], ' href="%s-%s.html"%s' % (e(slug), q2, ' aria-current="page"' if q2 == qosh else ""))
                       for _, q2, k2 in TUR) + "</div></div>\n"
                   '<div class="hg"><details class="hm" open>' + el(L, "summary", "hj.toc", UI["hj.toc"])
                   + "<ol lang=\"uz\">" + "".join('<li><a href="#%s">%s</a></li>' % (a, _ich(t)) for a, t in mund) + "</ol></details>\n"
                   '<article class="hx" lang="uz">\n' + tana + "\n</article></div>\n")
            o = g["foot"](L).replace("</body>", JS + "</body>")
            for x in ('href="../', 'src="../'):
                b, o = b.replace(x, x + "../"), o.replace(x, x + "../")
            with open(os.path.join(ild, "%s-%s.html" % (slug, qosh)), "w", encoding="utf-8", newline="\n") as f:
                f.write(b + tan + o)
            urls.append(url)
    return urls
