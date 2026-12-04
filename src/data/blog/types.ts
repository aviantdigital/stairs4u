/**
 * Content model for the Stairs4U journal.
 *
 * Everything here is written for this site: no syndicated or borrowed copy.
 * Inline links use a very small markdown subset — `[label](/path)` — which
 * BlogPostPage renders as a React <Link>. External links use full https URLs.
 */

export type BlogCategory =
  | "Code & compliance"
  | "Materials"
  | "Design"
  | "Cost & planning"

export type BlogBlock =
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "list"; items: string[]; ordered?: boolean }
  | { kind: "table"; head: string[]; rows: string[][]; caption?: string }
  | { kind: "callout"; title: string; text: string }
  | { kind: "figure"; src: string; alt: string; caption?: string }

export type BlogFaq = { q: string; a: string }

export type BlogPost = {
  slug: string
  /** on-page H1 */
  title: string
  /** <title> tag — may be tighter than the H1 */
  seoTitle: string
  /** meta description, 140–158 characters */
  description: string
  category: BlogCategory
  published: string
  updated?: string
  readMinutes: number
  hero: { src: string; alt: string }
  /** standfirst shown under the H1 and in the index card */
  intro: string
  /** 3–4 scannable bullets near the top */
  takeaways: string[]
  body: BlogBlock[]
  faqs: BlogFaq[]
  keywords: string[]
  /** slugs of posts to surface at the end */
  related: string[]
}

export const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 60)
