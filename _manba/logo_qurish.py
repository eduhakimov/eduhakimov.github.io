# BH logotipi: SVG va PNG larni yaratadi (to'q sariq gradient, dark rejimga mos).
from PIL import Image, ImageDraw
R=60.5; r=26
PATH=("M105 135H190A60.5 60.5 0 0 1 190 256H196A60.5 60.5 0 0 1 196 377H105Z"
      "M151 181H190A26 26 0 0 1 190 233H151Z M151 279H196A26 26 0 0 1 196 331H151Z"
      "M281 135H327V233H361V135H407V377H361V279H327V377H281Z")
def svg(dark):
    bg='#0a0a0c' if dark else 'url(#g)'; fg='url(#g)' if dark else '#140a05'
    rim='<rect x="3" y="3" width="506" height="506" rx="113" fill="none" stroke="#ff6a2b" stroke-opacity=".35" stroke-width="6"/>' if dark else ''
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512"><defs>'
      '<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6a2b"/><stop offset="1" stop-color="#ff9a4d"/></linearGradient></defs>'
      f'<rect width="512" height="512" rx="116" fill="{bg}"/>{rim}<path fill="{fg}" fill-rule="evenodd" d="{PATH}"/></svg>')
def mask(S):
    k=S/512; m=Image.new('L',(S,S),0); d=ImageDraw.Draw(m)
    def rect(a,b,c,e,f): d.rectangle([a*k,b*k,c*k,e*k],fill=f)
    def half(cx,cy,rad,f): d.pieslice([(cx-rad)*k,(cy-rad)*k,(cx+rad)*k,(cy+rad)*k],-90,90,fill=f)
    rect(105,135,190,256,255); half(190,195.5,R,255)
    rect(105,256,196,377,255); half(196,316.5,R,255)
    rect(151,181,190,233,0); half(190,207,r,0)
    rect(151,279,196,331,0); half(196,305,r,0)
    rect(281,135,327,377,255); rect(361,135,407,377,255); rect(281,233,407,279,255)
    return m
def png(dark,size,circle=False):
    S=2048; m=mask(S)
    g=Image.linear_gradient('L').resize((S,S)); 
    # diagonal gradient #ff6a2b -> #ff9a4d
    gd=Image.new('RGB',(S,S)); px=gd.load()
    for y in range(S):
        for x in range(S):
            t=(x+y)/(2*S-2); px[x,y]=(255,int(106+48*t),int(43+34*t))
    if dark: im=Image.new('RGB',(S,S),(10,10,12)); im.paste(gd,(0,0),m)
    else: im=gd.copy(); im.paste((20,10,5),(0,0),m)
    c=Image.new('L',(S,S),0); dd=ImageDraw.Draw(c)
    if circle: dd.ellipse((0,0,S-1,S-1),fill=255)
    else: dd.rounded_rectangle((0,0,S-1,S-1),radius=int(116*S/512),fill=255)
    out=Image.new('RGBA',(S,S),(0,0,0,0)); out.paste(im,(0,0),c)
    return out.resize((size,size),Image.LANCZOS)
open('logo-orange.svg','w',encoding='utf-8').write(svg(False))
open('logo-dark.svg','w',encoding='utf-8').write(svg(True))
png(False,1024).save('logo-orange-1024.png'); png(True,1024).save('logo-dark-1024.png')
png(False,180).save('apple-touch-icon.png'); png(False,192).save('icon-192.png'); png(False,512).save('icon-512.png')
png(False,32).save('favicon-32.png')
png(False,64).save('../favicon.ico',sizes=[(16,16),(32,32),(48,48),(64,64)])
