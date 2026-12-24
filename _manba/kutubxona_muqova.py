# -*- coding: utf-8 -*-
"""O'qish zali javonidagi muqovalar: kutubxona/muqova/*.webp (600x800).
Asl muqovasi bor kitob kichik rasm qilib olinadi, qolganiga muqova shu yerda chiziladi.
py -3.12 emas, playwright bor python bilan: python _manba/kutubxona_muqova.py [navigate_muqova.png]"""
import io, os, sys
from PIL import Image
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O = os.path.join(ROOT, "kutubxona", "muqova"); os.makedirs(O, exist_ok=True)
W, H = 600, 800
def save(im, k):
    im = im.convert("RGB"); r = max(W / im.width, H / im.height); im = im.resize((round(im.width * r), round(im.height * r)), Image.LANCZOS)
    x, y = (im.width - W) // 2, (im.height - H) // 2; im.crop((x, y, x + W, y + H)).save(os.path.join(O, k + ".webp"), quality=84, method=6)
def asl(pdf, k):
    import pymupdf
    x = pymupdf.open(pdf)[0].get_pixmap(dpi=150); save(Image.frombytes("RGB", (x.width, x.height), x.samples), k)
K = "D:/5. Ingliz tili/Kitoblar PDF/"
asl(K + "Daily Warm-Ups Reading.pdf", "dwu"); asl(K + "Thematic IELTS Reading.pdf", "ielts")
if len(sys.argv) > 1: save(Image.open(sys.argv[1]), "nav")
IC = {  # 24x24 chizma belgilar
 "paw": '<g fill="currentColor" stroke="none"><ellipse cx="6" cy="10" rx="2" ry="2.700"/><ellipse cx="10" cy="6.500" rx="2" ry="2.800"/><ellipse cx="14.500" cy="6.500" rx="2" ry="2.800"/><ellipse cx="18.500" cy="10" rx="2" ry="2.700"/><path d="M12.200 11.500c-3 0-5.700 3.300-5.700 5.800 0 1.700 1.300 2.500 2.800 2.300 1-.1 1.900-.5 2.900-.5s1.900.4 2.900.5c1.500.2 2.800-.6 2.800-2.300 0-2.500-2.700-5.800-5.700-5.800z"/></g>',
 "ball": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.600 5.600c4 3.500 4 9.300 0 12.800M18.400 5.600c-4 3.500-4 9.300 0 12.800"/>',
 "dice": '<rect x="3.500" y="3.500" width="17" height="17" rx="4"/><g fill="currentColor" stroke="none"><circle cx="8.500" cy="8.500" r="1.500"/><circle cx="15.500" cy="15.500" r="1.500"/><circle cx="12" cy="12" r="1.500"/><circle cx="15.500" cy="8.500" r="1.500"/><circle cx="8.500" cy="15.500" r="1.500"/></g>',
 "bag": '<path d="M5 8h14l1.200 12.500H3.800zM8.500 10.500V7a3.500 3.500 0 017 0v3.500"/>',
 "tv": '<rect x="2.500" y="7" width="19" height="13" rx="3"/><path d="M8 2.500L12 7l4-4.500M17 11v.01M17 14.500v.01M6 10.500h7.500v6H6z"/>',
 "shirt": '<path d="M8.500 3.500L3 7l2 4.500 2.500-1V20.500h9V10.500l2.500 1L21 7l-5.500-3.500c-.8 2.300-6.200 2.300-7 0z"/>',
 "heart": '<path d="M12 20S3.500 14.800 3.500 9A4.600 4.600 0 0112 6.600 4.600 4.600 0 0120.500 9c0 5.800-8.500 11-8.500 11z"/>',
 "mega": '<path d="M4 9.500v5h3.500L17 19V5L7.500 9.500zM8 14.500l1.500 5.500h2.500l-1.300-4.500M20 9.500c1.200 1.500 1.200 3.500 0 5"/>',
 "scale": '<path d="M12 3.500v17M7.500 20.500h9M5 6.500h14M5 6.500l-3 7.500h6zM19 6.500L16 14h6zM2 14a3 3 0 006 0M16 14a3 3 0 006 0"/>',
 "globe": '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.500 3.500 3.500 14.500 0 18M12 3c-3.500 3.500-3.500 14.500 0 18"/>',
 "cap": '<path d="M12 5L1.500 10 12 15l10.500-5zM6 12.500V17c2.500 2.700 9.500 2.700 12 0v-4.500M22 10.500V16"/>',
 "bulb": '<path d="M8.500 17.500h7M9.500 20.500h5M12 3a6.300 6.300 0 00-3.500 11.500v3h7v-3A6.300 6.300 0 0012 3z"/>',
 "cup": '<path d="M4 8h12.500v7a5 5 0 01-5 5H9a5 5 0 01-5-5zM16.500 10h1.500a2.700 2.700 0 010 5.500h-1.600M7.500 2.500c-1 1.200 1 2 0 3.200M12 2.500c-1 1.200 1 2 0 3.200"/>',
 "key": '<circle cx="7.500" cy="16.500" r="4"/><path d="M10.300 13.700L20.500 3.500M16.500 7.500l3 3M13.500 10.500l2 2"/>',
 "sc": '<circle cx="6" cy="18" r="3"/><circle cx="18" cy="18" r="3"/><path d="M8 15.800L17.500 3M16 15.800L6.500 3"/>',
 "lamp": '<path d="M8 3h8l3.500 8.500h-15zM12 11.500v8M7.500 20.500h9"/>',
 "clock": '<circle cx="12" cy="12" r="9"/><path d="M12 6.500V12l4 2.500"/>', "umb": '<path d="M12 3v1.500M3 13a9 8.500 0 0118 0c-2-1.800-4-1.800-6 0-2-1.800-4-1.800-6 0-2-1.800-4-1.800-6 0zM12 12v6.500a2 2 0 004 0"/>',
}
ic = lambda k, st="": f'<svg class="ic" style="{st}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">{IC[k]}</svg>'
CSS = '''*{box-sizing:border-box;margin:0}body{width:600px;height:800px;overflow:hidden;font-family:Manrope}.c{position:relative;width:600px;height:800px;overflow:hidden}.c>*{position:absolute}.u{font-family:Unbounded;font-weight:800;letter-spacing:-.035em}.ic{display:block}
.g{inset:0;background-image:radial-gradient(rgba(255,255,255,.13) 1.500px,transparent 1.600px);background-size:22px 22px}'''
def hot(v, bg, ink, cols, ics):  # suhbat pufaklari
    B = [(300, 330, 250, 0), (40, 410, 236, 1), (322, 566, 196, 1), (66, 636, 128, 0)]
    s = f'<div class="c" style="background:{bg};color:#fff"><div class="g"></div>'
    for (x, y, d, t), c, i in zip(B, cols, ics):
        tail = f'M{d*.2} {d*.74}L{d*.1} {d*1.04}L{d*.46} {d*.93}z' if t else f'M{d*.8} {d*.74}L{d*.92} {d*1.04}L{d*.54} {d*.93}z'
        s += f'<svg style="left:{x}px;top:{y}px;overflow:visible;filter:drop-shadow(0 16px 22px rgba(0,0,0,.28))" width="{d}" height="{d}"><circle cx="{d/2}" cy="{d/2}" r="{d/2}" fill="{c}"/><path d="{tail}" fill="{c}"/></svg><div style="left:{x+d*.23}px;top:{y+d*.23}px;width:{d*.54}px;height:{d*.54}px;color:{ink}">{ic(i,"width:100%;height:100%")}</div>'
    return s + f'<div class="u" style="left:48px;top:50px;font-size:104px;line-height:.94">Hot<br>Topics</div><div class="u" style="right:44px;top:44px;font-size:128px;line-height:.9;color:{cols[0]}">{v}</div></div>'
def ent(v, bg, words, hue, sub):  # gap g'ishtlari zinapoyasi
    s = f'<div class="c" style="background:{bg};color:#fff"><div class="g"></div><svg style="left:0;top:0" width="600" height="800"><path d="M0 800V690L600 430V800z" fill="rgba(255,255,255,.07)"/><path d="M0 800V760L600 560V800z" fill="rgba(255,255,255,.08)"/></svg>'
    n = len(words); y = 690; x = 44
    for i, w in enumerate(words):
        fs = 46; wd = 60 + len(w) * 35; x = 44 + i * (512 - (60 + len(words[-1]) * 35)) / max(1, n - 1)
        s += f'<div class="u" style="left:{min(x, 556 - wd):.0f}px;top:{y}px;width:{wd}px;height:78px;border-radius:18px;background:{hue[i % len(hue)]};color:#10131a;font-size:{fs}px;letter-spacing:-.03em;display:grid;place-items:center;box-shadow:0 14px 24px rgba(0,0,0,.28),inset 0 2px 0 rgba(255,255,255,.55)">{w}</div>'; y -= 90
    return s + f'<div class="u" style="left:46px;top:50px;font-size:66px;line-height:1.02">Enterprise<br>Grammar</div><div style="left:48px;top:204px;font-size:25px;font-weight:700;color:rgba(255,255,255,.82)">{sub}</div><div class="u" style="right:44px;top:212px;font-size:112px;line-height:.9;color:{hue[0]}">{v}</div></div>'
def tm():
    s = '<div class="c" style="background:linear-gradient(150deg,#1b2a5c,#0c1230 75%);color:#fff"><div class="g"></div><div style="left:120px;top:338px;width:420px;height:560px;background:#f7f5ee;border-radius:22px;transform:rotate(-7deg);box-shadow:0 30px 50px rgba(0,0,0,.45)">'
    a = [1, 3, 0, 2, 1, 0, 3]
    for r in range(7):
        s += f'<div style="position:absolute;left:34px;top:{36+r*68}px;font:800 27px Manrope;color:#1b2a5c;line-height:48px">{r+1}</div>'
        for k in range(4):
            on = a[r] == k; s += f'<div style="position:absolute;left:{94+k*76}px;top:{34+r*68}px;width:50px;height:50px;border-radius:50%;border:3px solid {"#ff7a2e" if on else "#9aa3c2"};background:{"#ff7a2e" if on else "none"};color:{"#fff" if on else "#5d688f"};font:800 23px Manrope;display:grid;place-items:center">{"ABCD"[k]}</div>'
    return s + '</div><div class="u" style="left:46px;top:50px;font-size:92px;line-height:.98">Test<br><span style="color:#ffb066">Master</span></div></div>'
def tyv():
    C = [("cup", "cup", "#ffd166"), ("key", "key", "#8fd3c8"), ("scissors", "sc", "#ff9e80"), ("lamp", "lamp", "#b9c4ff"), ("clock", "clock", "#f7a8c4"), ("umbrella", "umb", "#a6dd8b")]
    s = '<div class="c" style="background:linear-gradient(155deg,#17685f,#0a2f33 78%);color:#fff"><div class="g"></div>'
    for i, (w, k, c) in enumerate(C):
        x, y = 44 + i % 3 * 177, 344 + i // 3 * 216
        s += f'<div style="left:{x}px;top:{y}px;width:158px;height:196px;border-radius:22px;background:{c};color:#0d2a2c;box-shadow:0 16px 26px rgba(0,0,0,.3)">{ic(k,"width:88px;height:88px;margin:24px auto 12px")}<div style="text-align:center;font:800 24px Manrope">{w}</div></div>'
    return s + '<div class="u" style="left:46px;top:50px;font-size:54px;line-height:1.06">Test Your<br>Vocabulary</div><div class="u" style="right:44px;top:166px;font-size:128px;line-height:.9;color:#ffd166">1</div></div>'
Y = {
 "ht1": hot(1, "linear-gradient(155deg,#e2433f,#8c1236 80%)", "#8c1236", ["#ffd34f", "#fff3e6", "#ff9a5c", "#ffc2b0"], ["ball", "paw", "bag", "dice"]),
 "ht2": hot(2, "linear-gradient(155deg,#7a3fd0,#34106e 80%)", "#34106e", ["#5ee0d2", "#fdf0ff", "#ffb4e1", "#c9b2ff"], ["tv", "mega", "shirt", "heart"]),
 "ht3": hot(3, "linear-gradient(155deg,#0f8f86,#063b46 80%)", "#063b46", ["#ffe07a", "#e9fff8", "#8ff0c0", "#8fd8ff"], ["scale", "globe", "cap", "bulb"]),
 "en1": ent(1, "linear-gradient(155deg,#2f9e55,#0c4426 80%)", ["I", "am", "ready."], ["#ffe07a", "#d9ffe2", "#9df0b4"], "Beginner"),
 "en2": ent(2, "linear-gradient(155deg,#e0901b,#7a3706 80%)", ["She", "was", "reading."], ["#fff0a8", "#ffe3c4", "#ffc56b"], "Elementary"),
 "en3": ent(3, "linear-gradient(155deg,#2a86d1,#0c2f66 80%)", ["They", "have", "been", "there."], ["#a8f0ff", "#e4f3ff", "#8fc4ff"], "Pre-Intermediate"),
 "en4": ent(4, "linear-gradient(155deg,#c0397f,#4e0f45 80%)", ["If", "I", "had", "known…"], ["#ffd0e8", "#fff0f8", "#ff9ecb"], "Intermediate"),
 "tm": tm(), "tyv": tyv()}
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome"); g = b.new_page(viewport={"width": W, "height": H}, device_scale_factor=1.5)
    for k, h in Y.items():
        g.set_content(f'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@700;800&family=Unbounded:wght@800&display=swap"><style>{CSS}</style>{h}'); g.evaluate("document.fonts.ready.then(()=>Promise.all([document.fonts.load('800 40px Unbounded'),document.fonts.load('800 40px Manrope')]))"); g.wait_for_timeout(250)
        save(Image.open(io.BytesIO(g.screenshot())), k)
    b.close()
print({f: os.path.getsize(os.path.join(O, f)) // 1024 for f in sorted(os.listdir(O))})
