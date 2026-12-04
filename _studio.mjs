import s from 'sharp'

const src = 'public/gallery/st-10a.jpg'
const out = 'public/stairs-band.webp'

const info = await s(src)
  .resize({ width: 1500, height: 1000, fit: 'cover', position: 'centre' })
  .webp({ quality: 82, effort: 5 })
  .toFile(out)

// small fallback/thumb for narrow screens
await s(src)
  .resize({ width: 760, height: 570, fit: 'cover', position: 'centre' })
  .webp({ quality: 82, effort: 5 })
  .toFile('public/stairs-band-sm.webp')

console.log(info)
