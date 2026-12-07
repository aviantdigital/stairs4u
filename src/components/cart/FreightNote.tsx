import { Truck } from "@phosphor-icons/react"
import { cn } from "../../lib/cn"

/**
 * Freight is billed from the crate, not waived at a merchandise total.
 * The cart does not know the delivery address yet, so the dollar amount
 * waits for checkout. The note is here so a larger quantity is not sold
 * as free delivery.
 */
export const FreightNote = ({ className }: { className?: string }) => {
  return (
    <div className={cn("border border-line bg-canvas px-3.5 py-3", className)} data-freight-note>
      <p className="flex items-start gap-2 text-[13px] font-semibold leading-snug text-ink">
        <Truck size={16} weight="light" aria-hidden="true" className="mt-px shrink-0 text-brass" />
        <span>Freight follows the weight of the treads</span>
      </p>
      <p className="mt-2 text-[11px] leading-relaxed text-muted">
        Checkout prices the crate from how many treads are in it and where it is going. A heavier order costs more to ship, and that amount is added to the request.
      </p>
    </div>
  )
}
