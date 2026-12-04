from PIL import Image
import collections

for path in ["brand/_gen/ark-a.png", "brand/stairs4u-mark.png"]:
    im = Image.open(path).convert("RGBA")
    px = im.load()
    W, H = im.size
    brass = 0
    c = collections.Counter()
    for y in range(H):
        for x in range(W):
            p = px[x, y]
            if p[3] < 128:
                continue
            if p[0] > 110 and p[0] - p[2] > 50:
                brass += 1
            c[(p[0] // 16 * 16, p[1] // 16 * 16, p[2] // 16 * 16)] += 1
    print(path, im.size, "warm px", brass)
    print("  ", c.most_common(6))
