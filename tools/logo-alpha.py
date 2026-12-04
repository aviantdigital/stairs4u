"""Flat-art logo rendered on white  ->  true-alpha PNG (tight art + square icon).

1. SOLID pixels are clearly away from white (d_white > BAND); opaque, own colour.
   So the brass accent keeps exactly the gold the model drew.
2. BAND pixels are the 1-2px antialias ring. Each takes the colour of its
   nearest solid pixel and alpha = d_white(pixel) / d_white(that solid), the
   true coverage of the edge. No white halo on dark ground.
3. Downscale in premultiplied space, or transparent black bleeds into thin
   accents and muddies them.
"""
import sys
import numpy as np
from PIL import Image

SRC = sys.argv[1]
OUT = sys.argv[2]           # tight art
OUT_SQ = sys.argv[3]        # square, padded (icons / structured data)
SIZE = int(sys.argv[4]) if len(sys.argv) > 4 else 900
PAD = 0.10
BAND = 46.0
RADIUS = 8

im = Image.open(SRC).convert("RGB")
a = np.asarray(im).astype(np.float32)
H, W, _ = a.shape

d_white = np.sqrt(((255.0 - a) ** 2).sum(axis=2))
solid = d_white > BAND
print(f"{W}x{H}: {(~solid).sum()} px in the antialias band")

ref_d = np.where(solid, d_white, 0.0)
ref_rgb = np.where(solid[..., None], a, 0.0)
filled = solid.copy()

for _ in range(RADIUS):
    if filled.all():
        break
    for dy, dx in [(-1, 0), (1, 0), (0, -1), (0, 1), (-1, -1), (-1, 1), (1, -1), (1, 1)]:
        src_d = np.zeros_like(ref_d)
        src_rgb = np.zeros_like(ref_rgb)
        src_ok = np.zeros_like(filled)
        ys = slice(max(0, dy), H + min(0, dy))
        xs = slice(max(0, dx), W + min(0, dx))
        yd = slice(max(0, -dy), H + min(0, -dy))
        xd = slice(max(0, -dx), W + min(0, -dx))
        src_d[yd, xd] = ref_d[ys, xs]
        src_rgb[yd, xd] = ref_rgb[ys, xs]
        src_ok[yd, xd] = filled[ys, xs]
        take = (~filled) & src_ok
        ref_d[take] = src_d[take]
        ref_rgb[take] = src_rgb[take]
        filled |= take

alpha = np.where(filled & ~solid,
                 np.clip(d_white / np.maximum(ref_d, 1e-6), 0, 1),
                 1.0)
rgb = np.where(solid[..., None], a, ref_rgb)
alpha[~filled] = 0.0
alpha[alpha < 0.10] = 0.0

img = Image.fromarray(np.dstack([np.clip(rgb, 0, 255), alpha * 255.0]).astype(np.uint8), "RGBA")

art = img.crop(img.getbbox())
aw, ah = art.size
h = SIZE
w = round(aw * SIZE / ah)
tight = art.convert("RGBa").resize((w, h), Image.LANCZOS).convert("RGBA")
tight.save(OUT)

side = max(w, h)
cs = side + round(side * PAD)
canvas = Image.new("RGBA", (cs, cs), (0, 0, 0, 0))
canvas.paste(tight, ((cs - w) // 2, (cs - h) // 2), tight)
sq = canvas.convert("RGBa").resize((512, 512), Image.LANCZOS).convert("RGBA")
sq.save(OUT_SQ)

print("wrote", OUT, tight.size, "|", OUT_SQ, sq.size)
