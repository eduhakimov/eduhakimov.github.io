# -*- coding: utf-8 -*-
"""kutubxona/index.html (kitob o'qish zali) ni quradi: py -3.12 -X utf8 _manba/kutubxona_qurish.py
Matnlar 4 tilda shu yerda; kod kutubxona/zal.js, ko'rinish kutubxona/zal.css. Kitob fayllari saytga YUKLANMAYDI."""
import io, json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L = ("uz", "en", "ru", "zh")
S = {  # sahifa matnlari
 "title": ("Kitob o'qish zali: PDF kitobni o'qish va belgilash | Eduhakimov", "Reading room: read and mark up PDF books | Eduhakimov", "Читальный зал: чтение и пометки в PDF | Eduhakimov", "阅读室：阅读并标注 PDF 书籍 | Eduhakimov"),
 "desc": ("PDF kitobni brauzerda oching, belgilang, izoh yozing va dars paytida katta ekranda ko'rsating. Kitob faqat o'z qurilmangizda qoladi.", "Open a PDF book in your browser, mark it up, add notes and show it on a big screen in class. The book stays on your device.", "Откройте PDF-книгу в браузере, делайте пометки и показывайте на большом экране на уроке. Книга остаётся на вашем устройстве.", "在浏览器中打开 PDF 书籍，标注、做笔记，并在课堂大屏幕上展示。书籍只保存在您的设备上。"),
 "back": ("← Bosh sahifa", "← Home", "← Главная", "← 首页"),
 "h1": ("Kitob o'qish zali", "Reading room", "Читальный зал", "阅读室"),
 "sub": ("PDF kitobingizni oching: varaqlang, qalam bilan belgilang, izoh yozing va darsda katta ekranda ko'rsating.", "Open your PDF book: turn the pages, mark it with a pen, add notes and show it on the big screen in class.", "Откройте свою PDF-книгу: листайте, делайте пометки ручкой, пишите заметки и показывайте на большом экране.", "打开您的 PDF 书籍：翻页、用笔标注、写笔记，并在课堂大屏幕上展示。"),
 "d.b": ("Kitob qo'shing", "Add a book", "Добавьте книгу", "添加书籍"),
 "d.s": ("PDF faylni shu yerga tashlang yoki tanlang. U faqat shu brauzerda saqlanadi, internetga yuborilmaydi.", "Drop a PDF here or choose one. It is stored only in this browser and is never uploaded.", "Перетащите PDF сюда или выберите файл. Он хранится только в этом браузере и никуда не отправляется.", "将 PDF 拖到此处或选择文件。文件仅保存在此浏览器中，不会上传。"),
 "d.a": ("PDF tanlash", "Choose PDF", "Выбрать PDF", "选择 PDF"),
 "f1": ("Belgilash", "Mark up", "Пометки", "标注"),
 "f1d": ("Qalam, marker, chiziq, ramka, o'chirg'ich va izohlar. Hammasi avtomatik saqlanadi.", "Pen, highlighter, line, frame, eraser and notes. Everything is saved automatically.", "Ручка, маркер, линия, рамка, ластик и заметки. Всё сохраняется автоматически.", "画笔、荧光笔、直线、方框、橡皮和笔记，全部自动保存。"),
 "f2": ("Katta ekranda dars", "Teach on a big screen", "Урок на большом экране", "大屏幕授课"),
 "f2d": ("To'liq ekran, lazer ko'rsatkich, yoritgich, javoblarni yopadigan parda va taymer.", "Full screen, laser pointer, spotlight, a curtain that hides the answers, and a timer.", "Полный экран, лазерная указка, подсветка, шторка для ответов и таймер.", "全屏、激光笔、聚光灯、遮挡答案的幕布和计时器。"),
 "f3": ("Raqamli darslar", "Digital lessons", "Цифровые уроки", "数字课程"),
 "f3d": ("Kitob sahifasiga saytdagi darsni ulang: u kitob yonida ochiladi.", "Link a lesson from this site to a page: it opens next to the book.", "Привяжите урок с сайта к странице: он откроется рядом с книгой.", "将本站课程关联到书页，课程会在书旁打开。"),
}
S.update({
 "k.h": ("Kitoblar", "Books", "Книги", "书籍"),
 "k.s": ("Kitobni tanlang: raqamli darslari shu yerda ochiladi, PDF nusxangiz bo'lsa, betlariga o'zi ulanadi.", "Choose a book: its digital lessons open here, and if you have the PDF, they link to its pages automatically.", "Выберите книгу: цифровые уроки открываются здесь, а если у вас есть PDF, они сами привяжутся к страницам.", "选择一本书：数字课程在此打开；如果您有 PDF，课程会自动关联到书页。"),
 "my.h": ("Mening PDF kitoblarim", "My PDF books", "Мои PDF-книги", "我的 PDF 书籍"),
 "k.l": ("ta dars", "lessons", "уроков", "课"),
 "k.pdf": ("Faqat PDF nusxangiz bilan", "With your own PDF only", "Только с вашим PDF", "仅限您自己的 PDF"),
})
LR, GM = "https://eduhakimov.github.io/lingvix-reading/", "https://eduhakimov.github.io/grammatika-metro/"
# id, nom, tom, asosiy havola, rang juftligi, darslar soni
KAT = [["dwu", "Daily Warm-Ups Reading", "", LR, "#b8431b", "#f39a4a", 155], ["ielts", "Thematic IELTS Reading", "", LR, "#123f7a", "#3f8fe0", 200]]
KAT += [["ht%d" % n, "Hot Topics", str(n), LR + "kitoblar/#ht%d/0" % n, c1, c2, k] for n, c1, c2, k in ((1, "#8d1f3c", "#ef6a6a", 16), (2, "#5b2a86", "#b77be0", 17), (3, "#0f5c55", "#3fbfa5", 16))]
KAT += [["en%d" % n, "Enterprise Grammar", str(n), GM + "#enterprise/%d/0/0" % n, c1, c2, k] for n, c1, c2, k in ((1, "#21603a", "#6cc27a", 16), (2, "#7a5a0b", "#e2b13c", 16), (3, "#1f4e79", "#5bb4d8", 26), (4, "#6b2d5c", "#d679b4", 20))]
KAT += [["tm", "Test Master", "", "", "#34363f", "#7b8194", 0], ["tyv", "Test Your Vocabulary", "1", "", "#3d3a33", "#94886f", 0], ["nav", "Navigate A1", "", "", "#2c4238", "#6f9683", 0]]
T = {
 "k_open": ("Raqamli kitobni ochish", "Open the digital book", "Открыть цифровую книгу", "打开数字版"), "k_pdf": ("PDF nusxamni ochish", "Open my PDF", "Открыть мой PDF", "打开我的 PDF"), "k_add": ("PDF nusxamni qo'shish", "Add my PDF", "Добавить мой PDF", "添加我的 PDF"),
 "k_f": ("Darsni qidirish", "Find a lesson", "Найти урок", "查找课程"), "k_no": ("Bu kitobning raqamli darslari hali yo'q. PDF nusxangizni qo'shib, o'qish va belgilash mumkin.", "This book has no digital lessons yet. Add your PDF to read and mark it up.", "Цифровых уроков для этой книги пока нет. Добавьте свой PDF, чтобы читать и делать пометки.", "本书暂无数字课程。添加您的 PDF 即可阅读和标注。"),
 "k_err": ("Darslar ro'yxati yuklanmadi. Internetni tekshirib, qayta oching.", "The lesson list did not load. Check your connection and reopen.", "Список уроков не загрузился. Проверьте интернет и откройте снова.", "课程列表加载失败，请检查网络后重试。"),
 "empty": ("Javon hozircha bo'sh. Birinchi kitobni qo'shing.", "The shelf is empty. Add your first book.", "Полка пока пуста. Добавьте первую книгу.", "书架是空的，请添加第一本书。"),
 "page": ("bet", "p.", "стр.", "页"), "del": ("O'chirish", "Delete", "Удалить", "删除"),
 "delq": ("Kitob va undagi belgilar shu qurilmadan o'chirilsinmi?", "Delete this book and its marks from this device?", "Удалить книгу и пометки с этого устройства?", "要从此设备删除该书及其标注吗？"),
 "notpdf": ("Bu PDF fayl emas. PDF tanlang.", "This is not a PDF. Choose a PDF file.", "Это не PDF. Выберите файл PDF.", "这不是 PDF 文件，请选择 PDF。"),
 "load": ("Ochilmoqda…", "Loading…", "Загрузка…", "加载中…"), "pass": ("Bu PDF parol bilan himoyalangan. Parolsiz nusxasini tanlang.", "This PDF is password protected. Choose a copy without a password.", "PDF защищён паролем. Выберите копию без пароля.", "此 PDF 有密码保护，请选择无密码的副本。"),
 "full": ("Brauzer xotirasi to'ldi. Keraksiz kitobni o'chirib, qayta urinib ko'ring.", "Browser storage is full. Delete a book and try again.", "Память браузера заполнена. Удалите книгу и повторите.", "浏览器存储已满，请删除一本书后重试。"),
 "bad": ("Faylni ochib bo'lmadi. Boshqa nusxasini sinab ko'ring.", "The file could not be opened. Try another copy.", "Не удалось открыть файл. Попробуйте другую копию.", "无法打开文件，请尝试其他副本。"),
 "nodb": ("Brauzer saqlashga ruxsat bermayapti. Maxfiy (inkognito) rejimdan chiqib oching.", "The browser blocks storage. Open this page outside private mode.", "Браузер запрещает хранение. Откройте страницу вне приватного режима.", "浏览器禁止存储，请退出隐私模式后打开。"),
 "close": ("Yopish", "Close", "Закрыть", "关闭"), "back": ("Javonga qaytish", "Back to shelf", "К полке", "返回书架"),
 "prev": ("Oldingi bet", "Previous page", "Предыдущая страница", "上一页"), "next": ("Keyingi bet", "Next page", "Следующая страница", "下一页"),
 "sel": ("Matn tanlash (V)", "Select text (V)", "Выбор текста (V)", "选择文字 (V)"), "pen": ("Qalam (P)", "Pen (P)", "Ручка (P)", "画笔 (P)"), "hi": ("Marker (H)", "Highlighter (H)", "Маркер (H)", "荧光笔 (H)"),
 "line": ("Chiziq (L)", "Line (L)", "Линия (L)", "直线 (L)"), "box": ("Ramka (R)", "Frame (R)", "Рамка (R)", "方框 (R)"), "er": ("O'chirg'ich (E)", "Eraser (E)", "Ластик (E)", "橡皮 (E)"), "note": ("Izoh (N)", "Note (N)", "Заметка (N)", "笔记 (N)"),
 "laser": ("Lazer ko'rsatkich (Z)", "Laser pointer (Z)", "Лазерная указка (Z)", "激光笔 (Z)"), "spot": ("Yoritgich (S)", "Spotlight (S)", "Подсветка (S)", "聚光灯 (S)"), "cur": ("Parda: javobni yopish (C)", "Curtain: hide answers (C)", "Шторка: скрыть ответы (C)", "幕布：遮挡答案 (C)"),
 "undo": ("Bekor qilish (Ctrl+Z)", "Undo (Ctrl+Z)", "Отменить (Ctrl+Z)", "撤销 (Ctrl+Z)"), "trash": ("Shu betni tozalash", "Clear this page", "Очистить страницу", "清除本页"),
 "zin": ("Kattalashtirish", "Zoom in", "Увеличить", "放大"), "zout": ("Kichraytirish", "Zoom out", "Уменьшить", "缩小"), "fit": ("Ekranga moslash (0)", "Fit to screen (0)", "По размеру экрана (0)", "适应屏幕 (0)"),
 "view": ("Ko'rinish", "View", "Вид", "视图"), "v1": ("1 bet", "1 page", "1 стр.", "单页"), "v2": ("2 bet", "2 pages", "2 стр.", "双页"), "zoom": ("Masshtab", "Zoom", "Масштаб", "缩放"), "zpage": ("Butun bet", "Whole page", "Вся страница", "整页"), "zwidth": ("Eniga", "Fit width", "По ширине", "适应宽度"),
 "two": ("Ikki betli ko'rinish", "Two-page view", "Две страницы", "双页视图"), "moon": ("Qog'oz rangi", "Paper colour", "Цвет бумаги", "纸张颜色"), "mark": ("Xatcho'p (B)", "Bookmark (B)", "Закладка (B)", "书签 (B)"),
 "side": ("Yon panel", "Side panel", "Боковая панель", "侧边栏"), "full2": ("", "", "", ""), "time": ("Taymer", "Timer", "Таймер", "计时器"), "mins": ("Necha daqiqa?", "How many minutes?", "Сколько минут?", "多少分钟？"),
 "color": ("Rang", "Colour", "Цвет", "颜色"), "width": ("Qalinlik", "Thickness", "Толщина", "粗细"), "save": ("Saqlash", "Save", "Сохранить", "保存"), "notep": ("Izoh yozing", "Write a note", "Напишите заметку", "写笔记"),
 "t_th": ("Betlar", "Pages", "Страницы", "页面"), "t_toc": ("Mundarija", "Contents", "Содержание", "目录"), "t_find": ("Qidirish", "Search", "Поиск", "搜索"), "t_my": ("Belgilarim", "My marks", "Пометки", "我的标注"), "t_les": ("Darslar", "Lessons", "Уроки", "课程"),
 "notoc": ("Bu PDF ichida mundarija yo'q. Betlar bo'limidan foydalaning.", "This PDF has no table of contents. Use the Pages tab.", "В PDF нет содержания. Используйте вкладку «Страницы».", "此 PDF 没有目录，请使用“页面”标签。"),
 "findp": ("So'z yozib, Enter bosing", "Type a word and press Enter", "Введите слово и нажмите Enter", "输入词语并按回车"), "nofind": ("Topilmadi.", "Nothing found.", "Ничего не найдено.", "未找到。"),
 "scan": ("Bu kitob rasm holida skanerlangan, ichidan matn qidirib bo'lmaydi.", "This book is a scan, so its text cannot be searched.", "Книга отсканирована как изображение, поиск по тексту невозможен.", "本书为扫描图像，无法搜索文字。"),
 "exp": ("Faylga olish", "Export", "Экспорт", "导出"), "imp": ("Fayldan ochish", "Import", "Импорт", "导入"), "impq": ("Hozirgi belgilar fayldagisi bilan almashtirilsinmi?", "Replace the current marks with those from the file?", "Заменить текущие пометки пометками из файла?", "用文件中的标注替换当前标注吗？"),
 "nomy": ("Hali xatcho'p yoki izoh yo'q.", "No bookmarks or notes yet.", "Пока нет закладок и заметок.", "还没有书签或笔记。"),
 "lesp": ("Kitob betlariga raqamli darsni ulang. Tugmasi shu betlarda chiqadi va dars kitob yonida ochiladi.", "Link a digital lesson to pages. Its button appears on those pages and opens the lesson beside the book.", "Привяжите цифровой урок к страницам. Кнопка появится на них и откроет урок рядом с книгой.", "将数字课程关联到页面，按钮会显示在这些页面上，并在书旁打开课程。"),
 "lesk": ("dars", "lessons", "уроков", "课"), "les": ("Dars", "Lesson", "Урок", "课程"), "lesc": ("Saytdagi darsni tanlang", "Choose a lesson from the site", "Выберите урок с сайта", "选择本站课程"), "lesn": ("Dars nomi", "Lesson name", "Название урока", "课程名称"), "from": ("Boshlanish beti", "From page", "С страницы", "起始页"), "to": ("Tugash beti", "To page", "По страницу", "结束页"), "attach": ("Betlarga ulash", "Link to pages", "Привязать", "关联到页面"),
}
T.pop("full2"); T["full"] = T["full"]
FS = ("To'liq ekran (F)", "Full screen (F)", "Полный экран (F)", "全屏 (F)")
T["quota"] = T["full"]; T["full"] = FS
B = "https://eduhakimov.github.io/"
idx = io.open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
DARS = [["Lingvix Vocabulary", B + "lingvix-vocabulary/"], ["Lingvix Listening", B + "lingvix-listening/"], ["Lingvix Reading", B + "lingvix-reading/"], ["Grammatika Metro", B + "grammatika-metro/"], ["Tez yozish", B + "tez-yozish/"], ["Word", B + "word/"]]
sec = idx[idx.index('id="darsliklar"'):]; sec = sec[:sec.index("</section>")]
for u, n in re.findall(r'<a class="kc[^"]*"[^>]*href="([^"]+)".*?<b[^>]*>([^<]+)</b>', sec, re.S):
    DARS.append([n.replace("&#x27;", "'"), u if u.startswith("http") else B + u.lstrip("/")])
q = io.open(os.path.join(ROOT, "qollanmalar", "index.html"), encoding="utf-8").read()
hd = q[q.index("<header"):q.index("</header>") + 9].replace("<span>Bahtiyorjon Hakimov</span>", "<span>Eduhakimov</span>")
pre = q[q.index("<script>try"):q.index("<style>")]
e = lambda s: s.replace("&", "&amp;").replace('"', "&quot;")
d = lambda k, t="span", c="": f'<{t}{c} data-i18n="kz.{k}">{S[k][0]}</{t}>'
i18n = {l: {"kz." + k: v[i] for k, v in S.items()} for i, l in enumerate(L)}
TT = {l: {k: v[i] for k, v in T.items()} for i, l in enumerate(L)}
js = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
kat = "".join(f'<button class="kz-kb" type="button" data-kitob="{k}"><img src="muqova/{k}.webp?v=1" alt="" width="600" height="800" loading="lazy" decoding="async" style="background:{a}"><b>{n}{" " + v if v else ""}</b><small>' + (f'{c} <span data-i18n="kz.k.l">{S["k.l"][0]}</span>' if c else f'<span data-i18n="kz.k.pdf">{S["k.pdf"][0]}</span>') + "</small></button>" for k, n, v, u, a, b, c in KAT)
h = f'''<!doctype html><html lang="uz"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title data-i18n="kz.title">{S["title"][0]}</title>
<meta name="description" data-i18n-attr="content:kz.desc" content="{e(S["desc"][0])}">
<meta name="author" content="Hakimov Bahtiyorjon Muzaffar o'g'li"><link rel="canonical" href="{B}kutubxona/"><meta property="og:image" content="{B}logo/og-bosh.png">
{pre}<link rel="stylesheet" href="zal.css?v=7"><link rel="icon" href="/favicon.ico" sizes="any">
</head><body>
{hd}
<main class="wrap">
<section class="kz-h">{d("h1", "h1")}{d("sub", "p")}</section>
<section class="kz-drop" id="kzDrop"><div>{d("d.b", "b")}{d("d.s")}<span id="kzMsg" role="status"></span></div><button class="kz-btn" type="button" id="kzAdd" data-i18n="kz.d.a">{S["d.a"][0]}</button><input type="file" id="kzFile" accept="application/pdf,.pdf" multiple hidden></section>
<section class="kz-my" id="kzMy" hidden>{d("my.h", "h2")}<div class="kz-shelf" id="kzShelf"></div></section>
<section class="kz-k">{d("k.h", "h2")}{d("k.s", "p")}<div class="kz-shelf">{kat}</div></section>
<section class="kz-f">{"".join("<div>" + d("f%d" % i, "b") + d("f%dd" % i, "p") + "</div>" for i in (1, 2, 3))}</section>
</main>
<script>(window.I18N_D=window.I18N_D||[]).push({js(i18n)});window.KZ_T={js(TT)};window.KZ_DARS={js(DARS)};window.KZ_KAT={js({k[0]: [k[1] + (" " + k[2] if k[2] else ""), k[3]] for k in KAT})};</script>
<script src="../i18n.js"></script><script src="../mavzu.js"></script><script type="module" src="zal.js?v=6"></script>
</body></html>
'''
io.open(os.path.join(ROOT, "kutubxona", "index.html"), "w", encoding="utf-8", newline="\n").write(h)
print("kutubxona/index.html tayyor,", len(DARS), "dars")
