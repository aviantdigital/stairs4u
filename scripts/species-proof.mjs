import sharp from "sharp"

// Side-by-side proof sheet: the framing reference (white oak) next to the newly
// rebuilt species, so the row can be judged in one look.
//   node scripts/species-proof.mjs out.jpg id:Label id:Label ...
const [OUT, ...pairs] = process.argv.slice(2)
const CELL = 460
const PAD = 10
const items = pairs.map((p) => {
  const i = p.indexOf(":")
  return [p.slice(0, i), p.slice(i + 1)]
})

const tile = async (id, label) => {
  const img = await sharp(`public/photos/treads/${id}.jpg`)
    .resize(CELL - PAD * 2, CELL - PAD * 2, { fit: "contain", background: "#ffffff" })
    .toBuffer()
  const svg = Buffer.from(
    `<svg width="${CELL}" height="${CELL + 34}">
       <rect width="100%" height="100%" fill="#ffffff"/>
       <line x1="${PAD}" y1="${CELL + 2}" x2="${CELL - PAD}" y2="${CELL + 2}" stroke="#111" stroke-opacity="0.12"/>
       <text x="${PAD}" y="${CELL + 27}" font-family="Arial" font-size="22" fill="#111">${label}</text>
     </svg>`,
  )
  return sharp(svg).composite([{ input: img, left: PAD, top: PAD }]).png().toBuffer()
}

const cols = items.length
const H = CELL + 34
const comps = []
for (let i = 0; i < items.length; i++) comps.push({ input: await tile(items[i][0], items[i][1]), left: i * CELL, top: 0 })

await sharp({ create: { width: cols * CELL, height: H, channels: 3, background: "#ffffff" } })
  .composite(comps)
  .jpeg({ quality: 90 })
  .toFile(OUT)
console.log("wrote", OUT)
