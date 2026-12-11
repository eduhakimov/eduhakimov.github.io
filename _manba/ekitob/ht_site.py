# -*- coding: utf-8 -*-
import json,os,re,io,difflib
SP=os.environ["SP"]; R=os.environ["SITE"]
D=os.path.join(R,"lingvix-reading","kitoblar"); os.makedirs(D,exist_ok=True)
idx=io.open(os.path.join(R,"lingvix-reading","index.html"),encoding="utf-8").read().split("\n")
baza="\n".join(idx[8:18])

IMG=json.load(open(os.path.join(SP,"images.json"))) if os.path.exists(os.path.join(SP,"images.json")) else {}
TAGM={"ht1":"h1","ht2":"h2","ht3":"h3"}
def _norm(s): return re.sub(r"[^a-z0-9]","",s.lower())
def _btxt(b):
    if b[0]=="tbl": return " ".join(c for r in b[1] for c in r)[:60]
    if b[0]=="rd": return b[1][0][1] if b[1] else ""
    return b[1]
def place(tag,k,blocks):
    H={"ht1":"h1","ht2":"h2","ht3":"h3"}[tag]; ims=IMG.get(H,{}).get(str(k),[])
    if not ims: return blocks
    j=json.load(open(os.path.join(SP,"ocrM",H,"p%03d.json"%k),encoding="utf-8"))
    L=[(_norm(l["t"]),l["y0"],l["x0"]) for l in j["lines"] if len(_norm(l["t"]))>=4]
    ys=[]; xs=[]; last=0; lastx=0
    for b in blocks:
        s=_norm(_btxt(b))[:24]; y=None; xx=None
        if len(s)>=6:
            best=0
            for t,yy,x0 in L:
                if s in t or t[:len(s)]==s[:len(t)] and len(t)>=8: r=1.0
                else: r=difflib.SequenceMatcher(None,s,t[:len(s)+4]).ratio()
                if r>best: best=r; y=yy; xx=x0
            if best<0.78: y=None
        if y is None: y=last; xx=lastx
        ys.append(y); xs.append(xx); last=y; lastx=xx
    W=ims[0].get('W',2400); sd=[x>W*0.46 for x in xs]; cols=sum(sd)>=3 and (len(sd)-sum(sd))>=3
    out=list(blocks); ins=[]
    for im in sorted(ims,key=lambda m:m["y"]):
        pos=len(blocks)
        ims_side=im.get('cx',0)>W/2
        for n,y in enumerate(ys):
            if y>im["y"]+40 and (not cols or sd[n]==ims_side): pos=n; break
        ins.append((pos,["img",im["f"],im["w"],im["h"]]))
    for pos,b in sorted(ins,key=lambda x:-x[0]): out.insert(pos,b)
    return out
def _num(g):
    return {"I":"1","IA":"1A","IB":"1B","l":"1"}.get(g,g)
def fixhead(t):
    t=t.strip()
    t=re.sub(r"^(?:co|ft|O|ot)\s+(?=[A-Z])","",t)
    m=re.fullmatch(r"READING(?: (?!READING)(\S+))?(?: READING(?: (?!READING)(\S+))?)?",t)
    if m:
        c=[_num(g) for g in m.groups() if g]
        n=[g for g in c if re.search(r"\d",g)]
        n=(n or c or [""])[-1]
        return "READING"+(" "+n if n else "")
    t=re.sub(r"Corn\s*prehens\w+","Comprehension",t)
    t=re.sub(r"^(.{2,60}?)\s+\1\b",r"\1",t,flags=re.I)
    return t
def _num_head(s):
    return fixhead(s)
def fixtoc(t):
    return re.sub(r"\b(Chapter \d+)(?: \S{1,3})? Chapter (?:\d+|I?O|IO)\b",r"\1",t)
def fixcred(t):
    t=re.sub(r"CL\)\s*|C\)\s*|@\s*|•\s*(?=[A-Z])","© ",t)
    t=re.sub(r"(?<=[:,/]\s)O(?=[A-Z][a-z])|(?<=[a-z]\s)O(?=[A-Z][a-z]+[/ ])","© ",t)
    t=re.sub(r"Page (?:I|l)(?= ?[:J])","Page 1",t)
    t=re.sub(r"Page IO\b","Page 10",t)
    t=re.sub(r"Page (\d) (\d)\b",r"Page \1\2",t)
    t=re.sub(r"©\s+©","©",t)
    return t
def clean(x):
    k=x[0]
    if k in("h1","h2"): x[1]=fixtoc(fixhead(x[1]))
    elif k in("p","li"):
        ls_=[]
        for a in x[1].split("\n"):
            if re.match(r"(READING|PART [IVX]+)\b",a) and len(a)<40: a=fixhead(a)
            else:
                m=re.match(r"(READING(?: (?!READING)\S+)?) READING(?: (?!READING)\S+)? (?=\S)",a)
                if m: a=_num_head(m.group(1))+" "+a[m.end():]
            ls_.append(a)
        x[1]=fixtoc("\n".join(ls_))
    elif k=="tbl": x[1]=[[fixtoc(c) for c in r] for r in x[1]]
meta=[]
for t in("ht1","ht2","ht3"):
    b=json.load(open(os.path.join(SP,"final",t+".json"),encoding="utf-8"))
    for s in b["secs"]:
        seen=False
        for p in s["pages"]:
            seen=seen or any(y[0]=="h1" and "PHOTO CREDITS" in y[1] for y in p["b"]); cred=seen
            for x in p["b"]:
                if x[0]=="h1": x[1]=re.sub(r"^\S{1,2}\s+(?=PART\b)","",x[1])
                clean(x)
                if cred and x[0] in("p","li"): x[1]=fixcred(x[1])
    for s in b['secs']:
        for p in s['pages']: p['b']=place(t,p['i'],p['b'])
    json.dump(b,io.open(os.path.join(D,t+".json"),"w",encoding="utf-8",newline="\n"),ensure_ascii=False,separators=(",",":"))
    meta.append(dict(id=t,no=b["no"],title=b["title"],chapters=sum(1 for s in b["secs"] if s["kind"]=="chapter"),secs=len(b["secs"]),pages=sum(len(s["pages"]) for s in b["secs"])))
h=io.open(os.path.join(SP,"reader.tpl.html"),encoding="utf-8").read().replace("/*BAZA*/",baza).replace("/*META*/[]",json.dumps(meta,ensure_ascii=False))
io.open(os.path.join(D,"index.html"),"w",encoding="utf-8",newline="\n").write(h)
print(meta,len(h))
