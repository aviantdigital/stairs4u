import type { Currency } from "../data/locations"

const formatters: Record<Currency, Intl.NumberFormat> = {
  CAD: new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }),
  USD: new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }),
}

/** Whole-dollar money in the visitor's market currency. */
export const formatMoney = (value: number, currency: Currency = "CAD") =>
  formatters[currency].format(value)
