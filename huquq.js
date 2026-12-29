/* Saytning yagona pastki qismi va mualliflik belgisi (meta-teglar, litsenziya havolasi).
   mavzu.js va eh-uy.js orqali hamma sahifa va kurslarga ulanadi. Shu yerda o'zgartirsangiz, butun saytda birdan yangilanadi.
   (c) 2026 Bahtiyorjon Hakimov. Batafsil: /huquq/ */
(function () {
  "use strict";
  if (window.__ehHuquq) { return; } window.__ehHuquq = 1;
  try { if (window.top !== window.self) { return; } } catch (e) { return; }
  var HUQUQ = "https://eduhakimov.uz/huquq/";
  var T = {
    uz: ["© 2026 Bahtiyorjon Hakimov. Materiallar muallif mulki: tijoriy maqsadda foydalanish va ulardan daromad olish taqiqlanadi. Boshqa joyda ishlatsangiz, muallif va manbani (eduhakimov.uz) ko'rsatish shart.", "Foydalanish shartlari"],
    en: ["© 2026 Bahtiyorjon Hakimov. These materials belong to the author: commercial use and earning income from them are prohibited. If you use them elsewhere, you must credit the author and the source (eduhakimov.uz).", "Terms of use"],
    ru: ["© 2026 Bahtiyorjon Hakimov. Материалы принадлежат автору: коммерческое использование и получение дохода от них запрещены. При использовании в других местах обязательно указывайте автора и источник (eduhakimov.uz).", "Условия использования"],
    zh: ["© 2026 Bahtiyorjon Hakimov。本站资料归作者所有：禁止商业使用及以此牟利。如在其他地方使用，必须注明作者和来源（eduhakimov.github.io）。", "使用条款"]
  };
  /* PASTKI QISM: butun saytda bitta, shu faylda. Havola qo'shish yoki o'zgartirish uchun faqat USTUN ni tahrirlang. */
  var A = "https://eduhakimov.uz";
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) { A = ""; HUQUQ = "/huquq/"; }
  var J = { uz: 0, en: 1, ru: 2, zh: 3 };
  var USTUN = [
    [["O'rganish", "Learn", "Обучение", "学习"],
      ["/#darsliklar", "Darsliklar", "Courses", "Курсы", "课程"], ["/#ingliz", "Ingliz tili", "English", "Английский", "英语"],
      ["/qollanmalar/", "Qo'llanmalar", "Guides", "Руководства", "指南"], ["/kutubxona/", "O'qish zali", "Reading room", "Читальный зал", "阅览室"], ["/testlar/", "Test markazi", "Test centre", "Центр тестов", "测试中心"]],
    [["Muallif", "Author", "Автор", "作者"],
      ["/haqida/", "Muallif haqida", "About the author", "Об авторе", "关于作者"], ["/ilmiy-ishlar/", "Ilmiy ishlar", "Publications", "Научные работы", "学术成果"],
      ["/ishlar/", "Loyihalar va dasturlar", "Projects and software", "Проекты и программы", "项目与软件"], ["/yutuqlar/", "Yutuqlar", "Achievements", "Достижения", "成就"], ["/galereya/", "Galereya", "Gallery", "Галерея", "相册"]],
    [["Sayt", "Site", "Сайт", "网站"],
      ["https://github.com/eduhakimov/dasturlar/raw/main/eduhakimov/Eduhakimov-ornatgich.exe", "Windows ilovasi", "Windows app", "Приложение для Windows", "Windows 应用"], ["/xarita/", "Barcha sahifalar", "All pages", "Все страницы", "全部页面"],
      ["/aloqa/", "Aloqa", "Contact", "Контакты", "联系方式"], ["/huquq/", "Foydalanish shartlari", "Terms of use", "Условия использования", "使用条款"], ["/maxfiylik/", "Maxfiylik", "Privacy", "Конфиденциальность", "隐私"]]
  ];
  var SHIOR = ["Bepul interaktiv darsliklar, testlar va dasturlar.", "Free interactive courses, tests and software.", "Бесплатные интерактивные курсы, тесты и программы.", "免费互动课程、测试与软件。"];
  var SOC = [
    ["mailto:eduhakimov@gmail.com", "E-mail", "#EA4335", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/></svg>'],
    ["https://t.me/GrafikDizayn_Hakimov", "Telegram", "#26A5E4", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>'],
    ["https://discord.gg/vdVWnAvY7k", "Discord", "#5865F2", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg>'],
    ["https://www.youtube.com/@Bahtiyor_Studio", "YouTube", "#FF0000", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>'],
    ["https://orcid.org/0009-0001-7222-3508", "ORCID", "#A6CE39", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z"/></svg>'],
    ["https://github.com/eduhakimov", "GitHub", "currentColor", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>'],
    ["https://www.pinterest.com/Bahtiyorjon_Hakimov/", "Pinterest", "#E60023", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z"/></svg>'],
    ["https://www.linkedin.com/in/bahtiyorjon-hakimov-6489a4337/", "LinkedIn", "#0A66C2", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>']
  ];
  function til() {
    var l = (document.documentElement.getAttribute("lang") || "").slice(0, 2).toLowerCase();
    if (!T[l]) { try { l = localStorage.getItem("eduhakimov.lang") || ""; } catch (e) { } }
    return T[l] ? l : "uz";
  }
  function meta(n, c) {
    if (document.querySelector('meta[name="' + n + '"]')) { return; }
    var m = document.createElement("meta"); m.name = n; m.content = c; document.head.appendChild(m);
  }
  function bosh() {
    meta("author", "Hakimov Bahtiyorjon Muzaffar o'g'li");
    meta("copyright", "(c) 2026 Hakimov B.M. Barcha huquqlar himoyalangan. Tijoriy foydalanish taqiqlanadi; muallif va manba ko'rsatilishi shart.");
    meta("rights", "All rights reserved. Non-commercial use only, with attribution to the author and source.");
    if (!document.querySelector('link[rel="license"]')) {
      var l = document.createElement("link"); l.rel = "license"; l.href = HUQUQ; document.head.appendChild(l);
    }
  }
  /* Sahifaning o'z (eski) pastki yozuvi yashiriladi. Faqat shu sahifaga tegishli gap bo'lsa (fan dasturi, manba, litsenziya), umumiy qismda qoladi. */
  function eski() {
    var gap = [];
    [].forEach.call(document.querySelectorAll("footer,.foot2"), function (e) {
      if (e.closest("pre,code,[contenteditable],iframe") || e.id === "eh-huquq" || e.classList.contains("credit")) { return; }
      var t = e.textContent, bizniki = e.matches('.foot,.foot2,.pg,[data-i18n="foot.rights"],[data-i18n="gal.foot"]') || /^\s*©.*Hakimov/.test(t) || (e.querySelector('a[href="https://eduhakimov.uz/"],a[href="https://eduhakimov.github.io/"]') && !e.closest("article"));
      if (!bizniki) { return; }
      var h = "";
      if (!e.matches("[data-i18n]") && !e.querySelector('[data-i18n="foot.rights"]')) {
        var c = e.cloneNode(true); [].forEach.call(c.querySelectorAll('a[rel="author"],a[href="https://eduhakimov.uz/"],a[href="https://eduhakimov.github.io/"]'), function (q) { q.remove(); });
        var ich = c.innerHTML.replace(/<\/span>\s*<span/g, "</span> · <span").replace(/<br\s*\/?>\s*$/, "").replace(/(\s·\s*)+$/, "");
        h = /©/.test(t) ? ich.split(/ · |<br\s*\/?>/).filter(function (q) { return !/©|Barcha huquqlar/.test(q) && q.trim(); }).join(" · ") : ich;
      }
      if (h.trim()) { gap.push(h); }
      var o = e.previousElementSibling; if (o && o.classList.contains("soc")) { o.style.display = "none"; }
      e.style.display = "none";
    });
    return gap.join("<br>");
  }
  var USLUB = ":host{all:initial;display:block!important;position:relative;clear:both;grid-column:1/-1;width:100%;box-sizing:border-box;color:inherit;margin-top:56px;--a:var(--acc,var(--accent,#ff8a4c));--ch:color-mix(in srgb,currentColor 14%,transparent);--x:color-mix(in srgb,currentColor 72%,transparent)}" +
    "*{box-sizing:border-box}.q{max-width:1180px;margin:0 auto;padding:0 20px;font:400 14.5px/1.6 Manrope,system-ui,-apple-system,'Segoe UI',sans-serif;text-align:left}" +
    "a,button{color:inherit;text-decoration:none}.t{display:grid;grid-template-columns:minmax(230px,1.5fr) repeat(3,minmax(0,1fr));gap:32px;border-top:1px solid var(--ch);padding:36px 0 30px}" +
    ".n{display:inline-flex;align-items:center;gap:11px;font:700 18px/1.2 Unbounded,Manrope,system-ui,sans-serif}.n img{width:36px;height:36px;border-radius:10px;display:block}.sh{margin:12px 0 18px;max-width:32ch;color:var(--x)}" +
    ".s{display:flex;flex-wrap:wrap;gap:8px;max-width:220px}.s a{display:grid;place-items:center;width:44px;height:44px;border-radius:13px;border:1px solid var(--ch);transition:border-color .2s,color .2s;color:var(--x)}.s svg{width:18px;height:18px;fill:currentColor}.s a:hover{color:var(--b);border-color:var(--b)}" +
    "h2{margin:0 0 8px;font:700 14.5px/1.4 Manrope,system-ui,sans-serif}.u a{display:block;width:fit-content;padding:7px 0;color:var(--x);transition:color .2s}.u a:hover{color:var(--a)}a:focus-visible,button:focus-visible{outline:2px solid var(--a);outline-offset:3px;border-radius:6px}" +
    ".p{border-top:1px solid var(--ch);padding:18px 0 26px;color:var(--x);font-size:13.5px}.p p{margin:0 0 6px}.p p:last-child{margin:0}.p a,.p button{text-decoration:underline;text-underline-offset:3px}.p a:hover,.p button:hover{color:var(--a)}.p svg{width:1em;height:1em;vertical-align:-.12em}" +
    ".x button{all:unset;cursor:pointer;font-weight:700;text-decoration:underline;text-underline-offset:3px}.x button:focus-visible{outline:2px solid var(--a);outline-offset:3px;border-radius:6px}[hidden]{display:none!important}" +
    "@media(max-width:860px){.t{grid-template-columns:repeat(3,minmax(0,1fr))}.m{grid-column:1/-1}.s{max-width:none}}@media(max-width:620px){.t{grid-template-columns:1fr 1fr;gap:26px 18px;padding:28px 0 22px}.u a{padding:10px 0}.u:last-of-type{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;column-gap:18px}.u:last-of-type h2{grid-column:1/-1}.x button{padding:8px 0}}" +
    "@media print{:host{margin-top:16px}.t,.x,.g{display:none!important}.p{padding:8px 0}}@media(prefers-reduced-motion:reduce){*{transition:none!important}}";
  function qur() {
    if (document.getElementById("eh-huquq")) { return; }
    /* To'liq ekranli sahnalarda aylantiriladigan sahifa yo'q: pastki qism chizilmaydi */
    if (/^\/(afsun-arena|bobur-izidan|naqsh-ustasi|tirik-andijon|kompyuter-ustasi-3d|servis-laboratoriya)(\/|$)/.test(location.pathname)) { return; }
    var d = document.createElement("footer"); d.id = "eh-huquq";
    var r = d.attachShadow({ mode: "open" }), gap = eski();
    r.innerHTML = "<style>" + USLUB + "</style><div class=q><div class=t><div class=m><a class=n rel=author href='" + A + "/'><img alt='' width=36 height=36 src='" + A + "/logo/icon-192.png'>Eduhakimov</a><p class=sh></p><div class=s>" +
      SOC.map(function (x) { return "<a href='" + x[0] + "' aria-label='" + x[1] + "' title='" + x[1] + "' style='--b:" + x[2] + "'" + (/^http/.test(x[0]) ? " target=_blank rel=noopener" : "") + ">" + x[3] + "</a>"; }).join("") +
      "</div></div>" + USTUN.map(function (u, i) { return "<nav class=u aria-labelledby=u" + i + "><h2 id=u" + i + "></h2>" + u.slice(1).map(function (y) { return "<a href='" + (y[0][0] === "/" ? A : "") + y[0] + "'></a>"; }).join("") + "</nav>"; }).join("") +
      "</div><div class=p><p class=g hidden></p><p class=x hidden><span></span> <button type=button></button></p><p class=h></p><p class=k hidden></p></div></div>";
    var $ = function (s) { return r.querySelector(s); }, $$ = function (s) { return [].slice.call(r.querySelectorAll(s)); };
    if (gap) { $(".g").innerHTML = gap; $(".g").hidden = false; }
    var ish = [];
    function yoz() {
      var l = til(), j = J[l], t = T[l]; d.lang = l;
      $(".sh").textContent = SHIOR[j]; $(".h").textContent = t[0];
      $$(".u").forEach(function (n, i) { n.querySelector("h2").textContent = USTUN[i][0][j]; [].forEach.call(n.querySelectorAll("a"), function (e, k) { e.textContent = USTUN[i][k + 1][j + 1]; }); });
      ish.forEach(function (f) { f(); });
    }
    /* boshqa umumiy skriptlar o'z satrini shu yerga yozadi, sahifaga alohida qator qo'shmaydi */
    window.ehPastki = {
      xato: function (matn, bos) { var y = function () { var m = matn(); $(".x span").textContent = m[0]; $(".x button").textContent = m[1]; }; $(".x button").onclick = bos; $(".x").hidden = false; ish.push(y); y(); },
      qator: function (matn, havola) { var s = document.createElement(havola ? "a" : "span"), k = $(".k"); if (havola) { s.href = havola; } if (k.childNodes.length) { k.appendChild(document.createTextNode(" · ")); } k.appendChild(s); k.hidden = false; var y = function () { s.textContent = matn(); }; ish.push(y); y(); }
    };
    yoz();
    new MutationObserver(yoz).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    document.body.appendChild(d);
    joy();
  }
  /* Sahifaning pastki bo'sh joyi ortiqcha: olib tashlanadi. Pastda suzib turadigan qator bo'lsa (kurs tugmalari, qidiruv), faqat shuncha joy qoldiriladi */
  function joy() {
    var e = document.getElementById("eh-huquq"); if (!e || !e.shadowRoot) { return; }
    var p = e.shadowRoot.querySelector(".p"), bor = 0, H = innerHeight;
    [0.3, 0.6, 0.85].forEach(function (x) {
      for (var q = document.elementFromPoint(innerWidth * x, H - 24); q && q !== document.body; q = q.parentElement) { if (getComputedStyle(q).position === "fixed" && q.getBoundingClientRect().height < H / 3) { bor = Math.max(bor, H - q.getBoundingClientRect().top); } }
    });
    e.style.marginBottom = "";
    if (e.parentNode === document.body) { var bo = parseFloat(getComputedStyle(document.body).paddingBottom) || 0; if (bo) { e.style.marginBottom = -bo + "px"; } }
    p.style.paddingBottom = bor ? Math.round(bor + 22) + "px" : "";
  }
  addEventListener("load", function () { setTimeout(joy, 1500); }); addEventListener("resize", joy);
  if (document.readyState === "complete") { setTimeout(joy, 1500); }
  bosh();
  if (document.readyState !== "loading") { qur(); } else { document.addEventListener("DOMContentLoaded", qur); }
})();
