import json,re,warnings;warnings.filterwarnings('ignore')
import pymupdf
from playwright.sync_api import sync_playwright
R="https://eduhakimov.github.io/lingvix-reading/"
out=[]
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome');g=b.new_page();g.goto('http://127.0.0.1:8799/lingvix-reading/');g.wait_for_timeout(1500)
    D=json.loads(g.evaluate("JSON.stringify(D.map(x=>[x.id,x.t,x.b]))"));b.close()
d=pymupdf.open(r'D:/4. Loyihalar/1. Saytlar va darsliklar/ielts-reading-arxiv/materiallar/kitoblar/Daily Warm-Ups Reading.pdf')
nz=lambda s:re.sub(r'[^a-z0-9]','',s.lower());T=[nz(x.get_text()) for x in d];L=[];bad=[]
for i,t,bk in D:
    if str(i).startswith('d'):
        n=int(i[1:])+1
        if nz(t) not in T[n-1]:
            c=[k+1 for k,x in enumerate(T) if nz(t) in x and 9<k<167];bad.append((i,t,n,c));
        L.append([t,R+'#t'+i,n,n])
print('dwu',len(L),'mos emas',bad)
out.append({"re":"warm","n":177,"l":L})
for n,r in((1,"hot ?t|hott|topic|pavlik"),)*1+((2,"hot ?t|hott|topic|pavlik"),(3,"hot ?t|hott|topic|pavlik")):
    j=json.load(open(f'eduhakimov.github.io/lingvix-reading/kitoblar/ht{n}.json',encoding='utf-8'))
    out.append({"re":r,"n":j['secs'][-1]['z'],"l":[[(f"{s['no']}. " if s['no'] else '')+s['t'],R+f"kitoblar/#ht{n}/{s['a']}",s['a'],s['z']] for s in j['secs']]})
I=[[i,t,R+'#t'+str(i)] for i,t,bk in D if not str(i).startswith('d')]
print('ielts',len(I))
json.dump({"kitob":out,"test":I},open('eduhakimov.github.io/kutubxona/bog.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
j=json.load(open('eduhakimov.github.io/kutubxona/bog.json',encoding='utf-8'))
for k in j['kitob'][1:]:
    for i,l in enumerate(k['l']): l[1]=re.sub(r'(#ht\d)/\d+',r'\1/%d'%i,l[1])
j['mavzu']=[{"re":"enterprise\\D*%d"%n,"l":[[u['n'].replace(' — ','. '),"https://eduhakimov.github.io/grammatika-metro/#enterprise/%d/%d/0"%(n,i)] for i,u in enumerate(json.load(open(f'grammatika-metro/enterprise-{n}.json',encoding='utf-8'))['u'])]} for n in(1,2,3,4)]
json.dump(j,open('eduhakimov.github.io/kutubxona/bog.json','w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))
