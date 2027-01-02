import { parseDecimalText } from "@workspace/localized-number"

export const shapes = ["round", "square", "rectangle"] as const
export type Shape = (typeof shapes)[number]
export type Unit = "cm" | "in"
export type Portion = "party" | "wedding"
export const maximum = { cm: 80, in: 32 }
export const target = { party: 1.5, wedding: 1 }
export function read(raw: string, unit: Unit, lang: string) {
  const s = raw.trim()
  if (!s || s.length > 24) return
  const parsed = parseDecimalText(
    s.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  if (parsed.kind !== "valid" || !/^\+?\d+(?:\.\d{0,2})?$/.test(parsed.value))
    return
  const n = Number(parsed.value)
  return n > 0 && n <= maximum[unit] ? n : undefined
}

export function plan(
  shape: Shape,
  unit: Unit,
  portion: Portion,
  size: number,
  depth: number
) {
  const inch = unit === "cm" ? 2.54 : 1
  const short = target[portion] * inch
  const long = 2 * inch
  if (shape === "round") {
    const radius = size / 2
    const bands = Math.max(
      1,
      Math.round(Math.round(size * 100) / Math.round(2 * long * 100))
    )
    const band = radius / bands
    const rings = Array.from({ length: bands }, (_, i) =>
      Math.floor((Math.PI * band ** 2 * (2 * (bands - i) - 1)) / (short * long))
    )
    return {
      kind: "round" as const,
      diameter: size,
      rings,
      total: rings.reduce((a, b) => a + b, 0),
    }
  }
  // Hundredths are exact for the input precision and both target dimensions.
  const fit = (side: number, step: number) =>
    Math.floor(Math.round(side * 100) / Math.round(step * 100))
  const height = shape === "square" ? size : depth
  function grid(x: number, y: number) {
    const columns = fit(size, x)
    const rows = fit(height, y)
    return {
      kind: "grid" as const,
      columns,
      rows,
      height,
      width: size,
      total: columns * rows,
    }
  }
  const horizontal = grid(long, short)
  const vertical = grid(short, long)
  return horizontal.total >= vertical.total ? horizontal : vertical
}
export type Plan = ReturnType<typeof plan>
