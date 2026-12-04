import type { Region } from "../../data/locations"
import { cn } from "../../lib/cn"

type Props = {
  region: Region
  className?: string
}

/**
 * Miami reads by county. A flat wrap of fourteen pills hides that the
 * studio covers three counties, so those cities sit in labeled columns.
 */
export const ServiceAreas = ({ region, className }: Props) => {
  if (!region.areaGroups) {
    return (
      <ul className={cn("flex flex-wrap gap-1.5", className)}>
        {region.areas.map((area) => (
          <li
            key={area}
            className="rounded-full bg-canvas px-2.5 py-1 text-xs font-medium text-ink ring-1 ring-line"
          >
            {area}
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div className={cn("space-y-4", className)}>
      {region.areaGroups.map((group) => (
        <div key={group.label}>
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
            {group.label}
          </h4>
          <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1.5">
            {group.areas.map((area) => (
              <li key={area} className="text-sm leading-snug text-ink">
                {area}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
