import fs from "node:fs"
import sharp from "sharp"

// Pull the 2.5" TF Stairs product shot for each species we still have to
// re-render, plus fall back to our own current photo for the four species
// TF Stairs does not sell (teak, sapele, cumaru, birch).
const TF = {
  ash: "https://cdn.shopify.com/s/files/1/0758/3891/4879/files/Ash_Thick_Tread.png",
  maple: "https://cdn.shopify.com/s/files/1/0758/3891/4879/files/Hard_Maple_Thick_Tread.png",
  hickory: "https://cdn.shopify.com/s/files/1/0758/3891/4879/files/Hickory_Thick_Tread.png",
  mahogany: "https://cdn.shopify.com/s/files/1/0758/3891/4879/files/Mohagany_Thick_Tread.png",
  tigerwood:
    "https://cdn.shopify.com/s/files/1/0758/3891/4879/files/TigerwoodThickTreads_2fbef5fe-7788-4496-b9be-fb84ff0a28d4.jpg",
  "brazilian-cherry":
    "https://cdn.shopify.com/s/files/1/0758/3891/4879/files/JatobaBrazilianCherryThickTreads.png",
  "american-cherry":
    "https://cdn.shopify.com/s/files/1/0758/3891/4879/files/AmericanCherryThickTread_25b471e2-9998-4208-9116-dbe780ede0f2.png",
  quartersawn:
    "https://cdn.shopify.com/s/files/1/0758/3891/4879/files/Quartersawn_White_Oak_Tread.png",
}

const local = ["teak", "sapele", "cumaru", "birch"]

for (const [id, url] of Object.entries(TF)) {
  const res = await fetch(url + "?width=1024")
  if (!res.ok) throw new Error(`${id} ${res.status}`)
  const buf = Buffer.from(await res.arrayBuffer())
  const out = `ref-tf-${id}.png`
  await sharp(buf).resize(1024, 1024, { fit: "inside" }).png().toFile(out)
  const m = await sharp(out).metadata()
  console.log(id.padEnd(17), m.width + "x" + m.height, (fs.statSync(out).size / 1024).toFixed(0) + "KB")
}

for (const id of local) {
  const out = `ref-local-${id}.png`
  await sharp(`public/photos/treads/${id}.jpg`).resize(1024, 1024, { fit: "inside" }).png().toFile(out)
  const m = await sharp(out).metadata()
  console.log(id.padEnd(17), m.width + "x" + m.height, (fs.statSync(out).size / 1024).toFixed(0) + "KB", "(our photo)")
}
