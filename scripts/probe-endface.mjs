import sharp from "sharp"

const f = process.argv[2]
const { data, info } = await sharp(f).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: w, height: h, channels: c } = info
console.log(f, w + "x" + h)

// scan a few horizontal lines through the right-hand dark end face and print luminance profile
for (const fy of [0.45, 0.55, 0.62]) {
  const y = Math.round(h * fy)
  let line = ""
  for (let x = Math.round(w * 0.55); x < w * 0.96; x += 6) {
    const i = (y * w + x) * c
    const lum = Math.round(0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2])
    line += lum.toString().padStart(4)
  }
  console.log("y%" + fy * 100, line)
}
