# -*- coding: utf-8 -*-
"""Muallif sahifasidagi "Loyihalarim" va "Dasturlarim" bo'limlari (haqida_qurish.py chaqiradi).

Loyiha nomi va tavsifi ishlar/index.html dan, dasturlarniki dasturlar.py dan olinadi, qo'lda takror yozilmaydi.
Tarjimalar i18n/muallif.js ga yoziladi (kalitlar: mu.*). Rasmlar haqida/loyiha/*.webp (720x450, jonli saytdan).
"""
import html, io, json, os, re
import dasturlar

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LANGS = ("uz", "en", "ru", "zh")
D = {l: {} for l in LANGS}
B = "https://eduhakimov.github.io/"
E = lambda s: html.escape(s, quote=False)

# katta kartochkalar: rasm, havola, kalit (ishlar sahifasidagi c.<kalit>) yoki shu yerdagi 4 tilli matn
KATTA = [
    ("bobur", B + "bobur-izidan/", (("Bobur izidan", "In Babur's footsteps", "По следам Бабура", "追寻巴布尔的足迹"),
        ("Tarixiy sahnada Bobur o'rnida qaror qilasiz, keyin u nima qilganini \"Boburnoma\"dan ko'rasiz.", "You decide in Babur's place, then see in the Baburnama what he really did.", "Вы принимаете решение за Бабура, а затем узнаёте из «Бабур-наме», как поступил он.", "你代替巴布尔做决定，再从《巴布尔回忆录》中看他当时如何行动。"))),
    ("naqsh", B + "naqsh-ustasi/", (("Naqsh ustasi", "Pattern workshop", "Мастерская узоров", "图案工坊"),
        ("Simmetrik milliy naqsh chizish ustaxonasi va olti girih darsi. Natija SVG va PNG faylda saqlanadi.", "A workshop for symmetric national patterns with six girih lessons. Saves to SVG and PNG.", "Мастерская симметричных национальных узоров и шесть уроков гириха. Сохраняет в SVG и PNG.", "绘制对称民族图案的工坊，含六节几何纹样课，可保存为 SVG 和 PNG。"))),
    ("usta3d", B + "kompyuter-ustasi-3d/", "kompyuter-ustasi-3d"),
    ("servis", B + "servis-laboratoriya/", "kompyuter-servis-laboratoriyasi"),
    ("galereya", "../galereya/", "galereya"),
    ("hujjat", "../hujjat-ustasi/", (("Hujjat ustasi", "Document maker", "Мастер документов", "文档助手"),
        ("Ariza, referat va boshqa hujjatni to'ldirasiz, tayyor Word faylni olasiz.", "Fill in an application, essay or other document and get a finished Word file.", "Заполните заявление, реферат или другой документ и получите готовый файл Word.", "填写申请书、论文等文档，直接获得 Word 文件。"))),
]
KICHIK = ["ziyoanim-ik", "ovozla", "chip-depo", "afsun-arena", "ui-ux-loyihalar", "davomat-botlari", "adu-binolari-3d", "andijon-osm-xaritasi",
          "oracle-integratsiya", "interaktiv-trenajyorlar", "kompyuter-grafikasi-darsligi", "web-dizayn-qollanma", "oquv-uslubiy-majmualar", "bitiruv-malakaviy-ishi"]
M = {
    "l.h": ("Loyihalarim", "My projects", "Мои проекты", "我的项目"),
    "l.p": ("Bittasini tanlang va brauzerning o'zida sinab ko'ring.", "Pick one and try it right in your browser.", "Выберите проект и попробуйте прямо в браузере.", "任选一个，直接在浏览器中体验。"),
    "l.b": ("Boshqa loyihalar", "Other projects", "Другие проекты", "其他项目"),
    "d.h": ("Dasturlarim", "My apps", "Мои программы", "我的程序"),
    "d.p": ("Windows 10 va 11 uchun. Internetsiz ishlaydi, interfeysi o'zbek, rus va ingliz tillarida.", "For Windows 10 and 11. They work offline, with an interface in Uzbek, Russian and English.", "Для Windows 10 и 11. Работают без интернета, интерфейс на узбекском, русском и английском.", "适用于 Windows 10 和 11，可离线使用，界面支持乌兹别克语、俄语和英语。"),
}

CSS = """
.hbp{margin-top:52px}
.lj{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px 20px;margin-top:28px}
.lj a{display:block;color:inherit;text-decoration:none}
.lj img{display:block;width:100%;height:auto;aspect-ratio:16/10;object-fit:cover;object-position:top;border-radius:18px;box-shadow:0 18px 34px -20px rgba(0,0,0,.65);transition:transform .35s cubic-bezier(.16,1,.3,1)}
.lj a:hover img{transform:translateY(-5px)}
.lj b{display:block;margin-top:15px;font:700 19px/1.2 var(--fd);letter-spacing:-.03em}
.lj span{display:block;margin-top:7px;font:500 15px/1.5 var(--fb);text-wrap:pretty}
.hbp p{margin-top:10px;font:600 17px/1.5 var(--fb)}
.lk{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 48px;margin-top:18px}
.lk a{display:block;padding:17px 0;border-top:1px solid var(--line);color:var(--fg);text-decoration:none}
.lk b{display:block;font:700 16.5px/1.35 var(--fb);transition:color .2s}
.lk span{display:block;margin-top:4px;color:var(--mut);font-size:14.5px;line-height:1.55;text-wrap:pretty}
.lk a:hover b,.lk a:focus-visible b{color:var(--acct)}
.lh{margin:56px 0 0;font:800 clamp(22px,2.6vw,28px)/1.15 var(--fd);letter-spacing:-.03em}
.dg{display:grid;grid-template-columns:200px minmax(0,1fr);gap:0 40px;margin-top:34px}
.dg h3{position:sticky;top:90px;align-self:start;margin:0;padding-top:15px;font:800 20px/1.2 var(--fd);letter-spacing:-.03em;color:var(--acct);text-wrap:balance}
.dg .lk{margin-top:0;gap:0 36px}
@media(max-width:860px){
 .lj{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 12px}.lj b{font-size:15.5px;margin-top:11px}.lj span{font-size:13.5px}.lj img{border-radius:13px}
 .lk,.dg .lk{grid-template-columns:minmax(0,1fr)}.lk a{padding:14px 0}.dg{grid-template-columns:minmax(0,1fr);margin-top:30px}.dg h3{position:static;padding:0 0 12px}
}
@media(max-width:480px){.lj{grid-template-columns:minmax(0,1fr)}.lj b{font-size:18px}.lj span{font-size:15px}}
"""


def qosh(key, v):
    for l, t in zip(LANGS, v):
        D[l]["mu." + key] = E(t)
    return f'data-i18n="mu.{key}">{E(v[0])}'


def loyiha(key):
    s = loyiha.s
    if s is None:
        s = loyiha.s = io.open(os.path.join(ROOT, "ishlar", "index.html"), encoding="utf-8").read()
        loyiha.lug = {}
        for m in re.finditer(r"I18N_D=window\.I18N_D\|\|\[\]\)\.push\(", s):
            o, _ = json.JSONDecoder().raw_decode(s[m.end():])
            for l in o:
                loyiha.lug.setdefault(l, {}).update(o[l])
    out = []
    for f in ("nom", "qisqa"):
        kk = f"c.{key}.{f}"
        uz = re.search(r'data-i18n="' + re.escape(kk) + r'"[^>]*>(.*?)</(?:b|p)>', s, re.S).group(1)
        out.append(tuple(html.unescape(x) for x in [uz] + [loyiha.lug[l][kk] for l in LANGS[1:]]))
    return out


loyiha.s = None


def qur():
    kat = ""
    for i, (r, u, m) in enumerate(KATTA):
        n, q = loyiha(m) if isinstance(m, str) else m
        kat += (f'<a href="{u}"><img src="loyiha/{r}.webp" alt="" width="720" height="450" loading="lazy" decoding="async">'
                f'<b {qosh(f"k{i}", n)}</b><span {qosh(f"k{i}d", q)}</span></a>')
    kich = ""
    for i, s in enumerate(KICHIK):
        n, q = loyiha(s)
        kich += f'<a href="../ishlar/{s}.html"><b {qosh(f"p{i}", n)}</b><span {qosh(f"p{i}d", q)}</span></a>'
    das, soni = "", 0
    for k, v in dasturlar.KATEGORIYA.items():
        q = ""
        for d in dasturlar.DASTURLAR:
            if d["kat"] != k or not os.path.exists(os.path.join(ROOT, "ishlar", f'd-{d["slug"]}.html')):
                continue
            soni += 1
            q += (f'<a href="../ishlar/d-{d["slug"]}.html"><b {qosh("d." + d["slug"], [d["nom"][l] for l in LANGS])}</b>'
                  f'<span {qosh("d." + d["slug"] + ".d", [d["qisqa"][l] for l in LANGS])}</span></a>')
        das += f'<div class="dg"><h3 {qosh("g." + k, [v[l] for l in LANGS])}</h3><div class="lk">{q}</div></div>'
    for x, v in M.items():
        qosh(x, v)
    t = lambda x: f'data-i18n="mu.{x}">{E(M[x][0])}'
    out = (f'<section class="hb hbp" id="loyihalar"><h2 {t("l.h")}</h2><p {t("l.p")}</p><div class="lj">{kat}</div></section>\n'
           f'<section id="boshqa"><h3 class="lh" {t("l.b")}</h3><div class="lk">{kich}</div></section>\n'
           f'<section class="bl" id="dasturlarim"><h2 {t("d.h")}</h2><p class="ac" {t("d.p")}</p>{das}</section>\n')
    io.open(os.path.join(ROOT, "i18n", "muallif.js"), "w", encoding="utf-8", newline="\n").write(
        "/* _manba/haqida_ishlar.py yaratadi */\n(window.I18N_D=window.I18N_D||[]).push(" + json.dumps({l: D[l] for l in LANGS[1:]}, ensure_ascii=False, separators=(",", ":")) + ");\n")
    return out, soni
