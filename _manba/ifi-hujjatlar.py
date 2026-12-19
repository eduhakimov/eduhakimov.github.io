# IFI namuna hujjatlari generatori (ADU shakli). Ishga tushirish: python ifi-hujjatlar.py <chiqish-papka>
import sys, os
from docx import Document
from docx.shared import Pt, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH as A, WD_LINE_SPACING, WD_TAB_ALIGNMENT
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
FN = 'Times New Roman'

def new():
    d = Document()
    s = d.sections[0]
    s.page_width, s.page_height = Cm(21), Cm(29.7)
    s.left_margin, s.right_margin, s.top_margin, s.bottom_margin = Cm(3), Cm(1.5), Cm(2), Cm(2)
    st = d.styles['Normal']
    st.font.name = FN; st.font.size = Pt(14)
    st.element.rPr.rFonts.set(qn('w:eastAsia'), FN)
    pf = st.paragraph_format
    pf.line_spacing = 1.5; pf.space_before = Pt(0); pf.space_after = Pt(0)
    return d

def run(p, t, b=False, i=False, sz=None):
    r = p.add_run(t); r.bold = b; r.italic = i
    if sz: r.font.size = Pt(sz)
    return r

def para(d, parts, align=A.JUSTIFY, indent=True, after=0, left=None, keep=False):
    """parts: matn yoki [(matn, 'b'|'i'|'bi'|'')...]"""
    p = d.add_paragraph()
    p.alignment = align
    if indent: p.paragraph_format.first_line_indent = Cm(1.25)
    if left: p.paragraph_format.left_indent = Cm(left)
    p.paragraph_format.space_after = Pt(after)
    if keep: p.paragraph_format.keep_with_next = True
    if isinstance(parts, str): parts = [(parts, '')]
    for t, f in parts: run(p, t, 'b' in f, 'i' in f)
    return p

def title(d, t, after=6):
    p = para(d, [(t, 'b')], A.CENTER, False, after)
    p.paragraph_format.space_before = Pt(6)
    return p

def header(d, lines):
    """O'ng tomonda (sahifaning yarmidan) adresat bloki"""
    p = d.add_paragraph(); p.alignment = A.LEFT
    p.paragraph_format.left_indent = Cm(8); p.paragraph_format.line_spacing = 1.15
    p.paragraph_format.space_after = Pt(12)
    for k, t in enumerate(lines):
        if k: p.add_run().add_break()
        run(p, t)

def note(d, label, text):
    return para(d, [(label + ' ', 'b'), (text, 'i')])

def _no_borders(tbl):
    t = tbl._tbl; pr = t.tblPr
    b = OxmlElement('w:tblBorders')
    for e in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        x = OxmlElement('w:' + e); x.set(qn('w:val'), 'nil'); b.append(x)
    pr.append(b)

def sign(d, rows):
    """Imzo jadvali: lavozim | imzo | F.I.Sh. (chegarasiz, tahrirlash oson)"""
    d.add_paragraph().paragraph_format.space_after = Pt(6)
    t = d.add_table(rows=0, cols=3); _no_borders(t)
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for role, name in rows:
        c = t.add_row().cells
        c[0].width, c[1].width, c[2].width = Cm(8.2), Cm(3.8), Cm(4.5)
        p = c[0].paragraphs[0]; p.paragraph_format.line_spacing = 1.15; p.paragraph_format.space_after = Pt(10)
        run(p, role, b=True)
        p = c[1].paragraphs[0]; p.paragraph_format.line_spacing = 1.15; p.paragraph_format.space_after = Pt(10)
        run(p, '_____________')
        p = c[2].paragraphs[0]; p.paragraph_format.line_spacing = 1.15; p.paragraph_format.space_after = Pt(10)
        run(p, name or '______________')

def photos(d, n, hint, cap='Rasm'):
    p = d.add_paragraph(); p.alignment = A.CENTER
    p.paragraph_format.page_break_before = True
    run(p, 'FOTOLAVHALAR', b=True)
    p = d.add_paragraph(); p.alignment = A.CENTER; p.paragraph_format.line_spacing = 1.15
    p.paragraph_format.space_after = Pt(10)
    run(p, hint, i=True, sz=12)
    t = d.add_table(rows=0, cols=2); t.style = 'Table Grid'; t.alignment = WD_TABLE_ALIGNMENT.CENTER
    k = 0
    while k < n:
        cells = t.add_row().cells
        tr = t.rows[-1]._tr; h = OxmlElement('w:trPr'); hh = OxmlElement('w:trHeight')
        hh.set(qn('w:val'), str(int(6.2 * 567))); hh.set(qn('w:hRule'), 'atLeast'); h.append(hh); tr.insert(0, h)
        for c in cells:
            if k < n:
                q = c.paragraphs[0]; q.alignment = A.CENTER; q.paragraph_format.line_spacing = 1.0
                run(q, '(%s %d)' % (cap, k + 1), i=True, sz=11); k += 1

def adresat(extra=''):
    return ['Andijon davlat universiteti', '______________________ fakulteti', '______________________ yo\u02bbnalishi', '__-bosqich talabasi', '_____________________________ ga']

B = 'b'; I = 'i'
def save(d, name): d.save(os.path.join(OUT, name))

# ---------------- 2: to'garak
d = new()
para(d, [('Zahiriddin Muhammad Bobur nomidagi Andijon davlat universitetining ______________ fakulteti ______________ ta\u2019lim yo\u02bbnalishi __-bosqich talabasi ', ''), ('________f.i.sh________', B), (' universitetda tashkil etilgan \u201c______________\u201d to\u02bbgaragidagi faoliyati yuzasidan', '')], A.JUSTIFY, False, 8)
title(d, 'MA\u2019LUMOTNOMA')
para(d, [('Talaba ____________f.i.sh____________', B), (' 2025-yilning sentabr oyidan buyon universitetimizda faoliyat yuritib kelayotgan \u201c______________\u201d to\u2018garagining faol ishtirokchilaridan biridir.', '')])
para(d, [('To\u2018garak mashg\u2018ulotlari doirasida ', ''), ('________f.i.sh________', B), (' bir nechta iqtidorli talabalar bilan birgalikda turli viktorinalar, testlar, mantiqiy savol-javoblar, tarixiy va zamonaviy mavzulardagi musobaqalarda ishtirok etib, o\u2018zining intellektual salohiyati bilan ajralib turdi.', '')])
para(d, [('________f.i.sh________', B), (' to\u2018garak faoliyati davomida yuqoridagi jihatlar bo\u2018yicha ijobiy natijalar ko\u2018rsatgan va intellektual o\u2018sishga intilayotgan faol talabalar safida e\u2019tirof etiladi. Uning to\u2018garakdagi ishtiroki doimiy kuzatuv ostida bo\u2018lib, u o\u2018zining bilimga chanqoqligi, izlanuvchanligi va ijobiy xulq-atvori bilan namunali ishtirokchi sifatida ajralib turadi.', '')])
note(d, 'Izoh:', 'to\u2018garak faoliyati davomida tushgan 6 dona rasm, to\u2018garak nizomi va a\u2019zolarning tasdiqlangan ro\u2018yxati ilova qilinadi.')
sign(d, [('__________ to\u02bbgarak rahbari:', ''), ('Iqtidorli talabalar bilan ishlash bo\u02bblimi boshlig\u02bbi:', 'M.I.Umaraliyev'), ('Yoshlar bilan ishlash, ma\u2019naviyat va ma\u2019rifat bo\u02bblimi boshlig\u02bbi:', 'T.F.Mo\u02bbydinov')])
photos(d, 6, '(to\u2018garak faoliyati davomida a\u2019zolar va to\u2018garak rahbari bilan birga tushgan 6 dona rasm)')
save(d, '2-togarak-malumotnoma.docx')

# ---------------- 4: odob-axloq
d = new(); header(d, adresat()); title(d, 'MA\u2019LUMOTNOMA')
para(d, [('_______________f.i.sh_______________', B), (' 2025-2026 o\u02bbquv yili davomida Andijon davlat universiteti rektorining 2023-yil 25-iyul kungi \u211603-108-sonli buyrug\u2018i bilan universitet Kengashining 1-sonli yig\u2018ilishida tasdiqlangan \u201cIchki tartib intizom qoidalari va Odob-axloq kodeksi\u201dning 4-bob, 11-moddasiga, ya\u2019ni kiyinish madaniyatiga ', ''), ('(to\u02bbliq, qisman yoki amal qilmaydi)', B), (' amal qildi. ', ''), ('(Ma\u2019lumotni tasdiqlovchi tomonidan talaba qaysi normaga amal qilsa, qolgan normalar o\u2018chirib tashlanadi.)', I)])
para(d, [('\u201cOdob-axloq kodeksi\u201dning 4-bob 11-moddasida: ', B), ('\u201c... Shuningdek, xodim, talaba, magistr yoki doktorantlarning universitetga kelishi ruxsat etilgan formasiga turli din va konfessiyalar hamda milliylikka zid, submadaniyatlarga mansublikni aks ettiruvchi elementlarni (kipa, kashaya, xoch, hijob, yuzning asosiy qismini to\u2018sib qo\u2018yuvchi jag\u2018 ostidan o\u2018ralgan ro\u2018mol va boshqalar) qo\u2018shishga yo\u2018l qo\u2018yilmaydi.\u201d', I)])
note(d, 'Izoh:', 'universitet odob-axloq qoidalariga amal qilishi bo\u2018yicha fotolavha ilova qilinadi.')
sign(d, [('__________ fakulteti dekani:', ''), ('__________ fakulteti dekan o\u02bbrinbosari:', ''), ('__________ fakulteti xotin-qizlar masalalari bo\u2018yicha dekan maslahatchisi:', ''), ('__________ fakulteti tyutori:', '')])
photos(d, 2, '(dekan o\u2018rinbosari yoki tyutor bilan birga tushgan 2 dona rasm)')
save(d, '4-odob-axloq-malumotnoma.docx')

# ---------------- 5: ariza
d = new(); header(d, ['Andijon davlat universiteti', '______________________ fakulteti dekaniga', '______________________ yo\u02bbnalishi __-bosqich', 'talabasi ____________________ dan']); title(d, 'ARIZA')
para(d, [('Men, ', ''), ('_____f.i.sh_____', B), (', 2025-2026 o\u2018quv yilida __________________________ (tanlov, olimpiada yoki musobaqa nomi) ning ____________ bosqichida (universitet / viloyat / respublika / xalqaro) ishtirok etishim uchun ruxsat berishingizni va ishtirokimni tasdiqlashingizni so\u2018rayman.', '')])
note(d, 'Ilova:', 'tanlov nizomi yoki e\u2019loni. Natija olingach: egallagan o\u2018rinni tasdiqlovchi diplom va fotolavhalar (viloyat, respublika va xalqaro bosqichlar uchun qo\u2018shimcha: rektor nomiga kelgan aloqa xati va rektor farmoyishi).')
para(d, [('Sana: ______________', ''), ('\t', ''), ('Talaba imzosi: ______________', '')], A.LEFT, False)
sign(d, [('__________ fakulteti dekani:', ''), ('__________ fakulteti dekan o\u02bbrinbosari:', ''), ('__________ fakulteti tyutori:', '')])
photos(d, 2, '(tanlov jarayonidan va diplom topshirilgan paytdagi rasmlar)')
save(d, '5-tanlov-ariza.docx')

# ---------------- 6: davomat
d = new(); header(d, adresat()); title(d, 'MA\u2019LUMOTNOMA')
para(d, [('_____f.i.sh_____', B), (' 2025-2026 o\u2018quv yili ', ''), ('__-semestrida __ soat', B), (' sababli dars qoldirgan, ', ''), ('__-semestrda __ soat', B), (' sababli dars qoldirish holatlari kuzatilgan, jami o\u2018quv yili davomida sababsiz dars qoldirmagan. ', ''), ('_____f.i.sh_____', B), (' darslarga kechikmasdan, vaqtida kelgan va to\u2018liq qatnashgan ', ''), ('(vaqtida kelgan yoki to\u2018liq kelmagan \u2014 kerakligini qoldiring)', I), ('.', '')])
note(d, 'Asos:', 'HEMIS platformasi; HEMISda davomat ko\u2018rsatilgan ekran skrinshoti ilova qilinadi.')
sign(d, [('__________ fakulteti dekani:', ''), ('__________ fakulteti dekan o\u02bbrinbosari:', ''), ('__________ fakulteti tyutori:', '')])
photos(d, 2, '(HEMISda davomat ko\u2018rsatilgan ekran skrinshotidan 2 dona rasm)', 'Skrinshot')
save(d, '6-davomat-malumotnoma.docx')

# ---------------- 7: ma'rifat
d = new(); header(d, adresat()); title(d, 'MA\u2019LUMOTNOMA')
para(d, [('_____f.i.sh_____', B), (' 2025-2026 o\u2018quv yili davomida Andijon davlat universiteti mas\u2019ul professor-o\u2018qituvchilari tomonidan o\u2018tkazilgan \u201cMa\u2019rifat darslari\u201dda muntazam va faol ishtirok ', ''), ('(ishtirok etmagan)', B), (' etib kelgan. Talaba darslarda mamlakatimizda olib borilayotgan islohotlar, global jarayonlar, zamonaviy texnologiyalar haqida bilimlarini oshirdi va davlatimiz rahbari tomonidan mamlakatimizda hamda xalqaro maydonda sodir bo\u2018layotgan siyosiy-ijtimoiy voqealar bilan tanishdi.', '')])
note(d, 'Izoh:', 'rasmlar ilova qilinadi.')
sign(d, [('__________ fakulteti dekani:', ''), ('__________ fakulteti dekan o\u02bbrinbosari:', ''), ('__________ fakulteti tyutori:', '')])
photos(d, 6, '(Ma\u2019rifat darslarida qatnashgan kamida 6 dona rasm)')
save(d, '7-marifat-malumotnoma.docx')

# ---------------- hisobotlar (8, 11)
def hisobot(name, sarlavha, p1, p2, hint):
    d = new()
    p = para(d, [('NAMUNA', 'bi')], A.RIGHT, False, 6)
    para(d, [(sarlavha, B)], A.CENTER, False, 0)
    title(d, 'HISOBOT')
    para(d, p1); para(d, p2)
    para(d, [('Fotolavhalar ilova qilinadi.', I)])
    sign(d, [('__________ fakulteti dekan o\u02bbrinbosari:', ''), ('__________ fakulteti tyutori:', '')])
    photos(d, 2, hint)
    save(d, name)
hisobot('11-tadbir-hisobot.docx', 'Andijon davlat universiteti filologiya fakulteti 1-kurs talabasi Karimov Karimjon Karimjon o\u2018g\u2018lining 3-dekabr \u201cXalqaro nogironlar kuni\u201d munosabati bilan o\u2018tkazilgan tadbir bo\u2018yicha',
 '3-dekabr kuni Andijon davlat universitetida \u201cXalqaro nogironlar kuni\u201d munosabati bilan nogironligi bo\u2018lgan talaba-yoshlar ishtirokida tantanali bayram tadbiri bo\u2018lib o\u2018tdi. Dastlab, ijtimoiy videorolik namoyish etildi. Tadbirni universitet birinchi prorektori T.Madumarov nutq so\u2018zlari bilan ochib berdi. Bayram tadbiri davomida sho\u2018x-kuy qo\u2018shiqlar yangrab, barchani raqsga chorladi. Tadbir so\u2018nggida universitet rektori tomonidan belgilangan miqdorda vaucherlar tarqatildi.',
 'Ushbu tadbirda filologiya fakulteti dekan o\u2018rinbosari K.Shaxobov, tyutorlar: J.Novshadbekov, J.Soliyev, A.Abdujalilovlar hamda fakultetning 55 nafar talaba-yoshlari ishtirok etdi.',
 '(Tadbirda ishtirok etgan jarayonidan 2 dona rasm)')
hisobot('8-volontyorlik-hisobot.docx', 'Andijon davlat universiteti filologiya fakulteti 1-kurs talabasi Karimov Karimjon Karimjon o\u2018g\u2018lining universitet hududida o\u2018tkazilgan \u201cObodonlashtirish\u201d umumxalq hasharidagi ishtiroki bo\u2018yicha',
 '12-aprel kuni Andijon davlat universiteti hududida umumxalq hashari tashkil etildi. Hashar davomida daraxtlar ko\u2018chati ekildi, yo\u2018laklar va hovlilar tozalandi. Talaba Karimov Karimjon hasharda faol ishtirok etib, o\u2018ziga biriktirilgan hududni tartibga keltirdi va yosh ko\u2018ngillilarni jamoaviy ishga jalb qildi.',
 'Ushbu hasharda filologiya fakulteti dekan o\u2018rinbosari K.Shaxobov, tyutorlar: J.Novshadbekov, J.Soliyev, A.Abdujalilovlar hamda fakultetning 40 nafar talaba-yoshlari ishtirok etdi.',
 '(Hasharda ishtirok etgan jarayonidan 2 dona rasm)')

# ---------------- 9: tashriflar
d = new(); header(d, adresat()); title(d, 'MA\u2019LUMOTNOMA')
para(d, [('_____f.i.sh_____', B), (' 2025-2026 o\u2018quv yili davomida respublikamiz hududida joylashgan quyidagi tarixiy qadamjolar, muzey va teatrlarga tashrif buyurdi (semestrlar bo\u2018yicha). Jumladan:', '')], keep=True)
for k, pl in enumerate(['Andijon viloyati tarixi va madaniyati muzeyiga', 'Adabiyot va san\u2019at muzeyiga', 'Bobur yodgorlik muzeyiga', 'Paxtaobod tumani tarixi muzeyiga', 'Tasviriy san\u2019at muzeyiga', 'Sho\u2018lpon yodgorlik muzeyiga', 'Andijon davlat universiteti tuzilmasidagi qatog\u2018on qurbonlari muzeyiga', 'Musiqali drama teatriga'], 1):
    para(d, [('%d. ' % k, B), (pl, ''), (' 1-semestrda ___ marotaba, 2-semestrda ___ marotaba;', '')])
note(d, 'Izoh:', 'ushbu ro\u2018yxatda ko\u2018rsatilmagan joylarga tashrif buyurilgan bo\u2018lsa, ro\u2018yxatga qo\u2018shish, borilmagan joylarni esa o\u2018chirish mumkin. Har bir tashrif uchun sanasi ko\u2018rsatilgan rasmlar ilova qilinadi (agar ijtimoiy tarmoqlarda yoritilgan bo\u2018lsa, havola qo\u2018yiladi).')
sign(d, [('__________ fakulteti dekani:', ''), ('__________ fakulteti dekan o\u02bbrinbosari:', ''), ('__________ fakulteti tyutori:', ''), ('Mas\u2019ul professor-o\u02bbqituvchi:', '')])
photos(d, 4, '(Har bir tashrif uchun sanasi ko\u2018rsatilgan holatda 2 dona rasm. Masalan: 2026-yil 24-mart Andijon viloyati IIBning \u201cShon-sharaf muzeyi\u201d, havola: https://t.me/adu_uz/58493)')
save(d, '9-tashriflar-malumotnoma.docx')

# ---------------- 10: sport
d = new(); header(d, adresat()); title(d, 'MA\u2019LUMOTNOMA')
F = '_______f.i.sh_______'
para(d, [(F, B), (' 2025-2026 o\u2018quv yili davomida universitetning sport klubi tomonidan tashkil etilgan __________ sport seksiyalari yoki sport to\u2018garagida muntazam shug\u2018ullanib keladi. ', ''), ('(Tasdiqlangan ro\u2018yxat bo\u2018lishi lozim va faoliyat jarayonidan fotolavhalar ilova qilinadi.)', I)])
para(d, [(F, B), (' 2025-2026 o\u2018quv yili davomida sport klubiga a\u2019zo bo\u2018lib, ______________ sport turi bo\u2018yicha universitet terma jamoasi tarkibiga qo\u2018shilgan ', ''), ('(agar tasdiqlangan ro\u2018yxatda bo\u2018lsa)', I), ('. Qolaversa, ushbu sport turidan turli natijalarga erishgan bo\u2018lsa, ma\u2019lumot yoziladi va diplom hamda ko\u2018rik-tanlovlardan fotolavhalar ilova qilinadi.', '')])
para(d, [(F, B), (' 2025-2026 o\u2018quv yili davomida universitet sport klubi tomonidan o\u2018tkazilgan sport musobaqalarida faol ishtirok etgan. ', ''), ('(Tasdiqlangan ro\u2018yxat bo\u2018lishi lozim va fotolavhalar ilova qilinadi.)', I)])
para(d, [(F, B), (' 2025-2026 o\u2018quv yili davomida turli zararli illatlar (ichish, chekish)dan holi ekanligini bildiraman. ', ''), ('(Agar talaba tomonidan ichish va chekish holatlari aniqlangan bo\u2018lsa, universitet profilaktika inspektorlari tomonidan ma\u2019lumot batafsil yoziladi.)', I)])
para(d, [('*' + F, B), (' 2025-2026 o\u2018quv yili davomida talabalar turar joyida (TTJ) yoki ijara xonadonida yashab, xonaning toza-ozoda va saranjom-sarishtaligini saqlagan holatda istiqomat qilgan.', '')])
note(d, '*Izoh:', 'ijara xonadonida yashovchi talaba uchun toza-ozodalik bo\u2018yicha ma\u2019lumotni dekan, dekan o\u2018rinbosari va tyutor imzolaydi; xonadon (xona)dan namunaviy fotolavhalar ilova qilinadi. TTJda yashovchi talaba uchun TTJ bo\u2018limi mas\u2019uli yoki tarbiyachi ham imzolaydi.')
sign(d, [('ADU sport klubi raisi o\u2018rinbosari:', 'X.Madaminov'), ('__________ fakulteti dekani:', ''), ('__________ fakulteti dekan o\u02bbrinbosari:', ''), ('__________ fakulteti tyutori:', ''), ('Mas\u2019ul professor-o\u02bbqituvchi:', ''), ('Universitet profilaktika inspektori:', ''), ('TTJ bo\u2018limi mas\u2019uli yoki tarbiyachi (TTJda yashasa):', '')])
photos(d, 4, '(Ma\u2019lumotnomada ko\u2018rsatilgan ma\u2019lumot bo\u2018yicha mas\u2019ullar bilan birga tushgan 1 donadan rasm; TTJ yoki ijara xonasining namunaviy fotolavhalari ham ilova qilinadi)')
save(d, '10-sport-malumotnoma.docx')
print('ok')
