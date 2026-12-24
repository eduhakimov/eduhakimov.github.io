# -*- coding: utf-8 -*-
"""xarita/index.html: saytdagi hamma bo'lim va sahifalar bitta ro'yxatda (qidiruv bilan). Repo ildizidan:

    py -3.12 -X utf8 _manba/xarita_qurish.py

Darslik va ilova nomlari index.html dan, loyihalar nomi ishlar/*.html ichidan olinadi, shuning uchun
yangi kurs yoki loyiha qo'shilganda shu skriptni qayta ishga tushirish kifoya. Guruh va qo'llanma
nomlari quyida 4 tilda yoziladi: (uz, en, ru, zh).
"""
import glob, html, io, json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
R = lambda p: io.open(os.path.join(ROOT, p), encoding="utf-8", newline="").read()
LANGS = ("uz", "en", "ru", "zh")
D = {l: {} for l in LANGS}
B = "https://eduhakimov.github.io/"

M = {
 "title": ("Barcha sahifalar | Eduhakimov", "All pages | Eduhakimov", "Все страницы | Eduhakimov", "全部页面 | Eduhakimov"),
 "h1": ("Barcha sahifalar", "All pages", "Все страницы", "全部页面"),
 "sub": ("Saytdagi hamma bo'lim, darslik va loyiha shu yerda. Nomini yozing yoki ro'yxatdan tanlang.",
         "Every section, course and project on the site. Type a name or pick one from the list.",
         "Все разделы, курсы и проекты сайта. Введите название или выберите из списка.",
         "网站的所有栏目、课程和项目都在这里。输入名称或从列表中选择。"),
 "ph": ("Masalan: algoritm, sertifikat, logotip", "For example: algorithms, certificates, logo", "Например: алгоритмы, сертификаты, логотип", "例如：算法、证书、标志"),
 "none": ("Bunday sahifa topilmadi. Boshqa so'z bilan yozib ko'ring.", "No page found. Try another word.", "Страница не найдена. Попробуйте другое слово.", "未找到页面，请换个词试试。"),
 "g.uni": ("Darsliklar", "Courses", "Курсы", "课程"),
 "g.eng": ("Ingliz tili", "English", "Английский язык", "英语"),
 "g.apps": ("Interaktiv ilovalar", "Interactive apps", "Интерактивные приложения", "互动应用"),
 "g.tool": ("Vositalar", "Tools", "Инструменты", "工具"),
 "g.guide": ("Qo'llanmalar", "Guides", "Руководства", "指南"),
 "g.me": ("Muallif", "Author", "Автор", "作者"),
 "g.proj": ("Loyihalar", "Projects", "Проекты", "项目"),
 "g.app": ("Kompyuter dasturlari", "Desktop apps", "Программы для компьютера", "桌面程序"),
 "word": ("Word darsligi", "Word course", "Курс Word", "Word 教程"),
 "test": ("Test markazi", "Test centre", "Центр тестов", "测试中心"),
 "bobur": ("Bobur izidan: interaktiv sayohat", "In Babur's footsteps: interactive journey", "По следам Бабура: интерактивное путешествие", "追寻巴布尔的足迹：互动旅程"),
 "typ": ("Tez yozish trenajyori", "Typing trainer", "Тренажёр набора", "打字练习"),
 "q.all": ("Barcha qo'llanmalar", "All guides", "Все руководства", "全部指南"),
 "q.g16": ("16 ta asosiy grammatika mavzusi", "16 key grammar topics", "16 основных тем грамматики", "16 个核心语法主题"),
 "q.ifi": ("Ijtimoiy faollik indeksi (IFI)", "Social activity index (IFI)", "Индекс социальной активности (IFI)", "社会活动指数 (IFI)"),
 "q.hemis": ("HEMIS: «Tizim xatosi» yechimi", "HEMIS: fixing the system error", "HEMIS: решение «Системной ошибки»", "HEMIS：“系统错误”解决方法"),
 "q.emoji": ("Telegram emoji paketi yasash", "Making a Telegram emoji pack", "Создание набора эмодзи для Telegram", "制作 Telegram 表情包"),
 "q.star": ("12 uchli yulduz logotipi (Illustrator)", "12-point star logo (Illustrator)", "Логотип: 12-конечная звезда (Illustrator)", "十二角星标志 (Illustrator)"),
 "m.about": ("Muallif haqida", "About the author", "Об авторе", "关于作者"),
 "m.papers": ("Ilmiy ishlar va maqolalar", "Research and papers", "Научные работы и статьи", "论文与科研"),
 "m.works": ("Barcha loyihalar", "All projects", "Все проекты", "全部项目"),
 "m.cert": ("Yutuqlar va sertifikatlar", "Achievements and certificates", "Достижения и сертификаты", "成就与证书"),
 "m.gal": ("Grafik dizayn galereyasi", "Graphic design gallery", "Галерея графического дизайна", "平面设计作品集"),
 "m.logo": ("Logo va emblemalar", "Logos and emblems", "Логотипы и эмблемы", "标志与徽章"),
 "m.game": ("O'yinlar", "Games", "Игры", "游戏"),
 "m.prof": ("Ilmiy profillar va tarmoqlar", "Research profiles and networks", "Научные профили и сети", "学术主页与社交网络"),
 "m.con": ("Aloqa", "Contact", "Контакты", "联系方式"),
 "m.priv": ("Maxfiylik", "Privacy", "Конфиденциальность", "隐私"),
 "m.terms": ("Foydalanish shartlari", "Terms of use", "Условия использования", "使用条款"),
}
for key, v in M.items():
    for l, t in zip(LANGS, v):
        D[l]["xr." + key] = t


def a(href, key, text):
    return f'<li><a href="{href}"' + (f' data-i18n="{key}"' if key else "") + f'>{text}</a></li>'


def x(href, k):
    return a(href, "xr." + k, html.escape(M[k][0], quote=False))


def kartalar(idx, bid):
    """index.html bo'limidagi kurs kartalari -> havolalar"""
    s = idx[idx.index(f'id="{bid}"'):]
    s = s[:s.index("</section>")]
    out = []
    for h, body in re.findall(r'<a class="kc" href="([^"]+)"[^>]*>(.*?)</a>', s, re.S):
        m = re.search(r'<b(?: data-i18n="([^"]+)")?>(.*?)</b>', body, re.S)
        out.append(a(h.replace(B, "/") if h.startswith("http") else "/" + h, m.group(1), m.group(2)))
    return out


def loyihalar():
    p, d = [], []
    for f in sorted(glob.glob(os.path.join(ROOT, "ishlar", "*.html"))):
        n = os.path.basename(f)
        if n in ("index.html", "logolar.html"):
            continue
        s = io.open(f, encoding="utf-8").read()
        uz = re.search(r'<h1[^>]*data-i18n="p\.nom"[^>]*>(.*?)</h1>', s, re.S).group(1).strip()
        k = "xr.p." + n[:-5]
        D["uz"][k] = html.unescape(re.sub(r"<[^>]+>", "", uz))
        for m in re.finditer(r"I18N_D=window\.I18N_D\|\|\[\]\)\.push\(", s):
            o, _ = json.JSONDecoder().raw_decode(s[m.end():])
            for l in LANGS[1:]:
                if "p.nom" in o.get(l, {}):
                    D[l][k] = html.unescape(o[l]["p.nom"])
        for l in LANGS[1:]:
            D[l].setdefault(k, D["uz"][k])
        (d if n.startswith("d-") else p).append((D["uz"][k].lower(), a("/ishlar/" + n, k, uz)))
    return [t for _, t in sorted(p)], [t for _, t in sorted(d)]


def build():
    idx = R("index.html")
    p, d = loyihalar()
    ing = kartalar(idx, "ingliz")
    G = [
        ("g.uni", kartalar(idx, "darsliklar") + [x("/word/", "word")]),
        ("g.eng", ing + [x("/qollanmalar/grammatika-16-mavzu.html", "q.g16")]),
        ("g.apps", kartalar(idx, "ilovalar")),
        ("g.tool", [x("/tez-yozish/", "typ")] + kartalar(idx, "yozish")[1:] + [x("/testlar/", "test"), x("/bobur-izidan/", "bobur")]),
        ("g.guide", [x("/qollanmalar/ijtimoiy-faollik-indeksi.html", "q.ifi"), x("/qollanmalar/hemis-tizim-xatosi.html", "q.hemis"),
                     x("/qollanmalar/telegram-emoji-paketi.html", "q.emoji"), x("/qollanmalar/yulduz-logotipi.html", "q.star"),
                     x("/qollanmalar/", "q.all")]),
        ("g.me", [x("/haqida/", "m.about"), x("/ilmiy-ishlar/", "m.papers"), x("/ishlar/", "m.works"), x("/yutuqlar/", "m.cert"),
                  x("/galereya/", "m.gal"), x("/ishlar/logolar.html", "m.logo"), x("/haqida/#profillar", "m.prof"),
                  x("/oyinlar/", "m.game"), x("/aloqa/", "m.con"), x("/huquq/", "m.terms"), x("/maxfiylik/", "m.priv")]),
        ("g.proj", p), ("g.app", d),
    ]
    body = "".join(f'<section class="xg" id="{k[2:]}"><h2><span data-i18n="xr.{k}">{html.escape(M[k][0], quote=False)}</span>'
                   f'<small>{len(li)}</small></h2><ul>{"".join(li)}</ul></section>\n' for k, li in G)
    # umumiy bosh va oxir: haqida/index.html qobig'idan
    h = R("haqida/index.html")
    fonts = "\n".join(re.findall(r'<link rel="(?:preload|stylesheet)" href="(?:/fonts/|\.\./dizayn)[^>]*>', h))
    # SEO bloki seo_qurish.py niki: qayta qurilganda yo'qolmasin
    seo = re.search(r"<!--eh-seo-->.*?<!--/eh-seo-->\r?\n", R("xarita/index.html"), re.S)
    seo = seo.group(0).replace("\r", "") if seo else ""
    foot = h[h.index('<footer class="foot">'):h.index("</footer>") + 9]
    nav = idx[idx.index('<nav class="tn">'):idx.index("</nav>") + 6]
    nav = re.sub(r'href="(?!http|/)', 'href="/', nav)
    page = f'''<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title data-i18n="xr.title">{M["title"][0]}</title>
<meta name="description" content="Eduhakimov saytining barcha bo'limlari: darsliklar, ingliz tili ilovalari, vositalar, qo'llanmalar, ilmiy ishlar va loyihalar ro'yxati.">
<link rel="canonical" href="{B}xarita/">
{fonts}
<style>
.xr{{padding:56px 20px 40px}}.xr h1{{margin:0;font:800 clamp(32px,5.4vw,60px)/1.02 var(--fd);letter-spacing:-.04em}}
.xr .lead{{margin:16px 0 26px;max-width:36em;color:var(--mut);font-size:16.5px;line-height:1.65}}
.xq{{width:100%;max-width:560px;box-sizing:border-box;padding:16px 20px;border:1px solid var(--line2);border-radius:16px;background:var(--card);color:var(--fg);font:600 16px/1.2 var(--fb)}}
.xq::placeholder{{color:var(--mut);font-weight:500}}.xq:focus{{outline:2px solid var(--acc);outline-offset:2px;border-color:transparent}}
.xg{{display:grid;grid-template-columns:230px 1fr;gap:12px 40px;padding:34px 0;border-top:1px solid var(--line);scroll-margin-top:80px}}
.xg:first-of-type{{margin-top:44px}}
.xg h2{{margin:0;font:700 21px/1.2 var(--fd);letter-spacing:-.025em}}.xg h2 small{{margin-left:9px;font:600 13px/1 var(--fb);letter-spacing:0;color:var(--acct)}}
.xg ul{{list-style:none;margin:0;padding:0;columns:2;column-gap:36px}}.xg li{{break-inside:avoid}}
.xg li a{{display:block;padding:9px 0;color:var(--fg);text-decoration:none;font:500 15.5px/1.4 var(--fb);text-wrap:pretty}}
.xg li a:hover{{color:var(--acct);text-decoration:underline;text-underline-offset:4px}}.xg li a:focus-visible{{outline:2px solid var(--acc);outline-offset:2px;border-radius:6px}}
.xg[hidden],.xg li[hidden],.xn[hidden]{{display:none}}.xn{{padding:40px 0;color:var(--mut)}}
@media(max-width:760px){{.xr{{padding-top:32px}}.xg{{grid-template-columns:1fr;padding:26px 0}}.xg ul{{columns:1}}.xg li a{{padding:11px 0}}}}
</style>
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="192x192" href="/logo/icon-192.png"><link rel="apple-touch-icon" href="/logo/apple-touch-icon.png">
{seo}</head><body>
<header class="top"><div class="wrap"><a class="logo" href="/"><i>BH</i><span>Eduhakimov</span></a>
{nav}
<div class="tr"><div data-i18n-sw></div><button class="tema" type="button" data-tema aria-label="Qorong'i rejim"><svg class="ic-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="ic-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button></div></div></header>
<main class="wrap xr"><h1 data-i18n="xr.h1">{M["h1"][0]}</h1><p class="lead" data-i18n="xr.sub">{M["sub"][0]}</p>
<input class="xq" id="xq" type="search" autocomplete="off" placeholder="{M["ph"][0]}" aria-label="{M["ph"][0]}" data-i18n-attr="placeholder:xr.ph;aria-label:xr.ph">
{body}<p class="xn" id="xn" role="status" data-i18n="xr.none" hidden>{M["none"][0]}</p></main>
{foot}
<script>(function(){{var q=document.getElementById('xq'),n=document.getElementById('xn'),g=[].slice.call(document.querySelectorAll('.xg'));
function t(s){{return s.toLowerCase().replace(/[‘’ʻʼ'`]/g,'')}}
q.addEventListener('input',function(){{var w=t(q.value).split(/\\s+/).filter(Boolean),bor=0;
g.forEach(function(s){{var k=0;[].forEach.call(s.querySelectorAll('li'),function(l){{var m=t(l.textContent+' '+l.firstChild.getAttribute('href')),o=w.every(function(z){{return m.indexOf(z)>-1}});l.hidden=!o;if(o)k++}});
s.querySelector('small').textContent=k;s.hidden=!k;bor+=k}});n.hidden=!!bor}})}})();</script>
<script src="/i18n/index.js"></script><script src="/i18n/xarita.js"></script><script src="/i18n.js"></script><script src="/mavzu.js"></script>
</body></html>
'''
    os.makedirs(os.path.join(ROOT, "xarita"), exist_ok=True)
    io.open(os.path.join(ROOT, "xarita/index.html"), "w", encoding="utf-8", newline="\n").write(page)
    io.open(os.path.join(ROOT, "i18n/xarita.js"), "w", encoding="utf-8", newline="\n").write(
        "/* Avtomatik yaratilgan: _manba/xarita_qurish.py. Qo'lda tahrirlamang. */\n(window.I18N_D=window.I18N_D||[]).push("
        + json.dumps(D, ensure_ascii=False, indent=0, sort_keys=True).replace("</", "<\\/") + ");\n")
    print("xarita/index.html:", sum(len(li) for _, li in G), "havola")


if __name__ == "__main__":
    build()
