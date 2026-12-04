import { rateFor } from "../data/locations"
import { useCart } from "./cart"
import { useCurrencyCode, useMoney } from "./region"

/**
 * Florida free-delivery campaign.
 *
 * The advertised figure is quoted in the market the visitor shops in, and the
 * cart holds base (Canadian) prices, so the threshold is divided back down to
 * base units once and everything is formatted at the end. That keeps the
 * arithmetic honest in both markets: displayed subtotal + displayed remaining
 * always add up to the advertised number.
 */
export const FREE_DELIVERY_THRESHOLD = 1500

export const FREE_DELIVERY_MARKET = "Florida"

type DeliveryProgress = {
  /** Cart subtotal, as displayed */
  subtotal: number
  /** The number the meter counts up to */
  threshold: number
  /** What is still missing, as displayed (0 once earned) */
  remaining: number
  /** 0 … 1 */
  progress: number
  /** true the moment the threshold is met */
  earned: boolean
  remainingLabel: string
  thresholdLabel: string
  currency: string
}

export const useDeliveryProgress = (): DeliveryProgress => {
  const money = useMoney()
  const currency = useCurrencyCode()
  const rate = rateFor(currency)
  const lines = useCart((state) => state.lines)
  const subtotalBase = lines.reduce((sum, line) => sum + line.unitPrice * line.qty, 0)

  const thresholdBase = FREE_DELIVERY_THRESHOLD / rate
  const remainingBase = Math.max(0, thresholdBase - subtotalBase)

  return {
    subtotal: Math.round(subtotalBase * rate),
    threshold: FREE_DELIVERY_THRESHOLD,
    remaining: Math.round(remainingBase * rate),
    progress: Math.min(1, subtotalBase / thresholdBase),
    earned: subtotalBase >= thresholdBase,
    remainingLabel: money(remainingBase),
    thresholdLabel: money(FREE_DELIVERY_THRESHOLD / rate),
    currency,
  }
}
