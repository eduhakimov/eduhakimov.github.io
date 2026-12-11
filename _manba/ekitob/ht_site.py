# -*- coding: utf-8 -*-
import json,os,re,io
SP=os.environ["SP"]; R=os.environ["SITE"]
D=os.path.join(R,"lingvix-reading","kitoblar"); os.makedirs(D,exist_ok=True)
idx=io.open(os.path.join(R,"lingvix-reading","index.html"),encoding="utf-8").read().split("\n")
baza="\n".join(idx[8:18])
meta=[]
for t in("ht1","ht2","ht3"):
    b=json.load(open(os.path.join(SP,"final",t+".json"),encoding="utf-8"))
    for s in b["secs"]:
        for p in s["pages"]:
            for x in p["b"]:
                if x[0]=="h1": x[1]=re.sub(r"^\S{1,2}\s+(?=PART\b)","",x[1])
    json.dump(b,io.open(os.path.join(D,t+".json"),"w",encoding="utf-8",newline="\n"),ensure_ascii=False,separators=(",",":"))
    meta.append(dict(id=t,no=b["no"],title=b["title"],chapters=sum(1 for s in b["secs"] if s["kind"]=="chapter"),secs=len(b["secs"]),pages=sum(len(s["pages"]) for s in b["secs"])))
h=io.open(os.path.join(SP,"reader.tpl.html"),encoding="utf-8").read().replace("/*BAZA*/",baza).replace("/*META*/[]",json.dumps(meta,ensure_ascii=False))
io.open(os.path.join(D,"index.html"),"w",encoding="utf-8",newline="\n").write(h)
print(meta,len(h))
