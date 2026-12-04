import { ArrowRight } from "@phosphor-icons/react"
import { Link } from "react-router"
import { DesignConfigurations } from "../components/design/DesignConfigurations"
import { STRINGERS } from "../data/stringers"
import { Container } from "../components/layout/Container"
import { PrimaryLink, focusRing } from "../components/ui/Buttons"
import { PageHero } from "../components/ui/Craft"
import { Reveal } from "../components/ui/Reveal"
import { usePageTitle } from "../lib/usePageTitle"
import { cn } from "../lib/cn"

const SectionHead = ({
  index,
  kicker,
  title,
  lede,
}: {
  index: string
  kicker: string
  title: string
  lede?: string
}) => (
  <div className="max-w-[46ch]">
    <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-brass">
      <span className="tabular-nums" aria-hidden="true">
        {index}
      </span>
      <span aria-hidden="true" className="h-px w-8 bg-line" />
      <span>{kicker}</span>
    </p>
    <h2 className="mt-4 text-3xl sm:text-4xl md:text-[2.6rem]">{title}</h2>
    {lede && <p className="mt-4 leading-relaxed text-muted">{lede}</p>}
  </div>
)

type Shot = {
  src: string
  alt: string
  caption: string
  span: string
}

/**
 * Glass-rail mono-beam stairs only. Spans pack on a 6-column phone grid and
 * a 12-column desktop grid: a tall tile, two beside it, a row of three, then
 * two wide tiles.
 */
const shots: Shot[] = [
  {
    src: "/gallery/st-7a.jpg",
    alt: "Floating oak treads on a dark mono stringer with a glass rail in a double-height room",
    caption: "Double height",
    span: "col-span-6 row-span-2 lg:col-span-7",
  },
  {
    src: "/gallery/st-11a.jpg",
    alt: "Oak treads on a steel mono stringer with a glass rail beside a piano",
    caption: "Oak treads",
    span: "col-span-3 lg:col-span-5",
  },
  {
    src: "/gallery/st-8a.jpg",
    alt: "Open oak treads on a central steel mono stringer with a glass rail",
    caption: "Center spine",
    span: "col-span-3 lg:col-span-5",
  },
  {
    src: "/gallery/st-6.jpg",
    alt: "Glass rail and open oak treads on a dark mono stringer",
    caption: "Glass rail",
    span: "col-span-2 lg:col-span-4",
  },
  {
    src: "/gallery/st-4.jpg",
    alt: "Oak open-riser stair on a center stringer with a glass rail beside the kitchen",
    caption: "Kitchen",
    span: "col-span-2 lg:col-span-4",
  },
  {
    src: "/gl-77.webp",
    alt: "Lit oak treads on a mono stringer with a glass rail",
    caption: "Lit treads",
    span: "col-span-2 lg:col-span-4",
  },
  {
    src: "/gallery/st-3-1.jpg",
    alt: "Light oak treads on a wood mono stringer with a glass rail",
    caption: "Wood spine",
    span: "col-span-3 lg:col-span-6",
  },
  {
    src: "/gallery/st-12a.jpg",
    alt: "Timber treads on a slim black mono stringer with a glass rail",
    caption: "Slim spine",
    span: "col-span-3 lg:col-span-6",
  },
]

const featured = [
  {
    title: "Custom staircase renovation",
    note: "A full rebuild in Burlington — new stringer, new treads, fitted by the same crew that drew it.",
    href: "/about",
    image: "/gl-77.webp",
    alt: "Lit oak treads on a mono stringer with a glass rail",
  },
  {
    title: "Glass rail beside the kitchen",
    note: "Oak treads and a glass guard, open to the dining room so the flight stays part of the room.",
    href: "/blog/stair-railing-guide-ontario",
    image: "/gallery/st-4.jpg",
    alt: "Oak open-riser stair with a glass railing beside a dining room",
  },
  {
    title: "Floating treads, double height",
    note: "A straight flight in a tall room, with the steel kept dark and the treads left light.",
    href: "/stairs/new-york",
    image: "/gallery/st-7a.jpg",
    alt: "Floating oak treads on a dark steel stringer in a double-height living room",
  },
]

const moreWork = [
  {
    label: "Open riser stairs",
    note: "Floating treads, and what an open flight has to clear.",
    to: "/blog/open-riser-stairs-ontario",
  },
  {
    label: "Glass and modern railings",
    note: "Glass guards, steel, and the heights we quote with the stair.",
    to: "/blog/stair-railing-guide-ontario",
  },
  {
    label: "Curved and spiral flights",
    note: "A turn or a spiral is drawn from the opening. Send the measure.",
    to: "/contact",
  },
  {
    label: "Steel stringer profiles",
    note: "Nine spines, including the New York, Chicago and Seattle layouts.",
    to: "/stairs",
  },
  {
    label: "Hardwood treads and floors",
    note: "Fifteen species, milled for the stair and the floor beside it.",
    to: "/treads",
  },
  {
    label: "Nosings and transitions",
    note: "Where the hardwood floor meets the top step.",
    to: "/blog/hardwood-floor-to-stair-transition",
  },
]

const projectCardClass =
  "group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-elev shadow-[var(--shadow-card)] transition-[box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"

const ProjectCard = ({ project }: { project: (typeof featured)[number] }) => {
  const body = (
    <>
      <img
        src={project.image}
        alt={project.alt}
        loading="lazy"
        className="aspect-[16/10] w-full border-b border-line object-cover"
      />
      <div className="flex flex-1 flex-col p-5">
          <h3 className="flex items-center gap-1.5 text-lg">
          {project.title}
          <ArrowRight size={15} weight="light" aria-hidden="true" className="text-brass" />
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.note}</p>
      </div>
    </>
  )
  return (
    <Link to={project.href} className={cn(projectCardClass, focusRing)}>
      {body}
    </Link>
  )
}

const designs = [
  STRINGERS.find((design) => design.id === "new-york")!,
  ...STRINGERS.filter((design) => design.id !== "new-york"),
]

export function PortfolioPage() {
  usePageTitle("Portfolio | Stairs4U")

  return (
    <article>
      <PageHero
        compact
        plain
        priority
        photo="/gallery/st-6.jpg"
        alt="Glass rail and open oak treads on a dark mono stringer"
        eyebrow="Portfolio"
        title="Our work, built to last"
        lead="Stairs, railings and floors drawn, welded and fitted by the same crew. The New York profile is the one we show in full — the rest of the work sits here, by room rather than by catalogue."
      />

      <section className="store-section">
        <Container>
          <SectionHead
            index="01"
            kicker="Gallery"
            title="Recent stairs, in the room"
            lede="Glass rails and mono-beam stairs, photographed in the room. A wide flight and a closer view share the same wall."
          />
          <ul className="mt-10 grid grid-cols-6 auto-rows-[120px] gap-3 sm:auto-rows-[160px] lg:grid-cols-12 lg:auto-rows-[180px]">
            {shots.map((shot) => (
              <li key={shot.src} className={cn("group relative min-h-0 overflow-hidden rounded-[var(--radius-card)] border border-line", shot.span)}>
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-1.5 left-1.5 whitespace-nowrap rounded-full bg-white/92 px-1.5 py-0.5 text-[10px] font-semibold uppercase leading-none tracking-[0.04em] text-[#171717] sm:bottom-3 sm:left-3 sm:px-3 sm:py-1.5 sm:text-[11px] sm:tracking-[0.14em]">
                  {shot.caption}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="scroll-mt-28 border-y border-line bg-warm py-[clamp(4rem,7vw,6.5rem)]">
        <Container>
          <SectionHead
            index="02"
            kicker="Projects"
            title="Three builds, start to finish"
            lede="The jobs people ask to see first. Each one was measured on site, then built to that opening."
          />
          <ul className="mt-10 grid gap-5 lg:grid-cols-3">
            {featured.map((project, index) => (
              <li key={project.title}>
                <Reveal className="h-full" delay={index * 0.04}>
                  <ProjectCard project={project} />
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="store-section">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead
              index="03"
              kicker="Designs"
              title="The profiles behind the photos"
              lede="New York is the recessed-tread mono stringer — the tread drops over the spine and the fixing disappears. The other eight profiles are the same shop, a different joint."
            />
            <PrimaryLink to="/stairs/new-york" className="w-full justify-between sm:w-auto">
              Open the New York page
            </PrimaryLink>
          </div>
          <ul className="mt-10 grid grid-cols-6 gap-4 lg:grid-cols-12">
            {designs.map((design) => {
              const lead = design.id === "new-york"
              return (
                <li key={design.id} className={lead ? "col-span-6 lg:col-span-6 lg:row-span-2" : "col-span-3 lg:col-span-3"}>
                  <Link
                    to={`/stairs/${design.id}`}
                    className={cn(
                      "group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-elev shadow-[var(--shadow-card)] transition-[box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]",
                      focusRing,
                    )}
                  >
                    <img
                      src={design.photo}
                      alt={design.alt}
                      loading="lazy"
                      className={cn("w-full object-cover", lead ? "aspect-[4/3] lg:aspect-auto lg:min-h-64 lg:flex-1" : "aspect-square")}
                    />
                    <div className="p-4">
                      <h3 className={lead ? "text-2xl" : "text-lg"}>{design.name}</h3>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{design.summary}</p>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
          <DesignConfigurations />
        </Container>
      </section>

      <section className="store-section">
        <Container>
          <SectionHead
            index="04"
            kicker="Also built"
            title="Railings, floors and the rest"
            lede="Railings, floors and the odd spiral are part of the same job. Each of these stays on this site."
          />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {moreWork.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    "group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-elev p-5 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-brass/40 hover:shadow-[var(--shadow-card-hover)]",
                    focusRing,
                  )}
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="text-base font-medium text-ink">{item.label}</span>
                    <ArrowRight
                      size={16}
                      weight="light"
                      aria-hidden="true"
                      className="shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-brass"
                    />
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">{item.note}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-col items-start gap-5 rounded-[var(--radius-card)] bg-[#14161a] p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="text-2xl text-white">Planning a stair like one of these?</h2>
              <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-white/70">
                Tell us the opening and which profile you are leaning toward. We'll come back with a drawing and a number.
              </p>
            </div>
            <Link
              to="/contact"
              className={cn(
                "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[#171717] transition-colors hover:bg-[#f5e6c8] sm:w-auto",
                focusRing,
              )}
            >
              Request a quote
              <ArrowRight size={16} weight="light" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </article>
  )
}
