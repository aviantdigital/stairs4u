from PIL import Image

im = Image.open("brand/_gen/ark-a.png").convert("RGB")
px = im.load()
P = (71, 64, 53)


def calc(r, g, b):
    dw = ((255 - r) ** 2 + (255 - g) ** 2 + (255 - b) ** 2) ** 0.5
    dp = ((255 - P[0]) ** 2 + (255 - P[1]) ** 2 + (255 - P[2]) ** 2) ** 0.5
    a = min(1.0, dw / dp)
    return round(a, 3), dw, dp


# vertical scan through the brass top step, x=690
for y in range(215, 275, 3):
    r, g, b = px[690, y]
    print(y, (r, g, b), calc(r, g, b))
