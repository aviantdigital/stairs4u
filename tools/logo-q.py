from PIL import Image

im = Image.open("brand/_gen/ark-a.png").convert("RGB")
px = im.load()
W, H = im.size
q = im.quantize(colors=12, method=Image.MEDIANCUT)
pal = q.getpalette()
print("quant colours", q.getcolors())
print("palette slice", pal[:36])
counts = sorted(q.getcolors(), reverse=True)
print("counts", counts[:12])
