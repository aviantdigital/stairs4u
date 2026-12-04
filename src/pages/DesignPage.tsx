import { Link, useParams } from "react-router"
import { STAIRS } from "../data/stairs"
import { STRINGERS } from "../data/stringers"
import { STRINGER_DETAILS } from "../data/stringer-details"
import { cn } from "../lib/cn"
import { usePageTitle } from "../lib/usePageTitle"
import { Container } from "../components/layout/Container"
import { PrimaryLink, SecondaryLink, focusRing } from "../components/ui/Buttons"
import { PageHero } from "../components/ui/Craft"
import { StringerDetail } from "../components/design/StringerDetail"
import { NotFoundPage } from "./NotFoundPage"

// Mono-stringer designs share the stair photography; steel stringers have their own photo.
const MONO_PHOTOS: Record<string, { photo: string; alt: string }> = {
  "design-i": { photo: "/gallery/st-7a.jpg", alt: "Glass rail and open oak treads on a dark mono stringer" },
  "design-ii": { photo: "/st-11a.webp", alt: "Plate stringer stair with oak treads beside a piano" },
  "design-iii": { photo: "/st-12a.webp", alt: "Timber treads on a slim steel spine" },
  "design-iv": { photo: "/st-8a.webp", alt: "Offset spine stair with clear tread edge" },
  "design-v": { photo: "/gl-77.webp", alt: "Quarter turn stair with lit oak treads and glass rail" },
}

const ALL = [
  ...STAIRS.map((d) => ({ ...d, kind: "mono" as const })),
  ...STRINGERS.map((d) => ({ ...d, kind: "steel" as const })),
]

type Design = (typeof ALL)[number]

const designPhoto = (design: Design) =>
  design.kind === "mono" ? MONO_PHOTOS[design.id] : { photo: design.photo, alt: design.alt }

const OtherDesigns = ({ design }: { design: Design }) => {
  const siblings = ALL.filter((d) => d.kind === design.kind && d.id !== design.id)

  return (
    <section className="store-section">
      <Container>
        <h2 className="text-3xl sm:text-4xl">
          {design.kind === "mono" ? "Other mono-stringer designs" : "Other steel stringer designs"}
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siblings.map((sibling) => {
            const photo = designPhoto(sibling)
            return (
              <Link
                key={sibling.id}
                to={`/stairs/${sibling.id}`}
                className={cn("store-card lift group overflow-hidden", focusRing)}
              >
                <img
                  src={photo.photo}
                  alt={photo.alt}
                  width={400}
                  height={400}
                  loading="lazy"
                  className="store-zoom aspect-square w-full object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg">{sibling.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">{sibling.summary}</p>
                </div>
              </Link>
            )
          })}
        </div>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <PrimaryLink to="/contact" className="w-full justify-between sm:w-auto">
            Request a quote
          </PrimaryLink>
          <SecondaryLink to="/stairs" className="w-full justify-center sm:w-auto">
            All stairs
          </SecondaryLink>
        </div>
      </Container>
    </section>
  )
}

export const DesignPage = () => {
  const { designId } = useParams()
  const design = ALL.find((d) => d.id === designId)
  const detail = design ? STRINGER_DETAILS[design.id] : undefined
  usePageTitle(
    detail
      ? detail.seoTitle
      : design
        ? `${design.name} stair design | Stairs4U`
        : "Design not found | Stairs4U",
  )

  if (!design) return <NotFoundPage />

  // Designs with a written page of their own get the full product layout.
  if (detail) {
    return (
      <>
        <StringerDetail detail={detail} />
        <OtherDesigns design={design} />
      </>
    )
  }

  const photo = designPhoto(design)

  return (
    <>
      <PageHero
        compact
        plain
        photo={photo.photo}
        alt={photo.alt}
        eyebrow={design.kind === "mono" ? "Mono-stringer design" : "Steel stringer design"}
        title={design.name}
        lead={design.summary}
      />

      <Container className="store-section grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-3xl sm:text-4xl">
            {design.kind === "mono"
              ? `${design.name} — mono-stringer stair`
              : `${design.name} — engineered steel stringer`}
          </h2>
          <p className="mt-5 max-w-[58ch] leading-relaxed text-muted">
            {design.kind === "mono"
              ? `${design.name} is one of five mono-stringer stairs we build. A single steel spine, cut and welded to your floor heights, carries treads milled in whatever species you pick. The profile sets the look; your measurements set the shape.`
              : `${design.name} is one of nine steel stringer profiles. The profile decides how the stair lands, how the treads attach and where the railing fixes, so it gets drawn around your opening instead of ordered by number.`}
          </p>
          <p className="mt-4 max-w-[58ch] leading-relaxed text-muted">
            Each flight starts from a drawing or a site measure. Rise, run and landing are confirmed first,
            then the stringer is cut to those numbers. No kit and no adaptor plates.
          </p>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <img
            src={photo.photo}
            alt={photo.alt}
            width={800}
            height={1000}
            className="aspect-[4/5] w-full border border-line object-cover"
          />
        </div>
      </Container>

      <section className="store-section">
        <Container>
          <h2 className="text-3xl sm:text-4xl">How it works, what you get</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            <div>
              <h3 className="text-xl">Where it fits</h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                <li>Open-plan living spaces and double-height entrances</li>
                <li>Loft and mezzanine access</li>
                <li>Renovations replacing a closed timber stair</li>
                <li>New builds where the stair is the centrepiece</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl">What defines it</h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                <li>{design.summary}</li>
                <li>Steel stringer fabricated to your floor-to-floor height</li>
                <li>Solid timber treads from our tread shop, any species</li>
                <li>Glass, steel or no railing — quoted to match</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl">Why it works</h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                <li>One engineered structure, quoted as a full stair</li>
                <li>Treads and stringer ordered together, so finishes match</li>
                <li>Open risers keep light moving through the room</li>
                <li>Built to code for your jurisdiction</li>
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <OtherDesigns design={design} />
    </>
  )
}
