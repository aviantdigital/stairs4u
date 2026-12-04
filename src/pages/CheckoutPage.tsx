import { useState, type FormEvent } from "react"
import { lineSummary, useCart } from "../lib/cart"
import { cn } from "../lib/cn"
import { useCurrencyCode, useMoney } from "../lib/region"
import { usePageTitle } from "../lib/usePageTitle"
import { Container } from "../components/layout/Container"
import { FreeShippingMeter } from "../components/cart/FreeShippingMeter"
import { PrimaryButton, PrimaryLink, focusRing } from "../components/ui/Buttons"
import { PageHero } from "../components/ui/Craft"
import { TreadPhoto } from "../components/ui/TreadPhoto"

type FieldName = "name" | "email" | "phone" | "address" | "city" | "region" | "postal"

type FormState = Record<FieldName, string> & { notes: string }

const emptyForm = (): FormState => ({
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  region: "",
  postal: "",
  notes: "",
})

const fields: Array<{ name: FieldName; label: string; autoComplete: string; type?: string }> = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "email", label: "Email", autoComplete: "email", type: "email" },
  { name: "phone", label: "Phone", autoComplete: "tel", type: "tel" },
  { name: "address", label: "Street address", autoComplete: "street-address" },
  { name: "city", label: "City", autoComplete: "address-level2" },
  { name: "region", label: "State", autoComplete: "address-level1" },
  { name: "postal", label: "Postal code", autoComplete: "postal-code" },
]

const emailOk = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

export const CheckoutPage = () => {
  const lines = useCart((state) => state.lines)
  const clear = useCart((state) => state.clear)
  const setCartOpen = useCart((state) => state.setOpen)
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({})
  const [code, setCode] = useState<string | null>(null)
  usePageTitle(code ? "Request received | Stairs4U" : "Checkout | Stairs4U")
  const money = useMoney()
  const currency = useCurrencyCode()
  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.qty, 0)

  if (code) {
    return (
      <>
        <PageHero
          compact
          photo="/photos/treads/teak.jpg"
          alt="Teak tread"
          texture="/textures/wood/teak_veneer_diff.jpg"
          textureAlt="Teak veneer grain"
          eyebrow="Checkout"
          title="Request received"
          lead={`Reference ${code}.`}
        >
          <PrimaryLink to="/treads" className="w-full justify-between sm:w-auto">
            Shop treads
          </PrimaryLink>
        </PageHero>
      </>
    )
  }

  if (lines.length === 0) {
    return (
      <PageHero
        compact
        photo="/photos/treads/teak.jpg"
        alt="Teak tread with a golden face"
        texture="/textures/wood/teak_veneer_diff.jpg"
        textureAlt="Teak veneer grain"
        eyebrow="Checkout"
        title="Checkout"
        lead="Add a tread before sending a request."
      >
        <PrimaryLink to="/treads" className="w-full justify-between sm:w-auto">
          Shop treads
        </PrimaryLink>
      </PageHero>
    )
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next: Partial<Record<FieldName, string>> = {}
    fields.forEach((field) => {
      if (!form[field.name].trim()) next[field.name] = "Enter this field."
    })
    if (form.email.trim() && !emailOk(form.email.trim())) next.email = "Enter a valid email."
    setErrors(next)
    if (Object.keys(next).length > 0) return
    const reference = `S4U-${crypto.randomUUID().slice(0, 4).toUpperCase()}`
    clear()
    setCode(reference)
  }

  return (
    <>
      <PageHero
        compact
        photo="/photos/treads/teak.jpg"
        alt="Teak tread with a golden face"
        texture="/textures/wood/teak_veneer_diff.jpg"
        textureAlt="Teak veneer grain"
        eyebrow="Sample request"
        title="Checkout"
        >
        <a
          href="#checkout-form"
          className={cn(
            "inline-flex min-h-11 items-center rounded-full bg-cta px-5 text-sm font-semibold text-on-cta transition-colors duration-300 hover:bg-[#a87432]",
            focusRing,
          )}
        >
          Place request
        </a>
      </PageHero>
    <section className="store-section">
    <Container className="grid gap-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <h2 className="text-4xl md:text-5xl">Checkout</h2>
        <form id="checkout-form" className="mt-8 grid scroll-mt-28 gap-5" onSubmit={handleSubmit} noValidate>
          {fields.map((field) => {
            const error = errors[field.name]
            const errorId = `${field.name}-error`
            return (
              <label key={field.name} className="grid gap-2 text-sm" htmlFor={field.name}>
                <span>{field.label}</span>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type ?? "text"}
                  autoComplete={field.autoComplete}
                  value={form[field.name]}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? errorId : undefined}
                  onChange={(event) => {
                    const value = event.target.value
                    setForm((current) => ({ ...current, [field.name]: value }))
                  }}
                  className={cn("field h-12", error && "border-danger", focusRing)}
                />
                {field.name === "email" && !error && (
                  <span className="text-muted">Used only on the confirmation screen.</span>
                )}
                {error && (
                  <span id={errorId} className="text-danger">
                    {error}
                  </span>
                )}
              </label>
            )
          })}
          <label className="grid gap-2 text-sm" htmlFor="notes">
            <span>Notes</span>
            <textarea
              id="notes"
              name="notes"
              rows={4}
              value={form.notes}
              onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
              className={cn("field", focusRing)}
            />
            <span className="text-muted">Optional. Stair location, finish notes, or a question.</span>
          </label>
          <div>
            <PrimaryButton type="submit" className="w-full justify-between sm:w-auto">
              Place request
            </PrimaryButton>
          </div>
        </form>
      </div>
      <aside className="store-summary order-first h-fit lg:order-none lg:sticky lg:top-28 lg:col-span-5">
        <h2>Your treads</h2>
        <ul className="mt-4 grid gap-4">
          {lines.map((line) => (
            <li key={line.id} className="grid grid-cols-[4.5rem_minmax(0,1fr)_auto] gap-3 text-sm">
              <div className="size-[4.5rem] overflow-hidden border border-line">
                <TreadPhoto speciesId={line.species} fit="cover" />
              </div>
              <span className="min-w-0">
                <span className="block font-semibold">
                  {line.qty} × {line.name}
                </span>
                <span className="mt-1 block text-muted">{lineSummary(line)}</span>
              </span>
              <span className="store-price">{money(line.unitPrice * line.qty)}</span>
            </li>
          ))}
        </ul>
        <FreeShippingMeter className="mt-6" />
        <p className="store-price mt-4 border-t border-line pt-4 text-[2rem]">{money(subtotal)}</p>
        <p className="mt-2 text-sm text-muted">
          Sample total in {currency}. Nothing is charged.{" "}
          <button type="button" onClick={() => setCartOpen(true)} className={cn("underline", focusRing)}>
            Edit cart
          </button>
        </p>
      </aside>
    </Container>
    </section>
    </>
  )
}
