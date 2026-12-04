import {
  PencilRuler,
  Hammer,
  ArrowsIn,
  Phone,
  EnvelopeSimple,
  MapPin,
  ArrowUpRight,
  ShieldCheck,
} from "@phosphor-icons/react"
import { PrimaryButton, focusRing } from "../components/ui/Buttons"
import { Reveal } from "../components/ui/Reveal"
import { RegionSwitcher } from "../components/ui/RegionSwitcher"
import { ServiceAreas } from "../components/ui/ServiceAreas"
import { PageHero } from "../components/ui/Craft"
import { Link } from "react-router"
import { useRegion } from "../lib/region"
import { useSeo } from "../lib/seo"
import { cn } from "../lib/cn"

export function AboutPage() {
  const { region } = useRegion()

  useSeo({
    title: `About Stairs4U — custom stairs in ${region.short} | Stairs4U`,
    description: `Two decades of custom stairs, railings and hardwood flooring, built in Burlington, Ontario and Miami, Florida. ${region.install}`,
    path: "/about",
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

  const capabilities = [
    {
      icon: PencilRuler,
      title: "Design",
      text: "A drawing and a 3D concept before anything is cut, so you approve the stair you are going to get.",
    },
    {
      icon: Hammer,
      title: "Fabrication",
      text: "Stringers welded and treads milled in Burlington, by the crew that will fit them.",
    },
    {
      icon: ArrowsIn,
      title: "Installation",
      text: region.install,
    },
  ]

  return (
    <>
      <PageHero
        compact
        plain
        photo="/gallery/st-1.jpg"
        alt="Oak treads on a steel spine, photographed after fitting in a Burlington home"
        eyebrow="About"
        title="We build the whole stair"
        lead="Stairs4U designs, fabricates and installs custom stairs, railings and hardwood flooring out of Burlington, Ontario, with a second studio in Miami. The same crew draws it, welds it and fits the last tread."
      />

      <main className="mx-auto max-w-6xl px-4 pb-16 lg:px-8">
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
          {/* Editorial column */}
          <Reveal delay={0.05}>
            <div className="space-y-5">
              <h2 className="font-display text-xl font-bold tracking-tight text-ink">
                How the shop got here
              </h2>
              <p className="leading-relaxed text-muted">
                Stairs4U started as finish carpentry. The crew was laying hardwood and trim around the
                GTA, and the stair in every one of those houses was the piece letting the room down —
                thin treads, a stock railing, risers nobody had measured against each other.
              </p>
              <p className="leading-relaxed text-muted">
                So we began building the whole flight instead: steel bent in our own shop, treads milled
                on the same floor, railing drawn to suit. That is still how a job runs. The person who
                measures your opening is the person who welds the stringer and fits the guard, which is
                why the parts arrive already agreeing with each other.
              </p>
              <p className="leading-relaxed text-muted">
                Alongside stairs we refinish and install hardwood and laminate flooring, and we supply
                interior and exterior railings in wood, glass and metal, stainless posts and custom
                nosings included. Flooring work runs out of the Mississauga and Oakville stores.
              </p>

              <h3 className="pt-2 font-display text-lg font-bold tracking-tight text-ink">
                Burlington and Miami
              </h3>
              <p className="leading-relaxed text-muted">
                Burlington does the welding and the milling. Miami takes over for South Florida, where
                the hardware and the finish have to survive salt air: sealed end grain, stainless or
                powder-coated steel, details drawn to the Florida Building Code rather than the Ontario
                one. Two inspectors, two rulebooks, the same drawing.
              </p>
            </div>
          </Reveal>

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
                    <ShieldCheck size={20} weight="light" aria-hidden="true" />
                  </span>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Guarantees
                  </h3>
                </div>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                  <li>
                    <strong className="font-semibold text-ink">Satisfaction & durability</strong> —
                    stairs, floors and refinished surfaces, backed by the people who installed them.
                  </li>
                  <li>
                    <strong className="font-semibold text-ink">Code compliance</strong> —
                    designed and installed to Ontario Building Code and Florida Building Code
                    requirements, by trained professionals.
                  </li>
                </ul>
              </div>

              <div className="px-5 py-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                    Serving {region.short}
                  </h3>
                  <RegionSwitcher label="Choose your service region" />
                </div>
                <ServiceAreas region={region} className="mt-4" />
                <Link
                  to="/locations"
                  className={cn(
                    "mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brass hover:underline",
                    focusRing,
                  )}
                >
                  Both workshops and the full service area
                  <ArrowUpRight size={13} weight="light" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </Reveal>
        </div>

        {/* Capabilities */}
        <Reveal delay={0.1}>
          <section className="mt-14" aria-labelledby="what-we-do">
            <h2
              id="what-we-do"
              className="max-w-[28ch] font-display text-[var(--step-h2)] font-bold leading-tight tracking-tight text-ink"
            >
              From first sketch to finished stairs
            </h2>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-muted">
              Drawings, material choice, fabrication and the on-site fit all happen under one roof, so a
              change at one end is not a surprise at the other.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {capabilities.map(({ icon: Icon, title, text }) => (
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

        {/* CTA */}
        <Reveal delay={0.15}>
          <section className="mt-14" aria-labelledby="about-cta">
            <div className="flex flex-col items-start gap-5 rounded-[var(--radius-card)] border border-line bg-elev p-6 shadow-[var(--shadow-card)] sm:p-8 md:flex-row md:items-center md:justify-between">
              <div>
                <h2
                  id="about-cta"
                  className="font-display text-xl font-bold tracking-tight text-ink"
                >
                  Tell us about the space
                </h2>
                <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-muted">
                  The floor-to-floor height and a photo of the opening are usually all we need to say
                  what will fit and what it will cost.
                </p>
              </div>
              <Link to="/contact">
                <PrimaryButton>Contact us today</PrimaryButton>
              </Link>
            </div>
          </section>
        </Reveal>
      </main>
    </>
  )
}
