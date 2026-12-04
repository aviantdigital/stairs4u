import sharp from "sharp"
import fs from "node:fs"

// Install the enhanced stringer renders as the live card photos.
// 896x1152 render -> 900x1120 webp q86 (lanczos), all nine designs on .webp.
const IDS = ["chicago", "kansas", "madrid", "new-york", "oslo", "paris", "san-diego", "seattle", "tokyo"]
const DIR = "public/photos/stringers"

const laplacian = async (p) => {
  const { data, info } = await sharp(p).greyscale().resize(256, 320, { fit: "fill" }).raw().toBuffer({ resolveWithObject: true })
  const w = info.width, h = info.height
  let sum = 0, n = 0
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x
      const v = 4 * data[i] - data[i - 1] - data[i + 1] - data[i - w] - data[i + w]
      sum += v * v
      n++
    }
  }
  return sum / n
}

const rows = []
for (const id of IDS) {
  const src = `${DIR}/_gen/${id}-01.png`
  const live = `${DIR}/${id}.webp`
  if (!fs.existsSync(src)) throw new Error("missing " + src)

  const before = await laplacian(`${DIR}/_gen/${id}-original.${id === "kansas" || id === "madrid" || id === "tokyo" ? "png" : "webp"}`)

  const out = await sharp(src)
    .resize(900, 1120, { fit: "cover", kernel: "lanczos3" })
    .sharpen({ sigma: 0.6 })
    .webp({ quality: 86, effort: 6 })
    .toBuffer()
  fs.writeFileSync(live, out)

  const after = await laplacian(live)
  const meta = await sharp(live).metadata()
  rows.push({
    id,
    size: `${meta.width}x${meta.height}`,
    KB: Math.round(out.length / 1024),
    "detail x": (after / before).toFixed(2),
  })
}
console.table(rows)

// stale pre-enhancement pngs
for (const f of ["kansas.png", "madrid.png", "tokyo.png"]) {
  const p = `${DIR}/${f}`
  if (fs.existsSync(p)) fs.unlinkSync(p)
}
console.log("stale pngs removed")
