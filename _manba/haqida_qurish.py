# -*- coding: utf-8 -*-
"""haqida/index.html (elektron CV) sahifasini yig'adi. Repo ildizidan:

    py -3.12 -X utf8 _manba/haqida_qurish.py
    py -3.12 -X utf8 _manba/i18n_qurish.py

O'zbekcha matn shu faylda (HTML ichida), en/ru/zh tarjimalari TR lug'atida; ular
_manba/tarjima_{en,ru,zh}.py dagi HAQIDA lug'atiga qo'shiladi. Asboblar logotiplari va
ijtimoiy ikonlar index.html dan olinadi (qayta chizilmaydi).
"""
import io, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
R = lambda p: io.open(os.path.join(ROOT, p), encoding="utf-8", newline="").read()
W = lambda p, s: io.open(os.path.join(ROOT, p), "w", encoding="utf-8", newline="").write(s)

# --- yangi kalitlar: (en, ru, zh)
T = {
 "h1": ("Bahtiyorjon Hakimov", "Бахтиёржон Хакимов", "Bahtiyorjon Hakimov"),
 "eye": ("Open to collaboration", "Открыт к сотрудничеству", "欢迎合作"),
 "role": ("Computer graphics lecturer, researcher, web developer and designer",
          "Преподаватель компьютерной графики, исследователь, веб-разработчик и дизайнер",
          "计算机图形学讲师、研究者、网页开发者与设计师"),
 "lead": ("Teaches computer graphics at Andijan State University, researches automation of 2D animation and creates free educational platforms in Uzbek.",
          "Преподаёт компьютерную графику в Андижанском государственном университете, изучает автоматизацию 2D-анимации и создаёт открытые образовательные платформы на узбекском языке.",
          "在安集延国立大学讲授计算机图形学，研究二维动画自动化，并创建乌兹别克语的开放教育平台。"),
 "b1": ("View works", "Смотреть работы", "查看作品"),
 "b2": ("Contact", "Связаться", "联系"),
 "s.y": ("years of experience", "лет опыта", "年经验"),
 "s.p": ("papers and theses", "научных работ", "篇论文与摘要"),
 "s.d": ("interactive textbooks", "интерактивных учебников", "本互动教材"),
 "s.l": ("projects", "проектов", "个项目"),
 "s.c": ("international certificates", "международных сертификатов", "项国际证书"),
 "k.about": ("About", "Обо мне", "简介"),
 "k.tools": ("Software", "Программы", "软件"),
 "k.areas": ("Areas", "Направления", "方向"),
 "k.proj": ("Platforms", "Платформы", "平台"),
 "k.path": ("Career path", "Профессиональный путь", "工作与学习经历"),
 "k.lang": ("In other languages", "На других языках", "其他语言"),
 "a1": ("Computer graphics", "Компьютерная графика", "计算机图形学"),
 "a1d": ("Courses and guides on Illustrator, Photoshop, After Effects and Premiere Pro.", "Курсы и руководства по Illustrator, Photoshop, After Effects и Premiere Pro.", "Illustrator、Photoshop、After Effects 与 Premiere Pro 的课程和指南。"),
 "a2": ("2D animation automation", "Автоматизация 2D-анимации", "二维动画自动化"),
 "a2d": ("Character animation in After Effects: expressions, scripts, inverse kinematics.", "Анимация персонажей в After Effects: выражения, скрипты, обратная кинематика.", "After Effects 中的角色动画：表达式、脚本、反向运动学。"),
 "a3": ("UI/UX and HCI", "UI/UX и HCI", "UI/UX 与人机交互"),
 "a3d": ("Interface design and usability evaluation (Figma, Sketch, Adobe XD).", "Дизайн интерфейсов и оценка удобства (Figma, Sketch, Adobe XD).", "界面设计与可用性评估（Figma、Sketch、Adobe XD）。"),
 "a4": ("Image processing", "Обработка изображений", "图像处理"),
 "a4d": ("Binarization and other methods in MATLAB.", "Бинаризация и другие методы в MATLAB.", "MATLAB 中的二值化及其他方法。"),
 "a5": ("SUMO traffic simulation", "Моделирование трафика SUMO", "SUMO 交通仿真"),
 "a5d": ("Graphical interface (GUI) for the SUMO simulator.", "Графический интерфейс (GUI) для симулятора SUMO.", "SUMO 仿真器的图形界面（GUI）。"),
 "a6": ("Educational technology", "Образовательные технологии", "教育技术"),
 "a6d": ("Interactive textbooks, tests and open resources in Uzbek.", "Интерактивные учебники, тесты и открытые ресурсы на узбекском.", "乌兹别克语的互动教材、测试与开放资源。"),
 "p1": None,
 "pr1": ("Computer literacy", "Компьютерная грамотность", "计算机素养"),
 "pr1d": ("72 interactive lessons with practice, tests and tasks.", "72 интерактивных урока с практикой, тестами и заданиями.", "72 节互动课程，含练习、测试与作业。"),
 "pr2": ("Lingvix", "Lingvix", "Lingvix"),
 "pr2d": ("English: vocabulary, grammar, listening and reading.", "Английский: лексика, грамматика, аудирование и чтение.", "英语：词汇、语法、听力与阅读。"),
 "pr3": ("Typing trainer", "Тренажёр печати", "打字训练器"),
 "pr3d": ("Fast typing in Uzbek: Latin, new alphabet and Cyrillic.", "Быстрая печать на узбекском: латиница, новый алфавит и кириллица.", "乌兹别克语快速打字：拉丁字母、新字母与西里尔字母。"),
 "all": ("All works", "Все работы", "全部作品"),
 "c.h": ("For collaboration and questions", "По вопросам сотрудничества", "合作与咨询"),
 "c.t": ("Open to collaboration on an interactive textbook, animation or design project.", "Открыт к сотрудничеству по интерактивным учебникам, анимации и дизайн-проектам.", "欢迎就互动教材、动画或设计项目开展合作。"),
 "c.b": ("Write on Telegram", "Написать в Telegram", "在 Telegram 联系"),
}
UZ = {
 "title": "Men haqimda – Bahtiyorjon Hakimov | Andijon davlat universiteti",
 "h1": "Bahtiyorjon Hakimov",
 "eye": "Hamkorlikka ochiq",
 "role": "Kompyuter grafikasi o'qituvchisi, tadqiqotchi, veb-dasturchi va dizayner",
 "lead": "Andijon davlat universitetida kompyuter grafikasidan dars beradi, 2D animatsiyani avtomatlashtirish bo'yicha tadqiqot olib boradi va o'zbek tilida ochiq o'quv platformalari yaratadi.",
 "b1": "Ishlarni ko'rish", "b2": "Bog'lanish",
 "s.y": "yillik tajriba", "s.p": "ilmiy maqola va tezis", "s.d": "interaktiv darslik", "s.l": "loyiha", "s.c": "xalqaro sertifikat",
 "k.about": "Haqida", "k.tools": "Dasturlar", "k.areas": "Yo'nalishlar", "k.proj": "Platformalar", "k.path": "Faoliyat yo'li", "k.lang": "Boshqa tillarda",
 "a1": "Kompyuter grafikasi", "a1d": "Illustrator, Photoshop, After Effects va Premiere Pro bo'yicha dars va qo'llanmalar.",
 "a2": "2D animatsiyani avtomatlashtirish", "a2d": "After Effects'da personaj animatsiyasi: ifodalar, skriptlar, teskari kinematika.",
 "a3": "UI/UX va HCI", "a3d": "Interfeys dizayni va foydalanuvchi tajribasini baholash (Figma, Sketch, Adobe XD).",
 "a4": "Tasvirga ishlov berish", "a4d": "MATLAB'da binarizatsiya va boshqa usullar.",
 "a5": "SUMO transport simulyatsiyasi", "a5d": "SUMO simulyatori uchun grafik interfeys (GUI).",
 "a6": "Ta'lim texnologiyalari", "a6d": "Interaktiv darsliklar, testlar va o'zbek tilidagi ochiq resurslar.",
 "pr1": "Kompyuter savodxonligi", "pr1d": "72 ta interaktiv dars: tajriba, test va vazifalar.",
 "pr2": "Lingvix", "pr2d": "Ingliz tili: lug'at, grammatika, listening va reading.",
 "pr3": "Tez yozish trenajyori", "pr3d": "O'zbek tilida tez yozish: lotin, yangi alifbo va kirill.",
 "all": "Barcha ishlar",
 "c.h": "Hamkorlik va savollar uchun", "c.t": "Interaktiv darslik, animatsiya yoki dizayn loyihasi bo'yicha hamkorlikka ochiqman.",
 "c.b": "Telegram'da yozish",
}
UZ["c.t"] = "Interaktiv darslik, animatsiya yoki dizayn loyihasi bo'yicha hamkorlikka ochiq."


# --- 2026-12-11: tuzatishlar (qisqa asosiy matn, izchil tarjimalar, "hozir" so'zi) ---
PU = {
 "p1": "<b>Bahtiyorjon Hakimov</b> (Hakimov Bahtiyorjon Muzaffar o'g'li) &ndash; Andijon davlat universiteti kompyuter grafikasi o'qituvchisi, tadqiqotchi, veb-dasturchi, dizayner va ta'lim kontenti muallifi. 2017-yildan beri ta'lim va dizayn sohasida ishlaydi. O'zbek tilida bepul interaktiv darsliklar, trenajyorlar va o'quv platformalari yaratadi, materiallarini YouTube, Telegram, Pinterest va GitHub'da ochiq joylaydi.",
 "p2": "<b>Hozir</b> Magistraturada (&laquo;Kompyuter tizimlari va ularning dasturiy ta'minoti&raquo;) o'qiydi; After Effects'da 2D personaj animatsiyasini avtomatlashtirish bo'yicha tadqiqot olib boradi; Lingvix, Tez yozish va interaktiv darsliklarni ishlab chiqadi.",
 "p3": "<b>Maqsad</b> O'zbek tilida bepul va ochiq ta'lim resurslarini yaratish, animatsiya va dizayn jarayonlarini avtomatlashtirish bo'yicha ilmiy natijalarni amaliyotga joriy etish va xalqaro nashrlarda e'lon qilish.",
}
UZ["now"] = "hozir"
T.update({
 "now": ("present", "н.&nbsp;в.", "至今"),
 "p1": ("<b>Bahtiyorjon Hakimov</b> (Hakimov Bahtiyorjon Muzaffar o'g'li) is a computer graphics lecturer at Andijan State University, a researcher, web developer, designer and author of educational content. He has worked in education and design since 2017. He creates free interactive textbooks, trainers and learning platforms in Uzbek and publishes his materials openly on YouTube, Telegram, Pinterest and GitHub.",
        "<b>Бахтиёржон Хакимов</b> (Хакимов Бахтиёржон Музаффар угли) &mdash; преподаватель компьютерной графики Андижанского государственного университета, исследователь, веб-разработчик, дизайнер и автор образовательного контента. Работает в сфере образования и дизайна с 2017 года. Создаёт бесплатные интерактивные учебники, тренажёры и учебные платформы на узбекском языке и открыто публикует материалы на YouTube, в Telegram, Pinterest и GitHub.",
        "<b>Bahtiyorjon Hakimov</b>（Hakimov Bahtiyorjon Muzaffar o'g'li）是安集延国立大学计算机图形学讲师、研究者、网页开发者、设计师和教育内容作者。自2017年起从事教育与设计工作。他用乌兹别克语创建免费的互动教材、训练器和学习平台，并在 YouTube、Telegram、Pinterest 和 GitHub 上公开发布材料。"),
 "p2": ("<b>Now</b> Studies in the master's programme &laquo;Computer Systems and Their Software&raquo;; researches automation of 2D character animation in After Effects; develops Lingvix, Tez yozish and interactive textbooks.",
        "<b>Сейчас</b> Учится в магистратуре (&laquo;Компьютерные системы и их программное обеспечение&raquo;); исследует автоматизацию 2D-анимации персонажей в After Effects; разрабатывает Lingvix, Tez yozish и интерактивные учебники.",
        "<b>目前</b> 就读硕士专业“计算机系统及其软件”；研究 After Effects 中二维角色动画的自动化；开发 Lingvix、Tez yozish 和互动教材。"),
 "p3": ("<b>Goal</b> To create free and open educational resources in Uzbek, to put research results on automating animation and design processes into practice and to publish them in international journals.",
        "<b>Цель</b> Создавать бесплатные и открытые образовательные ресурсы на узбекском языке, внедрять в практику научные результаты по автоматизации процессов анимации и дизайна и публиковать их в международных изданиях.",
        "<b>目标</b> 用乌兹别克语创建免费开放的教育资源，将动画与设计流程自动化的研究成果应用于实践，并在国际刊物上发表。"),
})


def k(key):
    return f'data-i18n="hq.{key}"'


def build():
    old = R("haqida/index.html")
    head = old[:old.index('<header class="top">')]
    head = re.sub(r"<style>/\*cv\*/.*?</style>", "", head, flags=re.S)
    hd = old[old.index('<header class="top">'):old.index('<main class="cv">' if '<main class="cv">' in old else '<div class="w">')]
    foot = old[old.index('<footer class="foot">'):]
    lang_ps = re.search(r'<div class="about" style="margin-top:14px">(<p lang="en">.*?)</div>', old, re.S)
    if lang_ps:
        lang_ps = lang_ps.group(1)
    else:  # tayyor bloklar saqlangan fayldan
        lang_ps = io.open(os.path.join(HERE, "haqida_tillar.html"), encoding="utf-8").read()
    io.open(os.path.join(HERE, "haqida_tillar.html"), "w", encoding="utf-8").write(lang_ps)
    p = {x: re.search(rf'<p data-i18n="hq\.{x}">(.*?)</p>', old, re.S) for x in ("p1", "p2", "p3", "w1", "w2", "w3")}
    if not all(p.values()):
        raise SystemExit("p1..w3 topilmadi (eski sahifa tuzilishi o'zgargan)")
    p = {x: m.group(1) for x, m in p.items()}
    p.update(PU)
    alt = re.search(r'<p class="alt[^"]*"[^>]*data-i18n="hq\.alt">(.*?)</p>', old, re.S).group(1)
    desc = re.search(r'content="([^"]*)"', re.search(r'<meta name="description"[^>]*>', head).group(0)).group(1)

    # asboblar va ikonlar index.html dan
    idx = R("index.html")
    t = idx[idx.index('<div class="tools">'):]
    t = t[:t.index("</section>")]
    tiles = []
    for it in re.findall(r'<(?:a|div) class="tool.*?</(?:a|div)>', t, re.S):
        svg = re.search(r"<svg.*?</svg>", it, re.S).group(0)
        name = re.search(r"</i>([^<]+)", it).group(1).strip()
        col = re.search(r"--b:(#[0-9A-Fa-f]{3,6})", it).group(1)
        tiles.append(f'<div class="tl" style="--b:{col}"><i>{svg}</i><span>{name}</span></div>')
    f = idx[idx.index('<footer class="foot">'):]
    soc = {}
    for m in re.finditer(r'<a href="([^"]+)" aria-label="([^"]+)" style="--b:([^"]+)">(<svg.*?</svg>)</a>', f, re.S):
        soc[m.group(2)] = m.group(0)
    hero_soc = "".join(soc[x] for x in ("GitHub", "LinkedIn", "ORCID", "YouTube", "Telegram") if x in soc)

    areas = "".join(
        f'<div class="ar"><b {k("a%d" % i)}>{UZ["a%d" % i]}</b><span {k("a%dd" % i)}>{UZ["a%dd" % i]}</span></div>' for i in range(1, 7))
    projs = [("pr1", "../savodxonlik/"), ("pr2", "../lingvix/"), ("pr3", "../tez-yozish/")]
    pj = "".join(
        f'<a class="pj" href="{u}"><span class="n">0{i+1}</span><b {k(x)}>{UZ[x]}</b><span {k(x+"d")}>{UZ[x+"d"]}</span><em aria-hidden="true">&rarr;</em></a>'
        for i, (x, u) in enumerate(projs))
    tl = "".join(
        f'<li><time>{y}</time><p {k(w)}>{p[w]}</p></li>'
        for y, w in (('2026 &ndash; <span %s>%s</span>' % (k("now"), UZ["now"]), "w1"), ("2025 &ndash; 2026", "w2"), ("2021 &ndash; 2025", "w3")))
    stats = "".join(
        f'<div><b>{n}</b><span {k(x)}>{UZ[x]}</span></div>'
        for n, x in (('<i id="hqYil">9</i>+', "s.y"), ("47", "s.p"), ("29", "s.d"), ("24", "s.l"), ("45", "s.c")))

    css = """<style>/*cv*/
.cv{max-width:1120px;margin:0 auto;padding:28px 20px 64px;display:grid;gap:14px}
.cv .cd{border:1px solid var(--line);border-radius:var(--r2);background:var(--card);padding:26px}
.cv .kk{display:flex;align-items:center;gap:10px;margin:0 0 16px;font:700 11.5px/1 var(--fb);letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
.cv .kk:before{content:"";width:22px;height:2px;background:var(--acc);border-radius:2px}
.cv h1{margin:0;font:800 clamp(34px,5.4vw,64px)/1 var(--fd);letter-spacing:-.03em}
.cv .role{margin:14px 0 0;font:700 clamp(16px,2vw,21px)/1.35 var(--fb);color:var(--acc)}
.cv .lead{margin:14px 0 0;color:var(--mut);font-size:15.5px;line-height:1.65;max-width:56ch}
.hero2{display:grid;grid-template-columns:1.25fr .75fr;gap:26px;align-items:center;padding:34px;position:relative;overflow:hidden}
.hero2:before{content:"";position:absolute;inset:auto -10% -40% 40%;height:80%;background:radial-gradient(closest-side,color-mix(in srgb,var(--acc) 22%,transparent),transparent);pointer-events:none}
.av{display:inline-flex;align-items:center;gap:8px;margin:0 0 18px;padding:6px 12px;border:1px solid var(--line);border-radius:99px;font-size:12.5px;color:var(--mut)}
.av:before{content:"";width:8px;height:8px;border-radius:50%;background:#3ddc84;box-shadow:0 0 0 4px rgba(61,220,132,.15)}
.cv .bt{display:flex;gap:10px;flex-wrap:wrap;margin:22px 0 0}
.cv .soc2{display:flex;gap:8px;margin:20px 0 0}
.cv .soc2 a{width:38px;height:38px;border-radius:10px;border:1px solid var(--line);display:grid;place-items:center;color:var(--mut)}
.cv .soc2 a:hover{color:var(--fg);border-color:var(--acc)}
.cv .soc2 svg{width:18px;height:18px;fill:currentColor}
.ph2{position:relative;justify-self:center;width:min(100%,320px);aspect-ratio:1}
.ph2 img{width:100%;height:100%;object-fit:cover;border-radius:50%;border:3px solid var(--acc);box-shadow:0 0 0 10px color-mix(in srgb,var(--acc) 12%,transparent),0 20px 60px rgba(0,0,0,.4)}
.sts{display:grid;grid-template-columns:repeat(5,1fr);padding:0}
.sts>div{padding:22px 18px;border-right:1px solid var(--line);text-align:left}.sts>div:last-child{border:0}
.sts b{display:block;font:800 32px/1 var(--fd);letter-spacing:-.02em}.sts b i{font-style:normal}
.sts span{display:block;margin-top:8px;font-size:12.5px;color:var(--mut);line-height:1.35}
.r2{display:grid;grid-template-columns:1.1fr .9fr;gap:14px}
.cv .ab p{margin:0 0 12px;color:var(--mut);font-size:14.5px;line-height:1.7}.cv .ab p:first-of-type{color:var(--fg);font-size:16px}
.cv .ab b{color:var(--fg)}
.cv .ab .mini{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px}
.cv .ab .mini p{margin:0;padding:16px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.02);font-size:13.5px;color:var(--mut)}
.cv .ab .mini b{display:block;margin-bottom:6px;font:700 11px/1 var(--fb);letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
.tls{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.tl{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 6px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.02);font-size:12px;color:var(--mut);text-align:center}
.tl i{width:34px;height:34px;display:block}.tl svg{width:100%;height:100%}
.ars{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.ar{padding:18px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.02)}
.ar b{display:block;font-size:15px;margin-bottom:8px}.ar span{display:block;color:var(--mut);font-size:13px;line-height:1.55}
.pjs{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.pj{position:relative;display:block;padding:22px;border:1px solid var(--line);border-radius:14px;background:linear-gradient(160deg,rgba(255,255,255,.04),transparent);transition:.2s}
.pj:hover{border-color:var(--acc);transform:translateY(-2px)}
.pj .n{display:block;font:800 13px/1 var(--fd);color:var(--acc);margin-bottom:26px}
.pj b{display:block;font-size:17px;margin-bottom:8px}.pj span:not(.n){display:block;color:var(--mut);font-size:13.5px;line-height:1.55;padding-right:26px}
.pj em{position:absolute;right:20px;bottom:18px;font-style:normal;color:var(--acc);font-size:18px}
.tln{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:14px;position:relative}
.tln:before{content:"";position:absolute;left:0;right:0;top:7px;height:2px;background:var(--line)}
.tln li{position:relative;padding-top:30px}
.tln li:before{content:"";position:absolute;left:0;top:0;width:16px;height:16px;border-radius:50%;background:var(--acc);box-shadow:0 0 0 5px color-mix(in srgb,var(--acc) 18%,transparent)}
.tln time{display:block;margin-bottom:8px;font:700 13px/1 var(--fb);color:var(--acc)}
.tln p{margin:0;color:var(--mut);font-size:13.5px;line-height:1.65}.tln p b{display:block;margin-bottom:4px;color:var(--fg);font-size:15px}
.ctc{display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap}
.ctc h2{margin:0 0 8px;font:800 clamp(22px,3vw,32px)/1.1 var(--fd)}.ctc p{margin:0;color:var(--mut);max-width:52ch;line-height:1.6}
.ctc .mail{margin-top:12px;display:inline-block;color:var(--fg);font-weight:600}
.lng{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.lng p{margin:0;padding:16px;border:1px solid var(--line);border-radius:14px;color:var(--mut);font-size:13px;line-height:1.65}
.lng p b{display:block;margin-bottom:6px;color:var(--fg);font-size:11.5px;letter-spacing:.1em;text-transform:uppercase}
.cv .alt{margin:12px 0 0;color:var(--mut);font-size:12.5px}
@media(max-width:860px){.hero2,.r2{grid-template-columns:1fr}.ph2{order:-1;width:min(70%,240px)}.sts{grid-template-columns:repeat(2,1fr)}.sts>div{border-bottom:1px solid var(--line)}.ars,.pjs,.lng{grid-template-columns:1fr}.tln{grid-template-columns:1fr}.tln:before{display:none}.tls{grid-template-columns:repeat(3,1fr)}.cv .ab .mini{grid-template-columns:1fr}}
.cv .ab p{text-align:justify;text-justify:inter-word;hyphens:auto;-webkit-hyphens:auto}
.cv .ab .mini{grid-template-columns:1fr}.cv .ab .mini p{text-align:justify;text-align-last:left}
@media(min-width:1100px){.tln p,.lng p{text-align:justify;text-justify:inter-word;hyphens:auto;-webkit-hyphens:auto}}
.tln p b{text-align:left}.cv .ab .mini b{text-align:left}
.pj,.pj:hover,.pj *{text-decoration:none}.pj b{color:var(--fg)}.pj:hover b{color:var(--acct)}
.lng p b{display:block;margin-bottom:6px;font:700 11px/1 var(--fb);letter-spacing:.12em;text-transform:uppercase;color:var(--acc)}
</style>"""
    head = head.replace("</head>", css + "</head>") if "</head>" in head else head + css
    body = f'''<main class="cv">
<section class="cd hero2"><div><span class="av" {k("eye")}>{UZ["eye"]}</span>
<h1 {k("h1")}>{UZ["h1"]}</h1><p class="role" {k("role")}>{UZ["role"]}</p><p class="lead" {k("lead")}>{UZ["lead"]}</p>
<div class="bt"><a class="btn btn-p" href="../ishlar/" {k("b1")}>{UZ["b1"]}</a><a class="btn btn-g" href="#aloqa" {k("b2")}>{UZ["b2"]}</a></div>
<div class="soc2">{hero_soc}</div></div>
<div class="ph2"><img src="../photo.jpg" alt="Bahtiyorjon Hakimov" width="400" height="400"></div></section>
<section class="cd sts">{stats}</section>
<div class="r2"><section class="cd ab"><h2 class="kk" {k("k.about")}>{UZ["k.about"]}</h2><p {k("p1")}>{p["p1"]}</p>
<div class="mini"><p {k("p2")}>{p["p2"]}</p><p {k("p3")}>{p["p3"]}</p></div></section>
<section class="cd"><h2 class="kk" {k("k.tools")}>{UZ["k.tools"]}</h2><div class="tls">{"".join(tiles)}</div></section></div>
<section class="cd"><h2 class="kk" {k("k.path")}>{UZ["k.path"]}</h2><ol class="tln">{tl}</ol></section>
<section class="cd"><h2 class="kk" {k("k.areas")}>{UZ["k.areas"]}</h2><div class="ars">{areas}</div></section>
<section class="cd"><h2 class="kk" {k("k.proj")}>{UZ["k.proj"]}</h2><div class="pjs">{pj}</div>
<p style="margin:16px 0 0"><a class="btn btn-g" href="../ishlar/" {k("all")}>{UZ["all"]}</a></p></section>
<section class="cd ctc" id="aloqa"><div><h2 {k("c.h")}>{UZ["c.h"]}</h2><p {k("c.t")}>{UZ["c.t"]}</p><a class="mail" href="mailto:eduhakimov@gmail.com">eduhakimov@gmail.com</a></div>
<a class="btn btn-p" href="https://t.me/GrafikDizayn_Hakimov" {k("c.b")}>{UZ["c.b"]}</a></section>
<section class="cd"><h2 class="kk" {k("k.lang")}>{UZ["k.lang"]}</h2><div class="lng">{lang_ps}</div><p class="alt" {k("alt")}>{alt}</p></section>
</main>
<script>try{{document.getElementById('hqYil').textContent=new Date().getFullYear()-2017}}catch(e){{}}</script>
'''
    title = f'<title {k("title")}>{UZ["title"]}</title>'
    head = re.sub(r"<title[^>]*>.*?</title>", lambda m: title, head, flags=re.S)
    page = head + hd + body + foot
    W("haqida/index.html", page)

    # tarjimalar
    sys.path.insert(0, HERE)
    for l, i in (("en", 0), ("ru", 1), ("zh", 2)):
        pth = f"_manba/tarjima_{l}.py"
        s = R(pth)
        ns = {}
        exec(compile(s, pth, "exec"), ns)
        d = dict(ns["HAQIDA"])
        for key, v in T.items():
            if v:
                d[key] = v[i]
        # ishlatilmaydigan eski kalit
        d.pop("back", None); d.pop("k.contact", None)
        j = s.index("\nHAQIDA = ")
        W(pth, s[:j] + "\nHAQIDA = " + json.dumps(d, ensure_ascii=False, indent=4) + "\n")


if __name__ == "__main__":
    build()
    print("haqida/index.html tayyor")
