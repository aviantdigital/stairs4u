import sharp from "sharp"

const f = process.argv[2]
const W = 60, H = 32
const { data, info } = await sharp(f).resize(W, H, { fit: "fill" }).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const c = info.channels
const chars = " .:-=+*#%@"
let out = ""
for (let y = 0; y < H; y++) {
  let line = ""
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * c
    const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
    const v = Math.max(0, Math.min(1, (255 - lum) / 255)) // darker = denser
    line += chars[Math.min(chars.length - 1, Math.round(v * (chars.length - 1) * 2.2))]
  }
  out += line + "\n"
}
console.log(f)
console.log(out)
