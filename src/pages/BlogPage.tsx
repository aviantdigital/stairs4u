import { useMemo, useState } from "react"
import { Link } from "react-router"
import { ArrowUpRight, Clock, EnvelopeSimple, Ruler } from "@phosphor-icons/react"
import { PrimaryButton, focusRing } from "../components/ui/Buttons"
import { Reveal } from "../components/ui/Reveal"
import { PageHero } from "../components/ui/Craft"
import { CATEGORIES, POSTS, formatPostDate, postPath, type BlogCategory } from "../data/blog"
import { SITE_URL, publisherNode, useSeo } from "../lib/seo"
import { useRegion } from "../lib/region"
import { cn } from "../lib/cn"

const cardClass =
  "group/card flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-elev shadow-[var(--shadow-card)] transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-brass/40 hover:shadow-[var(--shadow-card-hover)]"

const Meta = ({ date, minutes }: { date: string; minutes: number }) => (
  <p className="flex items-center gap-2 text-xs text-muted">
    <time dateTime={date}>{formatPostDate(date)}</time>
    <span aria-hidden="true">·</span>
    <span className="flex items-center gap-1">
      <Clock size={13} weight="light" aria-hidden="true" />
      {minutes} min
    </span>
  </p>
)

export function BlogPage() {
  const { region } = useRegion()
  const [active, setActive] = useState<BlogCategory | "All">("All")
  const posts = useMemo(
    () => (active === "All" ? POSTS : POSTS.filter((post) => post.category === active)),
    [active],
  )
  const [lead, ...rest] = posts

  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Blog",
          "@id": `${SITE_URL}/blog#blog`,
          name: "The Stairs4U Journal",
          description:
            "Stair code, materials, design and cost guides from a working stair shop: Burlington, Ontario and Miami, Florida.",
          url: `${SITE_URL}/blog`,
          inLanguage: "en-CA",
          publisher: publisherNode(),
          blogPost: POSTS.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            url: `${SITE_URL}${postPath(post.slug)}`,
            datePublished: post.published,
            articleSection: post.category,
          })),
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE_URL}/blog` },
          ],
        },
      ],
    }),
    [],
  )

  useSeo({
    title: "Stair Journal: Stair Code, Materials & Cost Guides | Stairs4U",
    description:
      "Practical guides on stair code, tread species and thickness, railing rules and real project costs — written by the Stairs4U workshop in Burlington, Ontario and our Miami studio.",
    path: "/blog",
    image: lead ? lead.hero.src : undefined,
    jsonLd,
  })

  return (
    <>
      <PageHero
        compact
        plain
        priority
        photo="/gallery/st-4.jpg"
        alt="Oak open treads on a center stringer with a glass rail beside a dining room"
        eyebrow="Journal"
        title="Notes from the workshop"
        lead="Stair code, wood species, railing rules and what projects actually cost in Ontario and South Florida — written by the people who cut, weld and install the stairs."
      />

      <main className="mx-auto max-w-6xl px-4 pb-16 lg:px-8">
        {/* Category filter */}
        <div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter articles by topic">
          {(["All", ...CATEGORIES] as const).map((category) => {
            const selected = category === active
            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(category)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-[-0.01em] transition-colors duration-200",
                  selected
                    ? "border-brass bg-brass text-white"
                    : "border-line bg-elev text-muted hover:border-brass/50 hover:text-ink",
                  focusRing,
                )}
              >
                {category}
              </button>
            )
          })}
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            {/* Featured post */}
            {lead && (
              <Reveal delay={0.05}>
                <Link to={postPath(lead.slug)} className={cn(cardClass, "overflow-hidden", focusRing)}>
                  <img
                    src={lead.hero.src}
                    alt={lead.hero.alt}
                    width={1200}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">
                      Featured · {lead.category}
                    </p>
                    <h2 className="mt-2 flex items-start gap-2 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                      <span>{lead.title}</span>
                      <ArrowUpRight
                        size={18}
                        weight="light"
                        aria-hidden="true"
                        className="mt-1.5 shrink-0 text-brass opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
                      />
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{lead.intro}</p>
                    <div className="mt-4">
                      <Meta date={lead.published} minutes={lead.readMinutes} />
                    </div>
                  </div>
                </Link>
              </Reveal>
            )}

            {/* Remaining posts */}
            <div className="mt-4 space-y-4">
              {rest.map((post, index) => (
                <Reveal key={post.slug} delay={0.05 + index * 0.03}>
                  <Link
                    to={postPath(post.slug)}
                    className={cn(cardClass, "p-5 sm:p-6", focusRing)}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      {post.category}
                    </p>
                    <h2 className="mt-2 flex items-start gap-2 font-display text-lg font-bold tracking-tight text-ink">
                      <span>{post.title}</span>
                      <ArrowUpRight
                        size={16}
                        weight="light"
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-brass opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
                      />
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{post.intro}</p>
                    <div className="mt-3">
                      <Meta date={post.published} minutes={post.readMinutes} />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            {posts.length === 0 && (
              <p className="rounded-[var(--radius-card)] border border-line bg-elev p-6 text-sm text-muted">
                Nothing filed under this topic yet.
              </p>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <Reveal delay={0.1}>
              <div className="rounded-[var(--radius-card)] border border-line bg-elev p-5 shadow-[var(--shadow-card)] sm:p-6">
                <span className="flex size-10 items-center justify-center rounded-lg bg-cta-well text-brass">
                  <Ruler size={20} weight="light" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-display text-xl font-bold tracking-tight text-ink">
                  Planning a project?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Everything here comes out of work we've built and measured in Ontario and South Florida. Give
                  us the floor-to-floor height and the size of the opening, and a drawing follows.
                </p>
                <div className="mt-5">
                  <Link to="/contact">
                    <PrimaryButton>Get a free quote</PrimaryButton>
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="rounded-[var(--radius-card)] border border-line bg-elev p-5 shadow-[var(--shadow-card)]">
                <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                  Start with the code
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Three guides worth reading before you pick anything:
                </p>
                <ul className="mt-3 space-y-2 text-sm">
                  {[
                    ["stair-tread-dimensions-ontario", "Tread dimensions in Ontario"],
                    ["stair-tread-thickness-guide", "Choosing tread thickness"],
                    ["mono-stringer-stair-cost-ontario", "What a mono stair costs"],
                  ].map(([slug, label]) => (
                    <li key={slug}>
                      <Link
                        to={postPath(slug ?? "")}
                        className={cn(
                          "font-semibold text-brass underline decoration-brass/40 underline-offset-4 hover:decoration-brass",
                          focusRing,
                        )}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-[var(--radius-card)] border border-line bg-elev p-5 shadow-[var(--shadow-card)]">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-lg bg-cta-well text-brass">
                    <EnvelopeSimple size={20} weight="light" aria-hidden="true" />
                  </span>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    Questions?
                  </h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Email{" "}
                  <a
                    href={`mailto:${region.email}`}
                    className={cn(
                      "font-semibold text-brass underline decoration-brass/40 underline-offset-4 hover:decoration-brass",
                      focusRing,
                    )}
                  >
                    {region.email}
                  </a>{" "}
                  or call{" "}
                  <a
                    href={region.phoneHref}
                    className={cn(
                      "font-semibold text-brass underline decoration-brass/40 underline-offset-4 hover:decoration-brass",
                      focusRing,
                    )}
                  >
                    {region.phone}
                  </a>
                  . We answer the phone and reply to email during shop hours.
                </p>
                <p className="mt-3 text-sm text-muted">
                  {region.place}: {region.addressLines.join(", ")}. {region.ship}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </main>
    </>
  )
}
