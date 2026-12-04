import { codePosts } from "./posts-code"
import { materialPosts } from "./posts-materials"
import { moneyPosts } from "./posts-money"
import { designPosts } from "./posts-design"
import type { BlogCategory, BlogPost } from "./types"

export type { BlogBlock, BlogCategory, BlogFaq, BlogPost } from "./types"
export { slugify } from "./types"

const all: BlogPost[] = [...codePosts, ...materialPosts, ...moneyPosts, ...designPosts]

/** Newest first — the order used on /blog and in the sitemap. */
export const POSTS: BlogPost[] = [...all].sort((a, b) => (a.published < b.published ? 1 : -1))

export const postBySlug = (slug: string) => POSTS.find((post) => post.slug === slug)

export const postPath = (slug: string) => `/blog/${slug}`

export const CATEGORIES: BlogCategory[] = [
  "Code & compliance",
  "Design",
  "Materials",
  "Cost & planning",
]

export const postsInCategory = (category: BlogCategory) =>
  POSTS.filter((post) => post.category === category)

export const relatedPosts = (post: BlogPost, limit = 3): BlogPost[] => {
  const picked = post.related
    .map((slug) => postBySlug(slug))
    .filter((item): item is BlogPost => Boolean(item) && item?.slug !== post.slug)
  const fill = POSTS.filter(
    (item) => item.slug !== post.slug && !picked.some((p) => p.slug === item.slug),
  )
  return [...picked, ...fill].slice(0, limit)
}

export const formatPostDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
