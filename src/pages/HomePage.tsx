import { useEffect, useRef } from "react"
import { motion, useReducedMotion } from "motion/react"
import { Clock, Ruler, ArrowsOut, ShieldCheck } from "@phosphor-icons/react"
import {
  SPECIES,
  productPath,
  type SpeciesId,
  type ThicknessInches,
} from "../data/catalog"
import { Link } from "react-router"
import { SITE_NAME, SITE_URL, useSeo } from "../lib/seo"
import { useRegion } from "../lib/region"
import { REGION_LIST, MARKETS } from "../data/locations"
import { cn } from "../lib/cn"
import { Container } from "../components/layout/Container"
import { PrimaryLink, SecondaryLink, focusRing } from "../components/ui/Buttons"
import { Reveal } from "../components/ui/Reveal"
import { ProductCard } from "../components/ui/ProductCard"
import { ScrollRow } from "../components/ui/ScrollRow"
import { GoogleReviewsBadge } from "../components/ui/GoogleReviewsBadge"
import "../styles/standard.css"

const standards = [
  {
    icon: Clock,
    title: "Roughly two weeks",
    body: "Unfinished treads leave the shop in about two weeks. Stained work takes closer to three.",
  },
  {
    icon: Ruler,
    title: "Cut to order",
    body: "Nothing is milled ahead. Length and width come off your drawing and the board gets cut once.",
  },
  {
    icon: ArrowsOut,
    title: "Six faces finished",
    body: "Top, bottom, both edges and both ends, with the nose eased so it never catches a sock.",
  },
  {
    icon: ShieldCheck,
    title: "HomeStars verified",
    body: "A reviewed shop behind every tread and every stair that leaves it.",
  },
]

const specs = [
  {
    label: "Solid faces",
    body: "A solid wear face top and bottom over a glued strip core, so a thick tread stays flat.",
  },
  {
    label: "Sizing",
    body: "36 to 60 in long, 10-1/2 to 12-1/2 in deep, 2 to 6 in thick.",
  },
  {
    label: "Sanding",
    body: "Every face and edge, then a 1/8 in round nose cut in the wear face.",
  },
  {
    label: "Finishing",
    body: "Raw, sealed, or stained to a sample you post us.",
  },
]

const sampleThickness = 3 satisfies ThicknessInches

const speciesFromCatalog = (id: SpeciesId) => {
  const species = SPECIES.find((item) => item.id === id)
  if (!species) throw new Error(`Unknown species: ${id}`)
  return species
}

const speciesTones: {
  id: string
  title: string
  line: string
  ids: SpeciesId[]
}[] = [
  {
    id: "pale",
    title: "Pale & light",
    line: "Birch, maple, ash, and both white oaks are the light faces, with fine or open grain.",
    ids: ["birch", "maple", "white-oak", "quartersawn", "ash"],
  },
  {
    id: "warm",
    title: "Warm & mid",
    line: "American cherry, red oak, hickory, and teak sit mid-range, with a warmer cast.",
    ids: ["american-cherry", "red-oak", "hickory", "teak"],
  },
  {
    id: "deep",
    title: "Deep & rich",
    line: "Walnut through tigerwood: darker heartwood and the denser tropical hardwoods.",
    ids: ["walnut", "mahogany", "sapele", "brazilian-cherry", "cumaru", "tigerwood"],
  },
]

const heroShade =
  "[text-shadow:0_1px_10px_rgb(0_0_0/0.45)] md:[text-shadow:0_1px_6px_rgb(0_0_0/0.35)]"

export const HomePage = () => {
  const reduce = useReducedMotion()
  const { region, regionId, setRegion } = useRegion()

  useSeo({
    title: "Stairs4U — Custom stairs & solid wood treads, Ontario and Miami",
    description:
      "Mono stringer stairs, engineered steel stringers and solid wood treads from 2 to 6 in, built in Burlington, Ontario and installed across the GTA and South Florida.",
    path: "/",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: SITE_NAME,
          url: SITE_URL,
          logo: `${SITE_URL}/brand/stairs4u-mark-square.png`,
          description:
            "Custom mono stringer stairs, engineered steel stringers, solid wood stair treads and railings, built in Burlington, Ontario and Miami, Florida.",
          areaServed: REGION_LIST.flatMap((market) =>
            market.areas.map((name) => ({ "@type": "City", name })),
          ),
          knowsAbout: [
            "custom staircase construction",
            "mono stringer stairs",
            "solid wood stair treads",
            "stair railing and glass guards",
            "Ontario Building Code stair compliance",
            "Florida Building Code stair compliance",
          ],
        },
        {
          "@type": "WebSite",
          "@id": `${SITE_URL}/#website`,
          url: SITE_URL,
          name: SITE_NAME,
          inLanguage: region.htmlLang,
          publisher: { "@id": `${SITE_URL}/#organization` },
        },
      ],
    },
  })

  const heroVideoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const video = heroVideoRef.current
    if (!video) return
    video.muted = true
    const start = () => {
      const playing = video.play()
      if (playing && typeof playing.catch === "function") playing.catch(() => {})
    }
    start()
    document.addEventListener("visibilitychange", start)
    return () => document.removeEventListener("visibilitychange", start)
  }, [reduce])

  const step = (index: number) =>
    reduce
      ? undefined
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay: 0.08 * index, ease: [0.16, 1, 0.3, 1] as const },
        }

  return (
    <>
      <section
        aria-labelledby="home-hero-title"
        data-header-tone="light"
        className="grain-wrap relative flex min-h-[clamp(420px,72vh,760px)] items-end overflow-hidden text-white"
      >
        {reduce ? (
          <img
            src="/st-12a.webp"
            alt="Open oak treads on a black steel spine, with a glass rail, in a bright kitchen"
            width={1600}
            height={1067}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
          />
        ) : (
          <video
            ref={heroVideoRef}
            className="absolute inset-0 h-full w-full object-cover object-[center_42%]"
            src="/video/stairs-hero-web.mp4"
            poster="/video/stairs-hero-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            tabIndex={-1}
            aria-hidden="true"
          />
        )}
        <div className="hero-scrim" aria-hidden="true" />
        <div className="grain grain-abs" aria-hidden="true" />
        <Container className="relative z-10 w-full pb-24 pt-[calc(8.4rem+env(safe-area-inset-top,0px))] lg:pb-16">
          <motion.p {...step(0)} className={cn("eyebrow text-white", heroShade)}>
            Solid hardwood treads &middot; {region.chip}
          </motion.p>
          <motion.h1
            {...step(1)}
            id="home-hero-title"
            className={cn(
              "mt-3 max-w-[12ch] text-[clamp(2.8rem,7vw,5.6rem)] font-bold leading-[0.98] tracking-[-0.045em] text-white",
              heroShade,
            )}
          >
            Thick treads
            <br />
            for floating stairs.
          </motion.h1>
          <motion.p {...step(2)} className={cn("mt-5 max-w-[42ch] text-base leading-relaxed text-white md:text-lg", heroShade)}>
            Oak, walnut or ash, two to six inches thick, finished on every face before it ships.
          </motion.p>
          <motion.div {...step(3)} className="mt-8 flex flex-wrap items-center gap-3">
            <PrimaryLink to="/treads">Shop treads</PrimaryLink>
            <SecondaryLink to="/contact" className="hero-quote-btn">
              Request a quote
            </SecondaryLink>
          </motion.div>
          <motion.div {...step(4)} className="hero-verified mt-9 md:mt-11">
            <div className="hv-brand">
              <img
                src="/Home-Stars-Certified.webp"
                alt="HomeStars verified"
                width={320}
                height={320}
                className="hv-brand-img"
              />
              <p className="hv-brand-label">HomeStars verified</p>
            </div>
            <span className="hero-trust-rule" aria-hidden="true" />
            <GoogleReviewsBadge />
          </motion.div>
        </Container>

      </section>

      <section className="species-field py-16 sm:py-24" aria-labelledby="wood-species-title">
        <Container>
          <Reveal className="species-intro">
            <h2 id="wood-species-title" className="species-title">
              Wood species
            </h2>
            <p className="species-lede">Fifteen hardwoods, each photographed from the tread itself.</p>
          </Reveal>

          <div className="mt-14 flex flex-col gap-16 sm:mt-20 sm:gap-24">
            {speciesTones.map((tone) => (
              <Reveal key={tone.id}>
                <div>
                    <div className="species-group-head">
                      <h3 className="species-group-title">{tone.title}</h3>
                      <p className="species-group-line">{tone.line}</p>
                    </div>
                    <div className="min-w-0">
                      <ScrollRow label={tone.title}>
                        {tone.ids.map((id) => {
                          const species = speciesFromCatalog(id)
                          return (
                            <ProductCard
                              key={species.id}
                              species={species}
                              thickness={sampleThickness}
                            />
                          )
                        })}
                      </ScrollRow>
                    </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="species-close">
            <p className="species-close-title">Size it to your own opening.</p>
            <p className="species-lede">
              Starts you on 3 in white oak. Each sample above opens the same page with its own wood in it.
            </p>
            <PrimaryLink className="species-cta" to={productPath("white-oak", sampleThickness)}>
              Configure your tread
            </PrimaryLink>
          </Reveal>
        </Container>
      </section>

      <section className="std-band" aria-labelledby="why-stairs4u-title">
        <Container>
          <Reveal>
            <div className="std-head">
              <div>
                <p className="std-kicker">The Stairs4U standard</p>
                <h2 id="why-stairs4u-title" className="std-title">
                  Thick stock, milled for <em>your</em> stair.
                </h2>
              </div>
              <div>
                <p className="std-lede">
                  Each tread is milled from solid hardwood to the size your stair needs, then finished on
                  all six faces and out the door in about two weeks.
                </p>
                <div className="std-actions">
                  <PrimaryLink to="/treads">Shop treads</PrimaryLink>
                  <SecondaryLink to="/about">See the shop</SecondaryLink>
                </div>
                <p className="std-footnote">
                  Sizes that aren't on the list are normal work. Give us the opening and we cut to it.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <ol className="std-grid">
              {standards.map((item, index) => (
                <li key={item.title} className="std-item">
                  <span className="std-num">{String(index + 1).padStart(2, "0")}</span>
                  <div className="std-item-head">
                    <span className="std-icon">
                      <item.icon size={16} weight="light" aria-hidden="true" />
                    </span>
                    <h3 className="std-item-title">{item.title}</h3>
                  </div>
                  <p className="std-item-body">{item.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal>
            <div className="std-shop">
              <figure className="std-shop-figure">
                <img
                  src="/st-11a.webp"
                  alt="A finished Stairs4U stair with open hardwood treads and a glass railing"
                  width={2000}
                  height={1500}
                  loading="lazy"
                />
                <figcaption className="std-shop-cap">From the shop floor</figcaption>
              </figure>
              <div className="std-shop-copy">
                <p className="std-kicker">In every order</p>
                <h3 className="std-shop-title">The same four things, on every tread.</h3>
                <dl className="std-specs">
                  {specs.map((spec) => (
                    <div key={spec.label} className="std-spec">
                      <dt>{spec.label}</dt>
                      <dd>{spec.body}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="std-cta">
              <div className="std-cta-copy">
                <p className="std-kicker">Start with a drawing</p>
                <h3 className="std-cta-title">
                  Send a sketch — we price the <em>whole</em> stair.
                </h3>
                <p className="std-cta-line">
                  Treads, stringers and railing are quoted together, so the numbers arrive already knowing
                  they have to meet on site.
                </p>
              </div>
              <div className="std-cta-side">
                <div className="std-cta-buttons">
                  <PrimaryLink to="/contact">Request a quote</PrimaryLink>
                  <SecondaryLink to="/treads">Shop treads</SecondaryLink>
                </div>
                <p className="std-cta-verified">
                  <img
                    src="/Home-Stars-Certified.webp"
                    alt="HomeStars verified"
                    width={320}
                    height={320}
                    loading="lazy"
                  />
                  Verified on HomeStars
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-line bg-elev/40 py-14 sm:py-20" aria-labelledby="markets-title">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow text-brass">Two markets</p>
                <h2
                  id="markets-title"
                  className="mt-2 max-w-[26ch] font-display text-[var(--step-h2)] font-bold leading-tight tracking-tight text-ink"
                >
                  One bench, two building codes.
                </h2>
              </div>
              <p className="max-w-[44ch] text-sm leading-relaxed text-muted">
                {MARKETS} — two workshops, two building codes. The drawings and the sanding are the
                same; the steel, the finish and the rulebook come from wherever the stair lands.
              </p>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {REGION_LIST.map((market) => {
              const active = market.id === regionId
              return (
                <Reveal key={market.id}>
                  <div
                    className={cn(
                      "flex h-full flex-col rounded-[var(--radius-card)] border bg-canvas p-6 shadow-[var(--shadow-card)]",
                      active ? "border-brass/45" : "border-line",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-display text-lg font-bold tracking-tight text-ink">{market.name}</h3>
                      {active ? (
                        <span className="rounded-pill border border-brass/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-brass">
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
                    <p className="mt-3 text-sm leading-relaxed text-muted">{market.install}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{market.ship}</p>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                      {market.place} &middot; {market.hub}
                    </p>
                    <div className="mt-auto flex flex-wrap items-center gap-4 pt-5">
                      <PrimaryLink to="/contact">Request a quote</PrimaryLink>
                      <Link
                        to="/locations"
                        className={cn("text-sm font-semibold text-ink underline decoration-line underline-offset-4 hover:text-brass", focusRing)}
                      >
                        See the service area
                      </Link>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

    </>
  )
}
