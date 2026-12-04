import sharp from "sharp"

// The red-oak render ran to the right edge of the frame (the end face was flush
// with the border), unlike the approved white oak which sits ~8% in. Re-frame it
// by cropping the bleeding left end and padding pure white on the right, so the
// composition matches the shipped white-oak shot without spending another render.
const src = "public/photos/treads/_gen/red-oak-01.png"
const out = "public/photos/treads/_gen/red-oak-01-framed.png"

const meta = await sharp(src).metadata()
const W = meta.width
const H = meta.height
const shift = Math.round(W * 0.078) // ~8% right margin

const cropped = await sharp(src).extract({ left: shift, top: 0, width: W - shift, height: H }).toBuffer()

await sharp({
  create: { width: W, height: H, channels: 3, background: "#fafafa" },
})
  .composite([{ input: cropped, left: 0, top: 0 }])
  .png()
  .toFile(out)

const { data, info } = await sharp(out).raw().toBuffer({ resolveWithObject: true })
const c = info.channels
let minx = W, miny = H, maxx = 0, maxy = 0
for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * c
    const d = Math.abs(data[i] - 255) + Math.abs(data[i + 1] - 255) + Math.abs(data[i + 2] - 255)
    if (d > 90) {
      if (x < minx) minx = x
      if (x > maxx) maxx = x
      if (y < miny) miny = y
      if (y > maxy) maxy = y
    }
  }
}
console.log("cropped left", shift, "px; bbox", minx, miny, maxx, maxy)
console.log("right margin", W - 1 - maxx, "px =", (((W - 1 - maxx) / W) * 100).toFixed(1) + "%")
console.log("object h%", (((maxy - miny + 1) / H) * 100).toFixed(1))
console.log("wrote", out)
