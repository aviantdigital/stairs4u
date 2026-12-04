import sys
from PIL import Image

path = sys.argv[1]
cols = int(sys.argv[2]) if len(sys.argv) > 2 else 150
bg = sys.argv[3] if len(sys.argv) > 3 else "white"

im = Image.open(path).convert("RGBA")
w, h = im.size
plate = Image.new("RGBA", im.size, (255, 255, 255, 255) if bg == "white" else (16, 18, 22, 255))
im = Image.alpha_composite(plate, im)
alpha = Image.open(path).convert("RGBA").split()[-1]

bbox = alpha.getbbox()
print("size", w, h, "aspect", round(w / h, 3), "content bbox", bbox)

rows = max(1, int(cols * h / w * 0.5))
g = im.convert("L").resize((cols, rows), Image.LANCZOS)
a = alpha.resize((cols, rows), Image.LANCZOS)
chars = " .:-=+*#%@"
px, ap = g.load(), a.load()
for y in range(rows):
    line = ""
    for x in range(cols):
        if ap[x, y] < 40:
            line += " "
        else:
            line += chars[min(9, int((255 - px[x, y]) / 256 * 10))]
    print(line)
