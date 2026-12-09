import { useState, type FormEvent } from "react"
import { CaretDown } from "@phosphor-icons/react"
import { lineSummary, useCart } from "../lib/cart"
import { cn } from "../lib/cn"
import { rateFor } from "../data/locations"
import { useCurrencyCode, useMoney, useRegion } from "../lib/region"
import { FREE_DELIVERY_THRESHOLD } from "../lib/shipping"
import { usePageTitle } from "../lib/usePageTitle"
import {
  PROVINCES,
  STATES,
  quoteShipping,
  regionCodeForPostal,
  type ShipCountry,
  type ShippingQuote,
} from "../data/shipping-rates"
import { Container } from "../components/layout/Container"
import { PrimaryButton, PrimaryLink, focusRing } from "../components/ui/Buttons"
import { PageHero } from "../components/ui/Craft"
import { TreadPhoto } from "../components/ui/TreadPhoto"

type FieldName = "name" | "email" | "phone" | "address" | "city"

type FormState = Record<FieldName, string> & {
  country: ShipCountry
  province: string
  postal: string
  notes: string
}

const emptyForm = (country: ShipCountry, province: string): FormState => ({
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  country,
  province,
  postal: "",
  notes: "",
})

const fields: Array<{ name: FieldName; label: string; autoComplete: string; type?: string }> = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "email", label: "Email", autoComplete: "email", type: "email" },
  { name: "phone", label: "Phone", autoComplete: "tel", type: "tel" },
  { name: "address", label: "Street address", autoComplete: "street-address" },
  { name: "city", label: "City", autoComplete: "address-level2" },
]

const emailOk = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

const regionsFor = (country: ShipCountry) => (country === "CA" ? PROVINCES : STATES)

export const CheckoutPage = () => {
  const lines = useCart((state) => state.lines)
  const clear = useCart((state) => state.clear)
  const setCartOpen = useCart((state) => state.setOpen)
  const { region } = useRegion()
  const [form, setForm] = useState<FormState>(() => emptyForm(region.countryCode, region.regionCode))
  const [errors, setErrors] = useState<Partial<Record<FieldName | "province" | "postal", string>>>({})
  const [code, setCode] = useState<string | null>(null)
  usePageTitle(code ? "Request received | Stairs4U" : "Checkout | Stairs4U")
  const money = useMoney()
  const currency = useCurrencyCode()
  const subtotal = lines.reduce((sum, line) => sum + line.unitPrice * line.qty, 0)
  const displayedSubtotal = Math.round(subtotal * rateFor(currency))
  const quote = quoteShipping({
    pieces: lines.map((line) => ({
      species: line.species,
      length: line.length,
      width: line.width,
      thickness: line.thickness,
      qty: line.qty,
    })),
    country: form.country,
    province: form.province,
    postal: form.postal,
    displayedSubtotal,
    floridaFreeAt: FREE_DELIVERY_THRESHOLD,
  })
  const shippingCad = quote.status === "quoted" ? quote.cad : 0
  const total = subtotal + shippingCad

  if (code) {
    return (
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

  const handleCountry = (country: ShipCountry) => {
    setForm((current) => ({ ...current, country, province: "", postal: "" }))
    setErrors((current) => ({ ...current, province: undefined, postal: undefined }))
  }

  const handlePostal = (value: string) => {
    setForm((current) => {
      const detected = regionCodeForPostal(current.country, value)
      const known = detected ? regionsFor(current.country).some((item) => item.code === detected) : false
      return {
        ...current,
        postal: value,
        province: detected && known && !current.province ? detected : current.province,
      }
    })
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next: Partial<Record<FieldName | "province" | "postal", string>> = {}
    fields.forEach((field) => {
      if (!form[field.name].trim()) next[field.name] = "Enter this field."
    })
    if (!form.city.trim()) next.city = "Enter this field."
    if (!form.province) next.province = "Choose one."
    if (!form.postal.trim()) next.postal = "Enter this field."
    else if (quote.status === "invalid") next.postal = quote.message
    else if (quote.status === "incomplete") {
      next.postal = form.country === "CA" ? "Enter a postal code like L7P 1A5." : "Enter a ZIP code like 33181."
    }
    if (form.email.trim() && !emailOk(form.email.trim())) next.email = "Enter a valid email."
    setErrors(next)
    if (Object.keys(next).length > 0) return
    const reference = `S4U-${crypto.randomUUID().slice(0, 4).toUpperCase()}`
    clear()
    setCode(reference)
  }

  const postalMessage = errors.postal ?? (quote.status === "invalid" ? quote.message : undefined)
  const provinceLabel = form.country === "CA" ? "Province" : "State"
  const postalLabel = form.country === "CA" ? "Postal code" : "ZIP code"
  const regionOptions = regionsFor(form.country)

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
              {fields.slice(0, 3).map((field) => (
                <Field
                  key={field.name}
                  {...field}
                  value={form[field.name]}
                  error={errors[field.name]}
                  onChange={(value) => setForm((current) => ({ ...current, [field.name]: value }))}
                />
              ))}

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm" htmlFor="country">
                  <span>Country</span>
                  <span className="relative">
                    <select
                      id="country"
                      name="country"
                      autoComplete="country"
                      value={form.country}
                      onChange={(event) => handleCountry(event.target.value as ShipCountry)}
                      className={cn("field h-12 pr-10", focusRing)}
                    >
                      <option value="CA">Canada</option>
                      <option value="US">United States</option>
                    </select>
                    <CaretDown
                      size={14}
                      weight="bold"
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted"
                    />
                  </span>
                </label>
                <SelectField
                  id="province"
                  name="province"
                  label={provinceLabel}
                  autoComplete="address-level1"
                  value={form.province}
                  error={errors.province}
                  placeholder={`Select a ${provinceLabel.toLowerCase()}`}
                  options={regionOptions}
                  onChange={(value) => setForm((current) => ({ ...current, province: value }))}
                />
              </div>

              <Field
                name="address"
                label="Street address"
                autoComplete="street-address"
                value={form.address}
                error={errors.address}
                onChange={(value) => setForm((current) => ({ ...current, address: value }))}
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  name="city"
                  label="City"
                  autoComplete="address-level2"
                  value={form.city}
                  error={errors.city}
                  onChange={(value) => setForm((current) => ({ ...current, city: value }))}
                />
                <Field
                  name="postal"
                  label={postalLabel}
                  autoComplete="postal-code"
                  value={form.postal}
                  error={postalMessage}
                  onChange={handlePostal}
                />
              </div>

              <ShippingNote quote={quote} money={money} />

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
            <dl className="mt-6 grid gap-2 border-t border-line pt-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted">Subtotal</dt>
                <dd className="store-price">{money(subtotal)}</dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-muted">Shipping</dt>
                <dd className="store-price text-right" data-shipping-amount>
                  <ShippingAmount quote={quote} money={money} />
                </dd>
              </div>
              <div className="mt-1 flex items-center justify-between gap-4 border-t border-line pt-3">
                <dt className="font-semibold text-ink">Total</dt>
                <dd className="store-price text-[2rem]">{money(total)}</dd>
              </div>
            </dl>
            <ShippingNote quote={quote} money={money} summary />
            <p className="mt-3 text-sm text-muted">
              Total in {currency}. Nothing is charged.{" "}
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

const ShippingAmount = ({
  quote,
  money,
}: {
  quote: ShippingQuote
  money: (value: number) => string
}) => {
  if (quote.status === "quoted" && quote.free) {
    return (
      <span className="inline-flex flex-wrap items-center justify-end gap-2">
        <span className="text-sm font-medium text-muted line-through">{money(quote.ratedCad)}</span>
        <span>Free</span>
      </span>
    )
  }
  if (quote.status === "quoted") return <span>{money(quote.cad)}</span>
  if (quote.status === "manual") return <span className="text-sm font-medium text-muted">Confirmed later</span>
  return <span className="text-muted">—</span>
}

const ShippingNote = ({
  quote,
  money,
  summary = false,
}: {
  quote: ShippingQuote
  money: (value: number) => string
  summary?: boolean
}) => {
  if (quote.status === "quoted") {
    return (
      <p
        className="text-sm leading-relaxed text-muted"
        aria-live={summary ? undefined : "polite"}
        data-shipping-quote={summary ? (quote.free ? "free" : "rated") : undefined}
      >
        <span className="font-medium text-ink">
          {summary ? `${quote.detail}.` : quote.free ? `Free delivery. ${quote.detail}.` : `${money(quote.cad)} to ship. ${quote.detail}.`}
        </span>{" "}
        {summary ? quote.method : null}
      </p>
    )
  }
  if (quote.status === "manual") {
    return (
      <p className="text-sm leading-relaxed text-muted" aria-live={summary ? undefined : "polite"} data-shipping-quote={summary ? "manual" : undefined}>
        {quote.message}
      </p>
    )
  }
  if (quote.status === "invalid") {
    return summary ? (
      <p className="text-sm leading-relaxed text-danger" data-shipping-quote="invalid">
        {quote.message}
      </p>
    ) : null
  }
  if (!summary) return null
  return (
    <p className="text-sm leading-relaxed text-muted" data-shipping-quote="incomplete">
      Enter a delivery postal code and the freight rate fills in. Florida orders of $1,500 or more ship free.
    </p>
  )
}

const Field = ({
  name,
  label,
  autoComplete,
  type,
  value,
  error,
  onChange,
}: {
  name: string
  label: string
  autoComplete: string
  type?: string
  value: string
  error?: string
  onChange: (value: string) => void
}) => {
  const errorId = `${name}-error`
  return (
    <label className="grid gap-2 text-sm" htmlFor={name}>
      <span>{label}</span>
      <input
        id={name}
        name={name}
        type={type ?? "text"}
        autoComplete={autoComplete}
        autoCapitalize={name === "postal" ? "characters" : undefined}
        spellCheck={name === "postal" ? false : undefined}
        value={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={cn("field h-12", error && "border-danger", focusRing)}
      />
      {name === "email" && !error && <span className="text-muted">Used only on the confirmation screen.</span>}
      {error && (
        <span id={errorId} className="text-danger">
          {error}
        </span>
      )}
    </label>
  )
}

const SelectField = ({
  id,
  name,
  label,
  autoComplete,
  value,
  error,
  placeholder,
  options,
  onChange,
}: {
  id: string
  name: string
  label: string
  autoComplete: string
  value: string
  error?: string
  placeholder: string
  options: ReadonlyArray<{ code: string; name: string }>
  onChange: (value: string) => void
}) => {
  const errorId = `${id}-error`
  return (
    <label className="grid gap-2 text-sm" htmlFor={id}>
      <span>{label}</span>
      <span className="relative">
        <select
          id={id}
          name={name}
          autoComplete={autoComplete}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.value)}
          className={cn("field h-12 pr-10", error && "border-danger", focusRing)}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.code} value={option.code}>
              {option.name}
            </option>
          ))}
        </select>
        <CaretDown
          size={14}
          weight="bold"
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-muted"
        />
      </span>
      {error && (
        <span id={errorId} className="text-danger">
          {error}
        </span>
      )}
    </label>
  )
}
