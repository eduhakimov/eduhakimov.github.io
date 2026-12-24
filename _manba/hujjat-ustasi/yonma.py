"""Rasmlarni yonma-yon bitta PNG qiladi: python yonma.py natija.png balandlik a.png b.png ..."""
import sys
from PIL import Image
R=[Image.open(f).convert('RGB') for f in sys.argv[3:]];h=int(sys.argv[2]);R=[r.resize((round(r.width*h/r.height),h),Image.LANCZOS) for r in R]
o=Image.new('RGB',(sum(r.width+12 for r in R)-12,h),'#888');x=0
for r in R:o.paste(r,(x,0));x+=r.width+12
o.save(sys.argv[1])
