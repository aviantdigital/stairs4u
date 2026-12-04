import sharp from "sharp"
import fs from "node:fs"

const src = "public/photos/treads/_gen/white-oak-v3.png"
const live = "public/photos/treads/white-oak.jpg"

// keep the previous live file for rollback
if (fs.existsSync(live)) fs.copyFileSync(live, "public/photos/treads/_gen/white-oak-v2-live.jpg")

const out = await sharp(src)
  .flatten({ background: "#ffffff" })
  .resize(1080, 1080, { fit: "cover", kernel: "lanczos3" })
  .jpeg({ quality: 90, chromaSubsampling: "4:4:4" })
  .toBuffer()

fs.writeFileSync(live, out)
const meta = await sharp(live).metadata()
console.log("wrote", live, out.length, "bytes", meta.width + "x" + meta.height)
