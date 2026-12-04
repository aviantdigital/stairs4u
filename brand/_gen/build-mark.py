"""Build the square mark + favicons from the keyed staircase glyph.

  python brand/_gen/build-mark.py
Writes brand/stairs4u-mark.png, brand/stairs4u-mark-square.png and the two
public icons. The square is the glyph centred on a transparent square with an
even optical margin, so it fills a favicon / app tile / og:image tile without
being cropped.
"""
import os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))

mark = Image.open(os.path.join(HERE, "mark-keyed.png")).convert("RGBA")
mark.save(os.path.join(ROOT, "brand/stairs4u-mark.png"))


def square(glyph, size, fill=None, glyph_frac=0.78):
    side = size
    canvas = Image.new("RGBA", (side, side), fill or (0, 0, 0, 0))
    target = round(side * glyph_frac)
    g = glyph.copy()
    g.thumbnail((target, target), Image.LANCZOS)
    canvas.alpha_composite(g, ((side - g.width) // 2, (side - g.height) // 2))
    return canvas


sq = square(mark, 1024)
sq.save(os.path.join(ROOT, "brand/stairs4u-mark-square.png"))
sq.resize((96, 96), Image.LANCZOS).save(os.path.join(ROOT, "public/favicon-96.png"))
square(mark, 180, (255, 255, 255, 255), 0.66).convert("RGB").save(
    os.path.join(ROOT, "public/apple-touch-icon.png")
)
print("mark", mark.size, "| square 1024 | favicon 96 | touch 180")
