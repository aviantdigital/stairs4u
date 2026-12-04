import sharp from "sharp"

const files = [
  "public/photos/treads/_gen/white-oak-v3.png",
  "public/photos/treads/_gen/red-oak-01.png",
  "public/photos/treads/_gen/walnut-01.png",
]

for (const f of files) {
  const { data, info } = await sharp(f).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h, channels: c } = info
  const px = (x, y) => {
    const i = (y * w + x) * c
    return [data[i], data[i + 1], data[i + 2]]
  }
  console.log("==", f, w + "x" + h)
  for (const [name, x, y] of [
    ["TL", 3, 3], ["TR", w - 4, 3], ["BL", 3, h - 4], ["BR", w - 4, h - 4],
    ["midtop", (w / 2) | 0, 6], ["midleft", 6, (h / 2) | 0], ["midbottom", (w / 2) | 0, h - 8], ["midright", w - 8, (h / 2) | 0],
  ]) {
    console.log("  ", name, px(x, y).join(","))
  }
  // bbox at a high threshold
  for (const t of [90, 150, 240]) {
    let minx = w, miny = h, maxx = 0, maxy = 0
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * c
        const d = Math.abs(data[i] - 255) + Math.abs(data[i + 1] - 255) + Math.abs(data[i + 2] - 255)
        if (d > t) {
          if (x < minx) minx = x
          if (x > maxx) maxx = x
          if (y < miny) miny = y
          if (y > maxy) maxy = y
        }
      }
    }
    console.log("  t" + t, "bbox", minx, miny, maxx, maxy, "->", maxx - minx + 1 + "x" + (maxy - miny + 1))
  }
}
