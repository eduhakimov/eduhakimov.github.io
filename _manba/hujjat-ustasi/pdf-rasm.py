"""PDF betlarini bitta rasmga yig'adi: python pdf-rasm.py chiqish.png a.pdf b.pdf ..."""
import sys, fitz
from PIL import Image
r = []
for p in sys.argv[2:]:
    for b in fitz.open(p):
        q = b.get_pixmap(dpi=72); r.append(Image.frombytes("RGB", (q.width, q.height), q.samples))
n = min(4, len(r)); w, h = r[0].size; m = Image.new("RGB", (n * (w + 12), -(-len(r) // n) * (h + 12)), "#555")
for i, x in enumerate(r): m.paste(x, (i % n * (w + 12) + 6, i // n * (h + 12) + 6))
m.save(sys.argv[1])
