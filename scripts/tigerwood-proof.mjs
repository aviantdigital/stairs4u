import sharp from "sharp"

// Proof sheet for arbitrary image files (species-proof.mjs only reads live
// public/photos/treads/<id>.jpg, which can't show a TF reference or a candidate).
// Row 1: whole treads. Row 2: 3x crop of the short end face (glue-line check).
//   node scripts/tigerwood-proof.mjs out.jpg path:Label path:Label ...
const [OUT, ...pairs] = process.argv.slice(2)
const CELL = 420
const PAD = 10
const CAP = 30
const items = pairs.map((p) => {
  const i = p.lastIndexOf(":")
  return [p.slice(0, i), p.slice(i + 1)]
})

const whole = async (file, label) => {
  const img = await sharp(file)
    .resize(CELL - PAD * 2, CELL - PAD * 2, { fit: "contain", background: "#ffffff" })
    .toBuffer()
  const svg = `<svg width="${CELL}" height="${CELL + CAP}"><rect width="100%" height="100%" fill="#fff"/>
    <text x="${PAD}" y="${CELL + 22}" font-family="Arial" font-size="20" fill="#111">${label}</text></svg>`
  return sharp(Buffer.from(svg)).composite([{ input: img, left: PAD, top: PAD }]).png().toBuffer()
}

// right-hand end of the tread = the sandwich face
const endface = async (file, label) => {
  const meta = await sharp(file).metadata()
  const w = meta.width, h = meta.height
  const cw = Math.round(w * 0.26), chh = Math.round(h * 0.2)
  const img = await sharp(file)
    .extract({ left: Math.round(w * 0.62), top: Math.round(h * 0.52), width: cw, height: chh })
    .resize(CELL - PAD * 2, CELL - PAD * 2, { fit: "contain", background: "#ffffff", kernel: "nearest" })
    .toBuffer()
  const svg = `<svg width="${CELL}" height="${CELL + CAP}"><rect width="100%" height="100%" fill="#fff"/>
    <text x="${PAD}" y="${CELL + 22}" font-family="Arial" font-size="20" fill="#111">${label}</text></svg>`
  return sharp(Buffer.from(svg)).composite([{ input: img, left: PAD, top: PAD }]).png().toBuffer()
}

const cols = items.length
const bandH = CELL + CAP
const comps = []
for (let i = 0; i < items.length; i++) {
  comps.push({ input: await whole(items[i][0], items[i][1]), left: i * CELL, top: 0 })
  comps.push({ input: await endface(items[i][0], "end face 3x"), left: i * CELL, top: bandH })
}
await sharp({ create: { width: cols * CELL, height: bandH * 2, channels: 3, background: "#ffffff" } })
  .composite(comps)
  .jpeg({ quality: 92 })
  .toFile(OUT)
console.log("wrote", OUT)
