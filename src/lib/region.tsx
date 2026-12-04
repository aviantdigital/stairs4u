import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { REGIONS, rateFor, regionById, type Region, type RegionId } from "../data/locations"
import { formatMoney } from "./format"

const STORAGE_KEY = "stairs4u-region"

const isRegionId = (value: unknown): value is RegionId =>
  value === "ontario" || value === "florida"

/**
 * First visit: language decides, then time zone, then the home market.
 * Returning visitors keep whatever they picked.
 */
const detectRegion = (): RegionId => {
  if (typeof window === "undefined") return "ontario"
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isRegionId(saved)) return saved
  } catch {
    /* storage blocked — fall through to detection */
  }

  const langs = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const raw of langs) {
    const lang = String(raw ?? "").toLowerCase()
    if (lang === "en-ca" || lang.startsWith("fr-ca")) return "ontario"
    if (lang === "en-us") return "florida"
  }

  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? ""
  if (/toronto|montreal|halifax|moncton|winnipeg|regina|edmonton|vancouver|st_johns/i.test(tz)) {
    return "ontario"
  }
  if (/new_york|chicago|denver|phoenix|los_angeles|anchorage|honolulu|detroit|miami/i.test(tz)) {
    return "florida"
  }
  return "ontario"
}

type RegionContextValue = {
  region: Region
  regionId: RegionId
  setRegion: (id: RegionId) => void
  /** the other market — handy for "also serving" links */
  other: Region
}

const RegionContext = createContext<RegionContextValue | null>(null)

export const RegionProvider = ({ children }: { children: ReactNode }) => {
  const [regionId, setRegionId] = useState<RegionId>(detectRegion)

  useEffect(() => {
    const region = REGIONS[regionId]
    document.documentElement.lang = region.htmlLang
    try {
      localStorage.setItem(STORAGE_KEY, regionId)
    } catch {
      /* private mode — the session still works */
    }
  }, [regionId])

  const setRegion = useCallback((id: RegionId) => setRegionId(id), [])

  const value = useMemo<RegionContextValue>(
    () => ({
      region: regionById(regionId),
      regionId,
      setRegion,
      other: regionById(regionId === "ontario" ? "florida" : "ontario"),
    }),
    [regionId, setRegion],
  )

  return <RegionContext.Provider value={value}>{children}</RegionContext.Provider>
}

export const useRegion = () => {
  const context = useContext(RegionContext)
  if (!context) throw new Error("useRegion must be used inside <RegionProvider>")
  return context
}

/** Same as useRegion but safe outside the provider (SEO helpers, tests). */
export const useRegionOptional = () => useContext(RegionContext)

/**
 * Price formatter for the active market. Catalogue prices are Canadian, so a
 * US visitor sees the same tread converted to dollars once, at render time.
 */
export const useMoney = () => {
  const { region } = useRegion()
  const { currency } = region
  return useCallback(
    (value: number) => formatMoney(Math.round(value * rateFor(currency)), currency),
    [currency],
  )
}

export const useCurrencyCode = () => useRegion().region.currency
