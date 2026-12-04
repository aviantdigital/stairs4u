from PIL import Image
import collections, sys

path = sys.argv[1]
im = Image.open(path).convert("RGB")
W, H = im.size
px = im.load()
xs, ys = [], []
c = collections.Counter()
for y in range(0, H, 2):
    for x in range(0, W, 2):
        p = px[x, y]
        if sum(p) < 630:
            xs.append(x)
            ys.append(y)
            c[(p[0] // 24 * 24, p[1] // 24 * 24, p[2] // 24 * 24)] += 1
print("size", im.size)
if xs:
    print("bbox", min(xs), min(ys), max(xs), max(ys))
    print("content w/h", max(xs) - min(xs), max(ys) - min(ys))
print("top colours", c.most_common(8))
print("distinct", len(c))
