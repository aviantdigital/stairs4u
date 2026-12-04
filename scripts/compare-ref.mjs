import sharp from "sharp"

const W = 900
const a = await sharp("ref-tf-white-oak.png").resize(W, W, { fit: "cover" }).flatten({ background: "#ffffff" }).toBuffer()
const b = await sharp("public/photos/treads/_gen/white-oak-v3.png").resize(W, W, { fit: "cover" }).flatten({ background: "#ffffff" }).toBuffer()

await sharp({
  create: { width: W * 2 + 24, height: W, channels: 3, background: "#ffffff" },
})
  .composite([
    { input: a, left: 0, top: 0 },
    { input: b, left: W + 24, top: 0 },
  ])
  .jpeg({ quality: 92 })
  .toFile("public/photos/treads/_gen/white-oak-v3-compare.jpg")

console.log("wrote compare: left = tfstairs reference, right = ours")
