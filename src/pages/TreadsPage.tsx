import { useEffect, useRef } from "react"
import { Link, useParams, useSearchParams } from "react-router"
import {
  SPECIES,
  THICKNESSES,
  productById,
  thicknessFromParam,
  type ThicknessInches,
} from "../data/catalog"
import { cn } from "../lib/cn"
import { usePageTitle } from "../lib/usePageTitle"
import { useRegion } from "../lib/region"
import { Container } from "../components/layout/Container"
import { PrimaryLink, focusRing } from "../components/ui/Buttons"
import { PageHero, SpeciesMarquee } from "../components/ui/Craft"
import { ProductCard } from "../components/ui/ProductCard"
import { ScrollRow } from "../components/ui/ScrollRow"

const RESULTS_ID = "tread-list"

const scrollToResults = () => {
  const node = document.getElementById(RESULTS_ID)
  if (!node) return
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  node.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
}

const chipClass = (selected: boolean) =>
  cn(
    "inline-flex min-h-11 shrink-0 items-center rounded-full px-3.5 text-sm font-medium transition-[transform,background-color,color] duration-300 active:scale-[0.98]",
    focusRing,
    selected ? "bg-cta text-on-cta" : "bg-elev text-ink ring-1 ring-inset ring-line hover:-translate-y-px hover:ring-brass",
  )

export const TreadsPage = () => {
  const { region } = useRegion()
  const { speciesId } = useParams()
  const [search, setSearch] = useSearchParams()
  const species = speciesId ? productById(speciesId) : undefined
  const thickness = thicknessFromParam(search.get("thickness") ?? undefined)
  const listing = Boolean(species || thickness)
  const landed = useRef(true)
  usePageTitle(species ? `${species.name} treads | Stairs4U` : "Treads | Stairs4U")

  // A wood chip filters the list below. Move to those products instead of
  // leaving the shopper up at the hero.
  useEffect(() => {
    if (landed.current) {
      landed.current = false
      return
    }
    scrollToResults()
  }, [speciesId])

  if (speciesId && !species) {
    return (
      <>
        <PageHero
          compact
          photo="/photos/treads/hickory.jpg"
          alt="Hickory tread"
          texture="/textures/wood/oak_veneer_01_diff.jpg"
          textureAlt="Oak veneer grain"
          eyebrow="Treads"
          title="Page not found"
          lead="That one isn't in the shop's list yet."
        >
          <PrimaryLink to="/treads">Shop treads</PrimaryLink>
        </PageHero>
      </>
    )
  }

  const speciesList = species ? [species] : SPECIES
  const thicknessList = thickness ? [thickness] : THICKNESSES
  const heroPhoto = species ? `/photos/treads/${species.id}.jpg` : "/photos/treads/white-oak.jpg"
  const heroAlt = species ? `${species.name} solid-wood tread` : "White oak tread with pale open grain"

  const handleThickness = (inches: ThicknessInches | null) => {
    const next = new URLSearchParams(search)
    if (inches === null) next.delete("thickness")
    else next.set("thickness", String(inches))
    setSearch(next)
  }

  const cards = listing
    ? speciesList.flatMap((item) => thicknessList.map((cut) => ({ item, cut: cut.inches })))
    : SPECIES.map((item) => ({ item, cut: null as ThicknessInches | null }))

  return (
    <>
      <PageHero
        compact
        photo={heroPhoto}
        alt={heroAlt}
        texture={species?.id === "walnut" ? "/textures/wood/walnut_veneer_diff.jpg" : "/textures/wood/white_oak_veneer_diff.jpg"}
        textureAlt={species?.id === "walnut" ? "Walnut veneer grain" : "White oak veneer grain"}
        eyebrow="The tread shop"
        title={species ? `${species.name} treads` : thickness ? `${thickness.label} treads` : "Treads"}
        lead={`Thick treads, sold by wood and thickness. Faces, edges and ends are sanded and the nose eased before anything leaves the shop. ${region.ship}`}
      >
        <PrimaryLink to="/contact">Request a quote</PrimaryLink>
      </PageHero>
      <SpeciesMarquee />
      <section className="store-section">
        <Container>

          <div className="scroll-row -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            <Link
              to={thickness ? `/treads?thickness=${thickness.inches}#${RESULTS_ID}` : `/treads#${RESULTS_ID}`}
              className={chipClass(!species)}
              aria-current={!species ? "page" : undefined}
              onClick={() => {
                if (!species) scrollToResults()
              }}
            >
              All woods
            </Link>
            {SPECIES.map((item) => (
              <Link
                key={item.id}
                to={
                  thickness
                    ? `/treads/${item.id}?thickness=${thickness.inches}#${RESULTS_ID}`
                    : `/treads/${item.id}#${RESULTS_ID}`
                }
                className={chipClass(item.id === species?.id)}
                aria-current={item.id === species?.id ? "page" : undefined}
                onClick={() => {
                  if (item.id === species?.id) scrollToResults()
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Thickness">
            <button type="button" className={chipClass(!thickness)} aria-pressed={!thickness} onClick={() => handleThickness(null)}>
              All thicknesses
            </button>
            {THICKNESSES.map((item) => (
              <button
                key={item.inches}
                type="button"
                className={chipClass(item.inches === thickness?.inches)}
                aria-pressed={item.inches === thickness?.inches}
                onClick={() => handleThickness(item.inches)}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div id={RESULTS_ID} className="mt-12 min-w-0 scroll-mt-32">
            <ScrollRow label="Treads">
              {cards.map((card) => (
                <ProductCard
                  key={card.cut ? `${card.item.id}-${card.cut}` : card.item.id}
                  species={card.item}
                  thickness={card.cut ?? 2}
                />
              ))}
            </ScrollRow>
          </div>
        </Container>
      </section>
    </>
  )
}
