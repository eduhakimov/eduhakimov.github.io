# -*- coding: utf-8 -*-
"""O'qish zali javonidagi o'zimizning kitoblar muqovasi: kutubxona/muqova/{gm,lx}.webp (600x800).
Ishga tushirish: python _manba/kutubxona_muqova.py (playwright bor python)."""
import io, os
from PIL import Image
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O = os.path.join(ROOT, "kutubxona", "muqova")
CSS = """*{box-sizing:border-box;margin:0}body{width:600px;height:800px;overflow:hidden;font-family:Manrope}.c{position:relative;width:600px;height:800px;overflow:hidden;color:#fff}.c>*{position:absolute}.u{font-family:Unbounded;font-weight:800;letter-spacing:-.035em}
.g{inset:0;background-image:radial-gradient(rgba(255,255,255,.12) 1.500px,transparent 1.600px);background-size:22px 22px}.m{left:48px;bottom:44px;font-size:23px;font-weight:700;opacity:.86}"""
def gm():  # metro xaritasi: liniyalar va bekatlar
    L = [("#ff8a3c", "M-20 420H190L330 560H620"), ("#5fd3a0", "M90 820V600L240 450V330"), ("#4fb3ff", "M-20 690H250L430 510V330"), ("#ffd166", "M620 400H470L250 620V820"), ("#ff7aa8", "M330 330V640L460 770H620")]
    s = '<div class="c" style="background:linear-gradient(155deg,#1c2350,#0a0d1f 78%)"><div class="g"></div><svg style="left:0;top:0" width="600" height="800" fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round">'
    s += "".join(f'<path d="{d}" stroke="{c}"/>' for c, d in L)
    s += "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#0f1430" stroke="#fff" stroke-width="7"/>' for x, y, r in ((190, 420, 17), (330, 560, 22), (240, 450, 14), (90, 690, 17), (430, 510, 17), (470, 400, 14), (250, 690, 17), (460, 770, 14), (530, 560, 14)))
    return s + '</svg><div style="left:0;top:0;width:600px;height:330px;background:linear-gradient(#1c2350 78%,transparent)"></div><div class="u" style="left:46px;top:52px;font-size:58px;line-height:1.08">Ingliz tili<br><span style="color:#ff9c55">grammatikasi</span></div><div style="left:48px;top:200px;font-size:26px;font-weight:700;opacity:.86">43 dars, 14 yo\'nalish</div><div style="left:0;bottom:0;width:600px;height:130px;background:linear-gradient(transparent,#0a0d1f 70%)"></div><div class="m">Bahtiyorjon Hakimov</div></div>'
def lx():  # 44 kun: to'lib borayotgan kunlar
    C = ["#ffd166", "#ff9c6b", "#ff7a9a", "#c58bff", "#7fb0ff", "#66dcc0"]; s = '<div class="c" style="background:linear-gradient(155deg,#5b1f63,#1c0a33 78%)"><div class="g"></div>'
    for i in range(44):
        x, y = 46 + i % 8 * 64, 278 + i // 8 * 68
        s += f'<div class="u" style="left:{x}px;top:{y}px;width:56px;height:56px;border-radius:16px;background:{C[i // 8]};color:#260d3a;font-size:20px;display:grid;place-items:center;box-shadow:0 8px 16px rgba(0,0,0,.25)">{i + 1}</div>'
    return s + '<div class="u" style="left:46px;top:52px;font-size:58px;line-height:1.08">Ingliz tili<br><span style="color:#ffc46b">lug\'ati</span></div><div style="left:48px;top:200px;font-size:26px;font-weight:700;opacity:.86">44 kun, 1652 so\'z</div><div class="m">Lingvix</div></div>'
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome"); g = b.new_page(viewport={"width": 600, "height": 800}, device_scale_factor=1.5)
    for k, h in {"gm": gm(), "lx": lx()}.items():
        g.set_content(f'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@700;800&family=Unbounded:wght@800&display=swap"><style>{CSS}</style>{h}'); g.evaluate("Promise.all([document.fonts.load('800 40px Unbounded'),document.fonts.load('700 40px Manrope')])"); g.wait_for_timeout(300)
        Image.open(io.BytesIO(g.screenshot())).convert("RGB").resize((600, 800), Image.LANCZOS).save(os.path.join(O, k + ".webp"), quality=88, method=6)
    b.close()
