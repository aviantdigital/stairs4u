import sharp from "sharp"

// 1) how different is ours from the tfstairs reference?
const A = await sharp("ref-tf-white-oak.png").resize(512, 512, { fit: "fill" }).removeAlpha().raw().toBuffer()
const B = await sharp("public/photos/treads/_gen/white-oak-v3.png").resize(512, 512, { fit: "fill" }).removeAlpha().raw().toBuffer()
let sum = 0, max = 0, over = 0
for (let i = 0; i < A.length; i += 3) {
  const d = (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2])) / 3
  sum += d
  if (d > max) max = d
  if (d > 24) over++
}
const n = A.length / 3
console.log("mean abs diff:", (sum / n).toFixed(2), "max:", max.toFixed(0), "px >24 diff:", ((over / n) * 100).toFixed(1) + "%")

// 2) zoom the right-hand shaded face to look for lamination seams
const crop = await sharp("public/photos/treads/_gen/white-oak-v3.png")
  .extract({ left: 1100, top: 850, width: 900, height: 700 })
  .resize(72, 40, { fit: "fill" })
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })
const c = crop.info.channels
const chars = " .:-=+*#%@"
let out = ""
for (let y = 0; y < 40; y++) {
  let line = ""
  for (let x = 0; x < 72; x++) {
    const i = (y * 72 + x) * c
    const lum = 0.299 * crop.data[i] + 0.587 * crop.data[i + 1] + 0.114 * crop.data[i + 2]
    const v = Math.max(0, Math.min(1, (255 - lum) / 200))
    line += chars[Math.min(9, Math.round(v * 9))]
  }
  out += line + "\n"
}
console.log("\nright/end region crop:\n" + out)
