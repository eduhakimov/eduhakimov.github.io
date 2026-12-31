# -*- coding: utf-8 -*-
"""Dublyaj sahifasining namuna sahnasi: surat (sahna.html), ovoz (shu yerda sintez) va ZIP. Hammasi o'zimizniki.
python yasa.py  ->  ovozla/dublyaj/namuna/namuna.zip"""
import json, os, subprocess, tempfile, wave, zipfile
import numpy as np
from playwright.sync_api import sync_playwright
A = os.path.dirname(os.path.abspath(__file__)); CH = os.path.join(A, '..', '..', 'ovozla', 'dublyaj', 'namuna'); FPS, UZ, SR = 24, 21.0, 48000
G = [(1.0, 2.9, 'Mushuk', "Hoy! Mening balig'imni kim yedi?!", 'Myau! Myau-myau, myaaau?!', 'jahl'),
     (3.5, 5.6, 'Robot', "Men emas! Men faqat tok yeyman.", 'Bip! Bip-bup, bip-bip.', 'qorquv'),
     (6.1, 8.3, 'Mushuk', "Unda nega og'zingdan baliq hidi kelyapti?", 'Mrrr, myau-myau myaaau?', 'shubha'),
     (8.9, 11.1, 'Robot', "Bu... yangi moy. Baliq moyi.", 'Bup... bip-bip. Bup-bip.', 'ayyor'),
     (11.8, 14.6, 'Oy', "Ha-ha-ha! Baliqni men yedim!", 'Ho-ho-ho! Uuu-ho, ho!', 'kulgi'),
     (15.2, 17.2, 'Mushuk', "Nima?! Oy ham baliq yeydimi?", 'Myau?! Myau-myau, mya?', 'hayrat'),
     (17.7, 19.9, 'Oy', "Bo'lmasa qanday to'lishaman?", 'Uuu-ho, uuu-ho-ho?', 'kinoya')]
rng = np.random.default_rng(7); N = int(UZ * SR); nutq = np.zeros(N); T = np.arange(N) / SR; OG = {'Mushuk': np.zeros(N), 'Robot': np.zeros(N), 'Oy': np.zeros(N)}
def forma(x, f, q):                                   # oddiy rezonans (formant)
    X = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR); return np.fft.irfft(X * sum(a / (1 + ((fr - c) / (c / q)) ** 2) for c, a in f), len(x))
for b, o, kim, *_ in G:
    k = {'Mushuk': 4, 'Robot': 7, 'Oy': 5}[kim]; t = b
    for i in range(k):
        d = (o - b) / k * .86; n = int(d * SR); u = np.arange(n) / SR; e = np.sin(np.pi * np.clip(u / d, 0, 1)) ** .6
        if kim == 'Mushuk': f = 420 * (1 + .55 * np.sin(np.pi * u / d) + .05 * rng.standard_normal()); s = 2 * ((np.cumsum(f) / SR) % 1) - 1; s = forma(s, [(900, 1), (1900, .7), (3100, .3)], 5)
        elif kim == 'Robot': f = rng.choice([330, 392, 494, 587]); s = np.sign(np.sin(2 * np.pi * f * u)) * (.6 + .4 * np.sin(2 * np.pi * 47 * u)); s = forma(s, [(700, 1), (1500, .5)], 2)
        else: f = 128 * (1.12 - .25 * u / d); s = 2 * ((np.cumsum(f) / SR) % 1) - 1; s = forma(s, [(430, 1), (820, .6), (2300, .12)], 4)
        s = s / (np.abs(s).max() + 1e-9) * e * .42; j = int(t * SR); nutq[j:j + n] += s; OG[kim][j:j + n] = e; t += (o - b) / k
fon = np.zeros(N)
for i, ak in enumerate([(110, 220, 261.6, 329.6), (98, 196, 246.9, 293.7), (87.3, 174.6, 220, 261.6), (98, 196, 246.9, 329.6)] * 2):
    a = i * 2.8; e = np.clip((T - a) / .9, 0, 1) * np.clip((a + 3.6 - T) / 1.2, 0, 1)
    for f in ak: fon += .028 * e * (np.sin(2 * np.pi * f * T) + .3 * np.sin(2 * np.pi * f * 2.003 * T))
    for m in range(4):
        z = a + m * .7; u = np.clip(T - z, 0, None); fon += .035 * (T >= z) * np.exp(-u * 4.5) * np.sin(2 * np.pi * ak[(m * 2 + 1) % 4] * 2 * u)
fon += .008 * np.sin(2 * np.pi * 4300 * T) * (np.sin(2 * np.pi * 17 * T) > .3) * (np.sin(2 * np.pi * .8 * T) > .2)      # chigirtka
fon *= np.clip((UZ - T) / 1.2, 0, 1)
def wav(p, x):
    with wave.open(p, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
with tempfile.TemporaryDirectory() as V, sync_playwright() as p:
    wav(V + '/a.wav', fon + nutq); wav(V + '/f.wav', fon)
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-', '-i', V + '/a.wav', '-c:v', 'libx264', '-threads', '4', '-crf', '25', '-preset', 'slow', '-g', '24', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '80k', '-movflags', '+faststart', '-t', str(UZ), V + '/sahna.mp4'], stdin=subprocess.PIPE)
    br = p.chromium.launch(channel='chrome', args=['--mute-audio']); pg = br.new_page(viewport={'width': 960, 'height': 540}); pg.goto('file:///' + os.path.join(A, 'sahna.html').replace('\\', '/'))
    import base64
    for i in range(int(UZ * FPS)):
        t = i / FPS; j = min(N - 1, int(t * SR)); og = {'m': float(OG['Mushuk'][j]), 'r': float(OG['Robot'][j]), 'y': float(OG['Oy'][j])}
        ff.stdin.write(base64.b64decode(pg.evaluate("([t,o])=>{kadr(t,o);return document.getElementById('c').toDataURL('image/jpeg',.95).split(',')[1]}", [t, og])))
    ff.stdin.close(); assert ff.wait() == 0; br.close()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', V + '/f.wav', '-c:a', 'aac', '-b:a', '64k', V + '/fon.m4a'], check=True)
    J = {'shakl': 1, 'nom': 'Baliqni kim yedi?', 'manba': 'Namuna sahna shu sahifa uchun maxsus chizilgan.', 'gaplar': [dict(b=b, o=o, kim=k, uz=u, asl=a, his=h) for b, o, k, u, a, h in G]}
    os.makedirs(CH, exist_ok=True)
    with zipfile.ZipFile(CH + '/namuna.zip', 'w', zipfile.ZIP_STORED) as z:
        z.writestr('sahna.json', json.dumps(J, ensure_ascii=False, indent=1)); z.write(V + '/sahna.mp4', 'sahna.mp4'); z.write(V + '/fon.m4a', 'fon.m4a')
print(os.path.getsize(CH + '/namuna.zip'))
