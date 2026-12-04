import s from 'sharp'

const names = ['st-1','st-2','st-3','st-3-1','st-4','st-6','st-7a','st-8a','st-9a','st-10a','st-11a','st-12a']
const CW = 340, CH = 255, LH = 28, cols = 4, rows = 3
const tiles = []
for (let i = 0; i < names.length; i++) {
  const x = (i % cols) * CW
  const y = Math.floor(i / cols) * (CH + LH)
  const buf = await s(`public/gallery/${names[i]}.jpg`).resize(CW, CH, { fit: 'cover' }).toBuffer()
  tiles.push({ input: buf, left: x, top: y })
  const svg = `<svg width="${CW}" height="${LH}"><rect width="100%" height="100%" fill="#111"/><text x="8" y="19" font-family="Arial" font-size="16" fill="#ffd479">${names[i]}.jpg</text></svg>`
  tiles.push({ input: Buffer.from(svg), left: x, top: y + CH })
}
await s({ create: { width: cols * CW, height: rows * (CH + LH), channels: 3, background: '#111' } })
  .composite(tiles)
  .jpeg({ quality: 86 })
  .toFile('_contact-sheet.jpg')
console.log('ok')
