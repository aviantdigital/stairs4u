from PIL import Image

im = Image.open("brand/stairs4u-mark.png").convert("RGBA")
px = im.load()
W, H = im.size
warm = []
for y in range(H):
    for x in range(W):
        p = px[x, y]
        if p[3] > 128 and p[0] > 110 and p[0] - p[2] > 40:
            warm.append((x, y, p))
print("count", len(warm))
print("sample", warm[:6])
print("brightest", max(warm, key=lambda t: t[2][0]))
print("most opaque", max(warm, key=lambda t: t[2][3]))
