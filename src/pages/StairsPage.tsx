import { Link } from "react-router"
import { STRINGERS } from "../data/stringers"
import { cn } from "../lib/cn"
import { usePageTitle } from "../lib/usePageTitle"
import { Container } from "../components/layout/Container"
import { focusRing } from "../components/ui/Buttons"
import { PageHero } from "../components/ui/Craft"

export const StairsPage = () => {
  usePageTitle("Steel stringer designs | Stairs4U")

  return (
    <>
      <PageHero
        compact
        plain
        priority
        photo="/st-8a.webp"
        alt="A Stairs4U stair with open hardwood treads carried on a steel stringer"
        eyebrow="Stairs"
        title="Steel stringer designs"
        lead="Nine named profiles, each welded to your rise and run. Pick one and the quote covers the spine, the treads and the railing."
      />
      <section id="steel-stringer-designs" className="store-section scroll-mt-28">
        <Container>
          <h2 className="text-3xl sm:text-4xl md:text-5xl">Nine profiles to start from</h2>
          <p className="mt-4 max-w-[52ch] leading-relaxed text-muted">
            From a concealed spine you never see to a plain steel tube. Every profile is welded to your
            floor heights, so the stringer is drawn after the site measure rather than before it.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STRINGERS.map((design) => (
              <Link
                key={design.id}
                id={design.id}
                to={`/stairs/${design.id}`}
                className={cn("store-card lift group scroll-mt-28 overflow-hidden", focusRing)}
              >
                <img
                  src={design.photo}
                  alt={design.alt}
                  width={400}
                  height={400}
                  loading="lazy"
                  className="store-zoom aspect-square w-full object-cover"
                />
                <div className="p-5">
                  <h3 className="text-xl">{design.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{design.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
      <section className="store-section">
        <Container>
          <figure className="mx-auto max-w-[19rem] overflow-hidden rounded-[var(--radius-card)] border border-line bg-elev shadow-[var(--shadow-card)] sm:max-w-[29rem]">
            <img
              src="/st-1.webp"
              alt="A finished Stairs4U stair with solid hardwood treads carried on a steel stringer"
              width={2000}
              height={1500}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-center"
            />
          </figure>
        </Container>
      </section>
    </>
  )
}
