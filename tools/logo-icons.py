from PIL import Image

mark = Image.open("brand/stairs4u-mark.png").convert("RGBA")
sq = Image.open("brand/stairs4u-mark-square.png").convert("RGBA")

# apple-touch-icon: opaque white plate, square art inset (iOS masks corners)
icon = Image.new("RGB", (180, 180), "#ffffff")
art = sq.resize((152, 152), Image.LANCZOS)
icon.paste(art, (14, 14), art)
icon.save("public/apple-touch-icon.png")

# favicon: transparent, from the tight art, padded onto a square
sq.resize((96, 96), Image.LANCZOS).save("public/favicon-96.png")

print("icons", mark.size, sq.size)
