# -*- coding: utf-8 -*-
"""Aloqa sahifasi: aloqa/index.html va i18n/aloqa.js (uz, en, ru, zh).
    python _manba/aloqa_qurish.py"""
import html, io, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL = "https://eduhakimov.github.io/aloqa/"
POCHTA = "eduhakimov@gmail.com"

# kalit: (uz, en, ru, zh)
M = {
    "title": ("Aloqa: pochta, Telegram va xato haqida xabar | Eduhakimov", "Contact: email, Telegram and error reports | Eduhakimov", "Контакты: почта, Telegram и сообщения об ошибках | Eduhakimov", "联系方式：邮箱、Telegram 和错误反馈 | Eduhakimov"),
    "h1": ("Savol, taklif yoki xato haqida yozing", "Send a question, an idea or a mistake you found", "Напишите о вопросе, идее или ошибке", "欢迎来信提问、建议或指出错误"),
    "lead": ("Sayt muallifi: Bahtiyorjon Hakimov, Andijon davlat universiteti. O'zbek, rus yoki ingliz tilida yozishingiz mumkin.",
             "Site author: Bahtiyorjon Hakimov, Andijan State University. You can write in Uzbek, Russian or English.",
             "Автор сайта: Бахтиёржон Хакимов, Андижанский государственный университет. Можно писать на узбекском, русском или английском.",
             "网站作者：Bahtiyorjon Hakimov，安集延国立大学。可用乌兹别克语、俄语或英语书写。"),
    "p": ("Pochta orqali", "By email", "По почте", "电子邮件"),
    "pt": ("Savol, hamkorlik va materiallardan foydalanish ruxsati uchun.", "For questions, cooperation and permission to use the materials.", "Для вопросов, сотрудничества и разрешения на использование материалов.", "用于提问、合作以及申请使用资料的许可。"),
    "pb": ("Xat yozish", "Write an email", "Написать письмо", "写邮件"),
    "nus": ("Manzilni nusxalash", "Copy the address", "Скопировать адрес", "复制地址"),
    "ok": ("Nusxalandi", "Copied", "Скопировано", "已复制"),
    "tg": ("Grafik dizayn darslari va materiallari", "Graphic design lessons and materials", "Уроки и материалы по графическому дизайну", "平面设计课程与资料"),
    "yt": ("Video darslar", "Video lessons", "Видеоуроки", "视频课程"),
    "gh": ("Darsliklar va loyihalar", "Textbooks and projects", "Учебники и проекты", "教材与项目"),
    "xh": ("Xato topdingizmi?", "Found a mistake?", "Нашли ошибку?", "发现错误？"),
    "xp": ("Xatda shu uchtasi bo'lsa, xatoni topish osonlashadi.", "These three details make a mistake easier to find.", "С этими тремя деталями ошибку легче найти.", "提供以下三项信息，更容易找到错误。"),
    "x1": ("Sahifa havolasi", "The page link", "Ссылка на страницу", "页面链接"),
    "x2": ("Nima noto'g'ri va aslida qanday bo'lishi kerak", "What is wrong and what it should be", "Что неверно и как должно быть", "哪里有误，正确的应是什么"),
    "x3": ("Telefon yoki kompyuter, brauzer nomi", "Phone or computer, and the browser name", "Телефон или компьютер, название браузера", "手机或电脑，以及浏览器名称"),
    "xb": ("Xato haqida yozish", "Report a mistake", "Сообщить об ошибке", "报告错误"),
    "sh": ("Sayt qoidalari", "Site rules", "Правила сайта", "网站规则"),
    "s1": ("Foydalanish shartlari", "Terms of use", "Условия использования", "使用条款"),
    "s2": ("Maxfiylik", "Privacy", "Конфиденциальность", "隐私"),
    "s3": ("Muallif haqida", "About the author", "Об авторе", "关于作者"),
}


def k(n, teg="span", cls=""):
    return f'<{teg}{cls} data-i18n="al.{n}">{html.escape(M[n][0], quote=False)}</{teg}>'


def main():
    xarita = io.open(os.path.join(ROOT, "maxfiylik", "index.html"), encoding="utf-8").read()
    # umumiy header bitta manbadan: qo'lda nusxalanmasin
    header = re.search(r'<header class="top">.*?</header>', xarita, re.S).group(0)
    tavsif = "Eduhakimov sayti muallifi Bahtiyorjon Hakimov bilan bog'lanish: pochta, Telegram, YouTube va GitHub. Xato haqida qanday yozish kerakligi ham shu yerda."
    ld = {"@context": "https://schema.org", "@type": "ContactPage", "url": URL, "name": "Aloqa", "inLanguage": "uz",
          "mainEntity": {"@type": "Person", "name": "Bahtiyorjon Hakimov", "url": "https://eduhakimov.github.io/haqida/", "email": POCHTA}}
    o = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>'
    kanal = "".join(f'<a href="{h}" rel="me noopener"><b>{n}</b>{k(t)}{o}</a>' for n, h, t in (
        ("Telegram", "https://t.me/GrafikDizayn_Hakimov", "tg"),
        ("YouTube", "https://www.youtube.com/@Bahtiyor_Studio", "yt"),
        ("GitHub", "https://github.com/eduhakimov", "gh")))
    s = f'''<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title data-i18n="al.title">{M["title"][0]}</title>
<meta name="description" content="{html.escape(tavsif)}">
<link rel="canonical" href="{URL}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Eduhakimov"><meta property="og:title" content="{M["title"][0]}"><meta property="og:description" content="{html.escape(tavsif)}"><meta property="og:url" content="{URL}"><meta property="og:image" content="https://eduhakimov.github.io/logo/og-bosh.png">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<script>try{{var t=localStorage.getItem('eduhakimov.theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t);var r=localStorage.getItem('eduhakimov.rang');if(r)document.documentElement.setAttribute('data-rang',r)}}catch(e){{}}</script>
<link rel="stylesheet" href="/fonts/fonts.css"><link rel="stylesheet" href="/dizayn.css?v=24">
<style>
.al{{padding-top:56px;padding-bottom:56px}}.al h1{{margin:0;max-width:15em;font:800 clamp(30px,5vw,56px)/1.06 var(--fd);letter-spacing:-.035em;text-wrap:balance}}
.al .lead{{margin:20px 0 0;max-width:38em;color:var(--mut);font-size:18px;line-height:1.65}}
.al h2{{margin:0;font:700 20px/1.3 var(--fd);letter-spacing:-.02em}}
.px{{margin:44px 0 0;padding:36px;border:1px solid var(--line);border-radius:26px;background:linear-gradient(135deg,color-mix(in srgb,var(--acc) 20%,var(--card)),var(--card) 70%)}}
.px .m{{display:block;margin:14px 0 8px;color:var(--fg);font:800 clamp(15px,4.6vw,44px)/1.15 var(--fd);letter-spacing:-.03em;text-decoration:none;overflow-wrap:anywhere}}
.px p{{margin:0;color:var(--mut);font-size:16.5px;line-height:1.6}}
.tg{{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}}
.tg a,.tg button{{display:inline-flex;align-items:center;min-height:48px;padding:0 24px;border-radius:999px;font:800 15px/1.2 var(--fb);text-decoration:none;cursor:pointer}}
.tg .a{{border:0;background:linear-gradient(135deg,var(--acc),var(--acc2));color:#1a0c05}}.tg .b{{border:1px solid var(--line2);background:transparent;color:var(--fg)}}
.kn{{display:grid;margin:28px 0 0}}.kn a{{display:grid;grid-template-columns:minmax(0,180px) minmax(0,1fr) 22px;gap:20px;align-items:center;min-height:68px;border-bottom:1px solid var(--line);color:var(--fg);text-decoration:none}}
.kn b{{font:700 18px/1.3 var(--fd)}}.kn span{{color:var(--mut);font-size:16px;line-height:1.5}}.kn svg{{width:22px;height:22px;color:var(--mut);transition:transform .2s,color .2s}}.kn a:hover svg,.kn a:focus-visible svg{{color:var(--acct);transform:translate(2px,-2px)}}
.xt{{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.4fr);gap:20px 48px;padding:52px 0 40px}}.xt p{{margin:10px 0 0;color:var(--mut);font-size:16.5px;line-height:1.6}}
.xt ol{{margin:0;padding-left:1.3em;display:grid;gap:12px;font-size:17px;line-height:1.5}}.xt li::marker{{color:var(--acct);font-weight:800}}
.sq{{display:flex;flex-wrap:wrap;gap:4px 28px;align-items:center;padding-top:26px;border-top:1px solid var(--line)}}.sq a{{padding:12px 0;color:var(--fg);font:600 16px/1.3 var(--fb);text-underline-offset:5px}}
@media(max-width:760px){{.al{{padding-top:32px}}.al .lead{{font-size:17px}}.px{{margin-top:32px;padding:26px 20px}}.xt{{grid-template-columns:minmax(0,1fr);padding:40px 0 32px}}.kn a{{grid-template-columns:minmax(0,1fr) 22px;gap:2px 16px;padding:14px 0}}.kn span{{grid-row:2}}.kn svg{{grid-column:2;grid-row:1/3}}}}
@media(prefers-reduced-motion:reduce){{.kn svg{{transition:none}}}}
</style>
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="192x192" href="/logo/icon-192.png"></head><body>
{header}
<main class="wrap al">{k("h1", "h1")}{k("lead", "p", ' class="lead"')}
<section class="px">{k("p", "h2")}<a class="m" href="mailto:{POCHTA}">{POCHTA}</a>{k("pt", "p")}
<div class="tg"><a class="a" href="mailto:{POCHTA}" data-i18n="al.pb">{M["pb"][0]}</a><button class="b" type="button" id="nus" data-i18n="al.nus">{M["nus"][0]}</button></div></section>
<nav class="kn" aria-label="Telegram, YouTube, GitHub">{kanal}</nav>
<section class="xt"><div>{k("xh", "h2")}{k("xp", "p")}</div><div><ol>{k("x1", "li")}{k("x2", "li")}{k("x3", "li")}</ol>
<div class="tg"><a class="b" href="mailto:{POCHTA}?subject=Eduhakimov%3A%20xato" data-i18n="al.xb">{M["xb"][0]}</a></div></div></section>
<nav class="sq" aria-label="{M["sh"][0]}" data-i18n-attr="aria-label:al.sh"><a href="/huquq/" data-i18n="al.s1">{M["s1"][0]}</a><a href="/maxfiylik/" data-i18n="al.s2">{M["s2"][0]}</a><a href="/haqida/" data-i18n="al.s3">{M["s3"][0]}</a></nav></main>
<script src="/i18n/index.js"></script><script src="/i18n/aloqa.js"></script><script src="/i18n.js"></script><script src="/mavzu.js"></script>
<script>document.getElementById("nus").onclick=function(){{var b=this,q=function(){{b.textContent=I18N.t("al.ok");setTimeout(function(){{b.textContent=I18N.t("al.nus")}},1800)}};if(navigator.clipboard)navigator.clipboard.writeText("{POCHTA}").then(q,function(){{location.href="mailto:{POCHTA}"}});else location.href="mailto:{POCHTA}"}};</script>
</body></html>
'''
    os.makedirs(os.path.join(ROOT, "aloqa"), exist_ok=True)
    io.open(os.path.join(ROOT, "aloqa", "index.html"), "w", encoding="utf-8", newline="\n").write(s)
    d = {l: {"al." + n: v[i] for n, v in M.items()} for i, l in enumerate(("uz", "en", "ru", "zh"))}
    io.open(os.path.join(ROOT, "i18n", "aloqa.js"), "w", encoding="utf-8", newline="\n").write(
        "(window.I18N_D=window.I18N_D||[]).push(" + json.dumps(d, ensure_ascii=False).replace("</", "<\\/") + ");\n")
    print("aloqa/index.html va i18n/aloqa.js yozildi")


if __name__ == "__main__":
    main()
