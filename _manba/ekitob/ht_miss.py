# -*- coding: utf-8 -*-
"""OCR qoldirgan matn qatorlari nomzodlarini topadi (ink OCR qutilaridan tashqarida)."""
import json,glob,os,sys
import numpy as np
from PIL import Image
SP=os.environ["SP"]
def cands(tag,k):
    j=json.load(open(os.path.join(SP,"ocr3",tag,"p%03d.json"%k),encoding="utf-8-sig"))
    im=np.array(Image.open(os.path.join(SP,"pg3",tag,"p%03d.png"%k)).convert("L"))
    H,W=im.shape
    ink=im<150
    m=np.ones_like(ink)
    for l in j["lines"]:
        m[max(0,l["y0"]-10):l["y1"]+10, max(0,l["x0"]-10):l["x1"]+10]=False
    R=ink&m
    R[:int(.03*H)]=False
    # photo/graphics: bloklar bo'yicha zich joylar
    rs=R.sum(axis=1)
    out=[];y=0
    while y<H:
        if rs[y]>=4:
            y0=y
            gap=0
            while y<H and (rs[y]>=4 or gap<6):
                gap=0 if rs[y]>=4 else gap+1
                y+=1
            y1=y-gap
            h=y1-y0
            band=R[y0:y1]
            cols=np.where(band.sum(axis=0)>0)[0]
            if cols.size:
                x0,x1=cols[0],cols[-1]
                n=int(band.sum()); dens=n/max(1,h*(x1-x0+1))
                if 16<=h<=100 and x1-x0>=60 and n>=250 and dens<0.45 and not (h<22 and dens>0.5):
                    out.append((int(x0),int(y0),int(x1),int(y1),n,round(dens,2)))
        else: y+=1
    return out
if __name__=="__main__":
    tot=0
    for tag in sys.argv[1:]:
        N=len(glob.glob(os.path.join(SP,"ocr3",tag,"p*.json")))
        res={}
        for k in range(1,N+1):
            c=cands(tag,k)
            if c: res[k]=c
        json.dump(res,open(os.path.join(SP,"miss_%s.json"%tag),"w"))
        print(tag,"sahifa",len(res),"nomzod",sum(len(v) for v in res.values()))
