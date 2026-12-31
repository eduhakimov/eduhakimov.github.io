# -*- coding: utf-8 -*-
"""ishlar/ sahifasidagi "Desktop dasturlar" bo'limi va har bir dastur sahifasi (ishlar/d-<slug>.html).

Ma'lumotlar: dasturlar.py (DASTURLAR, KATEGORIYA). ishlar_qurish.py dan chaqiriladi:
    import dasturlar_qurish as DQ
    s += DQ.bolim(L, globals())          # ro'yxat sahifasiga bo'lim
    DQ.sahifalar(OUT, globals())         # har bir dastur sahifasi

yuklash=True: kodi yopiq, yig'ilgan dasturini ochiq repodan (repo, fayl) yuklab olish mumkin.
hujjat=True: ilmiy maqola, qo'llanma va uslubiy ko'rsatma saytda o'qiladi (hujjatlar_qurish.py).
ochiq=False: faqat tavsif va lavhalar (skrinshotlar); hamkorlik uchun Telegram.
"""
import json
import os

import hujjatlar_qurish as HQ
from dasturlar import DASTURLAR, KATEGORIYA

GH = "https://github.com/eduhakimov/"
RAW = "https://raw.githubusercontent.com/eduhakimov/"


def _rasm(slug, yol, ochiq):
    """Ochiq dastur rasmi GitHub reposidan, yopiq (private) dasturniki sayt ichidan olinadi."""
    if ochiq:
        return RAW + slug + "/main/" + yol
    return "dasturlar/" + slug + "/" + yol.split("/")[-1]
LANGS = ("en", "ru", "zh")

# Interfeys yozuvlari (uz, en, ru, zh)
UI = {
    "dst.h2": ("Desktop dasturlar", "Desktop software", "Настольные программы", "桌面软件"),
    "dst.sub": ("Windows 10 va 11 uchun {n} ta dastur. Hammasi internetsiz ishlaydi, deyarli hammasi o‘zbek, rus va ingliz tillarida. "
                "Aksariyati uchun ilmiy maqola, foydalanish qo‘llanmasi va uslubiy ko‘rsatma tayyorlangan. {o} tasini yuklab olish mumkin, {y} tasining tavsifi "
                "berilgan.",
                "{n} applications for Windows 10 and 11. All of them work offline, almost all in Uzbek, Russian and English. "
                "Most come with a research article, a user guide and teaching guidelines. "
                "{o} can be downloaded; for {y} a description is given.",
                "{n} программ для Windows 10 и 11. Все работают без интернета, почти все на узбекском, русском и английском "
                "языках. Для большинства подготовлены научная статья, руководство пользователя и "
                "методические указания. {o} можно скачать, для {y} приведено описание.",
                "适用于 Windows 10 和 11 的 {n} 款软件。全部可离线运行，几乎都支持乌兹别克语、俄语和英语界面。"
                "大多数软件配有学术论文、用户手册和教学指导。其中 {o} 款可下载，{y} 款提供介绍。"),
    "dst.ver": ("Versiya {v}", "Version {v}", "Версия {v}", "版本 {v}"),
    "dst.req": ("Windows 10 (1809+) yoki 11 · internet talab qilinmaydi · o‘zbek, rus, ingliz tillari",
                "Windows 10 (1809+) or 11 · no internet required · Uzbek, Russian, English",
                "Windows 10 (1809+) или 11 · интернет не требуется · узбекский, русский, английский",
                "Windows 10（1809 及以上）或 11 · 无需联网 · 乌兹别克语、俄语、英语"),
    "dst.reqm": ("Windows 10 (1809+) yoki 11 · internet faqat o‘rnatishda kerak (nutq modeli yuklanadi) · o‘zbek, rus, ingliz tillari",
                 "Windows 10 (1809+) or 11 · internet needed only during installation (speech model download) · Uzbek, Russian, English",
                 "Windows 10 (1809+) или 11 · интернет нужен только при установке (загрузка речевой модели) · узбекский, русский, английский",
                 "Windows 10（1809 及以上）或 11 · 仅安装时需要联网（下载语音模型） · 乌兹别克语、俄语、英语"),
    "dst.requ": ("Windows 10 (1809+) yoki 11 · internet talab qilinmaydi · interfeysi o‘zbek tilida",
                 "Windows 10 (1809+) or 11 · no internet required · interface in Uzbek",
                 "Windows 10 (1809+) или 11 · интернет не требуется · интерфейс на узбекском языке",
                 "Windows 10（1809 及以上）或 11 · 无需联网 · 乌兹别克语界面"),
    "dst.reqb": ("Windows 10 (1809+) yoki 11 · bot Discord serverlariga ulanishi uchun internet kerak · o‘zbek, rus, ingliz tillari",
                 "Windows 10 (1809+) or 11 · the bot needs internet to connect to Discord · Uzbek, Russian, English",
                 "Windows 10 (1809+) или 11 · боту нужен интернет для подключения к Discord · узбекский, русский, английский",
                 "Windows 10（1809 及以上）或 11 · 机器人连接 Discord 需要联网 · 乌兹别克语、俄语、英语"),
    "dst.btn.dl": ("Yuklab olish", "Download", "Скачать", "下载"),
    "dst.btn.ins": ("O‘rnatish", "Install", "Установить", "安装"),
    "dst.btn.port": ("O‘rnatmasdan ishlatish", "Use without installing", "Использовать без установки", "免安装使用"),
    "dst.btn.gh": ("GitHub sahifasi", "GitHub page", "Страница на GitHub", "GitHub 页面"),
    "dst.h.docs": ("Hujjatlar", "Documentation", "Документация", "文档"),
    "dst.doc.m": ("Ilmiy maqola", "Research article", "Научная статья", "学术论文"),
    "dst.doc.q": ("Foydalanish qo‘llanmasi", "User guide", "Руководство пользователя", "用户手册"),
    "dst.doc.u": ("Uslubiy ko‘rsatma", "Teaching guidelines", "Методические указания", "教学指导"),
    "dst.docs.note": ("Hujjatlar o‘zbek tilida, saytning o‘zida o‘qiladi.",
                      "The documents are in Uzbek and are read right here on the site.",
                      "Документы на узбекском языке, читаются прямо на сайте.",
                      "文档为乌兹别克语，可直接在本站阅读。"),
    "dst.model": ("O‘rnatish paytida nutqni aniqlash modeli internetdan yuklanadi, shuning uchun faqat shu bosqichda "
                  "internet kerak. Keyin dastur to‘liq oflayn ishlaydi.",
                  "The speech recognition model is downloaded during installation, so an internet connection is needed "
                  "for that step only. After that the program works fully offline.",
                  "Модель распознавания речи загружается во время установки, поэтому интернет нужен только на этом шаге. "
                  "Затем программа работает полностью офлайн.",
                  "语音识别模型会在安装过程中从网络下载，因此仅此步骤需要联网，之后软件可完全离线运行。"),
    "dst.h.rasm": ("Dastur oynasidan lavhalar", "Screenshots", "Снимки окна программы", "软件界面截图"),
    "dst.copy": ("© 2026 Bahtiyorjon Hakimov. Barcha huquqlar himoyalangan.",
                 "© 2026 Bahtiyorjon Hakimov. All rights reserved.",
                 "© 2026 Бахтиёржон Хакимов. Все права защищены.",
                 "© 2026 Bahtiyorjon Hakimov。保留所有权利。"),
    "dst.h.tech": ("Texnologiyalar", "Technologies", "Технологии", "技术"),
    "dst.h.kerak": ("Nima uchun kerak", "Why it is needed", "Зачем это нужно", "用途"),
    "dst.b.open": ("Yuklab olish mumkin", "Available for download", "Можно скачать", "可下载"),
    "dst.b.desc": ("Tavsif", "Description only", "Описание", "仅介绍"),
    "dst.h.dl": ("O‘rnatish va foydalanish shartlari", "Installation and terms", "Установка и условия", "安装与使用条款"),
    "dst.dl": ("O‘rnatgich GitHub’dan yuklanadi, administrator huquqi kerak emas. O‘rnatgichda pullik raqamli imzo yo‘q, "
               "shuning uchun Windows “noma’lum nashriyot” haqida ogohlantirishi mumkin. Faylni faqat shu sahifadagi "
               "havoladan oling; uning SHA-256 nazorat summasi GitHub sahifasida yozilgan.",
               "The installer is downloaded from GitHub and needs no administrator rights. It has no paid digital "
               "signature, so Windows may warn about an unknown publisher. Get the file only through the link on this "
               "page; its SHA-256 checksum is published on GitHub.",
               "Установщик скачивается с GitHub, права администратора не нужны. Платной цифровой подписи у него нет, "
               "поэтому Windows может предупредить о неизвестном издателе. Берите файл только по ссылке на этой "
               "странице; его контрольная сумма SHA-256 указана на GitHub.",
               "安装程序从 GitHub 下载，无需管理员权限。它没有付费数字签名，因此 Windows 可能提示“未知发布者”。"
               "请仅通过本页链接获取文件，其 SHA-256 校验和已在 GitHub 上公布。"),
    "dst.dl2": ("Dastur bitta fayldan iborat: GitHub’dan yuklab oling va oching, o‘rnatish shart emas. Faylda pullik "
                "raqamli imzo yo‘q, shuning uchun Windows “noma’lum nashriyot” haqida ogohlantirishi mumkin. Uni faqat "
                "shu sahifadagi havoladan oling; SHA-256 nazorat summasi GitHub sahifasida yozilgan.",
                "The program is a single file: download it from GitHub and open it, no installation needed. It has no "
                "paid digital signature, so Windows may warn about an unknown publisher. Get it only through the link "
                "on this page; its SHA-256 checksum is published on GitHub.",
                "Программа состоит из одного файла: скачайте его с GitHub и откройте, установка не нужна. Платной "
                "цифровой подписи нет, поэтому Windows может предупредить о неизвестном издателе. Берите файл только "
                "по ссылке на этой странице; контрольная сумма SHA-256 указана на GitHub.",
                "本程序只有一个文件：从 GitHub 下载后直接打开，无需安装。它没有付费数字签名，因此 Windows 可能提示"
                "“未知发布者”。请仅通过本页链接获取文件，其 SHA-256 校验和已在 GitHub 上公布。"),
    "dst.dl3": ("“O‘rnatish” o‘rnatgichni yuklaydi: u yorliqlarni qo‘yadi va eski versiyani ustidan yangilaydi, administrator huquqi "
                "kerak emas. “O‘rnatmasdan ishlatish” bitta faylni yuklaydi: uni to‘g‘ridan to‘g‘ri ochasiz. Ikkalasida ham pullik "
                "raqamli imzo yo‘q, shuning uchun Windows “noma’lum nashriyot” haqida ogohlantirishi mumkin. Fayllarni faqat shu "
                "sahifadagi havolalardan oling; SHA-256 nazorat summalari GitHub sahifasida yozilgan.",
                "“Install” downloads the installer: it adds shortcuts and updates an older version in place, with no administrator "
                "rights. “Use without installing” downloads a single file that you open directly. Neither has a paid digital "
                "signature, so Windows may warn about an unknown publisher. Get the files only through the links on this page; "
                "their SHA-256 checksums are published on GitHub.",
                "«Установить» скачивает установщик: он создаёт ярлыки и обновляет старую версию, права администратора не нужны. "
                "«Использовать без установки» скачивает один файл, который открывается сразу. Платной цифровой подписи у них нет, "
                "поэтому Windows может предупредить о неизвестном издателе. Берите файлы только по ссылкам на этой странице; "
                "контрольные суммы SHA-256 указаны на GitHub.",
                "“安装”会下载安装程序：它会创建快捷方式并直接更新旧版本，无需管理员权限。“免安装使用”会下载单个文件，直接打开即可。"
                "两者均没有付费数字签名，因此 Windows 可能提示“未知发布者”。请仅通过本页链接获取文件，其 SHA-256 校验和已在 GitHub 上公布。"),
    "dst.lic": ("Dastur faqat shaxsiy foydalanish uchun bepul. Uni sotish, tijorat maqsadida ishlatish, o‘zgartirish, "
                "kodini tiklash yoki o‘z nomidan tarqatish taqiqlanadi. Dastur kodi ochiq emas. Ulashmoqchi bo‘lsangiz, "
                "shu sahifa havolasini yuboring.",
                "The program is free for personal use only. Selling it, using it commercially, modifying it, "
                "reverse engineering it or distributing it under your own name is prohibited. The source code is not open. "
                "To share it, send the link to this page.",
                "Программа бесплатна только для личного использования. Продажа, коммерческое использование, изменение, "
                "восстановление исходного кода и распространение от своего имени запрещены. Исходный код закрыт. "
                "Чтобы поделиться, отправьте ссылку на эту страницу.",
                "本程序仅供个人免费使用。禁止出售、商业使用、修改、反向工程或以自己的名义传播。源代码不公开。"
                "如需分享，请发送本页链接。"),
    "dst.box": ("Bu dastur hozircha tavsif sifatida taqdim etilgan: yuklab olish havolasi va hujjatlari ochiq e’lon "
                "qilinmagan. Foydalanish, namoyish yoki hamkorlik uchun <a href=\"{tg}\">Telegram</a> orqali bog‘laning.",
                "This program is presented as a description for now: the download link and documentation are not "
                "published. For use, a demonstration or collaboration, please get in touch via <a href=\"{tg}\">Telegram</a>.",
                "Пока эта программа представлена только описанием: ссылка для скачивания и документация не "
                "опубликованы. Для использования, демонстрации или сотрудничества свяжитесь через "
                "<a href=\"{tg}\">Telegram</a>.",
                "该软件目前仅提供介绍，下载链接和文档暂未公开。如需使用、演示或合作，请通过 <a href=\"{tg}\">Telegram</a> 联系。"),
}

CSS = (".b.d{color:#fff;border-color:transparent}"
       ".bs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}nav+.bs{margin:18px 0 16px}"
       ".bs>span:not(.b){font:600 11.5px/1.3 var(--fb);padding:3px 9px;border-radius:999px;"
       "border:1px solid var(--line);color:var(--mut)}"
       ".btns{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 6px}"
       ".btn{display:inline-block;padding:14px 24px;border-radius:999px;font:700 15px/1.2 var(--fb);"
       "text-decoration:none;border:1px solid var(--acc)}"
       ".btn.p{background:var(--acc);color:var(--bg)}.btn.s{color:var(--acc);background:var(--card)}"
       ".shots{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:10px}"
       ".shots img{width:100%;border:1px solid var(--line);border-radius:8px;background:var(--card)}"
       ".hjk{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:0 0 12px}"
       ".hjk a{padding:20px 22px;border:1px solid var(--line);border-radius:18px;color:var(--fg);text-decoration:none;"
       "font:700 16px/1.35 var(--fd);background:radial-gradient(120% 140% at 0 0,color-mix(in srgb,var(--acc) 20%,transparent),transparent 65%),var(--card)}"
       ".hjk a:hover{border-color:var(--acc)}"
       ".cv{font:500 12.5px/1.4 var(--fb);color:var(--mut);margin-top:-4px}")


def _ui(key, **kw):
    v = UI[key]
    return v[0].format(**kw), {l: v[i + 1].format(**kw) for i, l in enumerate(LANGS)}


def _el(L, tag, key, attrs=""):
    uz, tr = _ui(key)
    return L.el(tag, key, uz, tr, attrs=attrs)


def _kat_badge(L, d):
    k = KATEGORIYA[d["kat"]]
    return L.el("span", "kat." + d["kat"], k["uz"], {l: k[l] for l in LANGS},
                attrs=' class="b d" style="background:%s"' % k["rang"])


def _open_badge(L, d):
    op = d.get("ochiq", True) or d.get("yuklash")
    return _el(L, "span", "dst.b.open" if op else "dst.b.desc", ' class="b %s"' % ("o" if op else "y"))


def bolim(L, g):
    """Ro'yxat sahifasiga qo'shiladigan HTML."""
    n = len(DASTURLAR)
    o = sum(1 for d in DASTURLAR if d.get("ochiq", True) or d.get("yuklash"))
    h2_uz, h2_tr = _ui("dst.h2")
    sub_uz, sub_tr = _ui("dst.sub", n=n, o=o, y=n - o)
    out = [L.el("h2", "dst.h2", h2_uz, h2_tr, attrs=' id="dasturlar"'),
           L.el("p", "dst.sub", sub_uz, sub_tr, attrs=' class="sub"'),
           "<style>%s</style>" % CSS, '<div class="g">']
    for d in DASTURLAR:
        s = d["slug"]
        ver_uz, ver_tr = _ui("dst.ver", v=d["versiya"])
        out.append('<a class="c" href="d-%s.html">' % g["e"](s)
                   + '<span class="bs" style="margin:0">' + _kat_badge(L, d) + _open_badge(L, d) + "</span>"
                   + L.el("b", "d.%s.nom" % s, d["nom"]["uz"], {l: d["nom"][l] for l in LANGS})
                   + L.el("p", "d.%s.qisqa" % s, d["qisqa"]["uz"], {l: d["qisqa"][l] for l in LANGS})
                   + L.el("span", "d.%s.ver" % s, ver_uz, ver_tr, attrs=' class="cv"')
                   + g["teglar"](d.get("teg", []), L)
                   + '<span class="go" data-i18n="go.more">Batafsil →</span></a>')
    out.append("</div>\n")
    return "".join(out)


def sahifalar(OUT, g):
    """Har bir dastur uchun ishlar/d-<slug>.html. Qaytaradi: yaratilgan sahifalar URL ro'yxati."""
    e, TL = g["e"], g["TL"]
    assert tuple(TL) == LANGS, TL
    urls = []
    for d in DASTURLAR:
        s = d["slug"]
        op = d.get("ochiq", True)
        dl = op or d.get("yuklash")
        L = g["Lugat"]()
        url = g["BASE"] + "d-%s.html" % s
        repo = GH + d.get("repo", s)
        sah = repo + "/tree/main/" + d["repo_papka"] if d.get("repo_papka") else repo
        fayl = repo + "/raw/main/" + d["fayl"] if d.get("fayl") else repo + "/releases/latest"
        ld = {"@context": "https://schema.org", "@type": "SoftwareApplication", "name": d["nom"]["uz"],
              "description": d["qisqa"]["uz"], "url": url, "operatingSystem": "Windows 10, Windows 11",
              "applicationCategory": "DesktopApplication", "softwareVersion": d["versiya"],
              "inLanguage": ["uz"] if d.get("til") == "uz" else ["uz", "ru", "en"],
              "author": {"@type": "Person", "name": "Bahtiyorjon Hakimov", "url": "https://eduhakimov.uz/"}}
        if dl:
            ld["downloadUrl"] = fayl
        html = g["bosh"](L, "p.title", d["nom"]["uz"] + " – Hakimov B.M.",
                         {l: d["nom"][l] + " – Hakimov B.M." for l in LANGS},
                         "p.desc", d["qisqa"]["uz"], {l: d["qisqa"][l] for l in LANGS}, url,
                         '<script type="application/ld+json">%s</script>\n<style>%s</style>\n'
                         % (json.dumps(ld, ensure_ascii=False), CSS))
        nav = '<nav><a href="./#dasturlar" data-i18n="nav.works_back">← Barcha ishlar</a>' \
              '<a href="../ilmiy-ishlar/" data-i18n="nav.sci_plain">Ilmiy ishlar</a>'
        if dl:
            nav += '<a href="%s">GitHub</a>' % e(sah)
        html += nav + '<a href="%s">Telegram</a></nav>\n' % g["TG"]
        ver_uz, ver_tr = _ui("dst.ver", v=d["versiya"])
        html += ('<div class="bs">' + _kat_badge(L, d) + _open_badge(L, d)
                 + L.el("span", "d.ver", ver_uz, ver_tr) + "<span>Windows 10 · 11</span><span>%s</span>" % ("UZ" if d.get("til") == "uz" else "UZ · RU · EN")
                 + "</div>")
        html += (L.el("h1", "p.nom", d["nom"]["uz"], {l: d["nom"][l] for l in LANGS})
                 + L.el("p", "p.qisqa", d["qisqa"]["uz"], {l: d["qisqa"][l] for l in LANGS}, attrs=' class="sub"'))
        if dl:
            html += ('<div class="btns">'
                     + (_el(L, "a", "dst.btn.ins", ' class="btn p" href="%s"' % e(repo + "/raw/main/" + d["orn_fayl"]))
                        + _el(L, "a", "dst.btn.port", ' class="btn s" href="%s"' % e(fayl)) if d.get("orn_fayl") else
                        _el(L, "a", "dst.btn.dl", ' class="btn p" href="%s"' % e(fayl)))
                     + _el(L, "a", "dst.btn.gh", ' class="btn s" href="%s"' % e(sah)) + "</div>")
        html += _el(L, "p", "dst.reqm" if d.get("model") else "dst.reqb" if s == "discord-bot-panel" else "dst.requ" if d.get("til") == "uz" else "dst.req", ' class="t"') + "\n"
        html += (L.el("h2", "p.h.nima", "Bu nima", g["S"]("p.h.nima"))
                 + L.el("p", "p.nima", d["nima"]["uz"], {l: d["nima"][l] for l in LANGS}) + "\n")
        if d.get("kerak"):
            html += (_el(L, "h2", "dst.h.kerak")
                     + L.el("p", "d.kerak", d["kerak"]["uz"], {l: d["kerak"][l] for l in LANGS}) + "\n")
        if d.get("imkon"):
            html += (L.el("h2", "p.h.imkon", "Imkoniyatlari", g["S"]("p.h.imkon")) + "<ul>"
                 + "".join(L.el("li", "p.imkon.%d" % k, x["uz"], {l: x[l] for l in LANGS})
                           for k, x in enumerate(d["imkon"])) + "</ul>\n")
        if d.get("tushuncha"):
            html += (L.el("h2", "p.h.tush", "Asosiy tushunchalar", g["S"]("p.h.tush")) + "<dl>"
                     + "".join(L.el("dt", "p.t.%d.a" % k, a["uz"], {l: a[l] for l in LANGS})
                               + L.el("dd", "p.t.%d.b" % k, b["uz"], {l: b[l] for l in LANGS})
                               for k, (a, b) in enumerate(d["tushuncha"])) + "</dl>\n")
        if d.get("rasmlar"):
            html += (_el(L, "h2", "dst.h.rasm") + '<div class="shots">'
                     + "".join('<a href="%s"><img loading="lazy" src="%s" alt="%s"></a>'
                               % (e(_rasm(s, r, op)), e(_rasm(s, r, op)), e(d["nom"]["uz"]))
                               for r in d["rasmlar"]) + "</div>\n")
        if d.get("hujjat"):
            html += (_el(L, "h2", "dst.h.docs") + '<div class="hjk">'
                     + "".join(_el(L, "a", k2, ' href="hujjat/%s-%s.html"' % (e(s), q2)) for _, q2, k2 in HQ.TUR)
                     + "</div>" + _el(L, "p", "dst.docs.note", ' class="t"') + "\n")
        if dl:
            html += (_el(L, "h2", "dst.h.dl") + _el(L, "p", "dst.dl3" if d.get("orn_fayl") else "dst.dl" if d.get("ornatgich", True) else "dst.dl2")
                     + (_el(L, "p", "dst.model") if d.get("model") else "")
                     + _el(L, "div", "dst.lic", ' class="box"') + "\n")
        else:
            box_uz, box_tr = _ui("dst.box", tg=g["TG"])
            html += L.el("div", "dst.box", box_uz, box_tr, attrs=' class="box"', raw=True) + "\n"
        if d.get("teg"):
            html += _el(L, "h2", "dst.h.tech") + g["teglar"](d["teg"], L) + "\n"
        html += g["foot"](L)
        with open(os.path.join(OUT, "d-%s.html" % s), "w", encoding="utf-8") as f:
            f.write(html)
        urls.append(url)
    return urls + HQ.sahifalar(OUT, g, DASTURLAR, UI)
