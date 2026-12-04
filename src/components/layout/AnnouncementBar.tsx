import { Check, Truck, X } from "@phosphor-icons/react"
import { useState } from "react"
import { FREE_DELIVERY_MARKET, FREE_DELIVERY_THRESHOLD, useDeliveryProgress } from "../../lib/shipping"
import { cn } from "../../lib/cn"
import { focusRing } from "../ui/Buttons"
import { Container } from "./Container"

const DISMISS_KEY = "stairs4u-announce-dismissed"

const remembered = () => {
  try {
    return sessionStorage.getItem(DISMISS_KEY) === "1"
  } catch {
    return false
  }
}

/**
 * Compact black strip above the nav. Reads as a campaign line first and a
 * shipping meter second: the right-hand badge only appears once there is
 * something in the cart to measure.
 */
export const AnnouncementBar = () => {
  const [dismissed, setDismissed] = useState(remembered)
  const { earned, progress, remainingLabel, currency } = useDeliveryProgress()

  if (dismissed) return null

  const dismiss = () => {
    setDismissed(true)
    try {
      sessionStorage.setItem(DISMISS_KEY, "1")
    } catch {
      /* private mode — it just comes back next load */
    }
  }

  return (
    <div className="relative bg-[#0b0b0c] text-white" data-announcement-bar>
      <Container className="flex h-8 items-center justify-center gap-3 pr-8 sm:pr-10">
        <p className="flex min-w-0 items-center gap-2 truncate text-[10.5px] font-medium uppercase leading-none tracking-[0.16em] text-white/95">
          <Truck size={14} weight="light" aria-hidden="true" className="shrink-0 text-[#e6c98f]" />
          <span className="hidden truncate sm:inline">
            Free delivery across {FREE_DELIVERY_MARKET} for orders above ${FREE_DELIVERY_THRESHOLD.toLocaleString("en-US")}
          </span>
          <span className="truncate sm:hidden">
            Free {FREE_DELIVERY_MARKET} delivery over ${FREE_DELIVERY_THRESHOLD.toLocaleString("en-US")}
          </span>
        </p>

        {earned ? (
          <span className="ml-auto hidden shrink-0 items-center gap-1.5 rounded-pill bg-[#e6c98f]/15 px-2.5 py-1 text-[10px] font-semibold uppercase leading-none tracking-[0.12em] text-[#e6c98f] md:inline-flex">
            <Check size={11} weight="bold" aria-hidden="true" />
            Free delivery unlocked
          </span>
        ) : progress > 0 ? (
          <span className="ml-auto hidden shrink-0 items-center gap-2 rounded-pill bg-white/10 px-2.5 py-1 text-[10px] font-medium uppercase leading-none tracking-[0.12em] text-white/85 md:inline-flex">
            <span className="relative h-[3px] w-9 overflow-hidden rounded-pill bg-white/25" aria-hidden="true">
              <span
                className="absolute inset-y-0 left-0 rounded-pill bg-[#e6c98f] transition-[width] duration-500 ease-out"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </span>
            {remainingLabel} to free delivery
            <span className="sr-only">
              Cart total in {currency}. {Math.round((1 - progress) * 100)}% of the way to free delivery.
            </span>
          </span>
        ) : null}
      </Container>

      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss delivery announcement"
        className={cn(
          "absolute right-0 top-0 flex h-8 w-8 items-center justify-center text-white/55 transition-colors duration-200 hover:text-white",
          focusRing,
        )}
      >
        <X size={12} weight="bold" aria-hidden="true" />
      </button>
    </div>
  )
}
