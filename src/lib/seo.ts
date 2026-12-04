import { useEffect } from "react"
import { useRegionOptional } from "./region"

export const SITE_URL = "https://www.stairs4u.ca"
export const SITE_NAME = "Stairs4U"
export const DEFAULT_OG_IMAGE = "/gallery/st-12a.jpg"

export type SeoInput = {
  /** <title> — keep under ~60 characters where possible */
  title: string
  /** meta description — 140–158 characters is the sweet spot */
  description: string
  /** route path, e.g. "/blog/stair-tread-dimensions-ontario" */
  path: string
  image?: string
  type?: "website" | "article"
  published?: string
  modified?: string
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>
}

const absolute = (url: string) =>
  url.startsWith("http") ? url : `${SITE_URL}${url.startsWith("/") ? url : `/${url}`}`

/** Remove everything this hook has ever written to <head>. */
const clearSeo = () => {
  document.head.querySelectorAll('[data-seo="1"]').forEach((node) => node.remove())
}

const meta = (key: "name" | "property", name: string, content: string) => {
  const el = document.createElement("meta")
  el.setAttribute(key, name)
  el.setAttribute("content", content)
  el.dataset.seo = "1"
  document.head.appendChild(el)
}

const link = (rel: string, href: string) => {
  const el = document.createElement("link")
  el.setAttribute("rel", rel)
  el.setAttribute("href", href)
  el.dataset.seo = "1"
  document.head.appendChild(el)
}

/**
 * Per-route SEO: title, description, canonical, Open Graph, Twitter card
 * and one JSON-LD graph. Mounted by page components, cleaned up on unmount.
 */
export const useSeo = ({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  type = "website",
  published,
  modified,
  jsonLd,
}: SeoInput) => {
  // A Miami visitor should get en_US Open Graph tags, not en_CA.
  const locale = useRegionOptional()?.region.locale ?? "en_CA"

  useEffect(() => {
    const url = absolute(path)
    const img = absolute(image)

    document.title = title
    clearSeo()

    meta("name", "description", description)
    meta("name", "robots", "index, follow, max-image-preview:large, max-snippet:-1")
    link("canonical", url)

    meta("property", "og:site_name", SITE_NAME)
    meta("property", "og:type", type)
    meta("property", "og:title", title)
    meta("property", "og:description", description)
    meta("property", "og:url", url)
    meta("property", "og:image", img)
    meta("property", "og:locale", locale)
    if (type === "article" && published) {
      meta("property", "article:published_time", published)
      if (modified) meta("property", "article:modified_time", modified)
    }

    meta("name", "twitter:card", "summary_large_image")
    meta("name", "twitter:title", title)
    meta("name", "twitter:description", description)
    meta("name", "twitter:image", img)

    if (jsonLd) {
      const script = document.createElement("script")
      script.type = "application/ld+json"
      script.dataset.seo = "1"
      script.textContent = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }

    return clearSeo
  }, [title, description, path, image, type, published, modified, jsonLd, locale])
}

/** Publisher node reused by Article schemas. */
export const publisherNode = () => ({
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/brand/stairs4u-mark-square.png`,
  },
})
