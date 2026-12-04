import sharp from "sharp"
import fs from "node:fs"

// Two proofs for the live stringer cards:
// 1) card-sheet.png  - the nine installed photos exactly as the page crops them (400x400 square, object-cover)
// 2) zoom-sheet.png  - 100% pixel crops, original (upscaled x3 to match) above / enhanced below
const IDS = ["chicago", "kansas", "madrid", "new-york", "oslo", "paris", "san-diego", "seattle", "tokyo"]
const DIR = "public/photos/stringers"

// ---- 1. card sheet -------------------------------------------------------
const CARD = 400, GAP = 12, PAD = 16
const cols = 3, rows = Math.ceil(IDS.length / cols)
const sheetW = PAD * 2 + cols * CARD + (cols - 1) * GAP
const sheetH = PAD * 2 + rows * CARD + (rows - 1) * GAP
const cards = []
for (let i = 0; i < IDS.length; i++) {
  const buf = await sharp(`${DIR}/${IDS[i]}.webp`).resize(CARD, CARD, { fit: "cover" }).png().toBuffer()
  cards.push({ input: buf, left: PAD + (i % cols) * (CARD + GAP), top: PAD + Math.floor(i / cols) * (CARD + GAP) })
}
await sharp({ create: { width: sheetW, height: sheetH, channels: 3, background: "#111" } })
  .composite(cards)
  .png()
  .toFile(`${DIR}/_gen/stringers-cards.png`)

// ---- 2. zoom sheet -------------------------------------------------------
const Z = 300
const EXT = { kansas: "png", madrid: "png", tokyo: "png" }
const zoomW = PAD * 2 + cols * Z + (cols - 1) * GAP
const zoomH = PAD * 2 + IDS.length * (Z * 2 + 6) + (IDS.length - 1) * GAP
const zooms = []
const stats = []
for (let i = 0; i < IDS.length; i++) {
  const id = IDS[i]
  const orig = `${DIR}/_gen/${id}-original.${EXT[id] ?? "webp"}`
  const om = await sharp(orig).metadata()
  // centre crop ~ native pixels, upscaled to 300 for a like-for-like view
  const cw = Math.min(om.width, 120), ch = Math.min(om.height, 120)
  const left = Math.round((om.width - cw) / 2), top = Math.round((om.height - ch) / 2)
  const oBuf = await sharp(orig).extract({ left, top, width: cw, height: ch }).resize(Z, Z, { kernel: "nearest" }).png().toBuffer()
  // same relative region from the 900x1120 enhanced file
  const scale = 900 / om.width
  const eBuf = await sharp(`${DIR}/${id}.webp`)
    .extract({ left: Math.round(left * scale), top: Math.round(top * scale), width: Math.round(cw * scale), height: Math.round(ch * scale) })
    .resize(Z, Z)
    .png()
    .toBuffer()

  const y = PAD + i * (Z * 2 + 6 + GAP)
  zooms.push({ input: oBuf, left: PAD, top: y })
  zooms.push({ input: eBuf, left: PAD, top: y + Z + 6 })

  const s = await sharp(`${DIR}/${id}.webp`).stats()
  stats.push({ id, mean: [...s.channels.map((c) => Math.round(c.mean))].join("/"), stdev: Math.round(s.channels[0].stdev) })
}
await sharp({ create: { width: zoomW, height: zoomH, channels: 3, background: "#111" } })
  .composite(zooms)
  .png()
  .toFile(`${DIR}/_gen/stringers-zoom.png`)

console.table(stats)
console.log("wrote stringers-cards.png", `${sheetW}x${sheetH}`, "| stringers-zoom.png", `${zoomW}x${zoomH}`, "| files:",
  fs.readdirSync(DIR).filter((f) => f.endsWith(".webp")).length)
