import { useMemo, type ReactNode } from "react"
import { Link, useParams } from "react-router"
import { ArrowLeft, ArrowUpRight, Clock, Ruler, Wrench } from "@phosphor-icons/react"
import { Accordion } from "../components/ui/Accordion"
import { PrimaryButton, focusRing } from "../components/ui/Buttons"
import { Reveal } from "../components/ui/Reveal"
import { PageHero } from "../components/ui/Craft"
import { NotFoundPage } from "./NotFoundPage"
import {
  formatPostDate,
  postBySlug,
  postPath,
  relatedPosts,
  slugify,
  type BlogBlock,
  type BlogPost,
} from "../data/blog"
import { SITE_NAME, SITE_URL, publisherNode, useSeo } from "../lib/seo"
import { cn } from "../lib/cn"

const INLINE = /\[([^\]]+)\]\(([^)]+)\)/g
const linkClass =
  "font-semibold text-brass underline decoration-brass/40 underline-offset-4 transition-colors hover:decoration-brass"

/** Renders the tiny `[label](/path)` markdown subset used in the article data. */
const Inline = ({ text }: { text: string }) => {
  const parts: ReactNode[] = []
  let last = 0
  let index = 0
  for (const match of text.matchAll(INLINE)) {
    const start = match.index ?? 0
    if (start > last) parts.push(text.slice(last, start))
    const label = match[1] ?? ""
    const href = match[2] ?? ""
    const key = `${href}-${index++}`
    parts.push(
      href.startsWith("/") ? (
        <Link key={key} to={href} className={cn(linkClass, focusRing)}>
          {label}
        </Link>
      ) : (
        <a key={key} href={href} target="_blank" rel="noreferrer" className={cn(linkClass, focusRing)}>
          {label}
        </a>
      ),
    )
    last = start + match[0].length
  }
  if (last < text.length) parts.push(text.slice(last))
  return <>{parts}</>
}

const headingsOf = (body: BlogBlock[]) =>
  body
    .filter((block): block is { kind: "h2"; text: string } => block.kind === "h2")
    .map((block) => ({ id: slugify(block.text), text: block.text }))

const Block = ({ block }: { block: BlogBlock }) => {
  switch (block.kind) {
    case "h2":
      return (
        <h2
          id={slugify(block.text)}
          className="mt-12 scroll-mt-28 font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[1.75rem]"
        >
          {block.text}
        </h2>
      )
    case "h3":
      return (
        <h3
          id={slugify(block.text)}
          className="mt-8 scroll-mt-28 font-display text-xl font-bold tracking-tight text-ink"
        >
          {block.text}
        </h3>
      )
    case "p":
      return (
        <p className="mt-5 text-[1.0625rem] leading-[1.78] text-muted">
          <Inline text={block.text} />
        </p>
      )
    case "list":
      return (
        <ul className="mt-5 space-y-2.5 pl-1 text-[1.0625rem] leading-[1.72] text-muted">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
              <span>
                <Inline text={item} />
              </span>
            </li>
          ))}
        </ul>
      )
    case "table":
      return (
        <figure className="mt-7">
          <ul className="grid list-none gap-3 sm:hidden" aria-label={block.caption}>
            {block.rows.map((row) => (
              <li
                key={row.join("|")}
                className="rounded-[var(--radius-card)] border border-line bg-elev px-4 py-4"
              >
                <p className="font-display text-base font-semibold leading-snug tracking-tight text-ink">
                  {row[0]}
                </p>
                <dl className="mt-3 grid gap-3">
                  {block.head.slice(1).map((label, index) => {
                    const value = row[index + 1]
                    if (!value) return null
                    const inline = value.length <= 36
                    return (
                      <div
                        key={label}
                        className={inline ? "flex items-baseline justify-between gap-4" : undefined}
                      >
                        <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-muted">
                          {label}
                        </dt>
                        <dd
                          className={cn(
                            "text-sm leading-relaxed text-ink",
                            inline ? "text-right font-medium" : "mt-1",
                          )}
                        >
                          {value}
                        </dd>
                      </div>
                    )
                  })}
                </dl>
              </li>
            ))}
          </ul>
          <div className="overflow-x-auto rounded-[var(--radius-card)] border border-line max-sm:hidden">
            <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-elev">
                  {block.head.map((cell) => (
                    <th
                      key={cell}
                      scope="col"
                      className="border-b border-line px-4 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-ink"
                    >
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row.join("|")} className="border-b border-line/70 last:border-0">
                    {row.map((cell, i) => (
                      <td
                        key={`${cell}-${i}`}
                        className={cn(
                          "px-4 py-3 align-top text-muted",
                          i === 0 && "font-medium text-ink",
                        )}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <figcaption className="mt-3 text-xs leading-relaxed text-muted">{block.caption}</figcaption>
          )}
        </figure>
      )
    case "callout":
      return (
        <aside className="mt-7 rounded-r-[var(--radius-card)] border-l-2 border-brass bg-elev px-5 py-4">
          <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-brass">
            {block.title}
          </p>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
            <Inline text={block.text} />
          </p>
        </aside>
      )
    case "figure":
      return (
        <figure className="mt-7">
          <img
            src={block.src}
            alt={block.alt}
            loading="lazy"
            decoding="async"
            className="w-full rounded-[var(--radius-card)] border border-line object-cover"
          />
          {block.caption && (
            <figcaption className="mt-3 text-xs leading-relaxed text-muted">{block.caption}</figcaption>
          )}
        </figure>
      )
    default:
      return null
  }
}

const Sidebar = ({ post }: { post: BlogPost }) => {
  const headings = headingsOf(post.body)
  return (
    <div className="space-y-4">
      {headings.length > 2 && (
        <nav
          aria-label="On this page"
          className="rounded-[var(--radius-card)] border border-line bg-elev p-5 shadow-[var(--shadow-card)]"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">On this page</p>
          <ul className="mt-3 space-y-2 text-sm">
            {headings.map((heading) => (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  className={cn(
                    "block leading-snug text-muted transition-colors hover:text-brass",
                    focusRing,
                  )}
                >
                  {heading.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="rounded-[var(--radius-card)] border border-line bg-elev p-5 shadow-[var(--shadow-card)]">
        <span className="flex size-10 items-center justify-center rounded-lg bg-cta-well text-brass">
          <Ruler size={20} weight="light" aria-hidden="true" />
        </span>
        <p className="mt-4 font-display text-lg font-bold tracking-tight text-ink">
          Need this measured properly?
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Send the floor-to-floor height, the opening and a photo. We come back with drawings and a
          price, not a range.
        </p>
        <div className="mt-4">
          <Link to="/contact">
            <PrimaryButton>Get a free quote</PrimaryButton>
          </Link>
        </div>
      </div>

      <div className="rounded-[var(--radius-card)] border border-line bg-elev p-5 shadow-[var(--shadow-card)]">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-lg bg-cta-well text-brass">
            <Wrench size={20} weight="light" aria-hidden="true" />
          </span>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">From the shop</p>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Treads are milled and finished in Burlington and delivered across Ontario — and crated to
          South Florida from our Miami studio. Compare species
          and thicknesses in the{" "}
          <Link to="/treads" className={cn(linkClass, focusRing)}>
            tread catalogue
          </Link>
          .
        </p>
      </div>
    </div>
  )
}

const Article = ({ post }: { post: BlogPost }) => {
  const related = relatedPosts(post, 3)

  const jsonLd = useMemo(() => {
    const url = `${SITE_URL}${postPath(post.slug)}`
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Article",
          "@id": `${url}#article`,
          headline: post.title,
          description: post.description,
          image: `${SITE_URL}${post.hero.src}`,
          datePublished: post.published,
          dateModified: post.updated ?? post.published,
          articleSection: post.category,
          keywords: post.keywords.join(", "),
          inLanguage: "en-CA",
          author: { "@id": `${SITE_URL}/#organization` },
          publisher: publisherNode(),
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          about: {
            "@type": "Thing",
            name: "Custom staircases, stair treads and railings in Ontario and South Florida",
          },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${url}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
            { "@type": "ListItem", position: 2, name: "Journal", item: `${SITE_URL}/blog` },
            { "@type": "ListItem", position: 3, name: post.title, item: url },
          ],
        },
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: { "@type": "Answer", text: faq.a },
          })),
        },
      ],
    }
  }, [post])

  useSeo({
    title: post.seoTitle,
    description: post.description,
    path: postPath(post.slug),
    image: post.hero.src,
    type: "article",
    published: post.published,
    modified: post.updated ?? post.published,
    jsonLd,
  })

  return (
    <>
      <PageHero
        compact
        plain
        photo={post.hero.src}
        alt={post.hero.alt}
        eyebrow={post.category}
        title={post.title}
        titleClassName="max-w-[22ch]"
        lead={post.intro}
      />

      <main className="mx-auto max-w-6xl px-4 pb-20 lg:px-8">
        <nav aria-label="Breadcrumb" className="mt-6 text-xs text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to="/" className={cn("hover:text-brass", focusRing)}>
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link to="/blog" className={cn("hover:text-brass", focusRing)}>
                Journal
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {post.category}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
              <span className="flex items-center gap-1.5">
                <Clock size={14} weight="light" aria-hidden="true" />
                {post.readMinutes} min read
              </span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.published}>{formatPostDate(post.published)}</time>
              <span aria-hidden="true">·</span>
              <span>Written by the {SITE_NAME} workshop</span>
            </div>

            <Reveal delay={0.05}>
              <div className="mt-6 rounded-[var(--radius-card)] border border-line bg-elev p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">
                  The short version
                </p>
                <ul className="mt-3 space-y-2.5 text-[0.9375rem] leading-relaxed text-ink">
                  {post.takeaways.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-brass"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <article className="mt-2">
              {post.body.map((block, i) => (
                <Block key={`${block.kind}-${i}`} block={block} />
              ))}
            </article>

            <section aria-labelledby="faq-heading" className="mt-14">
              <h2
                id="faq-heading"
                className="font-display text-2xl font-bold tracking-[-0.02em] text-ink sm:text-[1.75rem]"
              >
                Questions we get asked
              </h2>
              <Accordion
                className="mt-6"
                items={post.faqs.map((faq) => ({ question: faq.q, answer: faq.a }))}
              />
            </section>

            <div className="mt-12 rounded-[var(--radius-card)] border border-line bg-elev p-6 shadow-[var(--shadow-card)] sm:p-8">
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
                Building in Ontario or South Florida?
              </h2>
              <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-muted">
                We fabricate steel stringers and solid-wood treads in Burlington, install across
                Toronto and southern Ontario, and run the same drawings out of our Miami studio for
                Miami-Dade, Broward and Palm Beach. Send the dimensions and we will quote the stair
                you actually have room for.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/contact">
                  <PrimaryButton>Request a quote</PrimaryButton>
                </Link>
                <Link
                  to="/stairs"
                  className={cn(
                    "inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-brass",
                    focusRing,
                  )}
                >
                  See the stringer designs
                  <ArrowUpRight size={16} weight="light" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <Link
              to="/blog"
              className={cn(
                "mt-10 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-brass",
                focusRing,
              )}
            >
              <ArrowLeft size={16} weight="light" aria-hidden="true" />
              All journal entries
            </Link>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Sidebar post={post} />
          </aside>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-16 border-t border-line pt-10">
            <h2
              id="related-heading"
              className="text-xs font-semibold uppercase tracking-[0.14em] text-muted"
            >
              Keep reading
            </h2>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={postPath(item.slug)}
                    className={cn(
                      "group/card flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-elev p-5 shadow-[var(--shadow-card)] transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-brass/40 hover:shadow-[var(--shadow-card-hover)]",
                      focusRing,
                    )}
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                      {item.category}
                    </p>
                    <p className="mt-2 font-display text-base font-bold leading-snug tracking-tight text-ink">
                      {item.title}
                    </p>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                      {item.intro}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </>
  )
}

export function BlogPostPage() {
  const { slug } = useParams()
  const post = postBySlug(slug ?? "")
  if (!post) return <NotFoundPage />
  return <Article key={post.slug} post={post} />
}
