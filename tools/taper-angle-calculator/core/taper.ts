import { parseDecimalText } from "@workspace/localized-number"

export const example = { large: "30", small: "20", length: "100", ratio: "10" }
export type Field = keyof typeof example
export type Source = "dimensions" | "ratio"

export function calculate(input: typeof example, source: Source, lang: string) {
  const errors: Partial<
    Record<Field, "invalid" | "invalidSmall" | "order" | "invalidRatio">
  > = {}
  function read(key: Field) {
    const raw = input[key]
      .replaceAll(/\p{Bidi_Control}/gu, "")
      .trim()
      .replace(/[０-９．，：]/g, (c) => c.normalize("NFKC"))
    if (!raw) return undefined
    const parsed = parseDecimalText(
      key === "ratio" ? raw.replace(/^1\s*:/, "") : raw,
      lang,
      { allowGrouping: false }
    )
    if (key === "ratio") {
      // Accept the full range of ratios from six-place dimensions.
      if (parsed.kind === "valid" && !/[eE]/.test(parsed.value)) {
        const n = Number(parsed.value)
        if (n >= 1e-12 && n <= 1e12) return n
      }
      errors.ratio = "invalidRatio"
      return undefined
    }
    if (parsed.kind === "valid" && /^\+?\d*\.?\d{0,6}$/.test(parsed.value)) {
      const value = Number(parsed.value)
      if (key === "small" && value >= 1000000) {
        errors.small = "order"
        return undefined
      }
      // Work in millionths so close diameter readings subtract exactly.
      if (value <= 1000000 && (value > 0 || key === "small"))
        return Math.round(value * 1e6)
    }
    errors[key] = key === "small" ? "invalidSmall" : "invalid"
    return undefined
  }
  function taper() {
    if (source === "ratio") {
      const ratio = read("ratio")
      return ratio ? { change: 1, length: ratio } : undefined
    }
    const large = read("large")
    const small = read("small")
    const length = read("length")
    if (large && small !== undefined) {
      if (small >= large) errors.small = "order"
      else if (length) return { change: large - small, length }
    }
    return undefined
  }
  const slope = taper()
  if (!slope) return { errors }
  const { change, length } = slope
  const per = change / length
  const half = (Math.atan(per / 2) * 180) / Math.PI
  const fmt = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 7,
    useGrouping: false,
  }).format
  const degrees = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
    .format
  function angle(value: number, limit: number) {
    if (value >= limit - 0.00005) return "> " + degrees(limit - 0.0001) + "°"
    return (value < 0.0001 ? fmt(value) : degrees(value)) + "°"
  }
  return {
    errors,
    result: {
      half: angle(half, 90),
      full: angle(2 * half, 180),
      ratio: "1:" + fmt(length / change),
      per: fmt(per),
      foot: fmt((12 * change) / length) + " in/ft",
    },
  }
}
