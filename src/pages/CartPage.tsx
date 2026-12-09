import { Minus, Plus } from "@phosphor-icons/react"
import { Link } from "react-router"
import { lineSummary, useCart } from "../lib/cart"
import { cn } from "../lib/cn"
import { useCurrencyCode, useMoney } from "../lib/region"
import { usePageTitle } from "../lib/usePageTitle"
import { Container } from "../components/layout/Container"
import { FreeShippingMeter } from "../components/cart/FreeShippingMeter"
import { PrimaryLink, focusRing } from "../components/ui/Buttons"
import { TreadPhoto } from "../components/ui/TreadPhoto"

export const CartPage = () => {
  const lines = useCart((state) => state.lines)
  const setQty = useCart((state) => state.setQty)
  const remove = useCart((state) => state.remove)
  const money = useMoney()
  const currency = useCurrencyCode()
  usePageTitle("Cart | Stairs4U")
  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.qty, 0)

  return (
    <section className="store-section page-pad">
      <Container className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1>Cart</h1>
          <p className="mt-3 max-w-[42ch] text-muted">Treads you configure are listed here. Nothing is charged.</p>
          {lines.length === 0 ? (
            <div className="mt-10">
              <p className="max-w-[36ch] leading-relaxed">Your cart is empty.</p>
              <div className="mt-6">
                <PrimaryLink to="/treads">Shop treads</PrimaryLink>
              </div>
            </div>
          ) : (
            <ul className="mt-8">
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
                      <span className="min-w-6 px-1 text-center font-medium tabular-nums" aria-live="polite">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${line.name} quantity`}
                        onClick={() => setQty(line.id, line.qty + 1)}
                        className={cn("qty-step", focusRing)}
                      >
                        <Plus size={16} weight="light" aria-hidden="true" />
                      </button>
                      <button type="button" onClick={() => remove(line.id)} className={cn("min-h-11 px-2 text-sm font-medium text-muted underline", focusRing)}>
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <aside className="store-summary h-fit lg:sticky lg:top-28 lg:col-span-5">
          <h2>Order summary</h2>
          {lines.length > 0 && <FreeShippingMeter className="mt-4" />}
          <p className="mt-4 flex items-center justify-between text-sm">
            <span className="text-muted">Subtotal</span>
            <span className="store-price">{money(subtotal)}</span>
          </p>
          <p className="mt-2 text-sm text-muted">
            Subtotal in {currency}. Shipping is calculated at checkout from the delivery address.
          </p>
          {lines.length > 0 ? (
            <div className="mt-6">
              <PrimaryLink to="/checkout" className="w-full justify-between">
                Checkout
              </PrimaryLink>
            </div>
          ) : (
            <p className="mt-6 text-sm">
              <Link to="/treads" className={cn("font-semibold text-ink underline", focusRing)}>
                Browse the tread shop
              </Link>
            </p>
          )}
        </aside>
      </Container>
    </section>
  )
}
