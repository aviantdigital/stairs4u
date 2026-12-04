import { ArrowUpRight, Buildings, Camera, Ruler, Wrench } from "@phosphor-icons/react"
import { PrimaryButton, focusRing } from "../components/ui/Buttons"
import { Reveal } from "../components/ui/Reveal"
import { PageHero } from "../components/ui/Craft"
import { cn } from "../lib/cn"

const galleryImages = [
  {
    src: "/gallery/st-1.jpg",
    alt: "Custom wood staircase with steel stringers built by Stairs4U",
    caption: "Custom Staircase",
  },
  {
    src: "/gallery/st-3.jpg",
    alt: "Mono-stringer staircase with wood treads",
    caption: "Mono Beam Stairs",
  },
  {
    src: "/gallery/st-2.jpg",
    alt: "Modern stair railing installed by Stairs4U",
    caption: "Modern Railings",
  },
];

const showcaseProjects = [
  {
    icon: Ruler,
    title: "Custom Staircase Renovation",
    href: "https://www.stairs4u.ca/custom-staircase-renovation-burlington",
    note: "Full staircase rebuild — Burlington",
  },
  {
    icon: Buildings,
    title: "Metal Spiral Staircase",
    href: "https://www.stairs4u.ca/metal-spiral-staircase-burlington",
    note: "Space-saving spiral — Burlington",
  },
  {
    icon: Wrench,
    title: "Curved Staircase Construction",
    href: "https://www.stairs4u.ca/curved-staircase-construction-burlington",
    note: "Swept stringer craftsmanship — Burlington",
  },
];

const projectLinks = [
  { label: "Open Riser Staircase", href: "https://www.stairs4u.ca/open-riser-staircase" },
  { label: "Glass Stair Railing", href: "https://www.stairs4u.ca/glass-stair-railing" },
  { label: "Modern Stair Railing", href: "https://www.stairs4u.ca/modern-stair-railing" },
  { label: "Stainless Steel Posts and Railings", href: "https://www.stairs4u.ca/modern-stairs-stainless-steel-posts-and-railings" },
  { label: "Paris Mono Beam Stairs", href: "https://www.stairs4u.ca/mono-stringer-stairs-types/paris-mono-beam-stairs" },
  { label: "New York Mono Beam Stairs", href: "https://www.stairs4u.ca/mono-stringer-stairs-types/new-york-mono-beam-stairs" },
  { label: "Seattle Mono Beam Stairs", href: "https://www.stairs4u.ca/mono-stringer-stairs-types/seattle-mono-beam-stairs" },
  { label: "Oslo Mono Beam Stairs", href: "https://www.stairs4u.ca/mono-stringer-stairs-types/oslo-mono-beam-stairs" },
  { label: "Tokyo Mono Beam Stairs", href: "https://www.stairs4u.ca/mono-stringer-stairs-types/tokyo-mono-beam-stairs" },
  { label: "Burlington Mono Stairs", href: "https://www.stairs4u.ca/mono-stringer-stairs-types/burlington-mono-stairs" },
  { label: "Chicago Counter Lever Stairs", href: "https://www.stairs4u.ca/mono-stringer-stairs-types/chicago-counter-lever-stairs" },
  { label: "San Diego Closed Stringer Stairs", href: "https://www.stairs4u.ca/mono-stringer-stairs-types/san-diego-closed-stringer-stairs" },
  { label: "Hardwood Flooring Installation", href: "https://www.stairs4u.ca/hardwood-flooring-installation-burlington" },
  { label: "Modern Hardwood Floors", href: "https://www.stairs4u.ca/modern-hardwood-floors" },
  { label: "Custom Stair Nosings Installation", href: "https://www.stairs4u.ca/custom-stair-nosings-installation" },
];

export function PortfolioPage() {
  return (
    <>
      <PageHero
        compact
        plain
        photo="/gallery/st-9a.jpg"
        alt="Custom staircase project completed by Stairs4U"
        eyebrow="Portfolio"
        title="Our work, built to last"
        lead="Custom stairs, railings, mono beam staircases and hardwood flooring built across Toronto, Burlington, Oakville, Mississauga, Brampton, Milton and the surrounding GTA — and across Miami, Coral Gables, Brickell and South Florida."
      />

      <main className="mx-auto max-w-6xl px-4 pb-16 lg:px-8">
        {/* Gallery */}
        <Reveal delay={0.05}>
          <section className="mt-10" aria-labelledby="portfolio-gallery">
            <h2
              id="portfolio-gallery"
              className="max-w-[28ch] font-display text-[var(--step-h2)] font-bold leading-tight tracking-tight text-ink"
            >
              A look at our recent work
            </h2>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-muted">
              Every project here was drawn, welded and fitted by our own crew. Browse a few
              favourites below, or see the{" "}
              <a
                href="https://www.stairs4u.ca/toronto-custom-stairs/stairs-gallery"
                target="_blank"
                rel="noreferrer"
                className={cn("font-semibold text-brass underline decoration-brass/40 underline-offset-4 hover:decoration-brass", focusRing)}
              >
                full photo gallery
              </a>{" "}
              on the live site.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {galleryImages.map((img) => (
                <figure
                  key={img.src}
                  className="group overflow-hidden rounded-[var(--radius-card)] border border-line bg-elev shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-brass/40 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="h-56 w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-pill bg-canvas/90 px-2.5 py-1 text-xs font-semibold text-ink backdrop-blur">
                      <Camera size={12} weight="light" aria-hidden="true" />
                      {img.caption}
                    </span>
                  </div>
                  <figcaption className="px-4 py-3 text-sm text-muted">{img.alt}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        </Reveal>

        {/* Featured projects */}
        <Reveal delay={0.1}>
          <section className="mt-14" aria-labelledby="portfolio-featured">
            <h2
              id="portfolio-featured"
              className="max-w-[28ch] font-display text-[var(--step-h2)] font-bold leading-tight tracking-tight text-ink"
            >
              Featured projects
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {showcaseProjects.map(({ icon: Icon, title, href, note }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    "group block rounded-[var(--radius-card)] border border-line bg-elev p-6 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-brass/40 hover:shadow-[var(--shadow-card-hover)]",
                    focusRing,
                  )}
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-cta-well text-brass">
                    <Icon size={20} weight="light" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 flex items-center gap-1.5 font-semibold text-ink">
                    {title}
                    <ArrowUpRight
                      size={14}
                      weight="light"
                      aria-hidden="true"
                      className="shrink-0 text-muted opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{note}</p>
                </a>
              ))}
            </div>
          </section>
        </Reveal>

        {/* All project types */}
        <Reveal delay={0.15}>
          <section className="mt-14" aria-labelledby="portfolio-types">
            <h2
              id="portfolio-types"
              className="max-w-[28ch] font-display text-[var(--step-h2)] font-bold leading-tight tracking-tight text-ink"
            >
              Stairs, railings & flooring we build
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {projectLinks.map((p) => (
                <li key={p.href}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      "group flex items-center justify-between gap-3 rounded-[var(--radius-card)] border border-line bg-elev px-4 py-3 shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-brass/40 hover:shadow-[var(--shadow-card-hover)]",
                      focusRing,
                    )}
                  >
                    <span className="text-sm font-medium text-ink">{p.label}</span>
                    <ArrowUpRight
                      size={14}
                      weight="light"
                      aria-hidden="true"
                      className="shrink-0 text-muted transition-colors duration-300 group-hover:text-brass"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>

        {/* CTA */}
        <Reveal delay={0.15}>
          <section className="mt-14" aria-labelledby="portfolio-cta">
            <div className="flex flex-col items-start gap-5 rounded-[var(--radius-card)] border border-line bg-elev p-6 shadow-[var(--shadow-card)] sm:p-8 md:flex-row md:items-center md:justify-between">
              <div>
                <h2
                  id="portfolio-cta"
                  className="font-display text-xl font-bold tracking-tight text-ink"
                >
                  Planning a project?
                </h2>
                <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-muted">
                  Tell us where the stair goes and what it has to match. We'll come back with a
                  drawing and a number to go with it.
                </p>
              </div>
              <a href="/contact">
                <PrimaryButton>Get a quote</PrimaryButton>
              </a>
            </div>
          </section>
        </Reveal>
      </main>
    </>
  )
}
