from PIL import Image

src = Image.open("brand/_gen/ark-a.png").convert("RGB")
out = Image.open("brand/stairs4u-mark.png").convert("RGBA")
W, H = src.size
px = src.load()
samples = []
for y in range(200, 720, 4):
    for x in range(150, 880, 4):
        p = px[x, y]
        if p[0] > 140 and p[0] - p[2] > 60:
            samples.append((x, y, p))
print("brass samples in raw:", len(samples), samples[:5])
print("min/max of brass raw:", min(samples, key=lambda s: s[2][0]), max(samples, key=lambda s: s[2][0]))
