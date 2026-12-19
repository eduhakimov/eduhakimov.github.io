# IFI hujjat shablonlarini yaratadi (ismlarsiz, imzo va F.I.Sh. o'rinlari bilan)
import sys, os
from docx import Document
from docx.shared import Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
C, L, J, R = WD_ALIGN_PARAGRAPH.CENTER, WD_ALIGN_PARAGRAPH.LEFT, WD_ALIGN_PARAGRAPH.JUSTIFY, WD_ALIGN_PARAGRAPH.RIGHT
GREY = RGBColor(0x80, 0x80, 0x80)
LINE = "____________________"
NOTE = "Bu hujjat — namuna. Uni o'zingiz to'ldirasiz: bo'sh joylarga ma'lumotingizni yozing, chop eting va mas'ullarga imzolating. Murakkab emas — 5–10 daqiqalik ish. OTMingizda o'z shakli bo'lsa, o'shanisidan foydalaning. Kulrang izohlarni chop etishdan oldin o'chiring."


def new():
    d = Document()
    s = d.sections[0]
    s.page_width, s.page_height = Cm(21), Cm(29.7)
    s.left_margin, s.right_margin, s.top_margin, s.bottom_margin = Cm(2.5), Cm(1.5), Cm(1.5), Cm(1.5)
    st = d.styles['Normal']
    st.font.name = 'Times New Roman'
    st.font.size = Pt(14)
    st.element.rPr.rFonts.set(qn('w:eastAsia'), 'Times New Roman')
    st.paragraph_format.space_after = Pt(0)
    st.paragraph_format.line_spacing = 1.15
    return d


def p(d, text="", al=L, bold=False, size=None, italic=False, color=None, indent=False, after=0, before=0):
    par = d.add_paragraph()
    par.alignment = al
    par.paragraph_format.space_after = Pt(after)
    par.paragraph_format.space_before = Pt(before)
    if indent:
        par.paragraph_format.first_line_indent = Cm(1.25)
    if text:
        r = par.add_run(text)
        r.bold, r.italic = bold, italic
        if size: r.font.size = Pt(size)
        if color: r.font.color.rgb = color
    return par


def hint(d, text):
    """Kulrang kursiv izoh: to'ldirgach o'chiriladi."""
    return p(d, text, al=L, italic=True, size=11, color=GREY, after=4)


def borders(tbl, on=True):
    if on:
        tbl.style = 'Table Grid'


def cell(c, text, al=L, bold=False, size=12, italic=False, color=None):
    c.text = ""
    par = c.paragraphs[0]; par.alignment = al
    r = par.add_run(text); r.bold, r.italic = bold, italic; r.font.size = Pt(size)
    if color: r.font.color.rgb = color


def signs(d, rows):
    """Imzo bloki: lavozim | imzo | F.I.Sh."""
    p(d, "", after=6)
    t = d.add_table(rows=0, cols=3); borders(t, False); t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for role in rows:
        a = t.add_row().cells
        cell(a[0], role, size=13); cell(a[1], "______________", al=C, size=13); cell(a[2], LINE, al=C, size=13)
        b = t.add_row().cells
        cell(b[0], "", size=9); cell(b[1], "(imzo)", al=C, size=9, italic=True, color=GREY); cell(b[2], "(F.I.Sh.)", al=C, size=9, italic=True, color=GREY)
    for r in t.rows:
        r.cells[0].width, r.cells[1].width, r.cells[2].width = Cm(7), Cm(4), Cm(5.5)
    p(d, "M.O'.", al=L, size=12, before=6)


def photo(d, n=2):
    t = d.add_table(rows=1, cols=n); borders(t, True); t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for c in t.rows[0].cells:
        cell(c, "\n\nFOTO JOYI\n(o'zingiz ko'ringan, joy taniladigan surat)\n\n", al=C, size=11, italic=True, color=GREY)
    tr = t.rows[0]._tr.get_or_add_trPr(); h = OxmlElement('w:trHeight'); h.set(qn('w:val'), '2500'); tr.append(h)


def head(d):
    for x in ("O'ZBEKISTON RESPUBLIKASI", "TA'LIM VA ILM-FAN VAZIRLIGI", "______________________________________________", ):
        p(d, x, al=C, bold=True, size=13)
    p(d, "(oliy ta'lim muassasasining to'liq nomi)", al=C, italic=True, size=10, color=GREY, after=10)


def ref_head(d, title, sub=None):
    head(d)
    t = d.add_table(rows=1, cols=2); borders(t, False)
    cell(t.rows[0].cells[0], "20___-yil «___» ____________", size=13)
    cell(t.rows[0].cells[1], "№ ________", al=R, size=13)
    p(d, title, al=C, bold=True, size=16, before=14, after=2)
    if sub: p(d, sub, al=C, size=13, after=10)


def student_line(d, lead="Berildi shu haqdaki,"):
    p(d, f"{lead} ______________________________ fakulteti ______________________________ ta'lim yo'nalishi ____-bosqich ________-guruh talabasi ________________________________________________", indent=True)
    p(d, "(familiyasi, ismi, otasining ismi — pasportdagidek)", al=C, italic=True, size=10, color=GREY, after=4)


def foot(d, mezon):
    p(d, f"Ma'lumotnoma «Ijtimoiy faollik indeksi»ning {mezon}-mezoni bo'yicha HEMIS axborot tizimiga taqdim etish uchun berildi.", indent=True, before=6)


# ---------- 1. Kitobxonlik ----------
d = new(); ref_head(d, "MA'LUMOTNOMA", "(kitobxonlik madaniyati bo'yicha)")
student_line(d)
p(d, "20___/20___ o'quv yili davomida «Vazirlik tomonidan tavsiya etilgan 100 ta eng sara badiiy asar» ro'yxatidan quyidagi ____ ta asarni o'qigan va axborot-resurs markazida test sinovidan o'tgan:", indent=True, after=6)
t = d.add_table(rows=1, cols=4); borders(t)
for i, h in enumerate(("T/r", "Asar nomi", "Muallifi", "Test topshirilgan sana")): cell(t.rows[0].cells[i], h, al=C, bold=True)
for n in range(1, 13):
    r = t.add_row().cells; cell(r[0], str(n), al=C)
for r in t.rows: r.cells[0].width, r.cells[1].width, r.cells[2].width, r.cells[3].width = Cm(1.2), Cm(7.3), Cm(4.5), Cm(3.5)
foot(d, 1)
signs(d, ["Axborot-resurs markazi mas'uli", "Guruh tyutori"])
hint(d, "Eslatma: asosiy dalil — ARMdagi test natijasi. Bu ma'lumotnoma OTM hujjat yuklashni so'ragan holatda ishlatiladi.")
hint(d, NOTE)
d.save(os.path.join(OUT, "1-kitobxonlik-malumotnoma.docx"))

# ---------- 2. To'garak ----------
d = new(); ref_head(d, "MA'LUMOTNOMA", "(«5 muhim tashabbus» doirasidagi to'garakda ishtirok haqida)")
student_line(d)
p(d, "20___/20___ o'quv yilining ____-semestrida «________________________________» to'garagiga (yo'nalishi: ☐ madaniyat va san'at  ☐ sport  ☐ axborot texnologiyalari  ☐ kitobxonlik  ☐ bandlik) a'zo bo'lib, 20___-yil «___» __________dan 20___-yil «___» __________gacha mashg'ulotlarda muntazam va faol ishtirok etdi.", indent=True)
p(d, "Jami o'tkazilgan mashg'ulotlar soni: ____ ta, shundan talaba qatnashgani: ____ ta.", indent=True)
p(d, "Talabaning to'garakdagi natijalari: __________________________________________________________________________________________________________________", indent=True)
hint(d, "(masalan: to'garak sardori, tanlovda ishtirok etgan, taqdimot tayyorlagan). To'garakni talabaning o'zi tashkil etgan bo'lsa — shu haqda alohida yoziladi va OTM buyrug'i raqami ko'rsatiladi.")
foot(d, 2)
signs(d, ["To'garak rahbari", "Mas'ul bo'lim boshlig'i / kafedra mudiri"])
hint(d, "Tasdiqlovchi: kafedra mudiri, Iqtidorli talabalar bo'limi yoki Yoshlar bilan ishlash bo'limi boshlig'i — to'garak kimga tegishliligiga qarab.")
hint(d, NOTE)
d.save(os.path.join(OUT, "2-togarak-malumotnoma.docx"))

# ---------- 6. Sababli dars ----------
d = new()
for x in ("____________________ fakulteti", "dekani ____________________ga", "____-bosqich ______-guruh talabasi", "__________________________dan"):
    par = p(d, x, al=L); par.paragraph_format.left_indent = Cm(9)
p(d, "(F.I.Sh.)", al=R, italic=True, size=10, color=GREY, after=16)
p(d, "ARIZA", al=C, bold=True, size=16, after=10)
p(d, "Men 20___-yil «___» __________dan «___» __________gacha ______________________________________________ sababli jami ____ soat darsga qatnasha olmadim.", indent=True)
p(d, "Qoldirilgan darslarimni sababli deb hisoblashingizni va HEMIS tizimida tegishli o'zgartirish kiritilishini so'rayman.", indent=True)
p(d, "Ilova: ____________________________________________ (____ varaq).", indent=True, before=6)
hint(d, "(tibbiy ma'lumotnoma, chaqiruv qog'ozi yoki boshqa tasdiqlovchi hujjat — nomi, raqami va sanasi bilan)")
t = d.add_table(rows=1, cols=2); borders(t, False)
cell(t.rows[0].cells[0], "20___-yil «___» __________", size=13); cell(t.rows[0].cells[1], "______________  " + LINE, al=R, size=13)
p(d, "(imzo)                    (F.I.Sh.)          ", al=R, italic=True, size=10, color=GREY, after=10)
p(d, "Kelishildi:", al=L, bold=True, before=8)
signs(d, ["Guruh tyutori", "Dekan o'rinbosari"])
hint(d, "Arizani hujjat bilan birga o'sha haftaning o'zida dekanatga topshiring — «M.O'.» bu yerda shart emas.")
hint(d, NOTE)
d.save(os.path.join(OUT, "6-sababli-dars-ariza.docx"))

# ---------- 8. Volontyorlik ----------
d = new(); ref_head(d, "MA'LUMOTNOMA", "(volontyorlik va jamoat ishlarida ishtirok haqida)")
student_line(d)
p(d, "20___/20___ o'quv yili davomida quyidagi tadbir va jamoat ishlarida ishtirok etdi:", indent=True, after=6)
t = d.add_table(rows=1, cols=5); borders(t)
for i, h in enumerate(("T/r", "Tadbir / ish nomi", "Sana", "Joyi", "Talabaning vazifasi")): cell(t.rows[0].cells[i], h, al=C, bold=True)
for n in range(1, 7):
    r = t.add_row().cells; cell(r[0], str(n), al=C)
for r in t.rows:
    for c, w in zip(r.cells, (1.2, 6, 2.6, 3.2, 3.5)): c.width = Cm(w)
hint(d, "Turlari: ma'naviy-ma'rifiy tadbir, umumxalq bayrami, hashar, OTM jamoatchilik ishi, volontyorlik va tashkilotchilik.")
foot(d, 8)
signs(d, ["Tashkilotchi (mas'ul shaxs)", "Guruh tyutori"])
hint(d, NOTE)
d.save(os.path.join(OUT, "8-volontyorlik-malumotnoma.docx"))

# ---------- 9. Tashriflar hisoboti ----------
d = new(); head(d)
p(d, "MADANIY TASHRIFLAR HISOBOTI", al=C, bold=True, size=16, before=10)
p(d, "(teatr, muzey, kino, tarixiy va turistik joylar)", al=C, size=13, after=8)
p(d, "Talaba: ________________________________________________", al=L)
p(d, "Fakultet, yo'nalish, guruh: ______________________________________", al=L)
p(d, "O'quv yili: 20___/20___", al=L, after=8)
t = d.add_table(rows=1, cols=4); borders(t)
for i, h in enumerate(("Oy", "Tashrif buyurilgan joy", "Sana", "Dalil (foto / chipta)")): cell(t.rows[0].cells[i], h, al=C, bold=True)
for m in ("Sentabr", "Oktabr", "Noyabr", "Dekabr", "Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun"):
    r = t.add_row().cells; cell(r[0], m)
for r in t.rows:
    for c, w in zip(r.cells, (2.6, 7.4, 2.8, 3.7)): c.width = Cm(w)
hint(d, "Har oyda kamida 1 tashrif — 5 ball, har 2 oyda 1 marta — 3 ball, semestrda 1 marta — 1 ball.")
d.add_page_break()
for n in (1, 2, 3):
    p(d, f"{n}-tashrif: ______________________________    Sana: ___.___.20___", al=L, bold=True, before=6, after=4)
    photo(d, 2)
    p(d, "Izoh: ______________________________________________________________", al=L, before=4, after=8)
hint(d, "Shu blokni har bir tashrif uchun nusxalab ko'paytiring. Fotolar sana tartibida, geolokatsiya ko'rinib tursin.")
signs(d, ["Talaba", "Guruh tyutori"])
hint(d, NOTE)
d.save(os.path.join(OUT, "9-tashriflar-hisoboti.docx"))

# ---------- 10. Sport ----------
d = new(); ref_head(d, "MA'LUMOTNOMA", "(sport bilan shug'ullanishi haqida)")
student_line(d)
p(d, "20___-yil «___» __________dan buyon «______________________________» sport klubi / seksiyasi / OTM terma jamoasining a'zosi bo'lib, ______________________ sport turi bo'yicha haftasiga ____ marta mashg'ulotlarda muntazam qatnashib kelmoqda.", indent=True)
p(d, "Talaba quyidagi musobaqalarda ishtirok etgan: ______________________________________________________________________________________________", indent=True)
hint(d, "(musobaqa nomi, darajasi, sanasi, natijasi — bo'lsa). Keraksiz variantni o'chiring: klub / seksiya / terma jamoa.")
foot(d, 10)
signs(d, ["Murabbiy", "Sport klubi rahbari"])
hint(d, NOTE)
d.save(os.path.join(OUT, "10-sport-malumotnoma.docx"))

# ---------- 11. Tadbir tashkil etish ----------
d = new(); ref_head(d, "MA'LUMOTNOMA", "(ma'naviy-ma'rifiy tadbir tashkil etishdagi ishtiroki haqida)")
student_line(d)
p(d, "20___-yil «___» __________ kuni ______________________________________ (o'tkazilgan joy)da «______________________________________________» mavzusidagi tadbirni tashkil etishda quyidagi vazifada ishtirok etdi:", indent=True)
p(d, "☐ tashabbuskor va tashkilotchi (hamkor tashkilot bilan o'z tashabbusida)", al=L)
p(d, "☐ tashkilotchi (xiyobon va boshqa jamoat joyida tadbir tashkil etgan)", al=L)
p(d, "☐ tashkil etishda faol ishtirokchi", al=L, after=6)
p(d, "Hamkor tashkilot: ______________________________________________", al=L)
p(d, "Ishtirokchilar soni: ____ nafar.", al=L)
p(d, "Tadbir yoritilgan havola (ijtimoiy tarmoq, sayt): ______________________________________", al=L)
foot(d, 11)
signs(d, ["Hamkor tashkilot vakili", "Guruh tyutori"])
hint(d, "Ilova qiling: tadbir e'loni yoki dasturi, 2–4 ta foto, post skrinshoti.")
hint(d, NOTE)
d.save(os.path.join(OUT, "11-tadbir-malumotnoma.docx"))

# ---------- Yillik hisobot (namuna asosida) ----------
d = new()
head(d)
p(d, "______________________________ FAKULTETI", al=C, bold=True, size=14, before=40)
p(d, "«______________________» ta'lim yo'nalishi ____-bosqich talabasining", al=C, size=14, before=60)
p(d, "IJTIMOIY FAOLLIK BO'YICHA", al=C, bold=True, size=20, before=10)
p(d, "HISOBOTI", al=C, bold=True, size=28)
p(d, "20___/20___ o'quv yili", al=C, size=14, after=70)
for a, b in (("Bajardi:", "____-guruh talabasi ______________________________"), ("Tekshirdi:", "guruh tyutori ______________________________"), ("Dekan o'rinbosari:", "______________________________"), ("Fakultet dekani:", "______________________________")):
    par = p(d, "", al=L); par.paragraph_format.left_indent = Cm(6)
    r = par.add_run(a + " "); r.bold = True; par.add_run(b)
p(d, "(F.I.Sh. to'liq yoziladi)", al=R, italic=True, size=10, color=GREY)
p(d, "____________ – 20___", al=C, bold=True, before=90)
hint(d, "                                                           (shahar)")
d.add_page_break()
for n in (1, 2):
    p(d, "TADBIR NOMI (BOSH HARFLARDA)", al=C, bold=True, size=14)
    p(d, "O'tkazilgan joy: ______________________________", al=C, size=13)
    p(d, "___.___.20___-yil", al=C, size=13, after=8)
    p(d, "Men ______________________________ tomonidan tashkil etilgan ______________________________ tadbirida ishtirok etdim. Tadbirning maqsadi — ____________________________________________________________.", indent=True)
    p(d, "Tadbir davomida ______________________________________________________________________________________________________________________________________.", indent=True)
    p(d, "Mening vazifam / hissam: __________________________________________________________________.", indent=True, after=4)
    hint(d, "3–6 gap: nima bo'ldi, kim tashkil qildi, siz nima qildingiz, nima o'rgandingiz. Umumiy gaplar emas — aniq faktlar.")
    photo(d, 2)
    p(d, "Izoh: ______________________________________________________________________________", al=L, before=4)
    p(d, "IFI mezoni: ☐ 8-volontyorlik  ☐ 9-madaniy tashrif  ☐ 11-ma'naviy-ma'rifiy faollik  ☐ boshqa: ____", al=L, size=12, before=4)
    if n == 1: d.add_page_break()
hint(d, "Yuqoridagi sahifani har bir tadbir uchun nusxalab ko'paytiring. Tadbirlar sana tartibida joylashsin.")
p(d, "Hisobot to'g'riligini tasdiqlaymiz:", al=L, bold=True, before=14)
signs(d, ["Guruh tyutori", "Dekan o'rinbosari", "Fakultet dekani"])
hint(d, NOTE)
d.save(os.path.join(OUT, "yillik-hisobot-shablon.docx"))
print(sorted(os.listdir(OUT)))
