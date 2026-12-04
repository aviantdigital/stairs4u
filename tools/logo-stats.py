import sys, collections
from PIL import Image

im = Image.open(sys.argv[1]).convert("RGBA")
a = im.getchannel("A")
print("size", im.size)
hist = a.histogram()
print("alpha 0:", hist[0], "alpha 255:", hist[255], "partial:", sum(hist[1:255]))
px = im.load()
c = collections.Counter()
for y in range(0, im.size[1], 2):
    for x in range(0, im.size[0], 2):
        p = px[x, y]
        if p[3] > 200:
            c[(p[0] // 16 * 16, p[1] // 16 * 16, p[2] // 16 * 16)] += 1
print("opaque colours", c.most_common(8))
