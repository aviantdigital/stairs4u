from PIL import Image, ImageDraw

mark = Image.open("brand/stairs4u-mark.png").convert("RGBA")


def white_version(img):
    out = Image.new("RGBA", img.size, (0, 0, 0, 0))
    px, op = img.load(), out.load()
    for y in range(img.size[1]):
        for x in range(img.size[0]):
            p = px[x, y]
            op[x, y] = (255, 255, 255, p[3])
    return out


W, H = 1320, 780
sheet = Image.new("RGB", (W, H), "#ffffff")
d = ImageDraw.Draw(sheet)

tiles = [("#ffffff", "on white  (header, footer)", "#8a8a8a", mark),
         ("#14100c", "on hero photo  (inverted)", "#8a8a8a", white_version(mark)),
         ("#b98a45", "on brass", "#5c421d", mark)]

pad = 26
tw = (W - pad * 4) // 3
th = H - pad * 2
for i, (bg, label, ink, art) in enumerate(tiles):
    x0 = pad + i * (tw + pad)
    y0 = pad
    d.rounded_rectangle([x0, y0, x0 + tw, y0 + th], radius=12, fill=bg, outline="#e2ddd6")
    big = art.resize((int(tw * 0.62), int(tw * 0.62 * art.size[1] / art.size[0])), Image.LANCZOS)
    sheet.paste(big, (x0 + (tw - big.size[0]) // 2, y0 + 96), big)
    small = art.resize((44, int(44 * art.size[1] / art.size[0])), Image.LANCZOS)
    sheet.paste(small, (x0 + (tw - small.size[0]) // 2, y0 + th - 96), small)
    d.text((x0 + 18, y0 + 16), label, fill=ink)
    d.text((x0 + (tw - 30) // 2, y0 + th - 44), "44 px", fill=ink)

sheet.save("brand/logo-proof.png")
print("proof written")
