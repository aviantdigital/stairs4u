// Bakes the small grain swatches used by the wood-library ribbon.
// Same grading math as src/lib/wood.ts (gradeWoodPixel / woodGradeScale),
// so a swatch matches the color the 3D tread shows for that species.
//
//   node scripts/bake-wood-swatches.mjs
//
// Needs ffmpeg on PATH. Writes public/photos/grain/<speciesId>.webp (260x260).

import { execFileSync } from "node:child_process"
import { mkdirSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const INCH = 0.0254
const SIZE = 260

const TEXTURE = {
  "white-oak": "photo_white_oak",
  walnut: "photo_walnut",
  "red-oak": "photo_red_oak",
  ash: "photo_ash",
  maple: "photo_maple",
  hickory: "photo_hickory",
  mahogany: "photo_mahogany",
  teak: "photo_teak",
  tigerwood: "photo_tigerwood",
  "american-cherry": "photo_american_cherry",
  "brazilian-cherry": "photo_brazilian_cherry",
  quartersawn: "photo_quartersawn",
  birch: "photo_birch",
  sapele: "photo_sapele",
  cumaru: "photo_cumaru",
}

const PHOTO_RGB = {
  photo_white_oak: [222, 168, 113],
  photo_walnut: [125, 94, 81],
  photo_red_oak: [217, 163, 122],
  photo_ash: [233, 213, 185],
  photo_maple: [241, 232, 207],
  photo_hickory: [188, 156, 121],
  photo_mahogany: [144, 71, 41],
  photo_teak: [191, 132, 68],
  photo_tigerwood: [185, 123, 62],
  photo_american_cherry: [184, 115, 78],
  photo_brazilian_cherry: [170, 97, 47],
  photo_quartersawn: [212, 167, 101],
  photo_birch: [244, 234, 216],
  photo_sapele: [155, 90, 56],
  photo_cumaru: [178, 123, 65],
}

const FACE_COLOR = {
  "white-oak": "#dea871",
  walnut: "#7d5e51",
  "red-oak": "#d9a37a",
  ash: "#e9d5b9",
  maple: "#f1e8cf",
  hickory: "#bc9c79",
  mahogany: "#904729",
  teak: "#bf8444",
  tigerwood: "#b97b3e",
  "american-cherry": "#b8734e",
  "brazilian-cherry": "#aa612f",
  quartersawn: "#d4a765",
  birch: "#f4ead8",
  sapele: "#9b5a38",
  cumaru: "#b27b41",
}

const hexToRgb = (hex) => {
  const value = hex.replace("#", "")
  return [
    Number.parseInt(value.slice(0, 2), 16),
    Number.parseInt(value.slice(2, 4), 16),
    Number.parseInt(value.slice(4, 6), 16),
  ]
}

const linearByte = (value) => Math.pow(value / 255, 2.2)

const tintFor = (speciesId) => {
  const photo = PHOTO_RGB[TEXTURE[speciesId]]
  const face = hexToRgb(FACE_COLOR[speciesId])
  const clamp = (value) => Math.min(2.7, Math.max(0.28, value))
  return [
    clamp(linearByte(face[0]) / linearByte(photo[0])),
    clamp(linearByte(face[1]) / linearByte(photo[1])),
    clamp(linearByte(face[2]) / linearByte(photo[2])),
  ]
}

const studioByte = (linear, mean) => {
  const desat = Math.min(0.35, mean)
  const mixed = linear * (1 - desat) + mean * desat
  const lit = mixed * 1.75 + 0.01
  const shaped = lit / (1 + Math.max(0, lit - 0.55) * 0.6)
  return Math.round(Math.pow(Math.min(Math.max(shaped, 0), 1), 1 / 2.2) * 255)
}

const smoothStep = (edge0, edge1, value) => {
  const amount = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)))
  return amount * amount * (3 - 2 * amount)
}

const tigerStripe = (across, along) => {
  const span = 11.5 * INCH
  const width = (across - 0.5) * span
  const length = (along - 0.5) * span
  const wave = Math.sin(width * 78 + Math.sin(length * 6))
  return 0.62 + 0.38 * smoothStep(-0.2, 0.85, wave)
}

const gradeWoodPixel = (red, green, blue, scale, band = 1) => {
  const linR = Math.pow(red / 255, 2.2) * scale[0] * band
  const linG = Math.pow(green / 255, 2.2) * scale[1] * band
  const linB = Math.pow(blue / 255, 2.2) * scale[2] * band
  const mean = (linR + linG + linB) / 3
  return [studioByte(linR, mean), studioByte(linG, mean), studioByte(linB, mean)]
}

const outDir = "public/photos/grain"
mkdirSync(outDir, { recursive: true })
const rawPath = join(tmpdir(), `stairs4u-wood-${process.pid}.rgb`)

for (const speciesId of Object.keys(TEXTURE)) {
  const textureId = TEXTURE[speciesId]
  const source = `public/textures/wood/${textureId}_diff.jpg`

  const raw = execFileSync(
    "ffmpeg",
    [
      "-v",
      "error",
      "-i",
      source,
      "-vf",
      `crop='min(iw,ih)*0.6':'min(iw,ih)*0.6',scale=${SIZE}:${SIZE}:flags=lanczos`,
      "-f",
      "rawvideo",
      "-pix_fmt",
      "rgb24",
      "-",
    ],
    { maxBuffer: 64 * 1024 * 1024 },
  )

  const scale = tintFor(speciesId)
  const striped = false

  for (let pixel = 0; pixel < SIZE * SIZE; pixel += 1) {
    const index = pixel * 3
    const x = pixel % SIZE
    const y = Math.floor(pixel / SIZE)
    const band = striped ? tigerStripe(y / (SIZE - 1), x / (SIZE - 1)) : 1
    const [red, green, blue] = gradeWoodPixel(raw[index], raw[index + 1], raw[index + 2], scale, band)
    raw[index] = red
    raw[index + 1] = green
    raw[index + 2] = blue
  }

  writeFileSync(rawPath, raw)
  execFileSync("ffmpeg", [
    "-v",
    "error",
    "-y",
    "-f",
    "rawvideo",
    "-pix_fmt",
    "rgb24",
    "-s",
    `${SIZE}x${SIZE}`,
    "-i",
    rawPath,
    "-c:v",
    "libwebp",
    "-quality",
    "82",
    join(outDir, `${speciesId}.webp`),
  ])
  console.log("baked", `${speciesId}.webp`)
}

rmSync(rawPath, { force: true })
