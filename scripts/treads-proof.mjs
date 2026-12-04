import sharp from "sharp"
import fs from "node:fs"

// Contact sheet of the live tread photos, so the row can be judged side by side.
const ORDER = [
  ["white-oak", "White Oak (shipped)"],
  ["red-oak", "Red Oak (shipped)"],
  ["walnut", "Walnut (shipped)"],
  ["ash", "Ash"],
  ["maple", "Maple"],
  ["hickory", "Hickory"],
  ["mahogany", "Mahogany"],
  ["tigerwood", "Tigerwood"],
  ["american-cherry", "American Cherry"],
  ["brazilian-cherry", "Brazilian Cherry"],
  ["quartersawn", "Quartersawn"],
  ["teak", "Teak"],
  ["sapele", "Sapele"],
  ["cumaru", "Cumaru (not yet)"],
  ["birch", "Birch (not yet)"],
]

const CELL = 420
const COLS = 4
const rows = Math.ceil(ORDER.length / COLS)
const tile = async (id, label) => {
  const img = await sharp(`public/photos/treads/${id}.jpg`)
    .resize(CELL - 16, CELL - 16, { fit: "contain", background: "#ffffff" })
    .toBuffer()
  const svg = Buffer.from(
    `<svg width="${CELL}" height="${CELL}"><rect width="100%" height="100%" fill="#ffffff"/><text x="12" y="${CELL - 12}" font-family="Arial" font-size="20" fill="#111">${label}</text></svg>`,
  )
  return sharp(svg)
    .composite([{ input: img, left: 8, top: 8 }])
    .png()
    .toBuffer()
}

const composites = []
for (let i = 0; i < ORDER.length; i++) {
  const [id, label] = ORDER[i]
  composites.push({ input: await tile(id, label), left: (i % COLS) * CELL, top: Math.floor(i / COLS) * CELL })
}

await sharp({ create: { width: COLS * CELL, height: rows * CELL, channels: 3, background: "#ffffff" } })
  .composite(composites)
  .jpeg({ quality: 88 })
  .toFile("public/photos/treads/_gen/treads-sheet.jpg")

console.log("wrote public/photos/treads/_gen/treads-sheet.jpg", fs.statSync("public/photos/treads/_gen/treads-sheet.jpg").size)
