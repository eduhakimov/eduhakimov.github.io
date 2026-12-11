# Asl XB logotipidan (7.png) HB variantini yasaydi: X -> yumshoq H, yozuv Hakimov Bahtiyor.
import sys
from PIL import Image, ImageDraw, ImageFont
SRC=sys.argv[1]; OUT='logo/'
K=4
src=Image.open(SRC).convert('RGB'); W=src.size[0]
bg=src.getpixel((4,4))
# 1) tasvirdagi to'q (logo) piksellar niqobi, 4x silliqlangan
dist=src.convert('L').point(lambda v:255 if v<150 else 0)
big=src.convert('L').resize((W*K,W*K),Image.LANCZOS).point(lambda v:255 if v<150 else 0)
S=W*K
def P(x,y): return ((x/3+180)*K,(y/3+120)*K)   # crop(3x) -> katta niqob
d=ImageDraw.Draw(big)
# 2) X ni o'chirish (monogramdan pastdagi yozuvgacha tegmaymiz)
d.rectangle([231.5*K,128*K,313.4*K,432*K],fill=0)
# 3) H ni xuddi shu uslubda chizish
def poly(pts,f=255): d.polygon([P(*p) for p in pts],fill=f)
poly([(160,228),(245,206),(245,757),(160,742)])                       # chap tayanch
poly([(315,150),(400,38),(400,922),(315,830)])                          # o'ng tayanch (uchli)
poly([(240,435),(320,435),(320,525),(240,525)])                         # ko'ndalang
poly([(160,455),(160,505),(205,480)],0); poly([(400,455),(400,505),(355,480)],0)  # xanjar o'yiqlar
# 4) ranglash
def grad(size):
    g=Image.new('RGB',size); px=g.load(); w,h=size
    for y in range(h):
        for x in range(w):
            t=(x+y)/(w+h-2); px[x,y]=(255,int(106+48*t),int(43+34*t))
    return g
def make(mask,color_bg,fg,out,box):
    x0,y0,x1,y1=box; m=mask.crop(box); w,h=m.size
    side=int(max(w,h)*1.55); canvas=Image.new('RGB',(side,side),color_bg)
    f=fg if not callable(fg) else fg((w,h))
    if isinstance(f,tuple): f=Image.new('RGB',(w,h),f)
    canvas.paste(f,((side-w)//2,(side-h)//2),m)
    canvas.resize((1024,1024),Image.LANCZOS).save(out); return canvas
mx0,my0,mx1,my1=int(30*K),int(120*K),int(250*K*0+ (460-0)*K),int(0)
# monogram chegarasi: tasvirning 150..470 x, 125..400 y (asl koordinatalar)
box=(int(185*K),int(122*K),int(455*K),int(436*K))
mono=big.crop(box)
make(big,(10,10,12),grad,OUT+'hb-mono-dark.png',box)
make(big,(245,184,15),(55,41,2),OUT+'hb-mono-gold.png',box)
# 5) yozuvli variant (qora fon)
side=1024; canvas=Image.new('RGB',(side,side),(10,10,12))
mw,mh=mono.size; sc=0.52*side/mw; mm=mono.resize((int(mw*sc),int(mh*sc)),Image.LANCZOS)
gm=grad(mm.size); canvas.paste(gm,((side-mm.size[0])//2,int(0.10*side)),mm)
dr=ImageDraw.Draw(canvas)
f1=ImageFont.truetype('C:/Windows/Fonts/Montserrat-Bold.ttf',int(side*0.068)); f2=ImageFont.truetype('C:/Windows/Fonts/Montserrat-Regular.ttf',int(side*0.034))
y=int(0.10*side)+mm.size[1]+int(0.045*side)
t1='Hakimov Bahtiyor'; w1=dr.textlength(t1,font=f1); dr.text(((side-w1)/2,y),t1,font=f1,fill=(243,241,237))
t2='GRAPHIC DESIGNER'; w2=dr.textlength(t2,font=f2); dr.text(((side-w2)/2+0,y+int(0.095*side)),t2,font=f2,fill=(255,138,76))
canvas.save(OUT+'hb-lockup-dark.png')

# 6) Adobe Illustrator ranglari: fon #310000, belgi #FF9A00
AI_BG=(49,0,0); AI_FG=(255,154,0)
make(big,AI_BG,AI_FG,OUT+'hb-mono-ai.png',box)
canvas=Image.new('RGB',(side,side),AI_BG)
canvas.paste(Image.new('RGB',mm.size,AI_FG),((side-mm.size[0])//2,int(0.10*side)),mm)
dr=ImageDraw.Draw(canvas)
dr.text(((side-w1)/2,y),t1,font=f1,fill=AI_FG)
dr.text(((side-w2)/2,y+int(0.095*side)),t2,font=f2,fill=(255,200,120))
canvas.save(OUT+'hb-lockup-ai.png')

# 7) Asl ranglar: fon #F5B80F, belgi #372902 (yozuvli variant ham)
canvas=Image.new('RGB',(side,side),(245,184,15))
canvas.paste(Image.new('RGB',mm.size,(55,41,2)),((side-mm.size[0])//2,int(0.10*side)),mm)
dr=ImageDraw.Draw(canvas)
dr.text(((side-w1)/2,y),t1,font=f1,fill=(55,41,2)); dr.text(((side-w2)/2,y+int(0.095*side)),t2,font=f2,fill=(55,41,2))
canvas.save(OUT+'hb-lockup-gold.png')
