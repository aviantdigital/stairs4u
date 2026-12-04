import type { RegionId } from "../../data/locations"
import { REGION_LIST } from "../../data/locations"
import { useRegion } from "../../lib/region"
import { cn } from "../../lib/cn"
import { focusRing } from "./Buttons"

type Props = {
  className?: string
  /** announced to screen readers above the control */
  label?: string
  tone?: "paper" | "dark"
}

/** Short market codes for the chip — the long names live in data/locations.ts. */
const CODE: Record<RegionId, string> = { ontario: "CAN", florida: "USA" }
const LONG: Record<RegionId, string> = {
  ontario: "Canada — Ontario",
  florida: "United States — Miami, Florida",
}

const flagBox = "h-3.5 w-5 shrink-0"

const FlagCanada = () => (
  <svg viewBox="0 0 24 16" className={flagBox} aria-hidden="true" focusable="false">
    <rect width="24" height="16" fill="#ffffff" />
    <rect width="6" height="16" fill="#d52b1e" />
    <rect x="18" width="6" height="16" fill="#d52b1e" />
    <path
      d="M12 2.9l.85 2.05 1.75-.62-.8 2.2 1.95.2-1.5 1.3 1.05 1.45-2.45-.5.12 2.45-1.32-.95-1.32.95.12-2.45-2.45.5 1.05-1.45-1.5-1.3 1.95-.2-.8-2.2 1.75.62z"
      fill="#d52b1e"
    />
    <rect x="0.5" y="0.5" width="23" height="15" fill="none" stroke="rgb(0 0 0 / 0.18)" />
  </svg>
)

const STRIPES = [0, 2, 4, 6, 8, 10, 12]
const STARS = Array.from({ length: 12 }, (_, i) => i)

const FlagUsa = () => (
  <svg viewBox="0 0 24 16" className={flagBox} aria-hidden="true" focusable="false">
    <rect width="24" height="16" fill="#ffffff" />
    {STRIPES.map((row) => (
      <rect
        key={row}
        y={(row * 16) / 13}
        width="24"
        height={16 / 13}
        fill="#b22234"
      />
    ))}
    <rect width="9.6" height={(7 * 16) / 13} fill="#3c3b6e" />
    {STARS.map((star) => (
      <circle
        key={star}
        cx={1.2 + (star % 4) * 2.4}
        cy={1.1 + Math.floor(star / 4) * 2.5}
        r={0.5}
        fill="#ffffff"
      />
    ))}
    <rect x="0.5" y="0.5" width="23" height="15" fill="none" stroke="rgb(0 0 0 / 0.18)" />
  </svg>
)

/**
 * Two-market switcher. Every region-specific string on the site reads from the
 * choice made here, so a Miami visitor never gets a Burlington phone number.
 * Lives in the header, to the right of the cart.
 */
export const RegionSwitcher = ({ className, label = "Service region", tone = "paper" }: Props) => {
  const { regionId, setRegion } = useRegion()

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-pill border p-0.5",
        tone === "dark" ? "border-white/30 bg-black/25 backdrop-blur-sm" : "border-line bg-elev",
        className,
      )}
    >
      {REGION_LIST.map((region) => {
        const active = region.id === regionId
        return (
          <button
            key={region.id}
            type="button"
            aria-pressed={active}
            aria-label={LONG[region.id]}
            title={LONG[region.id]}
            onClick={() => setRegion(region.id)}
            className={cn(
              "flex min-h-8 items-center gap-1.5 rounded-pill px-2 text-[11px] font-semibold uppercase leading-none tracking-[0.08em] transition-colors duration-200 sm:px-2.5",
              focusRing,
              active
                ? "bg-cta text-on-cta"
                : tone === "dark"
                  ? "text-white/80 hover:text-white"
                  : "text-muted hover:text-ink",
            )}
          >
            {region.id === "ontario" ? <FlagCanada /> : <FlagUsa />}
            <span className="hidden sm:inline">{CODE[region.id]}</span>
          </button>
        )
      })}
    </div>
  )
}
