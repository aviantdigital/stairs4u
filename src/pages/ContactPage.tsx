import { useState } from "react"
import {
  Phone,
  EnvelopeSimple,
  MapPin,
  Clock,
  CheckCircle,
  Buildings,
  Ruler,
} from "@phosphor-icons/react"
import { PrimaryButton } from "../components/ui/Buttons"
import { Reveal } from "../components/ui/Reveal"
import { focusRing } from "../components/ui/Buttons"
import { RegionSwitcher } from "../components/ui/RegionSwitcher"
import { ServiceAreas } from "../components/ui/ServiceAreas"
import { PageHero } from "../components/ui/Craft"
import { STRINGERS } from "../data/stringers"
import { REGION_LIST } from "../data/locations"
import { useRegion } from "../lib/region"
import { useSeo } from "../lib/seo"
import { cn } from "../lib/cn"

const fieldClass =
  "mt-1.5 w-full rounded-lg border border-line bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-muted/60 transition-[border-color,box-shadow] duration-200 hover:border-brass/50 focus:border-brass focus:outline-none focus:ring-2 focus:ring-brass/25"

const labelClass = "block text-xs font-semibold uppercase tracking-[0.14em] text-muted"

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && <span className="ml-1 text-brass">*</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1.5 text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  )
}

export function ContactPage() {
  const { region } = useRegion()
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [reference, setReference] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useSeo({
    title: `Contact — ${region.name} | Stairs4U`,
    description: `Request a free quote for custom stairs, railings or solid wood treads in ${region.name}. ${region.install} ${region.phone}.`,
    path: "/contact",
  })

  const contactDetails = [
    {
      icon: Phone,
      label: "Call us",
      lines: [region.phone],
      href: region.phoneHref,
    },
    {
      icon: EnvelopeSimple,
      label: "Email",
      lines: [region.email],
      href: `mailto:${region.email}`,
    },
    {
      icon: MapPin,
      label: region.place,
      lines: region.addressLines,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(region.maps)}`,
    },
  ]

  const steps = [
    {
      icon: Ruler,
      title: "1. Tell us about your project",
      text: "Stairs, railing or flooring, plus the project address, so we know which market and which code we're pricing.",
    },
    {
      icon: Buildings,
      title: "2. Get a free quote",
      text: "Drawings, materials and a price in your own currency, before anything is ordered.",
    },
    {
      icon: CheckCircle,
      title: "3. We build & install",
      text: region.install,
    },
  ]

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next: Record<string, string> = {}
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const message = String(data.get("message") ?? "").trim()
    if (!name) next.name = "Please tell us your name."
    if (!email) next.email = "Please add an email so we can reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "That email address doesn't look right."
    if (!message) next.message = "A sentence or two about your project helps us reply faster."
    setErrors(next)
    setSubmitError(null)
    if (Object.keys(next).length > 0) return

    const payload = {
      reference: `S4U-${crypto.randomUUID().slice(0, 4).toUpperCase()}`,
      name,
      email,
      phone: String(data.get("phone") ?? "").trim(),
      market: String(data.get("market") ?? "").trim(),
      project: String(data.get("project") ?? "").trim(),
      design: String(data.get("design") ?? "").trim(),
      message,
      submittedAt: new Date().toISOString(),
    }
    setSending(true)
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (!response.ok) {
        setSubmitError("We couldn't send that just now. Please try again, or call the shop.")
        return
      }
      setReference(payload.reference)
      setSent(true)
    } catch {
      setSubmitError("We couldn't send that just now. Please try again, or call the shop.")
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <PageHero
        compact
        plain
        photo="/gallery/st-7a.jpg"
        alt="Frameless glass railing and oak treads on a dark central mono stringer"
        eyebrow="Contact"
        title="Let's build your stairs"
        lead="Staircases, railings and hardwood flooring, built and fitted by the crew that drew them, in Ontario and South Florida. Send the details and you'll hear back within one business day."
      />

      <main className="mx-auto max-w-6xl px-4 pb-16 lg:px-8">
        {/* Which market is answering */}
        <Reveal>
          <div className="mt-8 rounded-[var(--radius-card)] border border-line bg-elev p-4 shadow-[var(--shadow-card)] sm:flex sm:items-center sm:justify-between sm:gap-6 sm:rounded-full sm:py-2.5 sm:pl-6 sm:pr-2.5">
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Service region</p>
              <p className="mt-1 text-base font-semibold leading-snug text-ink">{region.name}</p>
              <p className="text-sm text-muted">{region.place}</p>
            </div>
            <RegionSwitcher
              variant="choice"
              label="Choose your service region"
              className="mt-4 sm:mt-0 sm:shrink-0"
            />
          </div>
        </Reveal>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
          {/* Form */}
          <Reveal delay={0.05}>
            <div className="rounded-[var(--radius-card)] border border-line bg-elev p-6 shadow-[var(--shadow-card)] sm:p-8">
              {sent ? (
                <div className="py-10 text-center" role="status">
                  <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-brass/15 text-brass">
                    <CheckCircle size={28} weight="light" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 font-display text-2xl font-bold text-ink">Request received</h2>
                  <p className="mx-auto mt-3 text-sm text-muted">
                    Reference{" "}
                    <span className="inline-block rounded-pill border border-line bg-canvas px-2.5 py-0.5 font-mono text-xs font-semibold tracking-[0.08em] text-brass">
                      {reference}
                    </span>{" "}
                    — keep this for your records.
                  </p>
                  <p className="mx-auto mt-2 max-w-[42ch] text-sm text-muted">
                    Thanks for getting in touch. Someone from the {region.short} team will be in contact
                    within one business day to talk the project through.
                  </p>
                  <p className="mt-6 text-sm text-muted">
                    Need it sooner?{" "}
                    <a
                      href={region.phoneHref}
                      className={cn("font-semibold text-brass underline decoration-brass/40 underline-offset-4 hover:decoration-brass", focusRing)}
                    >
                      Call {region.phone}
                    </a>
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                    Request a free quote
                  </h2>
                  <p className="mt-1.5 max-w-[42ch] text-sm leading-relaxed text-muted">
                    The stair, the address, and when you want it. We'll reply within one business day.
                  </p>
                  <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate aria-busy={sending}>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field id="name" label="Name" required error={errors.name}>
                        <input
                          id="name"
                          name="name"
                          required
                          autoComplete="name"
                          placeholder="Your full name"
                          className={fieldClass}
                          aria-invalid={!!errors.name}
                        />
                      </Field>
                      <Field id="email" label="Email" required error={errors.email}>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="you@example.com"
                          className={fieldClass}
                          aria-invalid={!!errors.email}
                        />
                      </Field>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field id="phone" label="Phone">
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder={region.id === "ontario" ? "(905) 555-0123" : "(305) 555-0123"}
                          className={fieldClass}
                        />
                      </Field>
                      <Field id="project-location" label="Project location">
                        <select
                          id="project-location"
                          name="market"
                          className={fieldClass}
                          defaultValue={region.id}
                          key={region.id}
                        >
                          {REGION_LIST.map((market) => (
                            <option key={market.id} value={market.id}>
                              {market.name}
                            </option>
                          ))}
                          <option value="other">Somewhere else</option>
                        </select>
                      </Field>
                    </div>
                    <Field id="project" label="Project type">
                      <select id="project" name="project" className={fieldClass} defaultValue="">
                        <option value="" disabled>
                          Select a project type
                        </option>
                        <option>Custom staircase</option>
                        <option>Stair railings (wood / glass / metal)</option>
                        <option>Mono beam or spiral stairs</option>
                        <option>Hardwood flooring</option>
                        <option>Stair treads & materials</option>
                        <option>Something else</option>
                      </select>
                    </Field>
                    <Field id="design" label="Stair design">
                      <select id="design" name="design" className={fieldClass} defaultValue="">
                        <option value="">Not sure yet</option>
                        {STRINGERS.map((design) => (
                          <option key={design.id} value={design.id}>
                            {design.name}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field id="message" label="Project details" required error={errors.message}>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        required
                        placeholder={`Tell us about your project — the address, timeline, and what you have in mind. ${region.code}`}
                        className={cn(fieldClass, "resize-y")}
                        aria-invalid={!!errors.message}
                      />
                    </Field>
                    {submitError && (
                      <p role="alert" className="text-sm text-danger">
                        {submitError}
                      </p>
                    )}
                    <PrimaryButton type="submit" disabled={sending}>
                      {sending ? "Sending…" : "Send request"}
                    </PrimaryButton>
                  </form>
                </>
              )}
            </div>
          </Reveal>

          {/* Contact details */}
          <Reveal delay={0.08}>
            <aside className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-elev shadow-[var(--shadow-card)] lg:sticky lg:top-28">
              <h2 className="sr-only">Contact details</h2>
              <ul>
                {contactDetails.map(({ icon: Icon, label, lines, href }) => (
                  <li key={label} className="border-b border-line">
                    <a
                      href={href}
                      className={cn(
                        "flex items-center gap-4 px-5 py-4 transition-colors duration-200 hover:bg-canvas",
                        focusRing,
                      )}
                    >
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-canvas text-brass ring-1 ring-line">
                        <Icon size={20} weight="light" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                          {label}
                        </span>
                        {lines.map((line) => (
                          <span key={line} className="block text-base font-semibold tracking-tight text-ink">
                            {line}
                          </span>
                        ))}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="border-b border-line px-5 py-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-full bg-canvas text-brass ring-1 ring-line">
                    <Clock size={20} weight="light" aria-hidden="true" />
                  </span>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    {region.id === "ontario" ? "Showroom hours" : "Studio hours"}
                  </h3>
                </div>
                <dl className="mt-4 space-y-2.5 text-sm">
                  {region.hours.map(({ day, time }) => (
                    <div key={day} className="flex items-baseline justify-between gap-4">
                      <dt className="text-muted">{day}</dt>
                      <dd className="font-medium tabular-nums text-ink">{time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="px-5 py-5">
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Serving {region.short}
                </h3>
                <ServiceAreas region={region} className="mt-4" />
              </div>
            </aside>
          </Reveal>
        </div>

        {/* How it works */}
        <Reveal delay={0.1}>
          <section className="mt-14 max-sm:text-center" aria-labelledby="how-it-works">
            <h2
              id="how-it-works"
              className="max-sm:mx-auto max-sm:max-w-[14ch] font-display text-[var(--step-h2)] font-bold leading-tight tracking-tight text-ink sm:max-w-[28ch]"
            >
              From first message to finished stairs
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {steps.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-[var(--radius-card)] border border-line bg-elev p-6 shadow-[var(--shadow-card)]"
                >
                  <span className="flex size-11 items-center justify-center rounded-full bg-canvas text-brass ring-1 ring-line max-sm:mx-auto">
                    <Icon size={20} weight="light" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-semibold text-ink">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>
      </main>
    </>
  )
}
