# -*- coding: utf-8 -*-
import json,os,re,io,difflib
import pymupdf
from PIL import Image,ImageFilter
SP=os.environ["SP"]; SITE=os.environ["SITE"]
OUT=os.path.join(SITE,"lingvix-reading","kitoblar","rasm"); os.makedirs(OUT,exist_ok=True)
PDF={"h1":"hott1.pdf","h2":"Hot Topics 2.pdf","h3":"336471_AD08D_hot_topics_with_cheril_pavlik_3.pdf"}
DL=r"C:\Users\ROG pc\Downloads\Telegram Desktop"
TAG={"h1":"ht1","h2":"ht2","h3":"ht3"}
i2=json.load(open(SP+"/ph2_items.json")); i3=json.load(open(SP+"/ph3_items.json"))
KEEP2=[2,3,4,5,7,8,9,10,12,13,14,17,18,19,21,24,25,26,27,29,31,32,33,34,35,37,38,39,40,41,42,43,44,45,47,50,51,52,53,54,58,59,64,65,66,67,71,72,73,74,75,76,78,79,80,81,87,88,91,93,94,95,98,99,101,105,106,107,108,109,110,111,112]
KEEP3=[8,11,16]
TRIM={("h2",157,0):(0,0,.2,0),("h3",16,0):(0,.07,0,.14),("h3",29,0):(.17,0,0,0),("h3",52,1):(0,.05,0,0),("h3",134,0):(0,0,0,.06),("h2",96,0):(0,0,0,0),("h2",112,4):(0,0,0,.08),("h2",112,3):(0,0,0,.06)}
sel=[tuple(i2[i]) for i in KEEP2]+[tuple(i3[i]) for i in KEEP3]
seen=set(); S=[]
for t,k,n,b in sel:
    key=(t,k,tuple(b))
    if key in seen: continue
    seen.add(key); S.append((t,k,n,b))
docs={t:pymupdf.open(os.path.join(DL,f)) for t,f in PDF.items()}
def native(t,k):
    pg=docs[t][k-1]; im=pg.get_images(full=True)[0]
    x=docs[t].extract_image(im[0]); return Image.open(io.BytesIO(x["image"]))
def norm(s): return re.sub(r"[^a-z0-9]","",s.lower())
def btxt(b):
    if b[0]=="tbl": return b[1][0][0] if b[1] and b[1][0] else ""
    if b[0]=="rd": return b[1][0][1] if b[1] else ""
    return b[1]
res={}
for t,k,n,b in S:
    nat=native(t,k); rp=Image.open("%s/pg3/%s/p%03d.png"%(SP,t,k)); sx=nat.width/rp.width; sy=nat.height/rp.height
    l,tp,r,bt=TRIM.get((t,k,n),(0,0,0,0)); w=b[2]-b[0]; h=b[3]-b[1]
    bx=[b[0]+l*w,b[1]+tp*h,b[2]-r*w,b[3]-bt*h]
    c=nat.crop(tuple(int(round(v*s)) for v,s in zip(bx,(sx,sy,sx,sy)))).convert("L" if nat.mode in("L","1") else "RGB")
    # kichik rasmlarni 2x kattalashtirib (Lanczos + yengil o'tkirlik)
    if c.width<640:
        f=2 if c.width<400 else 1.5
        c=c.resize((int(c.width*f),int(c.height*f)),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2,60,2))
    fn="%s-%03d-%d.jpg"%(TAG[t],k,n); c.save(os.path.join(OUT,fn),quality=84,optimize=True)
    res.setdefault(t,{}).setdefault(k,[]).append(dict(f=fn,w=c.width,h=c.height,y=bx[1],x=bx[0],cx=(bx[0]+bx[2])/2,W=rp.width))
json.dump(res,open(SP+"/images.json","w"))
print(sum(len(v) for t in res.values() for v in t.values()),"rasm",sum(os.path.getsize(os.path.join(OUT,f)) for f in os.listdir(OUT))//1024,"KB")
