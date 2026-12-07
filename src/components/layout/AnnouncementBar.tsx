import { Truck, X } from "@phosphor-icons/react"
import { useState } from "react"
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

/** Compact black strip above the nav. Freight is rated, not given away. */
export const AnnouncementBar = () => {
  const [dismissed, setDismissed] = useState(remembered)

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
          <span className="hidden truncate sm:inline">Freight is rated from the weight of the treads</span>
          <span className="truncate sm:hidden">Freight rated by tread weight</span>
        </p>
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
