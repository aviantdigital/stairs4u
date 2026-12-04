import sharp from "sharp"

// Grid proof sheet of the live tread photos, so a whole species row can be judged
// in one look.
//   node scripts/species-sheet.mjs out.jpg cols id:Label id:Label ...
const [OUT, COLS, ...pairs] = process.argv.slice(2)
const CELL = 400
const PAD = 12
const LABEL = 36
const cols = Number(COLS)

const tile = async (id, label) => {
  const img = await sharp(`public/photos/treads/${id}.jpg`)
    .resize(CELL - PAD * 2, CELL - PAD * 2, { fit: "contain", background: "#ffffff" })
    .toBuffer()
  const svg = Buffer.from(
    `<svg width="${CELL}" height="${CELL + LABEL}">
       <rect width="100%" height="100%" fill="#ffffff"/>
       <line x1="${PAD}" y1="${CELL + 4}" x2="${CELL - PAD}" y2="${CELL + 4}" stroke="#111" stroke-opacity="0.12"/>
       <text x="${PAD}" y="${CELL + LABEL - 8}" font-family="Arial" font-size="24" fill="#111">${label}</text>
     </svg>`,
  )
  return sharp(svg).composite([{ input: img, left: PAD, top: PAD }]).png().toBuffer()
}

const rows = Math.ceil(pairs.length / cols)
const H = CELL + LABEL
const comps = []
for (let i = 0; i < pairs.length; i++) {
  const j = pairs[i].indexOf(":")
  const id = pairs[i].slice(0, j)
  const label = pairs[i].slice(j + 1)
  comps.push({ input: await tile(id, label), left: (i % cols) * CELL, top: Math.floor(i / cols) * H })
}

await sharp({ create: { width: cols * CELL, height: rows * H, channels: 3, background: "#ffffff" } })
  .composite(comps)
  .jpeg({ quality: 92, chromaSubsampling: "4:4:4" })
  .toFile(OUT)
console.log("wrote", OUT, `${cols * CELL}x${rows * H}`)
