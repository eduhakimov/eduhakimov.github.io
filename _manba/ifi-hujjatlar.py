# IFI namuna hujjatlari generatori (ADU shakli). Ishga tushirish: python ifi-hujjatlar.py <chiqish-papka>
import sys, os
from docx import Document
from docx.shared import Pt, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH as A, WD_LINE_SPACING, WD_TAB_ALIGNMENT
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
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
    """Adresat bloki sahifaning o'ng yarmida; chapga tekislangan, birinchi ikki qator qalin"""
    p = d.add_paragraph(); p.alignment = A.LEFT
    p.paragraph_format.left_indent = Cm(7.5); p.paragraph_format.line_spacing = 1.15
    p.paragraph_format.space_after = Pt(18)
    for k, t in enumerate(lines):
        if k: p.add_run().add_break()
        run(p, t, b=(k < 2))

def note(d, label, text):
    return para(d, [(label + ' ', 'b'), (text, 'i')])

def _no_borders(tbl):
    t = tbl._tbl; pr = t.tblPr
    b = OxmlElement('w:tblBorders')
    for e in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV'):
        x = OxmlElement('w:' + e); x.set(qn('w:val'), 'nil'); b.append(x)
    pr.append(b)

def sign(d, rows):
    """Imzo jadvali: lavozim | imzo | F.I.Sh. Matndan keyin ikki bo'sh qator."""
    for _ in range(2):
        e = d.add_paragraph(); e.paragraph_format.line_spacing = 1.5
    t = d.add_table(rows=0, cols=3); _no_borders(t)
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    for role, name in rows:
        c = t.add_row().cells
        c[0].width, c[1].width, c[2].width = Cm(8.2), Cm(3.8), Cm(4.5)
        t.rows[-1]._tr.get_or_add_trPr().append(OxmlElement('w:cantSplit'))
        for cell, txt, bold in ((c[0], role, False), (c[1], '_____________', False), (c[2], name or '_________________', True)):
            cell.vertical_alignment = WD_ALIGN_VERTICAL.BOTTOM
            p = cell.paragraphs[0]; p.paragraph_format.line_spacing = 1.15; p.paragraph_format.space_after = Pt(12)
            run(p, txt, b=bold)

def photos(d, n, hint, examples=None, cap='Rasm'):
    """Fotolavha sahifasi: rasm katagi (markazda) va har rasm ostida izoh namunasi"""
    p = d.add_paragraph(); p.alignment = A.CENTER
    p.paragraph_format.page_break_before = True; p.paragraph_format.keep_with_next = True
    run(p, 'FOTOLAVHALAR', b=True)
    p = d.add_paragraph(); p.alignment = A.CENTER; p.paragraph_format.line_spacing = 1.15
    p.paragraph_format.space_after = Pt(6)
    run(p, hint, i=True, sz=12)
    p = d.add_paragraph(); p.alignment = A.JUSTIFY; p.paragraph_format.line_spacing = 1.15
    p.paragraph_format.space_after = Pt(10)
    run(p, 'Izoh yozish tartibi: ', b=True, sz=12)
    run(p, 'har bir rasm ostiga bir-ikki gap yoziladi: sana (kun, oy, yil), joy hamda rasmda nima bo‘layotgani va kimlar ko‘ringani. Ostidagi namunani o‘z ma’lumotingiz bilan almashtiring.', sz=12)
    t = d.add_table(rows=0, cols=2); t.style = 'Table Grid'; t.alignment = WD_TABLE_ALIGNMENT.CENTER
    ex = examples or []
    k = 0
    while k < n:
        pair = range(k, min(k + 2, n))
        row = t.add_row()
        pr = row._tr.get_or_add_trPr(); hh = OxmlElement('w:trHeight')
        hh.set(qn('w:val'), str(int(5.6 * 567))); hh.set(qn('w:hRule'), 'atLeast'); pr.append(hh)
        pr.append(OxmlElement('w:cantSplit'))
        for j, idx in enumerate(pair):
            c = row.cells[j]; c.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            q = c.paragraphs[0]; q.alignment = A.CENTER; q.paragraph_format.line_spacing = 1.0
            run(q, '(%d-%s o‘rni)' % (idx + 1, cap.lower()), i=True, sz=11)
        cr = t.add_row(); cr._tr.get_or_add_trPr().append(OxmlElement('w:cantSplit'))
        for j, idx in enumerate(pair):
            c = cr.cells[j]; c.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
            q = c.paragraphs[0]; q.alignment = A.CENTER; q.paragraph_format.line_spacing = 1.0
            q.paragraph_format.space_before = Pt(3); q.paragraph_format.space_after = Pt(3)
            run(q, '%d-%s. ' % (idx + 1, cap.lower()), b=True, sz=11)
            run(q, ex[idx] if idx < len(ex) else '[Sana]. [Joy]. [Nima bo‘layotgani, kimlar ko‘ringani].', i=True, sz=11)
        k += 2

def adresat(extra=''):
    return ['Zahiriddin Muhammad Bobur nomidagi', 'Andijon davlat universiteti', '__________________ fakulteti', '__________________ yo\u02bbnalishi', '___-bosqich talabasi', '__________F.I.Sh.__________ ga']

B = 'b'; I = 'i'
def save(d, name): d.save(os.path.join(OUT, name))

# ---------------- 2: to'garak
d = new()
header(d, adresat())
title(d, 'MA\u2019LUMOTNOMA')
para(d, [('Talaba ____F.I.Sh.____', B), (' 2025-yilning sentabr oyidan buyon universitetimizda faoliyat yuritib kelayotgan \u201c______________\u201d to\u2018garagining faol ishtirokchilaridan biridir.', '')])
para(d, [('To\u2018garak mashg\u2018ulotlari doirasida ', ''), ('____F.I.Sh.____', B), (' bir nechta iqtidorli talabalar bilan birgalikda turli viktorinalar, testlar, mantiqiy savol-javoblar, tarixiy va zamonaviy mavzulardagi musobaqalarda ishtirok etib, o\u2018zining intellektual salohiyati bilan ajralib turdi.', '')])
para(d, [('____F.I.Sh.____', B), (' to\u2018garak faoliyati davomida yuqoridagi jihatlar bo\u2018yicha ijobiy natijalar ko\u2018rsatgan va intellektual o\u2018sishga intilayotgan faol talabalar safida e\u2019tirof etiladi. Uning to\u2018garakdagi ishtiroki doimiy kuzatuv ostida bo\u2018lib, u o\u2018zining bilimga chanqoqligi, izlanuvchanligi va ijobiy xulq-atvori bilan namunali ishtirokchi sifatida ajralib turadi.', '')])
note(d, 'Izoh:', 'to\u2018garak faoliyati davomida tushgan 6 dona rasm, to\u2018garak nizomi va a\u2019zolarning tasdiqlangan ro\u2018yxati ilova qilinadi.')
sign(d, [('__________ to\u02bbgarak rahbari:', ''), ('Iqtidorli talabalar bilan ishlash bo\u02bblimi boshlig\u02bbi:', 'M.I.Umaraliyev'), ('Yoshlar bilan ishlash, ma\u2019naviyat va ma\u2019rifat bo\u02bblimi boshlig\u02bbi:', 'T.F.Mo\u02bbydinov')])
photos(d, 6, '(to\u2018garak faoliyati davomida a\u2019zolar va to\u2018garak rahbari bilan birga tushgan 6 dona rasm)', ['12-mart 2026-yil. Universitet 2-bino, 214-xona. “____” to‘garagi mashg‘uloti, rahbar va a’zolar bilan.','[Sana]. [Joy]. To‘garak a’zolari musobaqa tayyorgarligida.','[Sana]. [Joy]. Rahbar mashg‘ulot mavzusini tushuntirmoqda.','[Sana]. [Joy]. Jamoaviy topshiriq muhokamasi.','[Sana]. [Joy]. Viktorina yakunlari e’lon qilinmoqda.','[Sana]. [Joy]. To‘garak a’zolari bilan jamoaviy rasm.'])
save(d, '2-togarak-malumotnoma.docx')

# ---------------- 4: odob-axloq
d = new(); header(d, adresat()); title(d, 'MA\u2019LUMOTNOMA')
para(d, [('____F.I.Sh.____', B), (' 2025-2026 o\u02bbquv yili davomida Andijon davlat universiteti rektorining 2023-yil 25-iyul kungi \u211603-108-sonli buyrug\u2018i bilan universitet Kengashining 1-sonli yig\u2018ilishida tasdiqlangan \u201cIchki tartib intizom qoidalari va Odob-axloq kodeksi\u201dning 4-bob, 11-moddasiga, ya\u2019ni kiyinish madaniyatiga ', ''), ('(to\u02bbliq, qisman yoki amal qilmaydi)', B), (' amal qildi. ', ''), ('(Ma\u2019lumotni tasdiqlovchi tomonidan talaba qaysi normaga amal qilsa, qolgan normalar o\u2018chirib tashlanadi.)', I)])
para(d, [('\u201cOdob-axloq kodeksi\u201dning 4-bob 11-moddasida: ', B), ('\u201c... Shuningdek, xodim, talaba, magistr yoki doktorantlarning universitetga kelishi ruxsat etilgan formasiga turli din va konfessiyalar hamda milliylikka zid, submadaniyatlarga mansublikni aks ettiruvchi elementlarni (kipa, kashaya, xoch, hijob, yuzning asosiy qismini to\u2018sib qo\u2018yuvchi jag\u2018 ostidan o\u2018ralgan ro\u2018mol va boshqalar) qo\u2018shishga yo\u2018l qo\u2018yilmaydi.\u201d', I)])
note(d, 'Izoh:', 'universitet odob-axloq qoidalariga amal qilishi bo\u2018yicha fotolavha ilova qilinadi.')
sign(d, [('__________ fakulteti dekani:', ''), ('__________ fakulteti dekan o\u02bbrinbosari:', ''), ('__________ fakulteti xotin-qizlar masalalari bo\u2018yicha dekan maslahatchisi:', ''), ('__________ fakulteti tyutori:', '')])
photos(d, 2, '(dekan o\u2018rinbosari yoki tyutor bilan birga tushgan 2 dona rasm)', ['[Sana]. [Joy]. Talaba universitet odob-axloq qoidalariga muvofiq kiyimda, dekan o‘rinbosari bilan.','[Sana]. [Joy]. Talaba tyutor bilan birga.'])
save(d, '4-odob-axloq-malumotnoma.docx')

# ---------------- 5: ariza
d = new(); header(d, ['Zahiriddin Muhammad Bobur nomidagi', 'Andijon davlat universiteti', '__________________ fakulteti dekaniga', '__________________ yo\u02bbnalishi ___-bosqich', 'talabasi __________F.I.Sh.__________ dan']); title(d, 'ARIZA')
para(d, [('Men, ', ''), ('____F.I.Sh.____', B), (', 2025-2026 o\u2018quv yilida __________________________ (tanlov, olimpiada yoki musobaqa nomi) ning ____________ bosqichida (universitet / viloyat / respublika / xalqaro) ishtirok etishim uchun ruxsat berishingizni va ishtirokimni tasdiqlashingizni so\u2018rayman.', '')])
note(d, 'Ilova:', 'tanlov nizomi yoki e\u2019loni. Natija olingach: egallagan o\u2018rinni tasdiqlovchi diplom va fotolavhalar (viloyat, respublika va xalqaro bosqichlar uchun qo\u2018shimcha: rektor nomiga kelgan aloqa xati va rektor farmoyishi).')
para(d, [('Sana: ______________', ''), ('\t', ''), ('Talaba imzosi: ______________', '')], A.LEFT, False)
sign(d, [('__________ fakulteti dekani:', ''), ('__________ fakulteti dekan o\u02bbrinbosari:', ''), ('__________ fakulteti tyutori:', '')])
photos(d, 2, '(tanlov jarayonidan va diplom topshirilgan paytdagi rasmlar)', ['[Sana]. [Joy]. Talaba tanlov ishtirokchilari orasida.','[Sana]. [Joy]. Diplom topshirish marosimida; diplom ko‘rinib turibdi.'])
save(d, '5-tanlov-ariza.docx')

# ---------------- 6: davomat
d = new(); header(d, adresat()); title(d, 'MA\u2019LUMOTNOMA')
para(d, [('____F.I.Sh.____', B), (' 2025-2026 o\u2018quv yili ', ''), ('__-semestrida __ soat', B), (' sababli dars qoldirgan, ', ''), ('__-semestrda __ soat', B), (' sababli dars qoldirish holatlari kuzatilgan, jami o\u2018quv yili davomida sababsiz dars qoldirmagan. ', ''), ('____F.I.Sh.____', B), (' darslarga kechikmasdan, vaqtida kelgan va to\u2018liq qatnashgan ', ''), ('(vaqtida kelgan yoki to\u2018liq kelmagan \u2014 kerakligini qoldiring)', I), ('.', '')])
note(d, 'Asos:', 'HEMIS platformasi; HEMISda davomat ko\u2018rsatilgan ekran skrinshoti ilova qilinadi.')
sign(d, [('__________ fakulteti dekani:', ''), ('__________ fakulteti dekan o\u02bbrinbosari:', ''), ('__________ fakulteti tyutori:', '')])
photos(d, 2, '(HEMISda davomat ko\u2018rsatilgan ekran skrinshotidan 2 dona rasm)', ['HEMIS → Davomat. 1-semestr: sababli qoldirilgan soatlar ko‘rinadi.','HEMIS → Davomat. 2-semestr: sababli qoldirilgan soatlar ko‘rinadi.'], cap='Skrinshot')
save(d, '6-davomat-malumotnoma.docx')

# ---------------- 7: ma'rifat
d = new(); header(d, adresat()); title(d, 'MA\u2019LUMOTNOMA')
para(d, [('____F.I.Sh.____', B), (' 2025-2026 o\u2018quv yili davomida Andijon davlat universiteti mas\u2019ul professor-o\u2018qituvchilari tomonidan o\u2018tkazilgan \u201cMa\u2019rifat darslari\u201dda muntazam va faol ishtirok ', ''), ('(ishtirok etmagan)', B), (' etib kelgan. Talaba darslarda mamlakatimizda olib borilayotgan islohotlar, global jarayonlar, zamonaviy texnologiyalar haqida bilimlarini oshirdi va davlatimiz rahbari tomonidan mamlakatimizda hamda xalqaro maydonda sodir bo\u2018layotgan siyosiy-ijtimoiy voqealar bilan tanishdi.', '')])
note(d, 'Izoh:', 'rasmlar ilova qilinadi.')
sign(d, [('__________ fakulteti dekani:', ''), ('__________ fakulteti dekan o\u02bbrinbosari:', ''), ('__________ fakulteti tyutori:', '')])
photos(d, 6, '(Ma\u2019rifat darslarida qatnashgan kamida 6 dona rasm)', ['[Sana]. [Joy]. Ma’rifat darsida talabalar ishtirokida, mavzu: “____”.','[Sana]. [Joy]. Dars olib borayotgan professor-o‘qituvchi bilan.','[Sana]. [Joy]. Guruh talabalari dars jarayonida.','[Sana]. [Joy]. Talaba savolga javob bermoqda.','[Sana]. [Joy]. Dars yakunidagi jamoaviy rasm.','[Sana]. [Joy]. Ma’rifat darsi taqdimoti.'])
save(d, '7-marifat-malumotnoma.docx')

# ---------------- hisobotlar (8, 11)
def hisobot(name, sarlavha, p1, p2, hint, exs):
    d = new()
    para(d, [('NAMUNA', 'bi')], A.RIGHT, False, 6)
    title(d, 'HISOBOT', 6)
    p = para(d, [(sarlavha, B)], A.CENTER, False, 12)
    p.paragraph_format.line_spacing = 1.15
    para(d, p1); para(d, p2)
    para(d, [('Ilova: ', 'b'), ('fotolavhalar.', I)])
    sign(d, [('__________ fakulteti dekan oʻrinbosari:', ''), ('__________ fakulteti tyutori:', '')])
    photos(d, 2, hint, exs)
    save(d, name)
hisobot('11-tadbir-hisobot.docx', 'Andijon davlat universiteti filologiya fakulteti 1-kurs talabasi Karimov Karimjon Karimjon o\u2018g\u2018lining 3-dekabr \u201cXalqaro nogironlar kuni\u201d munosabati bilan o\u2018tkazilgan tadbir bo\u2018yicha',
 '3-dekabr kuni Andijon davlat universitetida \u201cXalqaro nogironlar kuni\u201d munosabati bilan nogironligi bo\u2018lgan talaba-yoshlar ishtirokida tantanali bayram tadbiri bo\u2018lib o\u2018tdi. Dastlab, ijtimoiy videorolik namoyish etildi. Tadbirni universitet birinchi prorektori T.Madumarov nutq so\u2018zlari bilan ochib berdi. Bayram tadbiri davomida sho\u2018x-kuy qo\u2018shiqlar yangrab, barchani raqsga chorladi. Tadbir so\u2018nggida universitet rektori tomonidan belgilangan miqdorda vaucherlar tarqatildi.',
 'Ushbu tadbirda filologiya fakulteti dekan o\u2018rinbosari K.Shaxobov, tyutorlar: J.Novshadbekov, J.Soliyev, A.Abdujalilovlar hamda fakultetning 55 nafar talaba-yoshlari ishtirok etdi.',
 '(Tadbirda ishtirok etgan jarayonidan 2 dona rasm)', ['3-dekabr 2026-yil. Universitet majlislar zali. Talaba tadbir ishtirokchilari orasida.','3-dekabr 2026-yil. Universitet majlislar zali. Talaba dekan o\u2018rinbosari va tyutor bilan.'])
hisobot('8-volontyorlik-hisobot.docx', 'Andijon davlat universiteti filologiya fakulteti 1-kurs talabasi Karimov Karimjon Karimjon o\u2018g\u2018lining universitet hududida o\u2018tkazilgan \u201cObodonlashtirish\u201d umumxalq hasharidagi ishtiroki bo\u2018yicha',
 '12-aprel kuni Andijon davlat universiteti hududida umumxalq hashari tashkil etildi. Hashar davomida daraxtlar ko\u2018chati ekildi, yo\u2018laklar va hovlilar tozalandi. Talaba Karimov Karimjon hasharda faol ishtirok etib, o\u2018ziga biriktirilgan hududni tartibga keltirdi va yosh ko\u2018ngillilarni jamoaviy ishga jalb qildi.',
 'Ushbu hasharda filologiya fakulteti dekan o\u2018rinbosari K.Shaxobov, tyutorlar: J.Novshadbekov, J.Soliyev, A.Abdujalilovlar hamda fakultetning 40 nafar talaba-yoshlari ishtirok etdi.',
 '(Hasharda ishtirok etgan jarayonidan 2 dona rasm)', ['12-aprel 2026-yil. Universitet hududi. Talaba ko\u2018chat ekmoqda.','12-aprel 2026-yil. Universitet hududi. Talaba hashar ishtirokchilari bilan jamoaviy rasmda.'])

# ---------------- 9: tashriflar
d = new(); header(d, adresat()); title(d, 'MA\u2019LUMOTNOMA')
para(d, [('____F.I.Sh.____', B), (' 2025-2026 o\u2018quv yili davomida respublikamiz hududida joylashgan quyidagi tarixiy qadamjolar, muzey va teatrlarga tashrif buyurdi (semestrlar bo\u2018yicha). Jumladan:', '')], keep=True)
for k, pl in enumerate(['Andijon viloyati tarixi va madaniyati muzeyiga', 'Adabiyot va san\u2019at muzeyiga', 'Bobur yodgorlik muzeyiga', 'Paxtaobod tumani tarixi muzeyiga', 'Tasviriy san\u2019at muzeyiga', 'Sho\u2018lpon yodgorlik muzeyiga', 'Andijon davlat universiteti tuzilmasidagi qatog\u2018on qurbonlari muzeyiga', 'Musiqali drama teatriga'], 1):
    para(d, [('%d. ' % k, B), (pl, ''), (' 1-semestrda ___ marotaba, 2-semestrda ___ marotaba;', '')])
note(d, 'Izoh:', 'ushbu ro\u2018yxatda ko\u2018rsatilmagan joylarga tashrif buyurilgan bo\u2018lsa, ro\u2018yxatga qo\u2018shish, borilmagan joylarni esa o\u2018chirish mumkin. Har bir tashrif uchun sanasi ko\u2018rsatilgan rasmlar ilova qilinadi (agar ijtimoiy tarmoqlarda yoritilgan bo\u2018lsa, havola qo\u2018yiladi).')
sign(d, [('__________ fakulteti dekani:', ''), ('__________ fakulteti dekan o\u02bbrinbosari:', ''), ('__________ fakulteti tyutori:', ''), ('Mas\u2019ul professor-o\u02bbqituvchi:', '')])
photos(d, 4, '(Har bir tashrif uchun sanasi ko\u2018rsatilgan holatda 2 dona rasm. Masalan: 2026-yil 24-mart Andijon viloyati IIBning \u201cShon-sharaf muzeyi\u201d, havola: https://t.me/adu_uz/58493)', ['24-mart 2026-yil. Andijon viloyati IIBning “Shon-sharaf muzeyi”. Talaba muzey ekspozitsiyasi oldida.','24-mart 2026-yil. Shu muzey. Talaba ekskursiya jarayonida (havola: https://t.me/adu_uz/58493).','[Sana]. [Muzey yoki teatr nomi]. Talaba kirish qismida.','[Sana]. [Muzey yoki teatr nomi]. Ekspozitsiya yoki sahna oldida.'])
save(d, '9-tashriflar-malumotnoma.docx')

# ---------------- 10: sport
d = new(); header(d, adresat()); title(d, 'MA\u2019LUMOTNOMA')
F = '____F.I.Sh.____'
para(d, [(F, B), (' 2025-2026 o\u2018quv yili davomida universitetning sport klubi tomonidan tashkil etilgan __________ sport seksiyalari yoki sport to\u2018garagida muntazam shug\u2018ullanib keladi. ', ''), ('(Tasdiqlangan ro\u2018yxat bo\u2018lishi lozim va faoliyat jarayonidan fotolavhalar ilova qilinadi.)', I)])
para(d, [(F, B), (' 2025-2026 o\u2018quv yili davomida sport klubiga a\u2019zo bo\u2018lib, ______________ sport turi bo\u2018yicha universitet terma jamoasi tarkibiga qo\u2018shilgan ', ''), ('(agar tasdiqlangan ro\u2018yxatda bo\u2018lsa)', I), ('. Qolaversa, ushbu sport turidan turli natijalarga erishgan bo\u2018lsa, ma\u2019lumot yoziladi va diplom hamda ko\u2018rik-tanlovlardan fotolavhalar ilova qilinadi.', '')])
para(d, [(F, B), (' 2025-2026 o\u2018quv yili davomida universitet sport klubi tomonidan o\u2018tkazilgan sport musobaqalarida faol ishtirok etgan. ', ''), ('(Tasdiqlangan ro\u2018yxat bo\u2018lishi lozim va fotolavhalar ilova qilinadi.)', I)])
para(d, [(F, B), (' 2025-2026 o\u2018quv yili davomida turli zararli illatlar (ichish, chekish)dan holi ekanligini bildiraman. ', ''), ('(Agar talaba tomonidan ichish va chekish holatlari aniqlangan bo\u2018lsa, universitet profilaktika inspektorlari tomonidan ma\u2019lumot batafsil yoziladi.)', I)])
para(d, [('*' + F, B), (' 2025-2026 o\u2018quv yili davomida talabalar turar joyida (TTJ) yoki ijara xonadonida yashab, xonaning toza-ozoda va saranjom-sarishtaligini saqlagan holatda istiqomat qilgan.', '')])
note(d, '*Izoh:', 'ijara xonadonida yashovchi talaba uchun toza-ozodalik bo\u2018yicha ma\u2019lumotni dekan, dekan o\u2018rinbosari va tyutor imzolaydi; xonadon (xona)dan namunaviy fotolavhalar ilova qilinadi. TTJda yashovchi talaba uchun TTJ bo\u2018limi mas\u2019uli yoki tarbiyachi ham imzolaydi.')
sign(d, [('ADU sport klubi raisi o\u2018rinbosari:', 'X.Madaminov'), ('__________ fakulteti dekani:', ''), ('__________ fakulteti dekan o\u02bbrinbosari:', ''), ('__________ fakulteti tyutori:', ''), ('Mas\u2019ul professor-o\u02bbqituvchi:', ''), ('Universitet profilaktika inspektori:', ''), ('TTJ bo\u2018limi mas\u2019uli yoki tarbiyachi (TTJda yashasa):', '')])
photos(d, 4, '(Ma\u2019lumotnomada ko\u2018rsatilgan ma\u2019lumot bo\u2018yicha mas\u2019ullar bilan birga tushgan 1 donadan rasm; TTJ yoki ijara xonasining namunaviy fotolavhalari ham ilova qilinadi)', ['[Sana]. Universitet sport zali. Talaba sport klubi raisi o‘rinbosari bilan.','[Sana]. [Joy]. Talaba dekan o‘rinbosari yoki tyutor bilan, musobaqa yoki mashg‘ulot paytida.','[Sana]. TTJ yoki ijara xonadoni, xona umumiy ko‘rinishi: toza, saranjom.','[Sana]. TTJ yoki ijara xonadoni, yotoq va o‘quv joyi.'])
save(d, '10-sport-malumotnoma.docx')
print('ok')
