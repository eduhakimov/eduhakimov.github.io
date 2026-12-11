import pymupdf, sys, os
src, out = sys.argv[1], sys.argv[2]
os.makedirs(out, exist_ok=True)
d = pymupdf.open(src)
for i, pg in enumerate(d, 1):
    f = os.path.join(out, "p%03d.png" % i)
    if not os.path.exists(f):
        pg.get_pixmap(dpi=300, colorspace=pymupdf.csGRAY).save(f)
print("ok", out, d.page_count)

