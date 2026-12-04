import sharp from "sharp"

const S = 512
const A = await sharp("ref-tf-white-oak.png").resize(S, S, { fit: "fill" }).removeAlpha().raw().toBuffer()
const B = await sharp("public/photos/treads/_gen/white-oak-v3.png").resize(S, S, { fit: "fill" }).removeAlpha().raw().toBuffer()
const mask = new Uint8Array(S * S)
let minx = S, miny = S, maxx = 0, maxy = 0
for (let p = 0; p < S * S; p++) {
  const i = p * 3
  const d = (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2])) / 3
  if (d > 24) {
    mask[p] = 1
    const x = p % S, y = (p - x) / S
    if (x < minx) minx = x
    if (x > maxx) maxx = x
    if (y < miny) miny = y
    if (y > maxy) maxy = y
  }
}
console.log("changed-pixel bbox in 512 space:", minx, miny, maxx, maxy)
console.log("as % of frame: x", ((minx / S) * 100).toFixed(0) + "-" + ((maxx / S) * 100).toFixed(0), " y", ((miny / S) * 100).toFixed(0) + "-" + ((maxy / S) * 100).toFixed(0))
let out = ""
for (let y = 0; y < 40; y++) {
  let line = ""
  for (let x = 0; x < 72; x++) {
    const sx = Math.round((x / 71) * (S - 1)), sy = Math.round((y / 39) * (S - 1))
    line += mask[sy * S + sx] ? "#" : "."
  }
  out += line + "\n"
}
console.log("\nwhere the changes are (# = changed):\n" + out)
