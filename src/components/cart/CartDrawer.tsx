import { Minus, Plus, Stack, X } from "@phosphor-icons/react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react"
import { useNavigate } from "react-router"
import { lineSummary, useCart } from "../../lib/cart"
import { cn } from "../../lib/cn"
import { useCurrencyCode, useMoney } from "../../lib/region"
import { FreeShippingMeter } from "./FreeShippingMeter"
import { PrimaryButton, PrimaryLink, focusRing } from "../ui/Buttons"
import { TreadPhoto } from "../ui/TreadPhoto"

const focusable = "a[href], button:not(:disabled), [tabindex]:not([tabindex='-1'])"

export const CartDrawer = () => {
  const lines = useCart((state) => state.lines)
  const open = useCart((state) => state.open)
  const setOpen = useCart((state) => state.setOpen)
  const setQty = useCart((state) => state.setQty)
  const remove = useCart((state) => state.remove)
  const reduce = useReducedMotion()
  const navigate = useNavigate()
  const panelRef = useRef<HTMLElement>(null)
  const money = useMoney()
  const currency = useCurrencyCode()
  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.qty, 0)

  const handleClose = () => setOpen(false)

  const handleCheckout = () => {
    setOpen(false)
    navigate("/checkout")
  }

  useEffect(() => {
    if (!open) return
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const panel = panelRef.current
    panel?.querySelector<HTMLElement>("[data-cart-close]")?.focus()
    const inert = document.querySelectorAll("header, main, footer")
    inert.forEach((node) => node.setAttribute("inert", ""))
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false)
        return
      }
      if (event.key !== "Tab" || !panel) return
      const items = [...panel.querySelectorAll<HTMLElement>(focusable)]
      const first = items[0]
      const last = items[items.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      inert.forEach((node) => node.removeAttribute("inert"))
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [open, setOpen])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cart-drawer"
          className="fixed inset-0 z-[60]"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.45 }}
        >
          <motion.button
            type="button"
            aria-label="Close cart"
            className="absolute inset-0 z-0 bg-[#14161a]/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35 }}
            onClick={handleClose}
          />
          <motion.aside
            ref={panelRef}
            id="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="absolute inset-y-0 right-0 z-10 flex w-full max-w-md flex-col border-l border-line bg-canvas shadow-[-24px_0_60px_rgb(0_0_0/0.35)] pointer-events-auto"
            initial={reduce ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: reduce ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-4">
              <h2 id="cart-title" className="text-3xl">
                Cart
              </h2>
              <button
                type="button"
                data-cart-close
                aria-label="Close cart"
                onClick={handleClose}
                className={cn("flex size-11 items-center justify-center", focusRing)}
              >
                <X size={18} weight="light" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
              {lines.length === 0 ? (
                <div className="mt-8">
                  <span className="flex size-14 items-center justify-center rounded-full bg-cta-well">
                    <Stack size={26} weight="light" aria-hidden="true" className="text-brass" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl tracking-[-0.016em]">Nothing in the cart yet</h3>
                  <p className="mt-2 max-w-[28ch] leading-relaxed text-muted">
                    Configure a tread and it will show up here.
                  </p>
                  <div className="mt-6">
                    <PrimaryLink to="/treads" onClick={handleClose} className="w-full justify-between">
                      Shop treads
                    </PrimaryLink>
                  </div>
                </div>
              ) : (
                <ul className="mt-6">
                  {lines.map((line) => (
                    <li key={line.id} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 border-t border-line py-5">
                      <div className="size-[4.5rem] overflow-hidden border border-line">
                        <TreadPhoto speciesId={line.species} fit="cover" />
                      </div>
                      <div className="min-w-0">
                      <div className="flex items-start justify-between gap-4">
                        <h3>{line.name}</h3>
                        <p className="store-price shrink-0">{money(line.unitPrice * line.qty)}</p>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{lineSummary(line)}</p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          aria-label={`Decrease ${line.name} quantity`}
                          onClick={() => setQty(line.id, line.qty - 1)}
                          className={cn("qty-step", focusRing)}
                        >
                          <Minus size={16} weight="light" aria-hidden="true" />
                        </button>
                        <CartQtyField
                          qty={line.qty}
                          name={line.name}
                          onCommit={(qty) => setQty(line.id, qty)}
                        />
                        <button
                          type="button"
                          aria-label={`Increase ${line.name} quantity`}
                          onClick={() => setQty(line.id, line.qty + 1)}
                          className={cn("qty-step", focusRing)}
                        >
                          <Plus size={16} weight="light" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => remove(line.id)}
                          className={cn("min-h-11 px-2 text-sm text-muted underline", focusRing)}
                        >
                          Remove
                        </button>
                      </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-line px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <FreeShippingMeter className="mb-4" />
                <p className="text-sm text-muted">
                  Subtotal in {currency}. Shipping is calculated at checkout. Nothing is charged.
                </p>
                <p className="store-price mt-2 text-[2rem]">{money(subtotal)}</p>
                <div className="mt-5">
                  <PrimaryButton onClick={handleCheckout} className="w-full justify-between">
                    Checkout
                  </PrimaryButton>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

const CartQtyField = ({
  qty,
  name,
  onCommit,
}: {
  qty: number
  name: string
  onCommit: (qty: number) => void
}) => {
  const [draft, setDraft] = useState<string | null>(null)
  const value = draft ?? String(qty)

  const handleChange = (next: string) => {
    setDraft(next.replace(/\D/g, ""))
  }

  const handleCommit = () => {
    if (draft === null) return
    if (draft === "") {
      setDraft(null)
      return
    }
    const parsed = Number.parseInt(draft, 10)
    if (!Number.isFinite(parsed)) {
      setDraft(null)
      return
    }
    onCommit(parsed)
    setDraft(null)
  }

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter") return
    event.preventDefault()
    event.currentTarget.blur()
  }

  return (
    <input
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
      aria-label={`${name} quantity`}
      value={value}
      onChange={(event) => handleChange(event.target.value)}
      onBlur={handleCommit}
      onKeyDown={handleKeyDown}
      style={{ width: `calc(${Math.max(2, value.length)}ch + 1.25rem)` }}
      className={cn(
        "h-11 min-w-12 rounded-full border border-line bg-elev px-2 text-center text-sm font-medium tabular-nums text-ink",
        focusRing,
      )}
    />
  )
}
