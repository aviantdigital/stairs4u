import { create } from "zustand"
import { persist } from "zustand/middleware"
import {
  describeConfig,
  type FinishId,
  type LengthInches,
  type SpeciesId,
  type StyleId,
  type ThicknessInches,
  type TreadConfig,
  type WidthInches,
} from "../data/catalog"

export type CartLine = {
  id: string
  name: string
  species: SpeciesId
  length: LengthInches
  width: WidthInches
  thickness: ThicknessInches
  style: StyleId
  finish: FinishId
  qty: number
  unitPrice: number
}

type CartInput = Omit<CartLine, "id" | "qty"> & { qty?: number }

type CartState = {
  lines: CartLine[]
  open: boolean
  setOpen: (open: boolean) => void
  add: (input: CartInput) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
}

const lineId = (line: Pick<CartLine, "species" | "length" | "width" | "thickness" | "style" | "finish">) =>
  [line.species, line.length, line.width, line.thickness, line.style, line.finish].join("|")

export const configFromLine = (line: CartLine): TreadConfig => ({
  species: line.species,
  length: line.length,
  width: line.width,
  thickness: line.thickness,
  style: line.style,
  finish: line.finish,
})

export const lineSummary = (line: CartLine) => describeConfig(configFromLine(line))

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      open: false,
      setOpen: (open) => set({ open }),
      add: (input) => {
        const id = lineId(input)
        const qty = input.qty ?? 1
        const existing = get().lines.find((line) => line.id === id)
        if (existing) {
          set({
            lines: get().lines.map((line) =>
              line.id === id ? { ...line, qty: Math.min(24, line.qty + qty) } : line,
            ),
          })
          return
        }
        set({ lines: [...get().lines, { ...input, id, qty: Math.min(24, qty) }] })
      },
      setQty: (id, qty) => {
        if (qty <= 0) {
          set({ lines: get().lines.filter((line) => line.id !== id) })
          return
        }
        set({
          lines: get().lines.map((line) =>
            line.id === id ? { ...line, qty: Math.min(24, qty) } : line,
          ),
        })
      },
      remove: (id) => set({ lines: get().lines.filter((line) => line.id !== id) }),
      clear: () => set({ lines: [] }),
    }),
    {
      name: "stairs4u-cart-v2",
      partialize: (state) => ({ lines: state.lines }),
    },
  ),
)

export const useCartCount = () => useCart((state) => state.lines.reduce((sum, line) => sum + line.qty, 0))
