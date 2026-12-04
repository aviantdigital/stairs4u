import sharp from "sharp"

const S = 720
const files = ["white-oak", "red-oak", "walnut"]
const bufs = []
for (const f of files) {
  bufs.push(await sharp(`public/photos/treads/${f}.jpg`).resize(S, S, { fit: "cover" }).flatten({ background: "#fff" }).toBuffer())
}
const gap = 16
const W = S * 3 + gap * 2
await sharp({ create: { width: W, height: S, channels: 3, background: "#e9e6e1" } })
  .composite(bufs.map((b, i) => ({ input: b, left: i * (S + gap), top: 0 })))
  .jpeg({ quality: 92 })
  .toFile("public/photos/treads/_gen/treads-3up.jpg")
console.log("wrote 3-up", W + "x" + S)
