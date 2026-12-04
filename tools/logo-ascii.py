from PIL import Image

im = Image.open("brand/stairs4u-mark.png").convert("RGBA")
W = 78
H = max(8, round(im.size[1] * W / im.size[0] * 0.5))
small = im.resize((W, H), Image.LANCZOS)
px = small.load()
ramp = " .:-=+*#%@"
print(f"ASCII preview {W}x{H}")
for y in range(H):
    line = ""
    for x in range(W):
        r, g, b, a = px[x, y]
        if a < 40:
            line += " "
            continue
        v = (255 - min(r, g, b)) / 255 * (a / 255)
        # brass reads as a distinct glyph
        ch = "o" if (r > 120 and r - b > 45) else ramp[min(len(ramp) - 1, int(v * len(ramp)))]
        line += ch
    print(line)
