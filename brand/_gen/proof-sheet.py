"""Proof sheet: the new Stairs4U logo on every ground it has to survive.
  python brand/_gen/proof-sheet.py
Writes brand/logo-proof.png (light ground, dark ground, header size, app tile).
"""
import os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))

logo = Image.open(os.path.join(ROOT, "brand/stairs4u-logo.png")).convert("RGBA")
mark_sq = Image.open(os.path.join(ROOT, "brand/stairs4u-mark-square.png")).convert("RGBA")

W, H = 1600, 1000
PAPER = (247, 246, 244, 255)
INKGND = (18, 16, 15, 255)
sheet = Image.new("RGBA", (W, H), PAPER)


def invert(img):
    """Pure white version of black ink: what CSS filter: invert(1) does."""
    r, g, b, a = img.split()
    out = Image.merge("RGBA", (r.point(lambda v: 255 - v), g.point(lambda v: 255 - v),
                               b.point(lambda v: 255 - v), a))
    return out


def fit(img, height):
    s = height / img.height
    return img.resize((max(1, round(img.width * s)), height), Image.LANCZOS)


# top half: light ground
flash = fit(logo, 150)
sheet.alpha_composite(flash, ((W - flash.width) // 2, 150))

# bottom half: dark ground
sheet.paste(Image.new("RGBA", (W, 520), INKGND), (0, 480))
white = fit(invert(logo), 150)
sheet.alpha_composite(white, ((W - white.width) // 2, 600))

# caption strip
from PIL import ImageDraw, ImageFont
d = ImageDraw.Draw(sheet)
try:
    f = ImageFont.truetype(os.path.join(HERE, "instrument-sans-wght.ttf"), 22)
except Exception:
    f = ImageFont.load_default()


def label(x, y, text, colour):
    d.text((x, y), text, font=f, fill=colour, anchor="mm")


label(W // 2, 70, "master artwork \u2014 pure #000 on true alpha \u00b7 light ground", (90, 88, 84, 255))
label(W // 2, 540, "same single file with filter: invert(1) \u00b7 dark ground / hero photo", (210, 205, 198, 255))

# header-size proof + app tile on the dark panel
small = fit(invert(logo), 36)
sheet.alpha_composite(small, (110, 770))
tile = mark_sq.resize((180, 180), Image.LANCZOS)
sheet.alpha_composite(tile, (W - 300, 740))
label(110 + small.width // 2, 830, "at header size (36px tall)", (150, 146, 140, 255))
label(W - 210, 950, "app tile / favicon", (150, 146, 140, 255))

sheet.convert("RGB").save(os.path.join(ROOT, "brand/logo-proof.png"))
print("brand/logo-proof.png", sheet.size)
