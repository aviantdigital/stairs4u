import { speciesById, type SpeciesId } from "../../data/catalog"
import { cn } from "../../lib/cn"

export const treadPhotoUrl = (speciesId: SpeciesId) => `/photos/treads/${speciesId}.jpg`

// Treads re-shot against the TF Stairs reference are 1080²; birch is the last
// species still on the original library shot (2048²). Keep this list in sync
// with any re-shoot.
const REBUILT = new Set<string>([
  "white-oak",
  "red-oak",
  "walnut",
  "ash",
  "maple",
  "hickory",
  "mahogany",
  "tigerwood",
  "brazilian-cherry",
  "american-cherry",
  "quartersawn",
  "teak",
  "sapele",
  "cumaru",
])

export const treadPhotoSize = (speciesId: string) => (REBUILT.has(speciesId) ? 1080 : 2048)

export const TreadPhoto = ({
  speciesId,
  className,
  imageClassName,
  fit = "contain",
}: {
  speciesId: SpeciesId
  className?: string
  imageClassName?: string
  fit?: "contain" | "cover"
}) => {
  const species = speciesById(speciesId)
  return (
    <span className={cn("relative block h-full w-full bg-white", className)}>
      <img
        src={treadPhotoUrl(speciesId)}
        alt={`${species.name} solid-wood tread`}
        width={treadPhotoSize(speciesId)}
        height={treadPhotoSize(speciesId)}
        className={cn("block h-full w-full", fit === "cover" ? "object-cover" : "object-contain", imageClassName)}
      />
    </span>
  )
}
