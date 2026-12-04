import { useEffect, useState } from "react"
import { type SpeciesId } from "../../data/catalog"
import { cn } from "../../lib/cn"
import { gradeWoodPixel, tigerStripe, woodDiffuseUrl, woodGradeScale, woodPreviewColor } from "../../lib/wood"

const graded = new Map<SpeciesId, string>()
const pending = new Map<SpeciesId, Promise<string>>()

const gradeUrl = (speciesId: SpeciesId) => {
  const ready = graded.get(speciesId)
  if (ready) return Promise.resolve(ready)
  const existing = pending.get(speciesId)
  if (existing) return existing

  const next = new Promise<string>((resolve) => {
    const image = new Image()
    image.onload = () => {
      const size = 512
      const canvas = document.createElement("canvas")
      canvas.width = size
      canvas.height = size
      const context = canvas.getContext("2d", { willReadFrequently: true })
      if (!context) {
        resolve(woodDiffuseUrl(speciesId))
        return
      }
      context.drawImage(image, 0, 0, size, size)
      const frame = context.getImageData(0, 0, size, size)
      const scale = woodGradeScale(speciesId)
      const pixels = frame.data
      const striped = speciesId === "tigerwood"
      for (let index = 0; index < pixels.length; index += 4) {
        const pixel = index / 4
        const x = pixel % size
        const y = Math.floor(pixel / size)
        const band = striped ? tigerStripe(y / (size - 1), x / (size - 1)) : 1
        const [red, green, blue] = gradeWoodPixel(pixels[index], pixels[index + 1], pixels[index + 2], scale, band)
        pixels[index] = red
        pixels[index + 1] = green
        pixels[index + 2] = blue
      }
      context.putImageData(frame, 0, 0)
      const url = canvas.toDataURL("image/jpeg", 0.9)
      graded.set(speciesId, url)
      resolve(url)
    }
    image.onerror = () => resolve(woodDiffuseUrl(speciesId))
    image.src = woodDiffuseUrl(speciesId)
  })
  pending.set(speciesId, next)
  return next
}

export const WoodSwatch = ({
  speciesId,
  className,
}: {
  speciesId: SpeciesId
  className?: string
}) => {
  const [src, setSrc] = useState<string | null>(() => graded.get(speciesId) ?? null)

  useEffect(() => {
    let active = true
    const ready = graded.get(speciesId)
    if (ready) {
      setSrc(ready)
      return
    }
    gradeUrl(speciesId).then((url) => {
      if (active) setSrc(url)
    })
    return () => {
      active = false
    }
  }, [speciesId])

  return (
    <span className={cn("relative block h-full w-full", className)} style={{ backgroundColor: woodPreviewColor(speciesId) }}>
      {src && (
        <img
          src={src}
          alt=""
          width={512}
          height={512}
          className="block aspect-square h-full w-full object-cover"
        />
      )}
    </span>
  )
}
