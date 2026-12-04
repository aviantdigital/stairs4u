import sharp from "sharp"

// Contact sheet: original (left) vs enhanced (right) for all nine stringer designs.
const IDS = ["chicago", "kansas", "madrid", "new-york", "oslo", "paris", "san-diego", "seattle", "tokyo"]
const EXT = { chicago: "webp", kansas: "png", madrid: "png", "new-york": "webp", oslo: "webp", paris: "webp", "san-diego": "webp", seattle: "webp", tokyo: "png" }

const W = 300, H = 386, GAP = 14, PAD = 16
const colW = W * 2 + GAP
const sheetW = PAD * 2 + colW * 3 + GAP * 2
const sheetH = PAD * 2 + (H + GAP) * 3

const tiles = []
IDS.forEach((id, i) => {
  const col = i % 3, row = (i / 3) | 0
  const baseX = PAD + col * (colW + GAP)
  const baseY = PAD + row * (H + GAP)
  tiles.push({ input: `public/photos/stringers/_gen/${id}-original.${EXT[id]}`, left: baseX, top: baseY })
  tiles.push({ input: `public/photos/stringers/_gen/${id}-01.png`, left: baseX + W + GAP, top: baseY })
})

const composites = []
for (const t of tiles) {
  const buf = await sharp(t.input).resize(W, H, { fit: "cover" }).png().toBuffer()
  composites.push({ input: buf, left: t.left, top: t.top })
}

await sharp({ create: { width: sheetW, height: sheetH, channels: 3, background: "#111" } })
  .composite(composites)
  .png()
  .toFile("public/photos/stringers/_gen/stringers-compare.png")

console.log("wrote public/photos/stringers/_gen/stringers-compare.png", sheetW + "x" + sheetH)
