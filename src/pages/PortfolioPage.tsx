import { ArrowUpRight } from "@phosphor-icons/react"
import { Link } from "react-router"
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
 * Finished stairs, not the profile diagrams. The spans pack the same way as
 * the powder-coat masonry: one tall tile, a stack beside it, then a full row.
 */
const shots: Shot[] = [
  {
    src: "/gallery/st-9a.jpg",
    alt: "Open hardwood stair with a glass rail in a double-height room",
    caption: "Open treads",
    span: "col-span-6 row-span-2 lg:col-span-7",
  },
  {
    src: "/photos/stringers/new-york/install-1.webp",
    alt: "New York central steel stringer carrying floating timber treads with a glass railing",
    caption: "New York",
    span: "col-span-6 lg:col-span-5",
  },
  {
    src: "/gallery/st-1.jpg",
    alt: "Custom wood staircase with steel stringers built by Stairs4U",
    caption: "Custom stair",
    span: "col-span-6 lg:col-span-5",
  },
  {
    src: "/gallery/st-11a.jpg",
    alt: "Plate stringer stair with oak treads",
    caption: "Oak treads",
    span: "col-span-3 lg:col-span-4",
  },
  {
    src: "/gallery/st-8a.jpg",
    alt: "Offset spine stair with a clear tread edge",
    caption: "Offset spine",
    span: "col-span-3 lg:col-span-4",
  },
  {
    src: "/gallery/st-12a.jpg",
    alt: "Timber treads on a slim steel spine",
    caption: "Slim spine",
    span: "col-span-6 lg:col-span-4",
  },
  {
    src: "/photos/stringers/new-york/install-2.webp",
    alt: "Floating stair on a New York recessed-tread central stringer",
    caption: "Recessed tread",
    span: "col-span-6 row-span-2 lg:col-span-5",
  },
  {
    src: "/gallery/st-2.jpg",
    alt: "Modern stair railing installed by Stairs4U",
    caption: "Railing",
    span: "col-span-6 lg:col-span-7",
  },
  {
    src: "/gallery/st-3.jpg",
    alt: "Mono-stringer staircase with wood treads",
    caption: "Mono beam",
    span: "col-span-3 lg:col-span-4",
  },
  {
    src: "/gallery/st-10a.jpg",
    alt: "Finished stair landing with wood treads",
    caption: "Landing",
    span: "col-span-3 lg:col-span-3",
  },
  {
    src: "/photos/stringers/chicago/install-1.webp",
    alt: "Chicago concealed steel stringer carrying wide floating hardwood treads",
    caption: "Chicago",
    span: "col-span-6 lg:col-span-5",
  },
  {
    src: "/gallery/st-6.jpg",
    alt: "Hardwood stair and landing built by Stairs4U",
    caption: "In the house",
    span: "col-span-6 lg:col-span-7",
  },
]

const featured = [
  {
    title: "Custom staircase renovation",
    note: "A full rebuild in Burlington — new stringer, new treads, fitted by the same crew that drew it.",
    href: "https://www.stairs4u.ca/custom-staircase-renovation-burlington",
    image: "/gallery/st-1.jpg",
    alt: "Custom wood staircase with steel stringers built by Stairs4U",
  },
  {
    title: "Glass rail beside the kitchen",
    note: "Oak treads and a glass guard, open to the dining room so the flight stays part of the room.",
    href: "https://www.stairs4u.ca/glass-stair-railing",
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
  { label: "Metal spiral staircase", href: "https://www.stairs4u.ca/metal-spiral-staircase-burlington" },
  { label: "Curved staircase", href: "https://www.stairs4u.ca/curved-staircase-construction-burlington" },
  { label: "Open riser staircase", href: "https://www.stairs4u.ca/open-riser-staircase" },
  { label: "Glass stair railing", href: "https://www.stairs4u.ca/glass-stair-railing" },
  { label: "Modern stair railing", href: "https://www.stairs4u.ca/modern-stair-railing" },
  { label: "Stainless posts and railings", href: "https://www.stairs4u.ca/modern-stairs-stainless-steel-posts-and-railings" },
  { label: "Hardwood flooring", href: "https://www.stairs4u.ca/hardwood-flooring-installation-burlington" },
  { label: "Modern hardwood floors", href: "https://www.stairs4u.ca/modern-hardwood-floors" },
  { label: "Custom stair nosings", href: "https://www.stairs4u.ca/custom-stair-nosings-installation" },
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
          <ArrowUpRight size={15} weight="light" aria-hidden="true" className="text-brass" />
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.note}</p>
      </div>
    </>
  )
  if (project.href.startsWith("/")) {
    return (
      <Link to={project.href} className={cn(projectCardClass, focusRing)}>
        {body}
      </Link>
    )
  }
  return (
    <a href={project.href} target="_blank" rel="noreferrer" className={cn(projectCardClass, focusRing)}>
      {body}
    </a>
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
        photo="/gallery/st-9a.jpg"
        alt="Custom staircase project completed by Stairs4U"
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
            lede="Installation photographs, not diagrams. The New York and Chicago flights are here beside the other jobs, packed so a wide stair and a detail can sit in the same wall."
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
                <span className="absolute bottom-3 left-3 rounded-full bg-white/92 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171717]">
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
        </Container>
      </section>

      <section className="store-section">
        <Container>
          <SectionHead
            index="04"
            kicker="Also built"
            title="Railings, floors and the rest"
            lede="Stairs are the centre of the shop. Railings and hardwood go in with them, on the same visit."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {moreWork.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    "group flex items-center justify-between gap-3 rounded-[var(--radius-card)] border border-line bg-elev px-4 py-3.5 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-brass/40 hover:shadow-[var(--shadow-card-hover)]",
                    focusRing,
                  )}
                >
                  <span className="text-sm font-medium text-ink">{item.label}</span>
                  <ArrowUpRight size={14} weight="light" aria-hidden="true" className="shrink-0 text-muted transition-colors group-hover:text-brass" />
                </a>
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
              <ArrowUpRight size={16} weight="light" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>
    </article>
  )
}
