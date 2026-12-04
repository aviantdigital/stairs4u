"""Compose the Stairs4U graphic lockup: AI-drawn ribbon mark + typeset wordmark.

Output (true alpha PNG):
  brand/stairs4u-logo.png            ink + brass   (light grounds)
  brand/stairs4u-logo-on-dark.png    paper + brass (dark grounds / hero photo)
"""
import os
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))

WOFF2 = os.path.join(ROOT, "node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2")
TTF = os.path.join(HERE, "instrument-sans-wght.ttf")
if not os.path.exists(TTF):
    f = TTFont(WOFF2)
    f.flavor = None
    f.save(TTF)

MARK = os.path.join(ROOT, "brand/stairs4u-mark.png")

INK = (20, 20, 20, 255)
BRASS = (185, 138, 69, 255)
PAPER = (244, 245, 247, 255)
BRASS_LIGHT = (207, 162, 92, 255)

MARK_H = 240          # mark height in px (master scale)
CAP_TO_MARK = 0.48    # wordmark cap height / mark height
FONT_PX = 1000        # probe size for ratios
TRACK_EM = -0.022     # tracking, em
GAP_EM = 0.30         # gap between mark and wordmark, in cap heights
WEIGHT = 600


def load_font(px):
    f = ImageFont.truetype(TTF, px)
    try:
        f.set_variation_by_axes([WEIGHT])
    except Exception:
        try:
            f.set_variation_by_name("SemiBold")
        except Exception:
            pass
    return f


probe = load_font(FONT_PX)
cap_ratio = -probe.getbbox("H", anchor="ls")[1] / FONT_PX  # cap height per px


def text_runs(draw, x, baseline, parts, font, tracking_px):
    for text, colour in parts:
        for ch in text:
            draw.text((x, baseline), ch, font=font, fill=colour, anchor="ls")
            x += font.getlength(ch) + tracking_px


def measure(parts, font, tracking_px):
    w = 0.0
    for text, _ in parts:
        for ch in text:
            w += font.getlength(ch) + tracking_px
    return w - tracking_px if parts else 0.0


def build(ink, brass, out):
    mark = Image.open(MARK).convert("RGBA")
    mark = mark.crop(mark.getbbox())
    scale = MARK_H / mark.height
    mark = mark.resize((max(1, round(mark.width * scale)), MARK_H), Image.LANCZOS)

    font = load_font(round(MARK_H * CAP_TO_MARK / cap_ratio))
    cap_px = -font.getbbox("H", anchor="ls")[1]
    track = TRACK_EM * font.size
    gap = GAP_EM * cap_px

    parts = [("Stairs", ink), ("4U", brass)]
    word_w = measure(parts, font, track)

    W = int(round(mark.width + gap + word_w)) + 4
    H = MARK_H + 4
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    img.alpha_composite(mark, (2, 2))

    baseline = 2 + MARK_H / 2 + cap_px / 2
    text_runs(d, 2 + mark.width + gap, baseline, parts, font, track)

    img = img.crop(img.getbbox())
    img.save(out)
    print(out, img.size, "aspect", round(img.width / img.height, 3))


build(INK, BRASS, os.path.join(ROOT, "brand/stairs4u-logo.png"))
build(PAPER, BRASS_LIGHT, os.path.join(ROOT, "brand/stairs4u-logo-on-dark.png"))
