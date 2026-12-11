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
# OCR xatolari: ma'nosi kontekstdan aniq bo'lgan joylar (asl kitobdagi yozuvga qaytariladi)
FIX=[("lhe program","The program"),("morc than","more than"),("and matn ideas","and main ideas"),("T_hcy say","They say"),("Wou1d","Would"),("corn.munity","community"),("becau$ the","because the"),
("th15-mQ.ney","this money"),("more thah thirty","more than thirty"),("island natron of Nauru IS one","island nation of Nauru is one"),("smffable","sniffable"),("or stiffing, is","or sniffing, is"),
("Even chough","Even though"),("te.xt","text"),("Officia1s","Officials"),("P01ice","Police"),("Vocabulary SVork","Vocabulary Work"),("Vocabulary NVork","Vocabulary Work"),("READING R EADING ","READING "),("READI NG )","READING"),
("When thev believed","When they believed"),("speak of the cuf and","speak off the cuff and"),("onlv","only"),("14 davs","14 days"),("For rny friends","For my friends"),("Dictionary witb O-ROM","Dictionary with CD-ROM"),
("tumed the tide","turned the tide"),("argued fhat","argued that"),("Kinsey iost","Kinsey lost"),("now bave to","now have to"),("the sarne response","the same response"),("people scill do","people still do"),
("series, thete will","series, there will"),("case wOere","case where"),("Do not wome if","Do not worry if"),("the sute Of Virginia","the state of Virginia"),("Vii!inia","Virginia"),("Sentebking by the Nåthbers","Sentencing by the Numbers"),
("diffcult","difficult"),("Alåough","Although"),("identi&ing","identifying"),("situaü)ns","situations"),("anxie&","anxiety"),("the sagne technique","the same technique"),("beaåtiful","beautiful"),("hik father","his father"),
("ahd em6tionålly","and emotionally"),("Under[jne","Underline"),("relationsh.ips","relationships"),("their owne Thc","their own. The"),("through iny profession","through my profession"),("stress4tee","stress-free"),
("organi7.1ng","organizing"),("public. events","public events"),("sa•ä.egy","strategy"),("the guls who","the girls who"),("had beeri waffled that","had been warned that"),("if you evet cross","if you ever cross"),
("acqui.ring","acquiring"),("sÄ1dents","students"),("tea&er","teacher"),("dißerence","difference"),("assistant wi10 had","assistant who had"),("militäry","military"),("deparüments","departments"),("cour.se","course"),
("count-rtes","countries"),("anti-lmmigration","anti-immigration"),("illegally cmss","illegally cross"),("constru&on","construction"),("llan Stavans","Ilan Stavans"),("a&nowledge åat","acknowledge that"),("lifexwas","life was"),
("19S6","1956"),("Copyright 200S","Copyright 2005"),("It dooks like","It looks like"),("resear&ed","researched"),("will gwe exactly","will give exactly"),("epilepsyl had","epilepsy had"),("circuiG","circuits"),
("on nect page","on next page"),("IEpilepsy","Epilepsy"),("percept:on In","perception in"),("defini!ion","definition"),("poweful","powerful"),("oppoåunities","opportunities"),("bigest","biggest"),("lawers to see","lawyers to see"),
("dauülter","daughter"),("answérs","answers"),("identi9 so","identify so"),("Copyright O PBS","Copyright © PBS"),("to the islan Much","to the island. Much"),("http;//","http://"),("Aud10 CD","Audio CD"),("know4edge","knowledge"),
("soåp","soap"),("waLs-Q.u.t-Qf","walks out of"),("helpåll","helpful"),("lmage Bank","Image Bank"),("Thc ","The "),(" thc "," the "),("ethe format","the format"),("ethe wo","the wo"),("section IS a","section is a"),("in Part l.","in Part I.")]
DROP={"44teRYL","PA VUE PAVL/k","P4VUk"}
from wordfreq import zipf_frequency as _zf
def _join(m):
    a,b=m.group(1),m.group(2); j=a+b
    return j if _zf(j.lower(),"en")>=2.8 and (_zf(a.lower(),"en")<3 or _zf(b.lower(),"en")<3) else m.group(0)
FIXRE=[(r"(?s)The prisoners Wore oose-fitting.*?linenfrfiey had no personal items\.","The prisoners wore loose-fitting shirts that had an identification number on the front and back, rubber sandals, a hat made from a nylon stocking, and no underwear. They also had a light chain and lock around their ankle. In addition, each prisoner was given a toothbrush, soap, soap dish, towel, and bed linen. They had no personal items."),
(r"built tn the","built in the"),(r":day beforé","day before"),(r"no \+one","no one"),(r"to Increase group","to increase group"),(r"reduce Individuality","reduce individuality"),(r"a whistle\. a\s","a whistle, a "),
(r"\bJn 2004","In 2004"),(r"plannmy\s+hiåhSläughtet does not","planning; manslaughter does not"),(r"bank\s+i6bbéty'ånd then","bank robbery and then"),(r"fOrxRidéau","for Rideau"),(r"manslaughter conviction\. manslaughter conviction\.","manslaughter conviction."),
(r"fäeaSéd; Rideau f'lb think rm basically","released, Rideau said, \"I think I'm basically")]
def fixtext(t):
    for a,b in FIX:
        if a in t: t=t.replace(a,b)
    for a,b in FIXRE: t=re.sub(a,lambda m,b=b:b,t)
    t=re.sub(r"\b([A-Za-z]{2,})- ([a-z]{2,})\b",_join,t)
    def _dd(m):
        g=m.group(1)
        if len(re.findall(r"[A-Za-z]{3,}",g))>=3:
            DEDUP.append(g[:70]); return g
        return m.group(0)
    t=re.sub(r"(?s)(.{18,}?)[ \n]+\1(?=\W|$)",_dd,t)
    return t
DEDUP=[]
def clean(x):
    k=x[0]
    if k in("h1","h2","p","li"): x[1]=fixtext(x[1])
    elif k=="tbl": x[1]=[[fixtext(c) for c in r] for r in x[1]]
    elif k=="rd": x[1]=[[r[0],fixtext(r[1])]+list(r[2:]) for r in x[1]]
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
            p["b"]=[x for x in p["b"] if not (x[0] in("p","h1","h2","li") and x[1].strip() in DROP)]
    for s in b['secs']:
        for p in s['pages']: p['b']=place(t,p['i'],p['b'])
    json.dump(b,io.open(os.path.join(D,t+".json"),"w",encoding="utf-8",newline="\n"),ensure_ascii=False,separators=(",",":"))
    meta.append(dict(id=t,no=b["no"],title=b["title"],chapters=sum(1 for s in b["secs"] if s["kind"]=="chapter"),secs=len(b["secs"]),pages=sum(len(s["pages"]) for s in b["secs"])))
h=io.open(os.path.join(SP,"reader.tpl.html"),encoding="utf-8").read().replace("/*BAZA*/",baza).replace("/*META*/[]",json.dumps(meta,ensure_ascii=False))
io.open(os.path.join(D,"index.html"),"w",encoding="utf-8",newline="\n").write(h)
print(meta,len(h))
