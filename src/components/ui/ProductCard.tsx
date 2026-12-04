import { ArrowUpRight } from "@phosphor-icons/react"
import { Link } from "react-router"
import {
  fromPrice,
  productPath,
  thicknessLabel,
  type Species,
  type ThicknessInches,
} from "../../data/catalog"
import { cn } from "../../lib/cn"
import { useMoney } from "../../lib/region"
import { focusRing } from "./Buttons"
import { TreadPhoto } from "./TreadPhoto"

type ProductCardProps = {
  species: Species
  thickness: ThicknessInches
  className?: string
  mediaClassName?: string
}

export const ProductCard = ({ species, thickness, className, mediaClassName }: ProductCardProps) => {
  const money = useMoney()
  const price = money(fromPrice(species.id, thickness))

  return (
    <Link
      to={productPath(species.id, thickness)}
      aria-label={`${thicknessLabel(thickness)} ${species.name} tread, from ${price}`}
      className={cn("store-card lift group flex h-full flex-col p-2.5", focusRing, className)}
    >
      <div className={cn("card-media aspect-[4/3]", mediaClassName)}>
        <TreadPhoto speciesId={species.id} fit="cover" imageClassName="store-zoom" />
        <div className="card-scrim" aria-hidden="true" />
        <span className="card-badge">{thicknessLabel(thickness)}</span>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-semibold tracking-[-0.012em]">{species.name}</h3>
          <ArrowUpRight
            size={16}
            weight="light"
            aria-hidden="true"
            className="mt-1 shrink-0 text-brass transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>

        <p className="mt-1.5 line-clamp-2 text-sm leading-snug text-muted">{species.blurb}</p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">From</p>
            <p className="store-price mt-0.5">{price}</p>
          </div>
          <span className="card-cta" aria-hidden="true">
            Configure
          </span>
        </div>
      </div>
    </Link>
  )
}
