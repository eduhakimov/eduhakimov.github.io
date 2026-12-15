# -*- coding: utf-8 -*-
"""Namuna hujjatlar: har hujjat uchun sahifa (word/hujjatlar/<id>.html),
to'g'ri namuna (<id>.docx) va ataylab buzilgan nusxa (<id>-xato.docx).
Ishga tushirish (sayt ildizidan): python _manba/word_hujjatlar.py
Tuzilma manbasi: "Davlat tilida ish yuritish" (2021) - faqat zaruriy qismlar ro'yxati;
namuna matnlari o'zimizniki, ism va tashkilotlar to'qima."""
import os, html, json
from docx import Document
from docx.shared import Cm, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH as AL
from docx.oxml.ns import qn

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "word", "hujjatlar")
HOSHIYA = dict(top=2, bottom=2, left=3, right=1.5)   # sm

# q: varaqdagi qism. (kalit, matn, joy, izoh) ; joy: ong | orta | matn | past
HUJJATLAR = [
    dict(
        id="ariza", nom="Ariza", guruh="Talaba hujjatlari",
        mazmun="Ariza — muassasa yoki mansabdor shaxsga iltimos, taklif yoki shikoyat bilan yoziladigan rasmiy hujjat.",
        qachon="Ta'til so'rash, o'qishni ko'chirish, yotoqxona olish, ishga kirish kabi har qanday rasmiy iltimosda.",
        qism=[
            ("Kimga", "Zarafshon davlat universiteti\nrektori A. B. Karimovga", "ong", "Ariza yo'llangan muassasa va mansabdor shaxs. Jo'nalish kelishigida: -ga."),
            ("Kimdan", "Iqtisodiyot fakulteti 2-kurs\n204-guruh talabasi\nNodira Rustamovadan", "ong", "Kim yozayotgani: fakultet, guruh, ism-familiya. Chiqish kelishigida: -dan."),
            ("Hujjat nomi", "ARIZA", "orta", "Alohida qatorda, o'rtada, bosh harflarda."),
            ("Asosiy matn", "Oilaviy sharoitim tufayli menga 2026-yil 21-dekabrdan 25-dekabrgacha besh kunga darslardan ruxsat berishingizni so'rayman.", "matn", "Nima so'ralayotgani, qachondan va nima sababdan. Bir-ikki aniq jumla."),
            ("Ilova", "Ilova: ota-onam arizasi, 1 varaq.", "matn", "Faqat hujjat qo'shilsa yoziladi. Bo'lmasa bu qism tushib qoladi."),
            ("Sana va imzo", "2026-yil 15-dekabr\t(imzo)\tN. Rustamova", "past", "Yozilgan sana, imzo joyi, ism bosh harfi va familiya."),
        ],
        qadam=[
            "Word'da yangi hujjat oching: <b>Ctrl+N</b>.",
            "<b>Layout</b> → <b>Margins</b> → <b>Custom Margins</b>: yuqori 2, pastki 2, chap 3, o'ng 1,5 sm.",
            "<b>Home</b> yorlig'ida shriftni <b>Times New Roman</b>, o'lchamni <b>14</b> qiling.",
            "Kimga va kimdan qatorlarini yozing, ularni belgilab Paragraph oynasida Left: <b>9 sm</b> bering.",
            "Yangi qatorga <b>ARIZA</b> yozib, <b>Ctrl+E</b> bilan o'rtaga oling (Left: 0).",
            "Asosiy matnni yozing, <b>Ctrl+J</b> bilan ikki chetga tekislang, First line: <b>1,25 sm</b>.",
            "Oxirida sana, imzo joyi va familiyani yozing.",
            "<b>Ctrl+S</b> bilan saqlang va faylni tekshirgichga tashlang.",
        ],
        xato=["Hoshiyalar noto'g'ri", "Shrift Calibri 11", "Kimga bloki Tab bilan surilgan", "ARIZA chapda", "Sana yo'q"],
    ),
]
KEYINGI = ["Tushuntirish xati", "Bildirgi", "Ma'lumotnoma", "Tavsifnoma", "Tarjimayi hol", "Rezyume", "Tilxat", "Ishonchnoma",
           "Referat tituli", "Kurs ishi va BMI", "Hisobot", "Buyruq", "Bayonnoma", "Dalolatnoma", "Xizmat xati", "Shartnoma", "Da'vo arizasi"]


def asos(buzuq=False):
    d = Document()
    s = d.sections[0]
    s.page_width, s.page_height = Cm(21), Cm(29.7)
    m = dict(top=2.5, bottom=2.5, left=2, right=2) if buzuq else HOSHIYA
    s.top_margin, s.bottom_margin, s.left_margin, s.right_margin = Cm(m["top"]), Cm(m["bottom"]), Cm(m["left"]), Cm(m["right"])
    n = d.styles["Normal"]
    n.font.name = "Calibri" if buzuq else "Times New Roman"
    n.font.size = Pt(11 if buzuq else 14)
    n.element.rPr.rFonts.set(qn("w:eastAsia"), n.font.name)
    n.paragraph_format.space_after = Pt(0)
    n.paragraph_format.line_spacing = 1.15
    return d


def docx_yoz(h, buzuq):
    d = asos(buzuq)
    for kalit, matn, joy, _ in h["qism"]:
        if buzuq and kalit == "Sana va imzo":
            matn = "\t(imzo)\tN. Rustamova"
        if joy == "ong":
            for q in matn.split("\n"):
                p = d.add_paragraph(("\t\t\t\t\t\t" + q) if buzuq else q)
                if not buzuq:
                    p.paragraph_format.left_indent = Cm(9)
            if kalit == "Kimdan":
                d.add_paragraph("")
        elif joy == "orta":
            p = d.add_paragraph(matn)
            if not buzuq:
                p.alignment = AL.CENTER
            d.add_paragraph("")
        elif joy == "matn":
            p = d.add_paragraph(matn)
            p.alignment = AL.JUSTIFY
            p.paragraph_format.first_line_indent = Cm(1.25)
        else:
            d.add_paragraph("")
            p = d.add_paragraph(matn)
            ts = p.paragraph_format.tab_stops
            ts.add_tab_stop(Cm(9)); ts.add_tab_stop(Cm(16.5), 2)  # 2 = o'ng tab
    d.save(os.path.join(OUT, h["id"] + ("-xato" if buzuq else "") + ".docx"))


E = lambda s: html.escape(s, quote=True)
BOSH = """<!doctype html>
<html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} | Word darslik | Hakimov B.M.</title><meta name="description" content="{desc}">
<link rel="icon" href="../panel/belgi-32.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../panel/panel.css?v=2"><link rel="stylesheet" href="hujjat.css?v=1"></head><body class="hj">
<header class="bosh"><img src="../panel/belgi-64.png" alt="" width="36" height="36">
<div><h1>{h1}</h1><p>{sub}</p></div><a class="sayt" href="{orqa}">{orqanom}</a></header>
"""


def sahifa(h):
    qs = h["qism"]
    varaq = []
    for i, (kalit, matn, joy, izoh) in enumerate(qs):
        varaq.append('<button type="button" class="q q-%s" data-i="%d" aria-label="%s"><i>%d</i><span>%s</span></button>'
                     % (joy, i, E(kalit), i + 1, E(matn).replace("\n", "<br>").replace("\t", '<em class="tb"></em>')))
    izohlar = json.dumps([[k, z] for k, _, _, z in qs], ensure_ascii=False)
    qadamlar = json.dumps(h["qadam"], ensure_ascii=False)
    s = BOSH.format(title=h["nom"] + ": namuna va tayyorlash qadamlari", desc=E(h["mazmun"]), h1=h["nom"], sub=h["guruh"], orqa="./", orqanom="Hujjatlar")
    s += '<main>\n<section class="kirish"><h2>%s</h2><p>%s</p></section>\n' % (E(h["mazmun"]), E("Qachon yoziladi: " + h["qachon"]))
    s += '<section class="vb"><h3>Varaqda nima qayerda turadi</h3><p class="izoh">Raqamni bosing: shu qism nima ekanini ko\'rasiz.</p>'
    s += '<div class="a4"><div class="olch t">2 sm</div><div class="olch l">3 sm</div><div class="olch r">1,5 sm</div><div class="olch b">2 sm</div><div class="ichi">%s</div></div>' % "".join(varaq)
    s += '<div class="tush" id="tush" aria-live="polite"></div></section>\n'
    s += '<section class="vb"><h3>Word\'da tayyorlash</h3><div class="qadam" id="qadam"></div></section>\n'
    s += ('<section class="kirish"><h3>Topshiriq</h3><p>Buzilgan arizani yuklab oling, Word\'da tuzating va tekshirgichga tashlang: nechta xato qolganini ko'rsatadi.</p>'
          '<div class="qt"><a class="tugma" href="%s-xato.docx" download>Buzilgan nusxa</a><a class="tugma ikkinchi" href="%s.docx" download>To\'g\'ri namuna</a></div>'
          '<a class="tugma katta" style="text-align:center;text-decoration:none" href="../panel/?tur=%s">Tekshirgichni ochish</a></section>\n'
          % (h["id"], h["id"], h["id"]))
    s += "</main>\n<script>var IZOH=%s,QADAM=%s;</script><script src=\"hujjat.js?v=1\"></script></body></html>\n" % (izohlar, qadamlar)
    open(os.path.join(OUT, h["id"] + ".html"), "w", encoding="utf-8").write(s)


def indeks():
    s = BOSH.format(title="Hujjat namunalari", desc="Ariza, bildirgi, ma'lumotnoma va boshqa hujjatlar: namuna, tayyorlash qadamlari va tekshiruv.",
                    h1="Hujjat namunalari", sub="Namuna, qadamlar, tekshiruv", orqa="../", orqanom="Darslik")
    s += '<main>\n<section class="kirish"><h2>Har hujjatni bir marta o\'zingiz yasang</h2><p>Namunani ko\'ring, Word\'da tayyorlang, tekshirgich xatoni ko\'rsatadi.</p></section>\n<div class="rst">'
    for h in HUJJATLAR:
        s += '<a class="hk" href="%s.html"><b>%s</b><span>%s</span></a>' % (h["id"], E(h["nom"]), E(h["guruh"]))
    for n in KEYINGI:
        s += '<div class="hk kut"><b>%s</b><span>tayyorlanmoqda</span></div>' % E(n)
    s += "</div>\n</main></body></html>\n"
    open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(s)


if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for h in HUJJATLAR:
        docx_yoz(h, False); docx_yoz(h, True); sahifa(h)
    indeks()
    print("hujjat:", len(HUJJATLAR), "navbatda:", len(KEYINGI))
