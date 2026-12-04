import {
  ArrowUpRight,
  Check,
  Clock,
  EnvelopeSimple,
  MapPin,
  Phone,
  SealCheck,
  Snowflake,
  Sun,
  Truck,
} from "@phosphor-icons/react"
import { PageHero } from "../components/ui/Craft"
import { PrimaryLink, focusRing } from "../components/ui/Buttons"
import { Reveal } from "../components/ui/Reveal"
import { ServiceAreas } from "../components/ui/ServiceAreas"
import { REGION_LIST } from "../data/locations"
import { SITE_NAME, SITE_URL, useSeo } from "../lib/seo"
import { useRegion } from "../lib/region"
import { cn } from "../lib/cn"

const regionIcon = { ontario: Snowflake, florida: Sun } as const

export const LocationsPage = () => {
  const { region, setRegion } = useRegion()

  useSeo({
    title: "Locations — Ontario, Canada & Miami, Florida | Stairs4U",
    description:
      "Stairs4U fabricates in Burlington, Ontario and works out of a Miami studio for South Florida. Custom mono stringer stairs, solid wood treads and railings in two markets.",
    path: "/locations",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": REGION_LIST.map((market) => ({
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#${market.id}`,
        name: `${SITE_NAME} — ${market.name}`,
        url: `${SITE_URL}/locations`,
        telephone: market.phoneHref.replace("tel:", ""),
        email: market.email,
        priceRange: "$$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: market.addressLines[0],
          addressLocality: market.addressLines[1].split(",")[0],
          addressRegion: market.regionCode,
          postalCode: market.addressLines[1].match(/[A-Z0-9]{3,7}$/)?.[0] ?? "",
          addressCountry: market.countryCode,
        },
        areaServed: market.areas.map((name) => ({ "@type": "City", name })),
        openingHours: market.hours.map((slot) => `${slot.day} ${slot.time}`),
      })),
    },
  })

  return (
    <>
      <PageHero
        compact
        plain
        photo="/gallery/st-7a.jpg"
        alt="Solid wood stair treads being fitted on a steel stringer staircase"
        eyebrow="Locations"
        title="Two shops, two climates."
        lead="Steel is bent and wood is milled in Burlington, Ontario. The Miami studio handles South Florida, where the codes, the hardware and the finishes all have to live with salt air."
      />

      <main className="mx-auto max-w-6xl px-4 pb-16 lg:px-8">
        <Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {REGION_LIST.map((market) => {
              const active = market.id === region.id
              const Icon = regionIcon[market.id]
              return (
                <section
                  key={market.id}
                  aria-labelledby={`market-${market.id}`}
                  className={cn(
                    "flex flex-col rounded-[var(--radius-card)] border bg-elev p-6 shadow-[var(--shadow-card)] transition-[border-color,box-shadow] duration-300 sm:p-7",
                    active ? "border-brass/45" : "border-line",
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-lg bg-cta-well text-brass">
                        <Icon size={20} weight="light" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 id={`market-${market.id}`} className="font-display text-xl font-bold tracking-tight text-ink">
                          {market.name}
                        </h2>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{market.place}</p>
                      </div>
                    </div>
                    {active ? (
                      <span className="flex items-center gap-1 rounded-pill border border-brass/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-brass">
                        <Check size={11} weight="bold" aria-hidden="true" />
                        Selected
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setRegion(market.id)}
                        className={cn(
                          "min-h-9 rounded-pill border border-line px-3 text-xs font-semibold text-muted transition-colors duration-200 hover:border-brass/50 hover:text-ink",
                          focusRing,
                        )}
                      >
                        Shop {market.short}
                      </button>
                    )}
                  </div>

                  <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        <MapPin size={14} weight="light" aria-hidden="true" />
                        Address
                      </dt>
                      <dd className="mt-1 leading-relaxed text-ink">
                        {market.addressLines[0]}
                        <br />
                        {market.addressLines[1]}
                        <a
                          href={`https://maps.google.com/?q=${encodeURIComponent(market.maps)}`}
                          target="_blank"
                          rel="noreferrer noopener"
                          className={cn("ml-2 inline-flex items-center gap-1 text-xs font-semibold text-brass hover:underline", focusRing)}
                        >
                          Map
                          <ArrowUpRight size={12} weight="light" aria-hidden="true" />
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        <Phone size={14} weight="light" aria-hidden="true" />
                        Phone
                      </dt>
                      <dd className="mt-1">
                        <a href={market.phoneHref} className={cn("font-medium text-ink hover:text-brass", focusRing)}>
                          {market.phone}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        <EnvelopeSimple size={14} weight="light" aria-hidden="true" />
                        Email
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={`mailto:${market.email}`}
                          className={cn("font-medium text-ink hover:text-brass", focusRing)}
                        >
                          {market.email}
                        </a>
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                        <Clock size={14} weight="light" aria-hidden="true" />
                        Hours
                      </dt>
                      <dd className="mt-1 space-y-1 leading-relaxed text-muted">
                        {market.hours.map((slot) => (
                          <p key={slot.day} className="flex items-baseline justify-between gap-4">
                            <span>{slot.day}</span>
                            <span className="font-medium text-ink">{slot.time}</span>
                          </p>
                        ))}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 space-y-2 border-t border-line pt-5 text-sm leading-relaxed text-muted">
                    <p>
                      <strong className="font-semibold text-ink">Build.</strong> {market.build}
                    </p>
                    <p>
                      <strong className="font-semibold text-ink">Install.</strong> {market.install}
                    </p>
                    <p>
                      <strong className="font-semibold text-ink">Delivery.</strong> {market.ship}
                    </p>
                    <p>
                      <strong className="font-semibold text-ink">Code.</strong> {market.code}
                    </p>
                  </div>

                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Service area</p>
                    {market.areaGroups ? (
                      <ServiceAreas region={market} className="mt-3" />
                    ) : (
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {market.areas.map((area) => (
                          <li
                            key={area}
                            className="rounded-pill border border-line px-2.5 py-1 text-[11px] font-medium text-muted"
                          >
                            {area}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-auto pt-6">
                    <PrimaryLink to="/contact" className="w-full justify-between">
                      Request a quote in {market.short}
                    </PrimaryLink>
                  </div>
                </section>
              )
            })}
          </div>
        </Reveal>

        {/* Cross-border logistics */}
        <Reveal>
          <section
            aria-labelledby="cross-border"
            className="mt-12 grid gap-6 rounded-[var(--radius-card)] border border-line bg-elev p-6 shadow-[var(--shadow-card)] sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
          >
            <div>
              <h2 id="cross-border" className="font-display text-2xl font-bold tracking-tight text-ink">
                Building in one market, living in the other
              </h2>
              <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-muted">
                Plenty of our clients split the year between Ontario and Florida. One team handles
                both addresses, so the stair in the Miami condo and the stair in the Muskoka house
                come off the same drawings — and the finishes match.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-canvas p-4">
                <Truck size={20} weight="light" aria-hidden="true" className="text-brass" />
                <h3 className="mt-2 text-sm font-semibold text-ink">Treads cross the border</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  Solid-wood treads ship crated from Burlington to any US state. Checkout rates
                  the delivery ZIP code, brokerage included. Canadian-milled treads enter duty-free
                  under CUSMA.
                </p>
              </div>
              <div className="rounded-xl border border-line bg-canvas p-4">
                <SealCheck size={20} weight="light" aria-hidden="true" className="text-brass" />
                <h3 className="mt-2 text-sm font-semibold text-ink">Codes drawn per market</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">
                  Rise, run, guard height and glazing are detailed to the Ontario Building Code or the
                  Florida Building Code — whichever the permit is pulled under.
                </p>
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <p className="mt-10 max-w-[62ch] text-sm leading-relaxed text-muted">
            Somewhere else entirely? Treads travel anywhere; full stair installs stay within a
            reasonable drive of Burlington or Miami.
          </p>
        </Reveal>
      </main>
    </>
  )
}
