"""Key the generated logo to true-alpha black ink.

The image model returns black artwork on a flat white plate (no alpha), so the
alpha channel is derived from luminance: ink coverage = 255 - L. The ink is then
forced to pure #000000, which is what lets CSS `filter: invert(1)` turn the same
single file into pure white over the hero photograph — one asset, two tones, no
second image to fall out of sync.

  python brand/_gen/key-logo.py <raw.png> <out.png> [--pad 0.04]
"""
import sys
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
pad_frac = 0.04
if "--pad" in sys.argv:
    pad_frac = float(sys.argv[sys.argv.index("--pad") + 1])

im = Image.open(src).convert("RGB").convert("L")
w, h = im.size
px = im.load()

alpha = Image.new("L", (w, h))
ap = alpha.load()
for y in range(h):
    for x in range(w):
        a = 255 - px[x, y]
        # squash the last few levels so plate noise and paper grain stay fully
        # transparent, while antialiased glyph edges keep their ramp
        ap[x, y] = 0 if a < 10 else (255 if a > 246 else round((a - 10) * 255 / 236))

bbox = alpha.point(lambda v: 255 if v > 16 else 0).getbbox()
if not bbox:
    raise SystemExit("nothing but background found in " + src)
alpha = alpha.crop(bbox)

ink = Image.new("L", alpha.size, 0)          # pure black
img = Image.merge("RGBA", (ink, ink, ink, alpha))

pad = round(max(img.size) * pad_frac)
canvas = Image.new("RGBA", (img.width + pad * 2, img.height + pad * 2), (0, 0, 0, 0))
canvas.alpha_composite(img, (pad, pad))
canvas.save(out)
print(out, canvas.size, "aspect", round(canvas.width / canvas.height, 3), "pad", pad)
