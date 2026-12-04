import { useState } from "react"
import {
  Phone,
  EnvelopeSimple,
  MapPin,
  Clock,
  CheckCircle,
  ArrowUpRight,
  Buildings,
  Ruler,
} from "@phosphor-icons/react"
import { PrimaryButton } from "../components/ui/Buttons"
import { Reveal } from "../components/ui/Reveal"
import { focusRing } from "../components/ui/Buttons"
import { RegionSwitcher } from "../components/ui/RegionSwitcher"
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
  const [reference, setReference] = useState<string | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useSeo({
    title: `Contact — ${region.name} | Stairs4U`,
    description: `Request a free quote for custom stairs, railings or solid wood treads in ${region.name}. ${region.install} ${region.phone}.`,
    path: "/contact",
  })

  const contactCards = [
    {
      icon: Phone,
      label: "Call us",
      value: region.phone,
      href: region.phoneHref,
      note:
        region.id === "ontario"
          ? "Fast answers on specs, quotes & lead times"
          : "Miami studio line — Eastern time, Mon–Fri",
    },
    {
      icon: EnvelopeSimple,
      label: "Email",
      value: region.email,
      href: `mailto:${region.email}`,
      note: "Usually answered the same day",
    },
    {
      icon: MapPin,
      label: region.place,
      value: region.addressLines[0],
      note: `${region.addressLines[1]} — ${region.build}`,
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

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const next: Record<string, string> = {}
    if (!data.get("name")) next.name = "Please tell us your name."
    if (!data.get("email")) next.email = "Please add an email so we can reply."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email"))))
      next.email = "That email address doesn't look right."
    if (!data.get("message")) next.message = "A sentence or two about your project helps us reply faster."
    setErrors(next)
    if (Object.keys(next).length === 0) {
      setReference(`S4U-${crypto.randomUUID().slice(0, 4).toUpperCase()}`)
      setSent(true)
    }
  }

  return (
    <>
      <PageHero
        compact
        plain
        photo="/gallery/st-3.jpg"
        alt="Custom mono-stringer staircase with wood treads built by Stairs4U"
        eyebrow="Contact"
        title="Let's build your stairs"
        lead="Staircases, railings and hardwood flooring, built and fitted by the crew that drew them, in Ontario and South Florida. Send the details and you'll hear back within one business day."
      />

      <main className="mx-auto max-w-6xl px-4 pb-16 lg:px-8">
        {/* Which market is answering */}
        <Reveal>
          <div className="mt-10 flex flex-col gap-4 rounded-[var(--radius-card)] border border-line bg-elev p-5 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                You're contacting
              </p>
              <p className="mt-1 font-display text-lg font-bold tracking-tight text-ink">
                {region.name} · {region.place}
              </p>
              <p className="mt-1 max-w-[46ch] text-sm leading-relaxed text-muted">
                {region.install} Details, pricing and lead times below are for this market.
              </p>
            </div>
            <RegionSwitcher label="Choose your service region" />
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
                  <h2 className="font-display text-xl font-bold tracking-tight text-ink">
                    Request a free quote
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    Fields marked <span className="text-brass">*</span> are required.
                  </p>
                  <form className="mt-6 space-y-5" onSubmit={onSubmit} noValidate>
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
                    <PrimaryButton type="submit">Send request</PrimaryButton>
                  </form>
                </>
              )}
            </div>
          </Reveal>

          {/* Contact details */}
          <div className="space-y-4">
            <Reveal delay={0.1}>
              <div className="space-y-3">
                {contactCards.map(({ icon: Icon, label, value, href, note }) => {
                  const body = (
                    <div className="flex gap-4 rounded-[var(--radius-card)] border border-line bg-elev p-5 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-brass/40 hover:shadow-[var(--shadow-card-hover)] group/card">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-cta-well text-brass">
                        <Icon size={20} weight="light" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{label}</p>
                        <p className="mt-1 flex items-center gap-1 font-semibold text-ink">
                          {value}
                          {href && (
                            <ArrowUpRight
                              size={14}
                              weight="light"
                              aria-hidden="true"
                              className="opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
                            />
                          )}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{note}</p>
                      </div>
                    </div>
                  )
                  return href ? (
                    <a key={label} href={href} className={cn("block rounded-[var(--radius-card)]", focusRing)}>
                      {body}
                    </a>
                  ) : (
                    <div key={label}>{body}</div>
                  )
                })}
              </div>
            </Reveal>

            {/* Hours */}
            <Reveal delay={0.15}>
              <div className="rounded-[var(--radius-card)] border border-line bg-elev p-5 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-cta-well text-brass">
                    <Clock size={20} weight="light" aria-hidden="true" />
                  </span>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    {region.id === "ontario" ? "Showroom hours" : "Studio hours (ET)"}
                  </h2>
                </div>
                <dl className="mt-4 space-y-2 text-sm">
                  {region.hours.map(({ day, time }) => (
                    <div key={day} className="flex items-baseline justify-between gap-4">
                      <dt className="text-muted">{day}</dt>
                      <dd className="font-medium text-ink">{time}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-muted">
                  {region.code}
                </p>
              </div>
            </Reveal>

            {/* Service area */}
            <Reveal delay={0.2}>
              <div className="rounded-[var(--radius-card)] border border-line bg-elev p-5 shadow-[var(--shadow-card)]">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  Areas we serve in {region.short}
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {region.areas.map((area) => (
                    <li
                      key={area}
                      className="rounded-pill border border-line px-3 py-1 text-xs font-medium text-muted"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-xs leading-relaxed text-muted">{region.ship}</p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* How it works */}
        <Reveal delay={0.1}>
          <section className="mt-14" aria-labelledby="how-it-works">
            <h2
              id="how-it-works"
              className="max-w-[28ch] font-display text-[var(--step-h2)] font-bold leading-tight tracking-tight text-ink"
            >
              From first message to finished stairs
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {steps.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-[var(--radius-card)] border border-line bg-elev p-6 shadow-[var(--shadow-card)]"
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-cta-well text-brass">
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
