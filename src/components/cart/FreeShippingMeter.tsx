import { CheckCircle, Truck } from "@phosphor-icons/react"
import { FREE_DELIVERY_MARKET, useDeliveryProgress } from "../../lib/shipping"
import { cn } from "../../lib/cn"

/**
 * Progress toward free delivery — used in the cart drawer, the cart page and
 * the checkout summary. Switches to a confirmed state the moment the threshold
 * is met, so the visitor sees the win rather than a full bar that looks stuck.
 */
export const FreeShippingMeter = ({ className }: { className?: string }) => {
  const { earned, progress, remainingLabel, thresholdLabel } = useDeliveryProgress()
  const percent = Math.round(progress * 100)

  return (
    <div
      className={cn(
        "border px-3.5 py-3 transition-colors duration-300",
        earned ? "border-brass/45 bg-cta-well" : "border-line bg-canvas",
        className,
      )}
      data-free-shipping-meter
      data-state={earned ? "earned" : "pending"}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="flex min-w-0 items-start gap-2 text-[13px] font-semibold leading-snug text-ink">
          {earned ? (
            <CheckCircle size={16} weight="fill" aria-hidden="true" className="mt-px shrink-0 text-brass" />
          ) : (
            <Truck size={16} weight="light" aria-hidden="true" className="mt-px shrink-0 text-brass" />
          )}
          <span className="min-w-0">
            {earned ? "Free Florida delivery unlocked" : `${remainingLabel} away from free Florida delivery`}
          </span>
        </p>
        <span className="shrink-0 text-[11px] font-semibold tabular-nums text-muted">{percent}%</span>
      </div>

      <div
        role="progressbar"
        aria-label={`Progress toward free delivery across ${FREE_DELIVERY_MARKET}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-valuetext={earned ? "Free delivery unlocked" : `${percent}% — ${remainingLabel} to go`}
        className="mt-2.5 h-1.5 w-full overflow-hidden rounded-pill bg-line"
      >
        <div
          className="h-full rounded-pill bg-brass transition-[width] duration-500 ease-out"
          style={{ width: `${Math.max(earned ? 100 : 2, percent)}%` }}
        />
      </div>

      <p className="mt-2 text-[11px] leading-relaxed text-muted">
        {earned
          ? `Florida addresses ship free on this order. Other addresses are rated at checkout.`
          : `Orders above ${thresholdLabel} ship free to ${FREE_DELIVERY_MARKET}. Other addresses are rated at checkout.`}
      </p>
    </div>
  )
}
