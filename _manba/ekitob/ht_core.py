# -*- coding: utf-8 -*-
import json,glob,os,re,statistics
def load(ocrdir):
    out=[]
    for f in sorted(glob.glob(os.path.join(ocrdir,"p*.json"))):
        j=json.load(open(f,encoding="utf-8-sig")); out.append(j)
    return out
def rows_of(j):
    """lines -> rows (y bo'yicha), har qator: [(x0,x1,text,h)]"""
    L=[dict(l) for l in j["lines"] if l["t"].strip() and not (len(l["t"])>10 and len(re.findall(r"[oaeqzc0•\s.DOQ]",l["t"]))>=0.85*len(l["t"]))]
    for l in L: l["h"]=l["y1"]-l["y0"]; l["c"]=(l["y0"]+l["y1"])/2
    L.sort(key=lambda l:l["c"])
    rows=[]
    for l in L:
        for r in rows:
            if abs(r["c"]-l["c"])<0.45*max(r["h"],l["h"]) :
                r["items"].append(l); r["c"]=sum(i["c"] for i in r["items"])/len(r["items"]); r["h"]=max(r["h"],l["h"]); break
        else: rows.append({"c":l["c"],"h":l["h"],"items":[l]})
    for r in rows:
        r["items"].sort(key=lambda i:i["x0"])
        r["x0"]=r["items"][0]["x0"]; r["x1"]=max(i["x1"] for i in r["items"]); r["y0"]=min(i["y0"] for i in r["items"]); r["y1"]=max(i["y1"] for i in r["items"])
    rows.sort(key=lambda r:r["c"])
    return rows
def row_text(r,hb):
    s=""; prev=None
    for i in r["items"]:
        if prev is not None:
            gap=i["x0"]-prev["x1"]
            s+= "\t" if gap>3.2*hb else " "
        s+=i["t"]; prev=i
    return s
def page_dump(j,hb=43):
    rows=rows_of(j); res=[]
    for r in rows: res.append("%4d %4d h%3d | %s"%(r["x0"],r["y0"],r["h"],row_text(r,hb).replace("\t"," ⇥ ")))
    return res
if __name__=="__main__":
    import sys
    b,p=sys.argv[1],int(sys.argv[2])
    pages=load(os.path.join(os.environ["SP"],"ocr3",b))
    print(pages[p-1]["w"],pages[p-1]["h"]); print("\n".join(page_dump(pages[p-1])))
