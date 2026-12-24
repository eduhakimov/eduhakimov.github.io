# -*- coding: utf-8 -*-
"""haqida/index.html: hikoya uslubidagi elektron CV (vaqt chizig'i bilan). Repo ildizidan:

    py -3.12 -X utf8 _manba/haqida_qurish.py
    py -3.12 -X utf8 _manba/i18n_qurish.py

O'zbekcha matn UZ lug'atida, en/ru/zh tarjimalari T lug'atida. KEEP dagi kalitlarning
tarjimalari _manba/tarjima_*.py dagi HAQIDA lug'atidan saqlab qolinadi. Dastur logotiplari
va ijtimoiy ikonlar index.html dan olinadi.
"""
import io, json, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import xarita_qurish  # 40 ta dastur ro'yxati

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
R = lambda p: io.open(os.path.join(ROOT, p), encoding="utf-8", newline="").read()
W = lambda p, s: io.open(os.path.join(ROOT, p), "w", encoding="utf-8", newline="").write(s)

KEEP = ("alt eye c.b k.lang s.p s.d s.l s.c "
        "a1 a1d a2 a2d a3 a3d a4 a4d a5 a5d a6 a6d "
        # bosh sahifadan ko'chgan profillar va nashrlar (haqida_profillar.html, haqida_nashrlar.html)
        "bn.art bn.open bn.st h.links h.papers k.links k.papers nav.adu nav.awards nav.works papers.sub2 pb.all").split()

UZ = {
 "alt": "Nashrlarda ismning boshqa yozilishlari: Hakimov / Xakimov / Khakimov Baxtiyor (Bahtiyor, Bakhtiyor) Muzaffar o'g'li; Hakimov B.M.",
 "eye": "Hamkorlikka ochiq", "h1": "Hakimov Bahtiyorjon Muzaffar o'g'li",
 "role": "Grafik dizayner, o'qituvchi, kichik tadqiqotchi, fotograf va montaj ustasi",
 "title": "Hakimov Bahtiyorjon Muzaffar o'g'li | Muallif haqida",
 "desc": "Hakimov Bahtiyorjon Muzaffar o'g'li: grafik dizayner, o'qituvchi, kichik tadqiqotchi, fotograf va montaj ustasi. Ilmiy ishlar, loyihalar, dasturlar va sertifikatlar.",
 "c.b": "Telegram'da yozish", "k.tools": "Ishlaydigan dasturlarim", "k.proj": "Platformalarim", "k.lang": "Boshqa tillarda",
 "s.p": "ilmiy maqola va tezis", "s.d": "interaktiv darslik", "s.l": "loyiha", "s.c": "xalqaro sertifikat",
 "a1": "Kompyuter grafikasi", "a1d": "Illustrator, Photoshop, After Effects va Premiere Pro bo'yicha dars va qo'llanmalar.",
 "a2": "2D animatsiyani avtomatlashtirish", "a2d": "After Effects'da personaj animatsiyasi: ifodalar, skriptlar, teskari kinematika.",
 "a3": "UI/UX va HCI", "a3d": "Interfeys dizayni va foydalanuvchi tajribasini baholash (Figma, Sketch, Adobe XD).",
 "a4": "Tasvirga ishlov berish", "a4d": "MATLAB'da binarizatsiya va boshqa usullar.",
 "a5": "SUMO transport simulyatsiyasi", "a5d": "SUMO simulyatori uchun grafik interfeys (GUI).",
 "a6": "Ta'lim texnologiyalari", "a6d": "Interaktiv darsliklar, testlar va o'zbek tilidagi ochiq resurslar.",
 # yangi
 "loc": "Andijon, O'zbekiston",
 "b.mail": "Xat yozish",
 "intro": "Dizayndan boshlab, auditoriyagacha yetib kelgan. Andijon davlat universitetida kompyuter grafikasidan dars beradi va o'zbek tilida bepul o'quv platformalari yaratadi.",
 "h.path": "Faoliyat yo'li", "now": "Hozir",
 "t1": "Birinchi qadamlar", "t1d": "Grafik dizayn bilan shug'ullana boshladi. Bu qiziqish avval kasbga, keyin esa o'qituvchilikka aylandi.",
 "t2": "Universitet", "t2d": "Andijon davlat universitetining «Kompyuter injiniringi (AT-Servis)» yo'nalishiga o'qishga kirdi. Dizayn tajribasiga dasturlash va muhandislik bilimi qo'shildi.",
 "t3": "Kitob va stipendiya", "t3d": "«Kompyuter grafikasi» o'quv qo'llanmasining hammuallifi bo'ldi. 2024/2025-o'quv yilida Beruniy nomidagi davlat stipendiyasiga sazovor bo'ldi.",
 "t4": "Diplom va birinchi rasmiy ish", "t4d": "Bakalavrni tamomladi. Iyun oyidan «Business-House» MChJ xorijiy korxonasida kadrlar bo'limi mudiri bo'lib ishladi.",
 "t5": "Auditoriyaga qaytish", "t5d": "Avgustda Andijon davlat universitetiga o'qituvchi bo'lib keldi. Sentabrdan Sun'iy intellekt va raqamli texnologiyalar fakultetida kompyuter grafikasidan dars beradi.",
 "t6": "Bugun", "t6d": "«Kompyuter tizimlari va ularning dasturiy ta'minoti» magistranti. After Effects'da 2D personaj animatsiyasini avtomatlashtirishni tadqiq qiladi, Lingvix va Tez yozish platformalarini rivojlantiradi.",
 "h.num": "Ishlarim",
 "pf.lvx": "Kompyuter savodxonligi", "pf.lvxd": "72 ta dars, noldan boshlab",
 "pf.uni": "Universitet fanlari", "pf.unid": "Ma'ruza, laboratoriya va testlar",
 "pf.voc": "Lingvix Vocabulary", "pf.vocd": "42 kunlik lug'at kursi",
 "pf.lis": "Lingvix Listening", "pf.lisd": "266 ta tinglash testi",
 "pf.met": "Grammatika Metro", "pf.metd": "Grammatika bekatma-bekat",
 "pf.typ": "Tez yozish", "pf.typd": "Lotin, yangi alifbo va kirill",
 "pf.doc": "Hujjat ustasi", "pf.docd": "Ariza va referat tayyor Word faylda",
 "pf.lib": "Kitob o'qish zali", "pf.libd": "Varaqlab o'qing va belgilang",
 "s.y": "yillik tajriba, 2017-yildan", "s.a": "kompyuter dasturi", "s.g": "guvohnoma",
 "h.apps": "Yaratgan dasturlarim", "apps.p": "Windows uchun yozgan 40 ta dasturim. Nomini bossangiz, imkoniyatlari va ko'rinishi ochiladi.",
 "pr.x": "Universitetda grafik dizayn, mobilografiya, video montaj va axborot xizmati yo'nalishlarida amaliy ishlar ham qilgan.",
 "w1": "Ilmiy ishlar", "w1d": "Maqola, tezis, o'quv qo'llanma va guvohnomalar",
 "w2": "Loyihalar va dasturlar", "w2d": "24 ta loyiha va 40 ta kompyuter dasturi",
 "w3": "Yutuqlar", "w3d": "45 ta xalqaro sertifikat, stipendiya va tanlovlar",
 "w4": "Galereya", "w4d": "Poster, banner va boshqa grafik dizayn ishlari",
 "w5": "Logo va emblemalar", "w5d": "Tashkilot va loyihalar uchun yaratilgan belgilar",
 "w6": "Interaktiv darsliklar", "w6d": "Universitet fanlari va kompyuter savodxonligi",
 "w7": "Qo'llanmalar", "w7d": "HEMIS, IFI, grammatika va Illustrator",
 "w8": "Barcha sahifalar", "w8d": "Butun sayt bitta ro'yxatda, qidiruv bilan",
 "n.prof": "Profillar", "n.proj": "Loyihalar", "n.con": "Aloqa",
 "h.res": "Ilmiy yo'nalishlar",
 "c.h": "Birga ishlaymizmi?",
 "c.t": "Interaktiv darslik, animatsiya yoki dizayn loyihasi bo'yicha yozing.",
}

# yangi kalitlar: (en, ru, zh)
T = {
 "loc": ("Andijan, Uzbekistan", "Андижан, Узбекистан", "乌兹别克斯坦安集延"),
 "b.mail": ("Send an email", "Написать письмо", "发送邮件"),
 "h1": ("Hakimov Bahtiyorjon Muzaffar ugli", "Хакимов Бахтиёржон Музаффар угли", "Hakimov Bahtiyorjon Muzaffar o'g'li"),
 "role": ("Graphic designer, teacher, junior researcher, photographer and video editor", "Графический дизайнер, преподаватель, младший исследователь, фотограф и видеомонтажёр", "平面设计师、教师、初级研究者、摄影师和视频剪辑师"),
 "title": ("Hakimov Bahtiyorjon Muzaffar ugli | About the author", "Хакимов Бахтиёржон Музаффар угли | Об авторе", "Hakimov Bahtiyorjon Muzaffar o'g'li | 关于作者"),
 "desc": ("Hakimov Bahtiyorjon Muzaffar ugli: graphic designer, teacher, junior researcher, photographer and video editor. Research, projects, apps and certificates.", "Хакимов Бахтиёржон Музаффар угли: графический дизайнер, преподаватель, младший исследователь, фотограф и видеомонтажёр. Научные работы, проекты, программы и сертификаты.", "Hakimov Bahtiyorjon Muzaffar o'g'li：平面设计师、教师、初级研究者、摄影师和视频剪辑师。论文、项目、程序与证书。"),
 "k.proj": ("My platforms", "Мои платформы", "我的平台"),
 "intro": ("Started in design and ended up in the classroom. Teaches computer graphics at Andijan State University and builds free learning platforms in Uzbek.", "Начал с дизайна и пришёл в аудиторию. Преподаёт компьютерную графику в Андижанском государственном университете и создаёт бесплатные учебные платформы на узбекском языке.", "从设计起步，走上讲台。在安集延国立大学讲授计算机图形学，并用乌兹别克语创建免费的学习平台。"),
 "pf.lvx": ("Computer literacy", "Компьютерная грамотность", "计算机基础"), "pf.lvxd": ("72 lessons from scratch", "72 урока с нуля", "72 节零基础课程"),
 "pf.uni": ("University subjects", "Университетские предметы", "大学课程"), "pf.unid": ("Lectures, labs and tests", "Лекции, лабораторные и тесты", "讲座、实验与测试"),
 "pf.voc": ("Lingvix Vocabulary", "Lingvix Vocabulary", "Lingvix Vocabulary"), "pf.vocd": ("A 42-day vocabulary course", "42-дневный курс лексики", "42 天词汇课程"),
 "pf.lis": ("Lingvix Listening", "Lingvix Listening", "Lingvix Listening"), "pf.lisd": ("266 listening tests", "266 тестов на аудирование", "266 套听力测试"),
 "pf.met": ("Grammatika Metro", "Grammatika Metro", "Grammatika Metro"), "pf.metd": ("Grammar, station by station", "Грамматика по станциям", "一站一站学语法"),
 "pf.typ": ("Typing trainer", "Тренажёр набора", "打字练习"), "pf.typd": ("Latin, new alphabet and Cyrillic", "Латиница, новый алфавит, кириллица", "拉丁、新字母与西里尔"),
 "pf.doc": ("Document maker", "Мастер документов", "文档助手"), "pf.docd": ("Applications and essays as Word files", "Заявления и рефераты в Word", "申请书与论文生成 Word 文件"),
 "pf.lib": ("Reading room", "Читальный зал", "阅览室"), "pf.libd": ("Turn pages and highlight", "Листайте и выделяйте", "翻页阅读并标注"),
 "h.path": ("Career path", "Профессиональный путь", "职业历程"),
 "now": ("Now", "Сейчас", "现在"),
 "t1": ("First steps", "Первые шаги", "起步"),
 "t1d": ("Took up graphic design. The interest first became a profession and later turned into teaching.",
         "Начал заниматься графическим дизайном. Увлечение сначала стало профессией, а затем — преподаванием.",
         "开始从事平面设计。这份兴趣先成为职业，后来又变成了教学。"),
 "t2": ("University", "Университет", "大学"),
 "t2d": ("Entered the Computer Engineering (IT Service) programme at Andijan State University. Programming and engineering knowledge joined the design experience.",
         "Поступил в Андижанский государственный университет на направление «Компьютерный инжиниринг (ИТ-сервис)». К опыту дизайна добавились программирование и инженерные знания.",
         "考入安集延国立大学“计算机工程（IT 服务）”专业。在设计经验之上增加了编程与工程知识。"),
 "t3": ("A book and a scholarship", "Книга и стипендия", "教材与奖学金"),
 "t3d": ("Became a co-author of the textbook «Computer Graphics». In the 2024/2025 academic year he was awarded the Beruniy State Scholarship.",
         "Стал соавтором учебного пособия «Компьютерная графика». В 2024/2025 учебном году удостоен государственной стипендии имени Беруни.",
         "成为教材《计算机图形学》的合著者。2024/2025 学年获得比鲁尼国家奖学金。"),
 "t4": ("Diploma and first official job", "Диплом и первая официальная работа", "毕业与第一份正式工作"),
 "t4d": ("Completed his bachelor's degree. From June he worked as head of the HR department at the foreign enterprise Business-House LLC.",
         "Окончил бакалавриат. С июня работал начальником отдела кадров в иностранном предприятии ООО «Business-House».",
         "本科毕业。自六月起在外资企业 Business-House 有限责任公司担任人事部主任。"),
 "t5": ("Back to the classroom", "Возвращение в аудиторию", "回到课堂"),
 "t5d": ("In August he joined Andijan State University as a lecturer. Since September he has taught computer graphics at the Faculty of Artificial Intelligence and Digital Technologies.",
         "В августе пришёл преподавателем в Андижанский государственный университет. С сентября преподаёт компьютерную графику на факультете искусственного интеллекта и цифровых технологий.",
         "八月加入安集延国立大学任讲师。自九月起在人工智能与数字技术学院讲授计算机图形学。"),
 "t6": ("Today", "Сегодня", "今天"),
 "t6d": ("Master's student in Computer Systems and Their Software. Researches the automation of 2D character animation in After Effects and develops the Lingvix and Tez yozish platforms.",
         "Магистрант направления «Компьютерные системы и их программное обеспечение». Исследует автоматизацию 2D-анимации персонажей в After Effects, развивает платформы Lingvix и Tez yozish.",
         "“计算机系统及其软件”专业硕士研究生。研究 After Effects 中二维角色动画的自动化，并持续开发 Lingvix 和 Tez yozish 平台。"),
 "h.num": ("My work", "Мои работы", "我的作品"),
 "s.y": ("years of experience, since 2017", "лет опыта, с 2017 года", "年经验，始于 2017 年"), "s.a": ("desktop apps", "программ для компьютера", "个桌面程序"), "s.g": ("registration certificates", "свидетельств о регистрации", "项登记证书"),
 "k.tools": ("Software I use", "Программы, с которыми работаю", "我使用的软件"),
 "h.apps": ("Apps I built", "Созданные мной программы", "我开发的程序"), "apps.p": ("40 apps I wrote for Windows. Select a name to see its features and screenshots.", "40 программ для Windows. Нажмите на название, чтобы увидеть возможности и снимки экрана.", "我为 Windows 编写的 40 个程序。点击名称可查看功能和截图。"),
 "pr.x": ("At the university he has also done practical work in graphic design, mobile photography, video editing and the information service.", "В университете также занимался практической работой по графическому дизайну, мобилографии, видеомонтажу и в информационной службе.", "在大学期间还从事过平面设计、手机摄影、视频剪辑和信息服务方面的实践工作。"),
 "w1": ("Research", "Научные работы", "科研成果"), "w1d": ("Papers, abstracts, a textbook and certificates of registration", "Статьи, тезисы, учебное пособие и свидетельства", "论文、摘要、教材和登记证书"),
 "w2": ("Projects and apps", "Проекты и программы", "项目与程序"), "w2d": ("24 projects and 40 desktop apps", "24 проекта и 40 программ для компьютера", "24 个项目和 40 个桌面程序"),
 "w3": ("Achievements", "Достижения", "成就"), "w3d": ("45 international certificates, a scholarship and contests", "45 международных сертификатов, стипендия и конкурсы", "45 份国际证书、奖学金和竞赛"),
 "w4": ("Gallery", "Галерея", "作品集"), "w4d": ("Posters, banners and other graphic design work", "Постеры, баннеры и другие работы по графическому дизайну", "海报、横幅及其他平面设计作品"),
 "w5": ("Logos and emblems", "Логотипы и эмблемы", "标志与徽章"), "w5d": ("Marks created for organisations and projects", "Знаки для организаций и проектов", "为机构和项目设计的标识"),
 "w6": ("Interactive courses", "Интерактивные курсы", "互动课程"), "w6d": ("University subjects and computer literacy", "Университетские предметы и компьютерная грамотность", "大学课程与计算机基础"),
 "w7": ("Guides", "Руководства", "指南"), "w7d": ("HEMIS, IFI, grammar and Illustrator", "HEMIS, IFI, грамматика и Illustrator", "HEMIS、IFI、语法和 Illustrator"),
 "w8": ("All pages", "Все страницы", "全部页面"), "w8d": ("The whole site in one searchable list", "Весь сайт одним списком с поиском", "整个网站的可搜索列表"),
 "n.prof": ("Profiles", "Профили", "主页"), "n.proj": ("Projects", "Проекты", "项目"), "n.con": ("Contact", "Контакты", "联系"),
 "h.res": ("Research areas", "Научные направления", "研究方向"),
 "c.h": ("Shall we work together?", "Поработаем вместе?", "一起合作吗？"),
 "c.t": ("Write to me about an interactive textbook, animation or design project.",
         "Напишите по поводу интерактивного учебника, анимации или дизайн-проекта.",
         "欢迎就互动教材、动画或设计项目与我联系。"),
}

IC = {  # vaqt chizig'i belgilari (24x24, chiziqli)
 "pen": '<path d="M12 3l4 9-4 9-4-9z"/><path d="M12 3v9"/><circle cx="12" cy="12" r="1.4"/>',
 "cap": '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c2 2 10 2 12 0v-4.5"/><path d="M22 9v5"/>',
 "book": '<path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/><path d="M9 8h7M9 12h5"/>',
 "case": '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
 "board": '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/><path d="M7 12l3-3 3 2 4-4"/>',
 "spark": '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="M12 8l1.5 2.5L16 12l-2.5 1.5L12 16l-1.5-2.5L8 12l2.5-1.5z"/>',
}
TL = [("2017", "t1", "pen"), ("2021", "t2", "cap"), ("2024", "t3", "book"),
      ("2025", "t4", "case"), ("2026", "t5", "board"), (None, "t6", "spark")]

CSS = r"""<style>/*cv*/
.cv{max-width:1080px;margin:0 auto;padding:40px 20px 80px;overflow-x:clip}
.cv h2{margin:0 0 8px;font:800 clamp(24px,3.4vw,34px)/1.1 var(--fd);letter-spacing:-.03em}
.cv p{margin:0}
.hr0{display:grid;grid-template-columns:1fr auto;gap:48px;align-items:center;padding:20px 0 44px}
.av{display:inline-flex;align-items:center;gap:8px;padding:7px 13px;border:1px solid var(--line2);border-radius:999px;font:600 12.5px/1 var(--fb);color:var(--mut)}
.av:before{content:"";width:8px;height:8px;border-radius:50%;background:#3ddc84;box-shadow:0 0 0 4px rgba(61,220,132,.15)}
.hr0 h1{margin:18px 0 14px;font:800 clamp(32px,5.2vw,58px)/1.04 var(--fd);letter-spacing:-.04em}
.hr0 .role{font:600 clamp(16px,2vw,20px)/1.4 var(--fb);color:var(--acct);max-width:30em}
.hr0 .loc{margin-top:8px;color:var(--mut);font-size:14.5px;display:flex;align-items:center;gap:7px}
.hr0 .loc svg{width:15px;height:15px;flex:none}
.act{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:26px}
.soc2{display:flex;gap:8px;margin-left:6px}
.soc2 a{display:grid;place-items:center;width:42px;height:42px;border:1px solid var(--line2);border-radius:13px;color:var(--mut);transition:color .15s,border-color .15s}
.soc2 a:hover{color:var(--b,var(--acc));border-color:var(--b,var(--acc))}.soc2 svg{width:18px;height:18px;fill:currentColor}
.pf{position:relative;width:min(300px,30vw);aspect-ratio:4/5;margin-right:22px}
.pf:before{content:"";position:absolute;inset:-18px -18px 26px 26px;border-radius:36px;background:linear-gradient(140deg,var(--acc),var(--acc2));opacity:.9}
.pf:after{content:"";position:absolute;left:-22px;bottom:-22px;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle at 30% 30%,transparent 58%,var(--line2) 59%,var(--line2) 61%,transparent 62%),repeating-radial-gradient(circle,var(--line2) 0 1px,transparent 1px 12px);opacity:.8;z-index:-1}
.pf img{position:relative;width:100%;height:100%;object-fit:cover;border-radius:30px;display:block;box-shadow:0 30px 60px -20px rgba(0,0,0,.6)}
.intro{max-width:46em;padding:26px 0 0;border-top:1px solid var(--line);font-size:18px;line-height:1.7;color:var(--mut);text-wrap:pretty}
.intro b{color:var(--fg)}
/* vaqt chizig'i */
.path{padding:72px 0 30px}
.tl{list-style:none;margin:44px 0 0;padding:0;position:relative}
.tl:before,.tl i.fill{content:"";position:absolute;left:50%;top:0;bottom:0;width:2px;margin-left:-1px;background:var(--line2);border-radius:2px}
.tl i.fill{bottom:auto;height:0;background:linear-gradient(var(--acc),var(--acc2));box-shadow:0 0 18px var(--acc)}
.tl li{position:relative;display:grid;grid-template-columns:1fr 76px 1fr;align-items:center;min-height:190px}
.tl .yr{font:800 clamp(56px,9vw,112px)/1 var(--fd);letter-spacing:-.05em;color:transparent;-webkit-text-stroke:1.5px var(--line2);text-align:right;padding-right:26px;transition:-webkit-text-stroke-color .5s,color .5s;user-select:none}
.tl .nd{justify-self:center;display:grid;place-items:center;width:56px;height:56px;border-radius:18px;background:var(--card);border:1.5px solid var(--line2);color:var(--mut);position:relative;z-index:1;transition:all .45s}
.tl .nd svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.tl .tx{padding:22px 0 22px 26px}
.tl .tx b{display:block;margin-bottom:8px;font:700 19px/1.25 var(--fd);letter-spacing:-.02em}
.tl .tx p{color:var(--mut);font-size:15px;line-height:1.75;max-width:30em;text-align:justify;hyphens:auto}
.tl li:nth-child(odd) .yr{order:3;text-align:left;padding:0 0 0 26px}
.tl li:nth-child(odd) .tx{order:1;padding:22px 26px 22px 0;justify-self:end}
.tl li:nth-child(odd) .nd{order:2}
.tl li.lit .yr{-webkit-text-stroke-color:var(--acc);color:color-mix(in srgb,var(--acc) 14%,transparent)}
.tl li.lit .nd{border-color:var(--acc);color:var(--accfg);background:linear-gradient(135deg,var(--acc),var(--acc2));box-shadow:0 10px 30px -8px var(--acc);transform:rotate(-6deg)}
.tl li.cur .yr{font-size:clamp(40px,6.4vw,78px)}
.tl li.cur .nd{border-radius:50%}
.tl li.cur.lit .nd{animation:pl 2.4s ease-out infinite}
@keyframes pl{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--acc) 55%,transparent)}100%{box-shadow:0 0 0 22px transparent}}
/* natijalar */
.bl{padding:64px 0 0}
.hb{margin-top:28px;padding:40px;border-radius:30px;position:relative;overflow:hidden}
.hbp{margin-top:52px;background:linear-gradient(120deg,var(--acct),color-mix(in srgb,var(--acct) 78%,var(--acc)));color:var(--accfg);box-shadow:0 30px 70px -34px var(--acc)}
.hbp h2,.hbw h2{font-size:clamp(28px,4.2vw,46px)}
.pfs{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:26px}
.pfs a{display:flex;flex-direction:column;justify-content:space-between;gap:26px;min-height:132px;box-sizing:border-box;padding:18px;border-radius:18px;background:color-mix(in srgb,var(--accfg) 11%,transparent);color:inherit;text-decoration:none;transition:background .2s,color .2s}
.pfs b{font:700 17px/1.25 var(--fd);letter-spacing:-.025em;overflow-wrap:anywhere}.pfs span{font:600 14px/1.4 var(--fb)}
.pfs a:hover,.pfs a:focus-visible{background:var(--accfg);color:var(--acct)}
.hbw{background:radial-gradient(110% 130% at 0 0,color-mix(in srgb,var(--acc) 22%,transparent),transparent 58%),var(--card);border:1px solid color-mix(in srgb,var(--acc) 45%,var(--line))}
.stt{display:grid;grid-template-columns:repeat(7,1fr);gap:0 22px;margin-top:40px}
.stt a{color:var(--fg);text-decoration:none}.stt b{display:block;font:800 clamp(30px,3.6vw,42px)/1 var(--fd);letter-spacing:-.04em;transition:color .2s}
.stt span{display:block;margin-top:9px;color:var(--mut);font-size:13.5px;line-height:1.4;text-wrap:balance}.stt a:hover b{color:var(--acct)}
.aps{list-style:none;margin:20px 0 0;padding:0;columns:3;column-gap:32px}.aps li{break-inside:avoid}
.aps a{display:block;padding:8px 0;color:var(--fg);font:500 15px/1.4 var(--fb);text-decoration:none}.aps a:hover{color:var(--acct);text-decoration:underline;text-underline-offset:4px}
.cv section[id]{scroll-margin-top:80px}a.tlx{text-decoration:none;color:inherit;transition:border-color .2s}a.tlx:hover{border-color:var(--acc)}
.wk{display:grid;grid-template-columns:1fr 1fr;column-gap:48px;margin-top:22px}
.wk a{display:grid;grid-template-columns:1fr auto;gap:5px 16px;align-items:baseline;padding:20px 0;border-top:1px solid var(--line);color:var(--fg);text-decoration:none}
.wk b{font:700 20px/1.2 var(--fd);letter-spacing:-.025em;transition:color .2s}
.wk em{font:700 20px/1 var(--fd);font-style:normal;color:var(--acct)}
.wk span{grid-column:1/3;color:var(--mut);font-size:14.5px;line-height:1.5}
.wk a:hover b{color:var(--acct)}
.ac{margin-top:16px;color:var(--mut);font-size:14.5px}
.two{display:grid;grid-template-columns:1.15fr .85fr;gap:56px}
.res{list-style:none;margin:24px 0 0;padding:0}
.res li{display:grid;grid-template-columns:34px 1fr;gap:4px 14px;padding:16px 0;border-top:1px solid var(--line)}
.res li:before{content:"";grid-row:span 2;width:10px;height:10px;margin:6px 0 0 4px;border-radius:3px;background:linear-gradient(135deg,var(--acc),var(--acc2));transform:rotate(45deg)}
.res b{font-size:16px}.res span{grid-column:2;color:var(--mut);font-size:14px;line-height:1.6}
.tls{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:24px}
.tlx{display:grid;justify-items:center;gap:8px;padding:14px 4px 11px;border:1px solid var(--line);border-radius:16px;background:var(--card)}
.tlx i{width:34px;height:34px;display:block}.tlx svg{width:100%;height:100%;display:block}
.tlx span{font-size:11px;color:var(--mut);text-align:center;line-height:1.2}
.ctc{margin-top:72px;padding:40px;border-radius:28px;display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:space-between;background:radial-gradient(120% 160% at 100% 0,color-mix(in srgb,var(--acc) 26%,transparent),transparent 60%),var(--card);border:1px solid var(--line)}
.ctc p{margin-top:8px;color:var(--mut);font-size:15px}
.ctc .act{margin:0}
.oth{margin-top:40px;border-top:1px solid var(--line);padding-top:18px}
.oth summary{cursor:pointer;font:600 14px/1.4 var(--fb);color:var(--mut)}
.oth summary:hover{color:var(--fg)}
.oth .lng{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:18px}
.oth .lng p{font-size:13.5px;line-height:1.7;color:var(--mut)}
.oth .lng b{display:block;margin-bottom:6px;color:var(--fg);font-size:13px}
.oth .alt{margin-top:16px;font-size:13px;color:var(--mut)}
.cv a:focus-visible,.oth summary:focus-visible{outline:2px solid var(--acc);outline-offset:3px;border-radius:8px}
@media(max-width:860px){
 .hr0{grid-template-columns:1fr;gap:34px}.pf{order:-1;width:min(46%,180px);margin:6px 0 0 18px}.pf:before{inset:-12px -12px 18px 18px;border-radius:26px}.pf img{border-radius:22px}.pf:after{width:84px;height:84px;left:-16px;bottom:-16px}
 .soc2{margin-left:0;width:100%}
 .tl:before,.tl i.fill{left:27px}
 .tl li,.tl li:nth-child(odd){grid-template-columns:56px 1fr;grid-template-rows:auto auto;align-items:start;min-height:0;padding-bottom:34px}
 .tl .nd,.tl li:nth-child(odd) .nd{order:0;grid-row:1/3}
 .tl .yr,.tl li:nth-child(odd) .yr{order:0;text-align:left;padding:0 0 0 18px;font-size:44px}
 .tl li.cur .yr{font-size:34px}
 .tl .tx,.tl li:nth-child(odd) .tx{order:0;grid-column:2;padding:8px 0 0 18px;justify-self:start}
 .hb{padding:26px 20px;border-radius:24px}.hbp{margin-top:40px}.pfs{grid-template-columns:1fr 1fr;gap:9px}.pfs a{padding:14px;min-height:126px;gap:16px}.pfs b{font-size:14.5px}.pfs span{font-size:13px}.stt{grid-template-columns:repeat(2,1fr);gap:24px 18px}.aps{columns:1}.aps a{padding:10px 0}.wk{grid-template-columns:1fr}.wk a{padding:17px 0}.two{grid-template-columns:1fr;gap:56px}
 .ctc{padding:28px 22px}.oth .lng{grid-template-columns:1fr}
 .intro{font-size:16px;line-height:1.75}.path{padding-top:52px}.tl{margin-top:30px}.tl .tx p{text-align:left;hyphens:manual}
}
@media(prefers-reduced-motion:reduce){.tl li.cur.lit .nd{animation:none}.tl .nd,.tl .yr{transition:none}}
</style>"""

JS = """<script>(function(){var y=document.getElementById('tjYil');if(y)y.textContent=(new Date().getFullYear()-2017)+'+';var tl=document.querySelector('.tl');if(!tl)return;var f=tl.querySelector('.fill'),li=[].slice.call(tl.querySelectorAll('li'));
function u(){var r=tl.getBoundingClientRect(),m=innerHeight*.62,h=Math.max(0,Math.min(r.height,m-r.top));f.style.height=h+'px';
li.forEach(function(e){var n=e.querySelector('.nd').getBoundingClientRect();e.classList.toggle('lit',n.top+n.height/2<m)})}
addEventListener('scroll',u,{passive:true});addEventListener('resize',u);u()})();</script>
"""


def k(key):
    return f'data-i18n="hq.{key}"'


def build():
    old = R("haqida/index.html")
    head = old[:old.index('<header class="top">')]
    head = re.sub(r"<style>/\*cv\*/.*?</style>", "", head, flags=re.S)
    hd = old[old.index('<header class="top">'):old.index("<main")]
    foot = old[old.index('<footer class="foot">'):]
    foot = re.sub(r"<script>\(function\(\)\{var (?:tl|y)=.*?</script>\n?", "", foot, flags=re.S)
    lang_ps = io.open(os.path.join(HERE, "haqida_tillar.html"), encoding="utf-8").read()

    idx = R("index.html")
    t = idx[idx.index('<div class="tools">'):]
    t = t[:t.index("</section>")]
    tiles = []
    for it in re.findall(r'<(?:a|div) class="tool.*?</(?:a|div)>', t, re.S):
        svg = re.search(r"<svg.*?</svg>", it, re.S).group(0)
        name = re.search(r"</i>([^<]+)", it).group(1).strip()
        u = re.match(r'<a[^>]*href="([^"]+)"', it)
        if u:
            u = u.group(1) if u.group(1).startswith("http") else "../" + u.group(1)
            tiles.append(f'<a class="tlx" href="{u}"><i>{svg}</i><span>{name}</span></a>')
        else:
            tiles.append(f'<div class="tlx"><i>{svg}</i><span>{name}</span></div>')
    f = idx[idx.index('<footer class="foot">'):]
    soc = {m.group(2): m.group(0) for m in re.finditer(
        r'<a href="([^"]+)" aria-label="([^"]+)" style="--b:([^"]+)">(<svg.*?</svg>)</a>', f, re.S)}
    hero_soc = "".join(soc[x] for x in ("GitHub", "LinkedIn", "ORCID", "YouTube") if x in soc)

    pin = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500000c0 5.3 7 11.5 7 11.5z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'
    tl = ""
    for y, key, ic in TL:
        yr = y if y else f'<span {k("now")}>{UZ["now"]}</span>'
        tl += (f'<li{"" if y else " class=cur"}><div class="yr" aria-hidden="{"false" if not y else "true"}">{yr}</div>'
               f'<div class="nd"><svg viewBox="0 0 24 24" aria-hidden="true">{IC[ic]}</svg></div>'
               f'<div class="tx"><b>{"<span class=\"sr\">" + y + ": </span>" if y else ""}<span {k(key)}>{UZ[key]}</span></b>'
               f'<p {k(key + "d")}>{UZ[key + "d"]}</p></div></li>')
    tl = tl.replace('<span class="sr">', '<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">')
    st = "".join(f'<a href="{u}"><b{" id=tjYil" if x == "s.y" else ""}>{n}</b><span {k(x)}>{UZ[x]}</span></a>' for n, x, u in (
        ("9+", "s.y", "#yol"), ("47", "s.p", "../ilmiy-ishlar/"), ("29", "s.d", "../#darsliklar"), ("24", "s.l", "../ishlar/"),
        ("40", "s.a", "#dasturlarim"), ("45", "s.c", "../yutuqlar/"), ("6", "s.g", "../ilmiy-ishlar/")))
    apps = "".join(xarita_qurish.loyihalar()[1]).replace('href="/ishlar/', 'href="../ishlar/')
    works = "".join(f'<a href="{u}"><b {k(x)}>{UZ[x]}</b>{"<em>" + n + "</em>" if n else ""}<span {k(x + "d")}>{UZ[x + "d"]}</span></a>' for x, u, n in (
        ("w1", "../ilmiy-ishlar/", "54"), ("w2", "../ishlar/", "64"), ("w3", "../yutuqlar/", "45"), ("w4", "../galereya/", ""),
        ("w5", "../ishlar/logolar.html", ""), ("w6", "../#darsliklar", "29"), ("w7", "../qollanmalar/", ""), ("w8", "../xarita/", "")))
    nav = '<nav class="tn">' + "".join(f'<a href="{u}" {k(x)}>{UZ[x]}</a>' for x, u in (
        ("w1", "../ilmiy-ishlar/"), ("n.proj", "../ishlar/"), ("w3", "../yutuqlar/"), ("w4", "../galereya/"),
        ("n.prof", "#profillar"), ("n.con", "#aloqa"))) + "</nav>"
    hd = re.sub(r'<nav class="tn">.*?</nav>', "", hd, flags=re.S).replace('<div class="tr">', nav + '<div class="tr">', 1).replace("<span>Bahtiyorjon Hakimov</span>", "<span>Eduhakimov</span>")
    res = "".join(f'<li><b {k("a%d" % i)}>{UZ["a%d" % i]}</b><span {k("a%dd" % i)}>{UZ["a%dd" % i]}</span></li>' for i in range(1, 7))
    pj = "".join(f'<a href="{u}"><b {k("pf." + x)}>{UZ["pf." + x]}</b><span {k("pf." + x + "d")}>{UZ["pf." + x + "d"]}</span></a>' for x, u in (
        ("lvx", "../savodxonlik/"), ("uni", "../#darsliklar"), ("voc", "../lingvix-vocabulary/"), ("lis", "../lingvix-listening/"), ("met", "../grammatika-metro/"), ("typ", "../tez-yozish/"), ("doc", "../hujjat-ustasi/"), ("lib", "../kutubxona/")))
    mail = f'<a class="btn btn-p" href="mailto:eduhakimov@gmail.com" {k("b.mail")}>{UZ["b.mail"]}</a>'
    tg = f'<a class="btn btn-g" href="https://t.me/GrafikDizayn_Hakimov" {k("c.b")}>{UZ["c.b"]}</a>'

    body = f'''<main class="cv">
<section class="hr0"><div><span class="av" {k("eye")}>{UZ["eye"]}</span>
<h1 {k("h1")}>{UZ["h1"]}</h1><p class="role" {k("role")}>{UZ["role"]}</p>
<p class="loc">{pin}<span {k("loc")}>{UZ["loc"]}</span></p>
<div class="act">{mail}{tg}<div class="soc2">{hero_soc}</div></div></div>
<div class="pf"><img src="../photo.jpg" alt="Bahtiyorjon Hakimov" width="400" height="500"></div></section>
<p class="intro" {k("intro")}>{UZ["intro"]}</p>
<div class="stt">{st}</div>
<section class="hb hbp" id="platformalar"><h2 {k("k.proj")}>{UZ["k.proj"]}</h2><div class="pfs">{pj}</div></section>
<section class="hb hbw" id="ishlarim"><h2 {k("h.num")}>{UZ["h.num"]}</h2><div class="wk">{works}</div></section>
{R("_manba/haqida_nashrlar.html")}{R("_manba/haqida_profillar.html")}<section class="bl" id="dasturlarim"><h2 {k("h.apps")}>{UZ["h.apps"]}</h2><p class="ac" {k("apps.p")}>{UZ["apps.p"]}</p><ul class="aps">{apps}</ul></section>
<section class="path" id="yol"><h2 {k("h.path")}>{UZ["h.path"]}</h2><ol class="tl"><i class="fill" aria-hidden="true"></i>{tl}</ol><p class="ac" {k("pr.x")}>{UZ["pr.x"]}</p></section>
<div class="bl two"><section><h2 {k("h.res")}>{UZ["h.res"]}</h2><ul class="res">{res}</ul></section>
<section><h2 {k("k.tools")}>{UZ["k.tools"]}</h2><div class="tls">{"".join(tiles)}</div></section></div>
{R("_manba/haqida_oyinlar.html")}<section class="ctc" id="aloqa"><div><h2 {k("c.h")}>{UZ["c.h"]}</h2><p {k("c.t")}>{UZ["c.t"]}</p></div><div class="act">{mail}{tg}</div></section>
<details class="oth"><summary {k("k.lang")}>{UZ["k.lang"]}</summary><div class="lng">{lang_ps}</div><p class="alt" {k("alt")}>{UZ["alt"]}</p></details>
</main>
'''
    head = re.sub(r'(data-i18n-attr="content:hq\.desc" content=")[^"]*', lambda m: m.group(1) + UZ["desc"], head)
    head = (head.replace("Lecturer, researcher, web developer and designer", "Graphic designer, lecturer, junior researcher, photographer and video editor")
            .replace("researcher, web developer, designer and author", "graphic designer, junior researcher, photographer, video editor and author")
            .replace('"Web development", ', "").replace('{"@type": "Occupation", "name": "Web developer"}', '{"@type": "Occupation", "name": "Photographer and video editor"}'))
    head = head.replace("</head>", CSS + "</head>")
    head = re.sub(r"<title[^>]*>.*?</title>", lambda m: f'<title {k("title")}>{UZ["title"]}</title>', head, flags=re.S)
    foot = foot.replace("</body>", JS + "</body>") if "</body>" in foot else foot + JS
    if "oyinlar/oyinlar.js" not in foot:  # Steam kutubxonasi (haqida_oyinlar.html)
        oy = '<link rel="stylesheet" href="/oyinlar/oyinlar.css?v=11"><script src="/oyinlar/oyinlar.js?v=10"></script>\n'
        foot = foot.replace("</body>", oy + "</body>") if "</body>" in foot else foot + oy
    out = head + hd + body + foot
    if "i18n/xarita.js" not in out:  # dastur nomlarining tarjimasi
        out = out.replace('<script src="../i18n/haqida.js"', '<script src="../i18n/xarita.js"></script><script src="../i18n/haqida.js"', 1)
    W("haqida/index.html", out)

    for l, i in (("en", 0), ("ru", 1), ("zh", 2)):
        pth = f"_manba/tarjima_{l}.py"
        s = R(pth)
        ns = {}
        exec(compile(s, pth, "exec"), ns)
        o = ns["HAQIDA"]
        d = {key: o[key] for key in KEEP}
        d.update({key: v[i] for key, v in T.items()})
        j = s.index("\nHAQIDA = ")
        W(pth, s[:j] + "\nHAQIDA = " + json.dumps(d, ensure_ascii=False, indent=4) + "\n")


if __name__ == "__main__":
    build()
    print("haqida/index.html tayyor")
