import { Check, Minus, Plus } from "@phosphor-icons/react"
import { lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from "react"
import { Link, useNavigate, useParams } from "react-router"
import {
  FINISHES,
  LENGTHS,
  SPECIES,
  STYLES,
  THICKNESSES,
  WIDTHS,
  finishLabel,
  leadTime,
  priceFor,
  productById,
  productPath,
  speciesById,
  styleLabel,
  thicknessFromParam,
  thicknessLabel,
  widthLabel,
  type TreadConfig,
} from "../data/catalog"
import { useCart } from "../lib/cart"
import { cn } from "../lib/cn"
import { useCurrencyCode, useMoney } from "../lib/region"
import { usePageTitle } from "../lib/usePageTitle"
import { preloadAllWoods, preloadWood } from "../lib/wood"
import { Container } from "../components/layout/Container"
import { ModelLoader } from "../components/three/ModelLoader"
import { WebGLBoundary, canUseWebGL } from "../components/three/WebGLBoundary"
import { PrimaryButton, PrimaryLink, focusRing } from "../components/ui/Buttons"
import { PageHero } from "../components/ui/Craft"
import { WoodSwatch } from "../components/ui/WoodSwatch"
import { TreadDetails } from "../components/product/TreadDetails"

const TreadStage = lazy(() => import("../components/three/TreadStage"))

/* ------------------------------- Option UI -------------------------------- */

const chip =
  "inline-flex min-h-11 items-center justify-center rounded-full border px-4 text-sm font-medium tabular-nums transition-colors duration-200 ease-out"

const ChipGroup = <T extends string | number>({
  label,
  options,
  value,
  onChange,
  format,
}: {
  label: string
  options: readonly T[]
  value: T
  onChange: (next: T) => void
  format: (item: T) => string
}) => (
  <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
    {options.map((item) => {
      const selected = item === value
      return (
        <button
          key={String(item)}
          type="button"
          role="radio"
          aria-checked={selected}
          onClick={() => onChange(item)}
          className={cn(
            chip,
            focusRing,
            selected ? "border-ink bg-ink text-canvas" : "border-line bg-elev text-ink hover:border-ink/50",
          )}
        >
          {format(item)}
        </button>
      )
    })}
  </div>
)

const OptionGroup = ({ title, value, children }: { title: string; value: string; children: ReactNode }) => (
  <div className="grid gap-3">
    <div className="flex items-baseline justify-between gap-3">
      <h3 className="text-sm font-semibold text-ink">{title}</h3>
      <p className="text-sm text-muted">{value}</p>
    </div>
    {children}
  </div>
)

const WoodRail = ({ active, onPick }: { active: TreadConfig["species"]; onPick: (id: TreadConfig["species"]) => void }) => (
  <div className="-mx-4 -mt-1.5 flex gap-3 overflow-x-auto px-4 pb-2 pt-1.5 [scrollbar-width:thin] lg:-mx-1 lg:px-1" role="radiogroup" aria-label="Wood">
    {SPECIES.map((item) => {
      const selected = item.id === active
      return (
        <button
          key={item.id}
          type="button"
          role="radio"
          aria-checked={selected}
          aria-label={item.name}
          onPointerEnter={() => preloadWood(item.id)}
          onPointerDown={() => preloadWood(item.id)}
          onFocus={() => preloadWood(item.id)}
          onClick={() => onPick(item.id)}
          className={cn(
            "group flex w-[88px] shrink-0 flex-col gap-1.5 text-left",
            focusRing,
          )}
        >
          <span
            className={cn(
              "relative block aspect-square w-full overflow-hidden rounded-[10px] transition-[box-shadow,transform] duration-200 ease-out",
              selected ? "ring-2 ring-ink ring-offset-2 ring-offset-canvas" : "ring-1 ring-line group-hover:ring-ink/50",
            )}
          >
            <WoodSwatch speciesId={item.id} />
            {selected && (
              <span className="absolute right-1 top-1 flex size-5 items-center justify-center rounded-full bg-ink text-canvas">
                <Check size={11} weight="bold" aria-hidden="true" />
              </span>
            )}
          </span>
          <span className={cn("truncate text-xs", selected ? "font-semibold text-ink" : "text-muted group-hover:text-ink")}>
            {item.name}
          </span>
        </button>
      )
    })}
  </div>
)

/* --------------------------------- Page ----------------------------------- */

export const ProductPage = () => {
  const { speciesId = "", thickness: thicknessParam } = useParams()
  const product = productById(speciesId)
  const thickness = thicknessFromParam(thicknessParam)
  const navigate = useNavigate()
  const add = useCart((state) => state.add)
  const setCartOpen = useCart((state) => state.setOpen)
  const [cut, setCut] = useState<Pick<TreadConfig, "length" | "width" | "style" | "finish">>({
    length: 42,
    width: 11.5,
    style: "standard",
    finish: "unfinished",
  })
  const money = useMoney()
  const currency = useCurrencyCode()
  const [qty, setQty] = useState(1)
  // Photo first: it is the LCP asset, so the canvas only mounts once the browser is idle.
  const [view, setView] = useState<"photo" | "3d">("photo")
  const [stageMounted, setStageMounted] = useState(false)
  const [modelReady, setModelReady] = useState(false)
  const [webglFailed, setWebglFailed] = useState(false)
  const [addedSignature, setAddedSignature] = useState<string | null>(null)
  const resolvedSpecies = product?.id ?? "white-oak"
  const resolvedThickness = thickness?.inches ?? 3
  const config: TreadConfig = { ...cut, species: resolvedSpecies, thickness: resolvedThickness }
  const signature = `${config.species}|${config.length}|${config.width}|${config.thickness}|${config.style}|${config.finish}|${qty}`
  const added = addedSignature === signature
  const species = speciesById(config.species)
  usePageTitle(
    product && thickness ? `${thicknessLabel(config.thickness)} ${species.name} tread | Stairs4U` : "Page not found | Stairs4U",
  )

  useEffect(() => {
    if (!product) return
    preloadWood(product.id)
    preloadAllWoods()
  }, [product])

  // Warm the WebGL stage while the shopper is still reading the photo, so tapping
  // "3D model" is instant instead of a spinner. It never competes with first paint.
  // If this browser cannot create a context, skip the stage — mounting it throws
  // and would blank the whole page, including Add to cart.
  useEffect(() => {
    if (!canUseWebGL()) {
      setWebglFailed(true)
      return
    }
    const mount = () => setStageMounted(true)
    const timer = window.setTimeout(mount, 1400)
    const idle = window.requestIdleCallback?.(() => {
      window.clearTimeout(timer)
      mount()
    }, { timeout: 2600 })
    return () => {
      window.clearTimeout(timer)
      if (idle !== undefined) window.cancelIdleCallback?.(idle)
    }
  }, [])

  const handleModelReady = useCallback(() => setModelReady(true), [])
  const handleWebGLFail = useCallback(() => setWebglFailed(true), [])
  const handleView = (next: "photo" | "3d") => setView(next)

  if (!product || !thickness) {
    return (
      <PageHero
        compact
        photo="/photos/treads/birch.jpg"
        alt="Birch tread"
        texture="/textures/wood/white_maple_veneer_diff.jpg"
        textureAlt="Maple veneer grain"
        eyebrow="Treads"
        title="Page not found"
        lead="We don't cut that one — not yet."
      >
        <PrimaryLink to="/treads" className="w-full justify-between sm:w-auto">
          Shop treads
        </PrimaryLink>
      </PageHero>
    )
  }

  const price = priceFor(config)
  const lineTotal = price * qty
  const name = `${thicknessLabel(config.thickness)} ${species.name} tread`

  const handleAdd = () => {
    add({
      name,
      species: config.species,
      length: config.length,
      width: config.width,
      thickness: config.thickness,
      style: config.style,
      finish: config.finish,
      unitPrice: price,
      qty,
    })
    setAddedSignature(signature)
  }

  return (
    <>
      {/* ----------------------------- Breadcrumb ---------------------------- */}
      <div className="bg-canvas pt-[calc(8rem+env(safe-area-inset-top,0px))]">
        <Container>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
              <li>
                <Link to="/treads" className={cn("rounded hover:text-ink", focusRing)}>
                  Treads
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link to={`/treads/${species.id}/${config.thickness}`} className={cn("rounded hover:text-ink", focusRing)}>
                  {species.name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-ink" aria-current="page">
                {thicknessLabel(config.thickness)}
              </li>
            </ol>
          </nav>
        </Container>
      </div>

      <Container className="grid items-start gap-10 bg-canvas pb-24 pt-6 md:pt-8 lg:grid-cols-12 lg:gap-12 lg:pb-16">
        {/* -------------------------------- Gallery ------------------------------ */}
        <div className="lg:sticky lg:top-[calc(5.5rem+env(safe-area-inset-top,0px))] lg:col-span-7 lg:self-start">
          <div className="mb-3 flex items-center justify-between gap-3">
            <div className="inline-flex rounded-full border border-line bg-elev p-1" role="group" aria-label="Gallery view">
              {(
                [
                  ["photo", "Photo"],
                  ["3d", "3D model"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={view === id}
                  onClick={() => handleView(id)}
                  className={cn(
                    "min-h-9 rounded-full px-4 text-sm font-medium transition-colors duration-200",
                    focusRing,
                    view === id ? "bg-ink text-canvas" : "text-muted hover:text-ink",
                  )}
                >
                  {label}
                  {id === "3d" && !modelReady && !webglFailed && (
                    <span className="ml-1.5 inline-block size-1.5 animate-pulse rounded-full bg-brass align-middle" aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>
            <p className="hidden text-sm text-muted sm:block">
              {config.length}" long · {widthLabel(config.width)} wide
            </p>
          </div>

          <div className="relative h-[min(58svh,460px)] min-h-[300px] overflow-hidden rounded-[var(--radius-card)] border border-line bg-gradient-to-b from-elev to-canvas sm:min-h-[380px] lg:h-[min(74svh,720px)] lg:min-h-[480px]">
            {/* Photo is the first paint and the fallback if WebGL never shows up. */}
            <img
              src={`/photos/treads/${species.id}.jpg`}
              alt={`${species.name} solid-wood tread`}
              width={1080}
              height={1080}
              fetchPriority="high"
              decoding="async"
              className={cn(
                "absolute inset-0 h-full w-full object-contain p-2 transition-opacity duration-500 ease-out sm:p-4",
                view === "3d" && modelReady ? "opacity-0" : "opacity-100",
              )}
            />

            {/* Mounted in the background so the model download finishes before it is asked for. */}
            {stageMounted && !webglFailed && (
              <div
                className={cn(
                  "absolute inset-0 transition-opacity duration-500 ease-out",
                  view === "3d" ? "opacity-100" : "pointer-events-none opacity-0",
                )}
                aria-hidden={view !== "3d"}
                inert={view !== "3d"}
              >
                <WebGLBoundary onFail={handleWebGLFail}>
                  <Suspense fallback={null}>
                    <TreadStage config={config} showChrome onReady={handleModelReady} />
                  </Suspense>
                </WebGLBoundary>
              </div>
            )}

            {view === "3d" && webglFailed && (
              <div className="absolute inset-0 z-10 flex items-end bg-canvas/85 p-4">
                <p className="max-w-[36ch] text-sm leading-relaxed text-ink">
                  This browser can't start the 3D view. The photo is the tread.
                </p>
              </div>
            )}

            {view === "3d" && !webglFailed && !modelReady && (
              <div className="absolute inset-0 z-10 bg-canvas/80 backdrop-blur-[1px]">
                <ModelLoader />
              </div>
            )}

            <div className="pointer-events-none absolute left-4 top-4 rounded-[10px] bg-white/92 px-3 py-2 text-xs leading-snug text-[#171717] shadow-[0_2px_8px_rgba(20,22,26,0.10)] backdrop-blur-sm">
              <p className="font-semibold">{name}</p>
              <p className="text-[#5b5b63]">{styleLabel(config.style)} · {finishLabel(config.finish)}</p>
            </div>
          </div>
        </div>

        {/* ------------------------------ Purchase panel ------------------------- */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Solid-wood tread</p>
          <h1 className="mt-2 text-3xl sm:text-4xl">{name}</h1>
          <p className="mt-3 leading-relaxed text-muted">{species.blurb}</p>

          <div className="mt-6 flex items-end justify-between gap-4 border-y border-line py-5">
            <div>
              <p className="font-display text-4xl font-semibold tracking-[-0.04em] tabular-nums">{money(price)}</p>
              <p className="mt-1 text-sm text-muted">{leadTime(config.finish)}</p>
            </div>
            <p className="max-w-[16ch] text-right text-xs leading-snug text-muted">
              Sample pricing in {currency}. Updates as you choose.
            </p>
          </div>

          <div className="mt-6 grid gap-6">
            <OptionGroup title="Wood" value={species.name}>
              <WoodRail
                active={config.species}
                onPick={(id) => navigate(productPath(id, config.thickness), { replace: true })}
              />
            </OptionGroup>

            <OptionGroup title="Thickness" value={thicknessLabel(config.thickness)}>
              <ChipGroup
                label="Thickness"
                options={THICKNESSES.map((t) => t.inches)}
                value={config.thickness}
                onChange={(inches) => navigate(productPath(config.species, inches), { replace: true })}
                format={(inches) => thicknessLabel(inches)}
              />
            </OptionGroup>

            <OptionGroup title="Length" value={`${config.length}"`}>
              <ChipGroup
                label="Length"
                options={LENGTHS}
                value={config.length}
                onChange={(length) => setCut((current) => ({ ...current, length }))}
                format={(item) => `${item}"`}
              />
            </OptionGroup>

            <OptionGroup title="Width" value={widthLabel(config.width)}>
              <ChipGroup
                label="Width"
                options={WIDTHS.map((w) => w.inches)}
                value={config.width}
                onChange={(inches) => setCut((current) => ({ ...current, width: inches }))}
                format={(inches) => widthLabel(inches)}
              />
            </OptionGroup>

            <OptionGroup title="Style" value={styleLabel(config.style)}>
              <ChipGroup
                label="Style"
                options={STYLES.map((s) => s.id)}
                value={config.style}
                onChange={(style) => setCut((current) => ({ ...current, style }))}
                format={(id) => styleLabel(id)}
              />
            </OptionGroup>

            <OptionGroup title="Finish" value={finishLabel(config.finish)}>
              <ChipGroup
                label="Finish"
                options={FINISHES.map((f) => f.id)}
                value={config.finish}
                onChange={(finish) => setCut((current) => ({ ...current, finish }))}
                format={(id) => finishLabel(id)}
              />
            </OptionGroup>
          </div>

          {/* ------------------------------ Add to cart ------------------------ */}
          <div className="mt-8 grid gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 rounded-full border border-line bg-elev p-1" aria-label="Quantity">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  className={cn("flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5", focusRing)}
                >
                  <Minus size={16} weight="light" aria-hidden="true" />
                </button>
                <span className="w-8 text-center font-medium tabular-nums" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((value) => Math.min(24, value + 1))}
                  className={cn("flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/5", focusRing)}
                >
                  <Plus size={16} weight="light" aria-hidden="true" />
                </button>
              </div>
              <PrimaryButton onClick={handleAdd} className="min-w-0 flex-1 justify-between">
                <span className="truncate">Add to cart · {money(lineTotal)}</span>
              </PrimaryButton>
            </div>

            {added ? (
              <div
                role="status"
                className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-card)] border border-line bg-elev px-4 py-3 text-sm"
              >
                <p className="font-medium text-ink">
                  Added {qty} × {name} to your cart.
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCartOpen(true)}
                    className={cn("min-h-10 px-2 font-medium text-ink underline underline-offset-4", focusRing)}
                  >
                    View cart
                  </button>
                  <PrimaryLink to="/checkout" className="min-h-10 py-1 pl-4 pr-1 text-sm">
                    Checkout
                  </PrimaryLink>
                </div>
              </div>
            ) : (
              <ul className="grid gap-2 text-sm text-muted">
                {[
                  "Sandwich-glued so it stays flat",
                  "Faces, edges and ends finished",
                  "1/8 in round-over nosing",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check size={14} weight="bold" aria-hidden="true" className="text-brass" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Container>

      {/* ------------------------------- Details ------------------------------- */}
      <Container>
        <TreadDetails species={species} config={config} price={price} onAdd={handleAdd} />
      </Container>

      {/* ---------------------- Mobile sticky buy bar ---------------------- */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-canvas/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-6px_20px_rgba(20,22,26,0.08)] backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate text-xs text-muted">{species.name} · {thicknessLabel(config.thickness)}</p>
            <p className="font-display text-2xl font-semibold tracking-[-0.03em] tabular-nums">{money(price)}</p>
          </div>
          <PrimaryButton onClick={handleAdd} className="shrink-0">
            Add to cart
          </PrimaryButton>
        </div>
      </div>
    </>
  )
}
