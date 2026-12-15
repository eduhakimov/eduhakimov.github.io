# -*- coding: utf-8 -*-
"""Namuna hujjatlar: har hujjat uchun sahifa (word/hujjatlar/<id>.html),
to'g'ri namuna (<id>.docx) va ataylab buzilgan nusxa (<id>-xato.docx); terish qoidalari sahifasi (qoidalar.html).
Ishga tushirish (sayt ildizidan): python _manba/word_hujjatlar.py
Tuzilma manbasi: "Davlat tilida ish yuritish" (2021) - faqat zaruriy qismlar ro'yxati;
namuna matnlari o'zimizniki, ism va tashkilotlar to'qima.

Matn belgilari:  \\n = satr uzilishi (Shift+Enter),  ~ = ajralmas probel (Ctrl+Shift+Space),  \\t = Tab.
Har qism = BITTA abzas (Enter faqat qism oxirida). Bo'sh abzas ishlatilmaydi: oraliq 'oldin/keyin' (pt) bilan.
Har qoidada 'nega' (nima uchun kerak) va 'asos' (qayerdan kelib chiqqan) bo'lishi SHART."""
import os, html, json
from docx import Document
from docx.shared import Cm, Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH as AL, WD_TAB_ALIGNMENT as TA
from docx.oxml.ns import qn

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "word", "hujjatlar")
HOSHIYA = dict(top=2, bottom=2, left=3, right=1.5)   # sm
XATBOSHI = 1.25                                        # sm
NB = " "
WORD = "Word'ning ishlash tamoyili: formatlash abzasga beriladi, abzas esa Enter bilan tugaydi."
KITOB = "\"Davlat tilida ish yuritish\" amaliy qo'llanmasi (2021)."
OAK_ASOS = ("OAK rayosatining \"Doktorlik dissertatsiyasi va dissertatsiya avtoreferatini rasmiylashtirish qoidalari\" "
            "(ro'yxat raqami 2665, 14.04.2015; 2017-yil tahriri), 18-band. Ariza kabi ish hujjatlari uchun alohida me'yor lex.uz da topilmadi: shu o'lcham amaliyot sifatida qo'llanadi.")
MUROJAAT = "\"Jismoniy va yuridik shaxslarning murojaatlari to'g'risida\"gi Qonun (O'RQ-445, 11.09.2017)"

# O'lcham talablari: (nom, qiymat, nega, asos)
OLCHAM = [
    ("Chap hoshiya", "3 sm", "Hujjat chap tomonidan tikiladi yoki papkaga teshib solinadi. Keng hoshiya bo'lmasa matn tikuv ostida qoladi.",
     OAK_ASOS),
    ("O'ng hoshiya", "1,5 sm", "O'ng tomonda tikuv yo'q, shuning uchun tor: satrga ko'proq matn sig'adi, lekin matn varaq chetiga yopishmaydi.",
     OAK_ASOS),
    ("Yuqori va pastki hoshiya", "2 sm", "Printer varaq chetiga bosa olmaydi; kolontitul va sahifa raqamiga joy kerak.",
     OAK_ASOS),
    ("Shrift", "Times New Roman, 14", "Rasmiy hujjatlarda eng ko'p ishlatiladigan, har kompyuterda bor shrift: boshqa joyda ochilganda hujjat buzilmaydi.",
     OAK_ASOS),
    ("Xatboshi", "1,25 sm", "Abzas boshlanishini ko'z darrov topadi; butun hujjatda bir xil bo'lishi kerak.",
     "Word'dagi standart qadam 1,25 sm. OAK qoidalarining 18-bandida dissertatsiya uchun 1,27 sm va bir xil bo'lishi talab qilingan."),
]

# Terish qoidalari: (id, klavish, nom, jumla, noto'g'ri, to'g'ri, nega, asos)
QOIDA = [
    ("enter", "Enter", "Enter faqat abzas tugaganda",
     "Qator o'zi keyingi satrga o'tadi. Enter bosilsa yangi abzas boshlanadi.",
     "Menga besh kunga¶\ndarslardan ruxsat¶\nberishingizni so'rayman.¶", "Menga besh kunga darslardan ruxsat berishingizni so'rayman.¶",
     "Har satrda Enter bo'lsa, shrift yoki hoshiya o'zgarganda satrlar sinib ketadi, ikki chetga tekislash va xatboshi ishlamaydi.", WORD),
    ("shift", "Shift+Enter", "Abzas ichida yangi satr",
     "Kimga, kimdan, manzil kabi bloklarda satrlar bitta abzas bo'lib qoladi.",
     "Zarafshon davlat universiteti¶\nrektori A.°B.°Karimovga¶", "Zarafshon davlat universiteti↵\nrektori A.°B.°Karimovga¶",
     "Blok bitta abzas bo'lsa, chekinish va oraliq bir marta beriladi, blok sahifalar orasida bo'linib ketmaydi.", WORD),
    ("oraliq", "Spacing Before / After", "Bo'sh Enter o'rniga abzas oralig'i",
     "Abzaslar orasidagi joy Paragraph oynasidagi Before (oldin) va After (keyin) bilan beriladi.",
     "…Rustamovadan¶\n¶\n¶\nARIZA¶", "…Rustamovadan¶\nARIZA¶   ← Before 18 pt, After 12 pt",
     "Bo'sh abzas ham joy egallaydi: sahifa boshiga tushib qolsa ortiqcha bo'sh satr chiqadi, oraliq esa aniq o'lchamda bo'lmaydi.", WORD),
    ("xatboshi", "First line", "Xatboshi Tab yoki probel bilan emas",
     "Birinchi satr chekinishi Paragraph oynasida: Special → First line → 1,25 sm.",
     "→Oilaviy sharoitim tufayli…\n·····Oilaviy sharoitim tufayli…", "Oilaviy sharoitim tufayli…   ← First line 1,25 sm",
     "Tab va probel har abzasda har xil chiqadi, shrift o'zgarsa siljiydi. First line butun hujjatda bir xil va bir joydan boshqariladi.", WORD),
    ("ajralmas", "Ctrl+Shift+Space", "Ajralmas probel",
     "Ism bosh harfi bilan familiya, son bilan birlik bir satrda qolishi kerak.",
     "rektori A.·B.·\nKarimovga", "rektori\nA.°B.°Karimovga",
     "Oddiy probelda Word satrni shu yerdan uzishi mumkin: bosh harflar bir satrda, familiya keyingisida qoladi.", "Matn terish (tipografika) qoidasi; Word'da maxsus belgi bor."),
    ("sahifa", "Ctrl+Enter", "Yangi sahifa",
     "Keyingi sahifaga o'tish uchun Enter'ni qayta-qayta bosmang: bitta sahifa uzilishi qo'ying.",
     "…xulosa.¶\n¶\n¶\n¶\nILOVA¶", "…xulosa.¶\n— sahifa uzilishi —\nILOVA¶",
     "Oldingi sahifaga bir satr qo'shilsa, Enter bilan surilgan sarlavha sahifa o'rtasiga tushib qoladi. Uzilish esa doim yangi sahifadan boshlaydi.", WORD),
    ("tekis", "Ctrl+E / Ctrl+J", "Tekislash probel bilan emas",
     "Sarlavha Ctrl+E bilan o'rtaga, asosiy matn Ctrl+J bilan ikki chetga tekislanadi.",
     "··············ARIZA¶", "ARIZA¶   ← Ctrl+E",
     "Probel bilan surilgan so'z aniq o'rtada turmaydi va hoshiya o'zgarsa siljib ketadi.", WORD),
    ("tab", "Tab + lineyka", "Bir satrda chap va o'ng",
     "Sana chapda, familiya o'ngda: orasiga bitta Tab, lineykada o'ng tab belgisi.",
     "2026-yil 15-dekabr···········N.·Rustamova¶", "2026-yil 15-dekabr→(imzo)→N.°Rustamova¶",
     "Probellar soni shriftga bog'liq: boshqa kompyuterda familiya keyingi satrga tushadi. Tab belgisi aniq o'lchamda turadi.", WORD),
    ("tinish", "Probel", "Tinish belgisi oldidan probel yo'q",
     "Nuqta, vergul, ikki nuqta so'zga yopishib turadi, keyin bitta probel qo'yiladi.",
     "Ilova·:·ariza·,·1·varaq·.", "Ilova:·ariza,·1·varaq.",
     "Belgi oldida probel bo'lsa, u satr boshiga yolg'iz tushib qolishi mumkin.", "O'zbek tili imlo va tinish belgilari qoidalari."),
]

# qism: (kalit, matn, joy, izoh, oldin_pt, keyin_pt, nega, asos) ; joy: ong | orta | matn | past
HUJJATLAR = [
    dict(
        id="ariza", nom="Ariza", guruh="Talaba hujjatlari",
        mazmun="Ariza — muassasa yoki mansabdor shaxsga iltimos, taklif yoki shikoyat bilan yoziladigan rasmiy hujjat.",
        qachon="Ta'til so'rash, o'qishni ko'chirish, yotoqxona olish, ishga kirish kabi har qanday rasmiy iltimosda.",
        asos=MUROJAAT + ": imzo, familiya va ko'rib chiqish muddatlari. Arizaning yetti zaruriy qismi: " + KITOB,
        qism=[
            ("Kimga", "Zarafshon davlat universiteti\nrektori A.~B.~Karimovga", "ong",
             "Ariza yo'llangan muassasa va mansabdor shaxs, -ga qo'shimchasi bilan. Bitta abzas: satrlar Shift+Enter bilan.", 0, 0,
             "Ariza aniq bir rahbarga yoziladi: usiz hujjat kimga tegishli ekani va kim hal qilishi noma'lum.", KITOB),
            ("Kimdan", "Iqtisodiyot fakulteti 2-kurs\n204-guruh talabasi\nNodira Rustamovadan", "ong",
             "Kim yozayotgani, -dan qo'shimchasi bilan. Bitta abzas, chap chekinish 9 sm, oldin 6 pt.", 6, 0,
             "Javob aynan sizga qaytishi kerak. Familiyasi va yashash joyi ko'rsatilmagan murojaat anonim hisoblanadi va ko'rib chiqilmaydi. Boshqa tashkilotga yozsangiz manzilingizni ham qo'shing.",
             MUROJAAT + ", 3-modda (anonim murojaat ta'rifi) va 29-modda."),
            ("Hujjat nomi", "ARIZA", "orta",
             "Alohida abzas, o'rtada (Ctrl+E), bosh harflarda. Bo'sh Enter yo'q: oldin 18 pt, keyin 12 pt.", 18, 12,
             "Hujjat turi bir qarashda ko'rinishi kerak: ish yurituvchi uni shu nom bo'yicha ro'yxatga oladi.", KITOB),
            ("Asosiy matn", "Oilaviy sharoitim tufayli menga 2026-yil 21-dekabrdan 25-dekabrgacha besh kunga darslardan ruxsat berishingizni so'rayman.", "matn",
             "Nima so'ralayotgani, qachondan va nima sababdan. Bitta abzas: Enter faqat oxirida. Xatboshi 1,25 sm, ikki chetga (Ctrl+J).", 0, 0,
             "Rahbar bir o'qishda qaror qila olishi uchun: aniq iltimos, muddat va sabab. Ortiqcha gap qarorni kechiktiradi.",
             "Vazirlar Mahkamasining 29.03.1999 yildagi 140-son qarori bilan tasdiqlangan ish yuritish yo'riqnomasi: hujjat mazmuni lo'nda, qisqa iboralar bilan bayon etiladi."),
            ("Ilova", "Ilova: ota-onam arizasi, 1~varaq.", "matn",
             "Faqat hujjat qo'shilsa yoziladi. Bo'lmasa bu qism tushib qoladi.", 6, 0,
             "Qo'shilgan hujjat yo'qolsa, nima topshirilgani shu satrdan isbotlanadi.", KITOB),
            ("Sana va imzo", "2026-yil 15-dekabr\t(imzo)\tN.~Rustamova", "past",
             "Bitta satr: sana, Tab, imzo joyi, Tab, familiya. Oldin 24 pt. Ism va familiya orasida ajralmas probel.", 24, 0,
             "Imzo bilan tasdiqlanmagan yozma murojaat anonim hisoblanadi va ko'rib chiqilmaydi. Ariza kelib tushgan kundan 15 kun ichida (qo'shimcha o'rganish kerak bo'lsa bir oygacha) ko'rib chiqiladi.",
             MUROJAAT + ", 3-, 28- va 29-moddalar."),
        ],
        qadam=[
            "Word'da yangi hujjat oching: <b>Ctrl+N</b>. <b>Home</b> → <b>¶</b> tugmasini yoqing: Enter, probel va Tab ko'rinib turadi.",
            "<b>Layout</b> → <b>Margins</b> → <b>Custom Margins</b>: yuqori 2, pastki 2, chap 3, o'ng 1,5 sm.",
            "Shrift <b>Times New Roman</b>, o'lcham <b>14</b>.",
            "Kimga blokini yozing. Satr oxirida <b>Shift+Enter</b>, blok oxirida <b>Enter</b>. Ism bosh harflari orasida <b>Ctrl+Shift+Space</b>.",
            "Kimdan blokini xuddi shunday yozing (satrlar <b>Shift+Enter</b> bilan).",
            "Ikki blokni belgilang → Paragraph oynasi → Left: <b>9 sm</b>. Kimdan blokiga Before: <b>6 pt</b>.",
            "<b>Enter</b> bosib <b>ARIZA</b> yozing. <b>Ctrl+E</b>, Left: 0, Before: <b>18 pt</b>, After: <b>12 pt</b>. Bo'sh Enter bosmang.",
            "<b>Enter</b> bosib asosiy matnni yozing: satr oxirida Enter bosilmaydi. <b>Ctrl+J</b>, Special: First line <b>1,25 sm</b>.",
            "<b>Enter</b> → sana, <b>Tab</b>, (imzo), <b>Tab</b>, familiya. Before: <b>24 pt</b>, First line: yo'q. Lineykada 9 sm ga chap, 16,5 sm ga o'ng tab qo'ying.",
            "<b>Ctrl+S</b> bilan saqlang va faylni tekshirgichga tashlang.",
        ],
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
    n.paragraph_format.space_before = Pt(0)
    n.paragraph_format.line_spacing = 1.15
    return d


def abzas(d, matn):
    """Bitta abzas; \\n -> satr uzilishi (Shift+Enter)."""
    p = d.add_paragraph()
    for i, q in enumerate(matn.split("\n")):
        if i:
            p.add_run().add_break()
        p.add_run(q)
    return p


def docx_yoz(h, buzuq):
    d = asos(buzuq)
    for kalit, matn, joy, _, oldin, keyin, _n, _a in h["qism"]:
        if buzuq:   # ataylab xato: har satr alohida abzas, Tab va bo'sh Enter bilan surish, oddiy probel, sana yo'q
            matn = matn.replace("~", " ")
            if joy == "ong":
                for q in matn.split("\n"):
                    d.add_paragraph("\t\t\t\t\t\t" + q)
                d.add_paragraph("")
            elif joy == "orta":
                d.add_paragraph("")
                d.add_paragraph("                         " + matn)
                d.add_paragraph("")
            elif joy == "matn":
                d.add_paragraph("\t" + matn.replace(", ", " , ", 1))
            else:
                d.add_paragraph(""); d.add_paragraph("")
                d.add_paragraph("                                                  (imzo)      N. Rustamova")
            continue
        p = abzas(d, matn.replace("~", NB))
        f = p.paragraph_format
        f.space_before, f.space_after = Pt(oldin), Pt(keyin)
        if joy == "ong":
            f.left_indent = Cm(9)
        elif joy == "orta":
            p.alignment = AL.CENTER
        elif joy == "matn":
            p.alignment = AL.JUSTIFY
            f.first_line_indent = Cm(XATBOSHI)
        else:
            f.tab_stops.add_tab_stop(Cm(9)); f.tab_stops.add_tab_stop(Cm(16.5), TA.RIGHT)
    d.save(os.path.join(OUT, h["id"] + ("-xato" if buzuq else "") + ".docx"))


E = lambda s: html.escape(s, quote=True)
BOSH = """<!doctype html>
<html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} | Word darslik | Hakimov B.M.</title><meta name="description" content="{desc}">
<link rel="icon" href="../panel/belgi-32.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../panel/panel.css?v=3"><link rel="stylesheet" href="hujjat.css?v=2"></head><body class="hj">
<header class="bosh"><img src="../panel/belgi-64.png" alt="" width="36" height="36">
<div><h1>{h1}</h1><p>{sub}</p></div><a class="sayt" href="{orqa}">{orqanom}</a></header>
"""
NEGA = '<dl class="nega"><dt>Nima uchun</dt><dd>%s</dd><dt>Asosi</dt><dd>%s</dd></dl>'


def varaq_matn(matn):
    """Varaqdagi matn: yashirin formatlash belgilari bilan (¶ tugmasi yoqilganda ko'rinadi)."""
    s = E(matn)
    s = s.replace("~", '<em class="m nb">°</em><span class="nbs">&nbsp;</span>')
    s = s.replace("\t", '<em class="tb"><em class="m">→</em></em>')
    s = s.replace("\n", '<em class="m">↵</em><br>')
    return s + '<em class="m pm">¶</em>'


def sahifa(h):
    qs = h["qism"]
    varaq = []
    for i, (kalit, matn, joy, izoh, oldin, keyin, nega, qasos) in enumerate(qs):
        orl = " · ".join(x for x in (("oldin %d pt" % oldin) if oldin else "", ("keyin %d pt" % keyin) if keyin else "") if x)
        varaq.append('<button type="button" class="q q-%s" data-i="%d" aria-label="%s" style="margin-top:%.2fem;margin-bottom:%.2fem">%s<i>%d</i><span>%s</span></button>'
                     % (joy, i, E(kalit), oldin / 14.0, keyin / 14.0, ('<small class="m sp">%s</small>' % orl) if orl else "", i + 1, varaq_matn(matn)))
    izohlar = json.dumps([[q[0], q[3], q[6], q[7]] for q in qs], ensure_ascii=False)
    qadamlar = json.dumps(h["qadam"], ensure_ascii=False)
    s = BOSH.format(title=h["nom"] + ": namuna va tayyorlash qadamlari", desc=E(h["mazmun"]), h1=h["nom"], sub=h["guruh"], orqa="./", orqanom="Hujjatlar")
    s += '<main>\n<section class="kirish"><h2>%s</h2><p>%s</p><p class="izoh">Asosi: %s</p></section>\n' % (E(h["mazmun"]), E("Qachon yoziladi: " + h["qachon"]), E(h["asos"]))
    s += ('<section class="vb"><h3>Varaqda nima qayerda turadi</h3><p class="izoh">Raqamni bosing: shu qism nima ekani va nima uchun kerakligini ko\'rasiz.</p>'
          '<label class="almash"><input type="checkbox" id="belgi"><span>¶ Enter, Shift+Enter, Tab va oraliqlarni ko\'rsat</span></label>')
    s += '<div class="a4" id="a4"><div class="olch t">2 sm</div><div class="olch l">3 sm</div><div class="olch r">1,5 sm</div><div class="olch b">2 sm</div><div class="ichi">%s</div></div>' % "".join(varaq)
    s += ('<p class="belgilar"><b>¶</b> Enter <b>↵</b> Shift+Enter <b>→</b> Tab <b>°</b> ajralmas probel. <a class="havola" href="qoidalar.html">Terish qoidalari va asoslari</a></p>'
          '<div class="tush" id="tush" aria-live="polite"></div></section>\n')
    s += '<section class="vb"><h3>Word\'da tayyorlash</h3><div class="qadam" id="qadam"></div></section>\n'
    s += ('<section class="kirish"><h3>Topshiriq</h3><p>Buzilgan nusxani yuklab oling, Word\'da tuzating va tekshirgichga tashlang: nechta xato qolgani chiqadi.</p>'
          '<div class="qt"><a class="tugma" href="%s-xato.docx" download>Buzilgan nusxa</a><a class="tugma ikkinchi" href="%s.docx" download>To\'g\'ri namuna</a></div>'
          '<a class="tugma katta" href="../panel/?tur=%s">Tekshirgichni ochish</a></section>\n' % (h["id"], h["id"], h["id"]))
    s += "</main>\n<script>var IZOH=%s,QADAM=%s;</script><script src=\"hujjat.js?v=3\"></script></body></html>\n" % (izohlar, qadamlar)
    open(os.path.join(OUT, h["id"] + ".html"), "w", encoding="utf-8").write(s)


def qoidalar():
    s = BOSH.format(title="Terish qoidalari: Enter, Shift+Enter, abzas oralig'i", desc="Word'da hujjat terishning aniq qoidalari va ularning asoslari: qachon Enter, qachon Shift+Enter, abzas oralig'i, xatboshi, hoshiyalar.",
                    h1="Terish qoidalari", sub="Har hujjatda bir xil", orqa="./", orqanom="Hujjatlar")
    s += ('<main>\n<section class="kirish"><h2>Hujjat bir marta to\'g\'ri teriladi</h2>'
          '<p>Har qoidada: nima qilinadi, nima uchun va qayerdan kelib chiqqan. Belgilar: ¶ Enter, ↵ Shift+Enter, · probel, ° ajralmas probel, → Tab (Word\'da Home → ¶ tugmasi ko\'rsatadi).</p></section>\n')
    s += '<h3 class="bolim">O\'lchamlar</h3>\n'
    for nom, qiymat, nega, asos in OLCHAM:
        s += '<section class="qd"><div class="qdb"><kbd>%s</kbd><h3>%s</h3></div>%s</section>\n' % (E(qiymat), E(nom), NEGA % (E(nega), E(asos)))
    s += '<h3 class="bolim">Klavishlar va abzas</h3>\n'
    for qid, klavish, nom, jumla, yomon, yaxshi, nega, asos in QOIDA:
        s += ('<section class="qd" id="%s"><div class="qdb"><kbd>%s</kbd><h3>%s</h3></div><p>%s</p>'
              '<div class="farq2"><div><span>Noto\'g\'ri</span><pre class="yo">%s</pre></div><div><span>To\'g\'ri</span><pre class="ya">%s</pre></div></div>%s</section>\n'
              % (qid, E(klavish), E(nom), E(jumla), E(yomon), E(yaxshi), NEGA % (E(nega), E(asos))))
    s += "</main></body></html>\n"
    open(os.path.join(OUT, "qoidalar.html"), "w", encoding="utf-8").write(s)
    # tekshirgich uchun: qoida id -> [nega, asos]
    n = {q[0]: [q[6], q[7]] for q in QOIDA}
    n.update({"hoshiya": [OLCHAM[0][2] + " " + OLCHAM[1][2], OLCHAM[0][3]], "shrift": [OLCHAM[3][2], OLCHAM[3][3]], "olcham": [OLCHAM[3][2], OLCHAM[3][3]],
              "xatboshi": [OLCHAM[4][2], OLCHAM[4][3]]})
    for h in HUJJATLAR:
        for q in h["qism"]:
            n[h["id"] + ":" + q[0]] = [q[6], q[7]]
    open(os.path.join(OUT, "..", "panel", "nega.js"), "w", encoding="utf-8").write("window.WNega=" + json.dumps(n, ensure_ascii=False) + ";\n")


def indeks():
    s = BOSH.format(title="Hujjat namunalari", desc="Ariza, bildirgi, ma'lumotnoma va boshqa hujjatlar: namuna, tayyorlash qadamlari va tekshiruv.",
                    h1="Hujjat namunalari", sub="Namuna, qadamlar, tekshiruv", orqa="../", orqanom="Darslik")
    s += ('<main>\n<section class="kirish"><h2>Har hujjatni bir marta o\'zingiz yasang</h2><p>Namunani ko\'ring, Word\'da tayyorlang, tekshirgich xatoni ko\'rsatadi.</p>'
          '<a class="tugma ikkinchi" href="qoidalar.html">Avval: terish qoidalari va asoslari</a></section>\n<div class="rst">')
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
    qoidalar(); indeks()
    print("hujjat:", len(HUJJATLAR), "qoida:", len(QOIDA), "navbatda:", len(KEYINGI))
