"""Steam do'kon ma'lumotini (narx, sharh, janr, tavsif) data/steam/store.json ga yig'adi.
Ishlatish: python scripts/steam-magazin.py            (yo'q o'yinlarni qo'shadi)
           python scripts/steam-magazin.py --yangila  (hammasini qayta oladi)
Manba: ochiq Steam API (store.steampowered.com/api/appdetails va /appreviews). Kalit kerak emas."""
import json, os, re, sys, time, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'data', 'steam', 'store.json')
def get(u):
    return json.load(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=30))
games = json.load(open(os.path.join(ROOT, 'data', 'steam', 'latest.json'), encoding='utf-8'))['games']
ids = [str(g[4]) for g in games if g[4]]
data = json.load(open(OUT, encoding='utf-8')) if os.path.exists(OUT) and '--yangila' not in sys.argv else {}
KEEP = {'Single-player', 'Multi-player', 'Co-op', 'Online Co-op', 'PvP', 'Online PvP', 'Shared/Split Screen', 'Steam Achievements', 'Remote Play Together'}
for n, a in enumerate(ids, 1):
    if a in data: continue
    try:
        r = get(f'https://store.steampowered.com/api/appdetails?appids={a}&cc=us&l=english').get(a, {})
        if not r.get('success'):
            data[a] = {}; print(n, a, 'yo\'q'); time.sleep(1.2); continue
        d = r['data']
        pg = urllib.request.urlopen(urllib.request.Request(f'https://store.steampowered.com/app/{a}/', headers={'User-Agent': 'Mozilla/5.0', 'Cookie': 'birthtime=0;wants_mature_content=1'}), timeout=30).read().decode('utf8', 'ignore')
        m = re.findall(r'(\d+)% of the ([\d,]+) user reviews', pg)
        m = sorted(m, key=lambda x: int(x[1].replace(',', ''))) if m else m
        tot = int(m[-1][1].replace(',', '')) if m else 0
        rv = {'total_positive': round(tot * int(m[-1][0]) / 100) if m else 0, 'total_reviews': tot, 'review_score_desc': ''}
        cats = [c['description'] for c in d.get('categories', [])]
        data[a] = {
            'd': d.get('short_description', ''),
            'g': [x['description'] for x in d.get('genres', [])][:4],
            'f': bool(d.get('is_free')),
            'p': (d.get('price_overview') or {}).get('final_formatted', ''),
            'r': [rv.get('total_positive', 0), rv.get('total_reviews', 0), rv.get('review_score_desc', '')],
            'pl': [k for k, v in (d.get('platforms') or {}).items() if v],
            'gp': 'full' if 'Full controller support' in cats else ('partial' if 'Partial Controller Support' in cats else ''),
            'c': [c for c in cats if c in KEEP],
            'rd': (d.get('release_date') or {}).get('date', ''),
        }
        print(n, a, d.get('name'))
    except Exception as e:
        print(n, a, 'xato', str(e)[:60])
    if n % 10 == 0: json.dump(data, open(OUT, 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, separators=(',', ':'))
    time.sleep(1.3)
# o'yin ikonkasi (Steam hamjamiyat sahifasidan): faqat hash saqlanadi
for n, a in enumerate(ids, 1):
    if a not in data or data[a].get('ic') is not None: continue
    try:
        pg = urllib.request.urlopen(urllib.request.Request('https://steamcommunity.com/app/' + a, headers={'User-Agent': 'Mozilla/5.0', 'Cookie': 'birthtime=0;wants_mature_content=1'}), timeout=30).read().decode('utf8', 'ignore')
        m = re.search(r'community_assets/images/apps/' + a + r'/([0-9a-f]{40})\.jpg', pg)
        data[a]['ic'] = m.group(1) if m else ''
        print('ikonka', n, a, bool(m))
    except Exception as e:
        print('ikonka xato', a, str(e)[:50])
    time.sleep(1.0)
json.dump(data, open(OUT, 'w', encoding='utf-8', newline='\n'), ensure_ascii=False, separators=(',', ':'))
print('tayyor:', len(data))
