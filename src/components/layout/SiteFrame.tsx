import { ArrowUpRight, List, Moon, ShoppingBag, Sun, X } from "@phosphor-icons/react"
import { useEffect, useRef, useState, type CSSProperties } from "react"
import { motion, useReducedMotion } from "motion/react"
import { Link, NavLink, Outlet, useLocation } from "react-router"
import { CartDrawer } from "../cart/CartDrawer"
import { useCart, useCartCount } from "../../lib/cart"
import { cn } from "../../lib/cn"
import { focusRing, PrimaryLink } from "../ui/Buttons"
import { useTheme } from "../../lib/theme"
import { Stairs4ULogo } from "../brand/Logo"
import { AnnouncementBar } from "./AnnouncementBar"
import { Container } from "./Container"
import { GoogleReviewsBadge } from "../ui/GoogleReviewsBadge"
import { RegionSwitcher } from "../ui/RegionSwitcher"
import { REGION_LIST } from "../../data/locations"
import { useRegion } from "../../lib/region"
import { STRINGERS } from "../../data/stringers"
import "../../styles/hero.css"

const MOBILE_LINKS: { to: string; label: string; end?: boolean }[] = [
  { to: "/", label: "Home", end: true },
  { to: "/treads", label: "Treads" },
  { to: "/stairs", label: "Stairs" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
]

const menuLink =
  "group flex min-h-[3.4rem] items-center justify-between gap-4 font-display text-[1.65rem] font-semibold leading-none tracking-[-0.02em] transition-colors duration-200"

const HDR_FADE_PX = 140

const headerPaint = (amount: number): CSSProperties => {
  if (amount < 0.02) {
    return {
      backgroundColor: "transparent",
      backdropFilter: "none",
      WebkitBackdropFilter: "none",
      borderBottomColor: "transparent",
      boxShadow: "none",
    }
  }
  const blur = (amount * 22).toFixed(1)
  return {
    backgroundColor: `color-mix(in srgb, var(--bg) ${Math.round(amount * 88)}%, transparent)`,
    backdropFilter: `blur(${blur}px) saturate(${(1 + amount * 0.25).toFixed(2)})`,
    WebkitBackdropFilter: `blur(${blur}px) saturate(${(1 + amount * 0.25).toFixed(2)})`,
    borderBottomColor: `color-mix(in srgb, var(--line) ${Math.round(amount * 100)}%, transparent)`,
    boxShadow: `0 12px 32px -26px rgb(23 23 23 / ${(0.28 * amount).toFixed(3)})`,
  }
}

export const SiteFrame = () => {
  const { theme, toggle } = useTheme()
  const { region } = useRegion()
  const count = useCartCount()
  const cartOpen = useCart((state) => state.open)
  const setCartOpen = useCart((state) => state.setOpen)
  const { pathname, hash } = useLocation()
  const reduce = useReducedMotion()
  // Staggered entrance for the mobile menu links.
  const menuIn = reduce
    ? undefined
    : {
        initial: "hidden" as const,
        animate: "shown" as const,
        variants: {
          hidden: {},
          shown: { transition: { staggerChildren: 0.04, delayChildren: 0.06 } },
        },
      }
  const menuItem = reduce
    ? undefined
    : {
        variants: {
          hidden: { opacity: 0, y: 14 },
          shown: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
          },
        },
      }
  const previousPath = useRef(pathname)
  const [menuPath, setMenuPath] = useState<string | null>(null)
  const [stairsOpen, setStairsOpen] = useState(false)
  // Any navigation closes the dropdown reliably.
  useEffect(() => {
    setStairsOpen(false)
  }, [pathname])
  const open = menuPath === pathname
  const setOpen = (value: boolean) => setMenuPath(value ? pathname : null)
  const [fade, setFade] = useState(0)
  const [overPhoto, setOverPhoto] = useState(false)

  useEffect(() => {
    const from = previousPath.current
    previousPath.current = pathname
    // Wood and thickness stay on a tread URL. Keep the viewport where it is.
    const productPath = /^\/treads\/[^/]+\/[^/]+$/
    const listingPath = /^\/treads(?:\/[^/]+)?$/
    const sameConfigurator = productPath.test(from) && productPath.test(pathname)
    const sameListing = listingPath.test(from) && listingPath.test(pathname)
    if (sameConfigurator || sameListing) return
    if (hash) {
      const node = document.getElementById(hash.slice(1))
      if (node) {
        node.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash, reduce])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const nextFade = Math.min(1, Math.max(0, window.scrollY / HDR_FADE_PX))
      setFade((prev) => (Math.abs(prev - nextFade) < 0.01 ? prev : nextFade))
      const hero = document.querySelector("[data-header-tone='light']")
      if (!hero) {
        setOverPhoto(false)
        return
      }
      const rect = hero.getBoundingClientRect()
      const nextOver = rect.bottom > 8 && rect.top < 72
      setOverPhoto((prev) => (prev === nextOver ? prev : nextOver))
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(read)
    }
    read()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [pathname])

  const paint = open ? 1 : fade
  const onPhoto = !open && overPhoto && fade < 0.6

  const navClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      "relative px-3 py-2 text-sm font-medium transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
      "after:absolute after:bottom-1 after:left-3 after:h-px after:w-[calc(100%-1.5rem)] after:origin-left after:bg-current after:transition-transform after:duration-300",
      isActive ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
      focusRing,
      onPhoto
        ? isActive
          ? "text-white"
          : "text-white/80 hover:text-white"
        : isActive
          ? "text-ink"
          : "text-muted hover:text-ink",
    )

  return (
    <div className="flex min-h-[100svh] flex-col bg-canvas text-ink">
      <a
        href="#main"
        className={cn(
          "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-cta focus:px-4 focus:py-2 focus:text-on-cta",
          focusRing,
        )}
      >
        Skip to content
      </a>
      <header
        data-over-hero={onPhoto ? "true" : "false"}
        data-logo-tone={onPhoto ? "on-dark" : "on-light"}
        className={cn(
          "glass-nav fixed inset-x-0 top-0 z-[55] pt-[env(safe-area-inset-top,0px)]",
          onPhoto ? "text-white" : "text-ink",
        )}
        style={{ ...headerPaint(paint), color: onPhoto ? "#fff" : "var(--ink)" }}
      >
        <AnnouncementBar />
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-3 px-4 lg:px-8"
        >
          <div className="flex min-w-0 items-center gap-6">
            <Link to="/" aria-label="Stairs4U" className={cn("flex min-w-0 items-center", focusRing)} onClick={() => setOpen(false)}>
              <Stairs4ULogo />
            </Link>
            <div className="hidden items-center nav:flex">
              <NavLink to="/treads" className={navClass}>
                Treads
              </NavLink>
              <div
                className="relative"
                onPointerEnter={() => setStairsOpen(true)}
                onPointerLeave={() => setStairsOpen(false)}
                onFocus={() => setStairsOpen(true)}
                onBlur={() => setStairsOpen(false)}
              >
                <NavLink
                  to="/stairs"
                  className={navClass}
                  aria-haspopup="true"
                  aria-expanded={stairsOpen}
                  onClick={() => setStairsOpen(false)}
                >
                  Stairs
                </NavLink>
                <div
                  className={cn(
                    "absolute left-0 top-full z-[60] pt-2 transition duration-200",
                    stairsOpen ? "visible opacity-100" : "invisible opacity-0",
                  )}
                >
                  <div className="min-w-48 border border-line bg-canvas py-2 text-ink shadow-[0_16px_40px_rgba(0,0,0,0.12)]">
                    {STRINGERS.map((design) => (
                      <Link
                        key={design.id}
                        to={`/stairs/${design.id}`}
                        onClick={() => setStairsOpen(false)}
                        className={cn("block min-h-11 px-4 py-2 text-sm font-medium text-ink hover:bg-elev", focusRing)}
                      >
                        {design.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
              <NavLink to="/portfolio" className={navClass}>
                Portfolio
              </NavLink>
              <NavLink to="/about" className={navClass}>
                About
              </NavLink>
              <NavLink to="/blog" className={navClass}>
                Blog
              </NavLink>
              <NavLink to="/contact" className={navClass}>
                Contact
              </NavLink>
            </div>
          </div>
          <div className="flex shrink-0 items-center">
            <div className="mr-1 hidden nav:block">
              <PrimaryLink to="/contact">Request a quote</PrimaryLink>
            </div>
            <button
              type="button"
              onClick={toggle}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              aria-pressed={theme === "dark"}
              className={cn("flex size-11 items-center justify-center", focusRing)}
            >
              {theme === "dark" ? (
                <Sun size={18} weight="light" aria-hidden="true" />
              ) : (
                <Moon size={18} weight="light" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              aria-label={count === 0 ? "Cart" : `Cart, ${count} ${count === 1 ? "item" : "items"}`}
              aria-expanded={cartOpen}
              aria-controls="cart-drawer"
              onClick={() => {
                setOpen(false)
                setCartOpen(true)
              }}
              className={cn("relative flex size-11 items-center justify-center", focusRing)}
            >
              <ShoppingBag size={18} weight="light" aria-hidden="true" />
              {count > 0 && (
                <span className="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-[2px] bg-cta px-1 text-xs font-semibold text-on-cta">
                  {count}
                </span>
              )}
            </button>
            {/* Market switch — far right, to the right of the bag. */}
            <div className="ml-1">
              <RegionSwitcher tone={onPhoto ? "dark" : "paper"} label="Choose your service region" />
            </div>
            <button
              type="button"
              className={cn("flex size-11 items-center justify-center nav:hidden", focusRing)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={18} weight="light" aria-hidden="true" /> : <List size={18} weight="light" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <motion.div
          id="mobile-menu"
          className="nav:hidden fixed inset-0 z-50 flex flex-col bg-canvas text-ink"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduce ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-8 pt-[calc(6.5rem+env(safe-area-inset-top,0px))]">
            <motion.nav
              aria-label="Mobile"
              className="divide-y divide-line border-t border-line"
              {...menuIn}
            >
              {MOBILE_LINKS.map((item) => (
                <motion.div key={item.to} {...menuItem}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(menuLink, isActive ? "text-brass" : "text-ink hover:text-brass", focusRing)
                    }
                  >
                    {item.label}
                    <ArrowUpRight
                      size={16}
                      weight="light"
                      aria-hidden="true"
                      className="shrink-0 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </NavLink>
                </motion.div>
              ))}
            </motion.nav>

            <motion.div {...menuItem} className="mt-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                Stringer designs
              </p>
              <div className="mt-1 grid grid-cols-2 gap-x-4">
                {STRINGERS.map((design) => (
                  <Link
                    key={design.id}
                    to={`/stairs/${design.id}`}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex min-h-11 items-center text-[0.95rem] leading-tight text-muted transition-colors duration-200 hover:text-ink",
                      focusRing,
                    )}
                  >
                    {design.name}
                  </Link>
                ))}
              </div>
            </motion.div>

            <motion.div {...menuItem} className="mt-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                Where you're building
              </p>
              <RegionSwitcher className="mt-2" label="Choose your service region" />
            </motion.div>

            <motion.div {...menuItem} className="mt-7">
              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className={cn(
                  "flex min-h-12 w-full items-center justify-center bg-cta px-5 text-sm font-semibold uppercase tracking-[0.1em] text-on-cta transition-colors duration-200 hover:bg-[#a87432]",
                  focusRing,
                )}
              >
                Request a quote
              </Link>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Stairs, stringers and railing, drawn to your dimensions. One sketch is enough to price it.
              </p>
            </motion.div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-line px-5 pb-[max(1rem,env(safe-area-inset-bottom,0px))] pt-4">
            <p className="text-xs text-muted">Stairs4U &middot; {region.hub}</p>
            <button
              type="button"
              onClick={toggle}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className={cn("flex size-11 items-center justify-center", focusRing)}
            >
              {theme === "dark" ? (
                <Sun size={18} weight="light" aria-hidden="true" />
              ) : (
                <Moon size={18} weight="light" aria-hidden="true" />
              )}
            </button>
          </div>
        </motion.div>
      )}

      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <CartDrawer />

      <footer className="border-t border-line bg-canvas">
        <Container className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" aria-label="Stairs4U" className={cn("flex items-center", focusRing)}>
              <Stairs4ULogo />
            </Link>
            <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-muted">
              Bespoke mono-stringer stairs and engineered steel stringers, quoted as full stairs —
              built for Ontario and South Florida.
            </p>
            <GoogleReviewsBadge className="mt-5" tone="paper" />
            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                Where you're building
              </p>
              <RegionSwitcher className="mt-2" label="Choose your service region" />
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Shop</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link to="/treads" className="text-ink hover:opacity-70">Treads</Link></li>
              <li><Link to="/stairs" className="text-ink hover:opacity-70">Stairs</Link></li>
              <li><Link to="/portfolio" className="text-ink hover:opacity-70">Portfolio</Link></li>
              <li><Link to="/blog" className="text-ink hover:opacity-70">Blog</Link></li>
              <li><Link to="/contact" className="text-ink hover:opacity-70">Request a quote</Link></li>
              <li><Link to="/cart" className="text-ink hover:opacity-70">Cart</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Steel stringer designs</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {STRINGERS.map((design) => (
                <li key={design.id}>
                  <Link to={`/stairs/${design.id}`} className="text-ink hover:opacity-70">
                    {design.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted">Where we build</h2>
            <ul className="mt-4 space-y-4 text-sm">
              {REGION_LIST.map((market) => (
                <li key={market.id}>
                  <p className="flex flex-wrap items-center gap-2 font-semibold text-ink">
                    {market.name}
                    {market.id === region.id && (
                      <span className="rounded-pill border border-brass/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-brass">
                        Selected
                      </span>
                    )}
                  </p>
                  <p className="mt-1 leading-relaxed text-muted">
                    {market.addressLines[0]}
                    <br />
                    {market.addressLines[1]}
                  </p>
                  <a href={market.phoneHref} className={cn("mt-1 inline-block font-medium text-ink hover:text-brass", focusRing)}>
                    {market.phone}
                  </a>
                </li>
              ))}
            </ul>
            <Link
              to="/locations"
              className={cn("mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brass hover:underline", focusRing)}
            >
              Locations & service areas
              <ArrowUpRight size={14} weight="light" aria-hidden="true" />
            </Link>
          </div>
        </Container>
        <Container className="flex flex-col gap-2 border-t border-line py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Stairs4U. All rights reserved.</p>
          <p>Ontario, Canada &middot; Miami, Florida</p>
        </Container>
      </footer>
    </div>
  )
}

