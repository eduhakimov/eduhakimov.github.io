"""Steam skrinshotlarini saytdagi o'yin sahifalariga qo'shadi.

Ishlatish:  python scripts/skrinshot-sinxron.py            (tekshiradi, kerak bo'lsa commit + push qiladi)
            python scripts/skrinshot-sinxron.py --no-push  (faqat fayllarni yangilaydi)

Nima qiladi:
  1. Steam userdata/<id>/760/remote/<appid>/screenshots/*.jpg dagi yangi rasmlarni topadi
  2. 1600px (to'liq) va 560px (kichik) nusxa yasab oyinlar/img/<appid>/ ga qo'yadi
  3. data/steam/mine.json (o'yin -> rasm raqamlari) ni yangilaydi
Yashirish: data/steam/hide.json ichiga rasm fayl nomini (masalan "20261218020446_1.jpg") yozing,
  keyingi ishga tushirishda u saytdan olib tashlanadi.
Kerak: pip install --target scripts/_libs pillow   (yangi-kompyuter.ps1 buni o'zi qiladi)
"""
import json, os, sys, glob, subprocess
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '_libs'))  # pillow shu papkada (rejalashtirilgan vazifada ham ishlaydi)
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STEAM = next((p for p in (r'C:\Program Files (x86)\Steam', r'C:\Program Files\Steam', r'D:\Steam') if os.path.isdir(p)), None)
MAP = os.path.join(ROOT, 'data', 'steam', 'mine_map.json')    # fayl nomi -> raqam
MINE = os.path.join(ROOT, 'data', 'steam', 'mine.json')       # saytga: o'yin -> raqamlar
HIDE = os.path.join(ROOT, 'data', 'steam', 'hide.json')


def load(p, default):
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else default


def save(p, d):
    open(p, 'w', encoding='utf-8', newline='\n').write(json.dumps(d, ensure_ascii=False, indent=1))


def write_mine(mp):
    # Tartib: fayl nomidagi vaqt bo'yicha (eng eskisi birinchi, eng yangisi oxirida)
    mine, times = {}, {}
    for a, m in mp.items():
        items = sorted((n, i) for n, i in m.items() if i > 0)
        mine[a] = [i for n, i in items]
        times[a] = {str(i): n[:14] for n, i in items}
    json.dump(mine, open(MINE, 'w', encoding='utf-8', newline='\n'), separators=(',', ':'))
    json.dump(times, open(MINE.replace('mine.json', 'mine_t.json'), 'w', encoding='utf-8', newline='\n'), separators=(',', ':'))


def main():
    push = '--no-push' not in sys.argv
    if not STEAM:
        sys.exit('Steam papkasi topilmadi')
    hide = set(load(HIDE, []))
    mp = load(MAP, {})
    changed = 0
    for f in glob.glob(os.path.join(STEAM, 'userdata', '*', '760', 'remote', '*', 'screenshots', '*.jpg')):
        app = f.split(os.sep)[-3]
        name = os.path.basename(f)
        m = mp.setdefault(app, {})
        d = os.path.join(ROOT, 'oyinlar', 'img', app)
        if name in hide:
            if name in m:
                i = m[name]
                for p in (f'{i}.jpg', f't{i}.jpg'):
                    if os.path.exists(os.path.join(d, p)):
                        os.remove(os.path.join(d, p))
                m[name] = -1
                changed += 1
            continue
        if name in m and m[name] > 0:
            continue
        i = max([v for v in m.values()] + [0]) + 1
        os.makedirs(d, exist_ok=True)
        im = Image.open(f).convert('RGB')
        a = im.copy(); a.thumbnail((1600, 1600)); a.save(os.path.join(d, f'{i}.jpg'), quality=80, optimize=True, progressive=True)
        t = im.copy(); t.thumbnail((560, 560)); t.save(os.path.join(d, f't{i}.jpg'), quality=75, optimize=True)
        m[name] = i
        changed += 1
        print('Qo\'shildi:', app, name)
    if not changed:
        print('Yangi skrinshot yo\'q.')
        return
    save(MAP, mp)
    write_mine(mp)
    if push:
        g = ['git', '-C', ROOT, '-c', f'safe.directory={ROOT}', '-c', 'user.email=eduhakimov@gmail.com']
        subprocess.run(g + ['add', 'oyinlar/img', 'data/steam'], check=True)
        subprocess.run(g + ['commit', '-m', "O'yinlar: yangi Steam skrinshotlari"], check=True)
        subprocess.run(g + ['push'], check=True)
        print('Saytga yuborildi.')


if __name__ == '__main__':
    main()
