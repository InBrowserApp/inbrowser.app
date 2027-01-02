import { parseUnsignedQuantity } from "@workspace/fraction-math"

export const example = { rate: "12", before: "100", after: "88", size: "22" }
export type Field = keyof typeof example
export type Size = "wet" | "fired"
export type Source = "known" | "bar"
export function calculate(
  input: typeof example,
  source: Source,
  given: Size,
  lang: string
) {
  const errors: Partial<Record<Field, "length" | "percent" | "range">> = {}
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return
    const raw =
      key === "rate"
        ? text
            .replaceAll(/\p{Bidi_Control}/gu, "")
            .trim()
            .replace(/^[%٪％]|[%٪％]$/, "")
        : text
    const parsed = raw.length <= 32 ? parseUnsignedQuantity(raw, lang) : null
    if (parsed?.kind === "valid") {
      const { numerator: n, denominator: d } = parsed.value
      if (key === "rate" ? n <= 50n * d : n * 1000n >= d && n <= 1000000n * d)
        return { n, d }
    }
    errors[key] = key === "rate" ? "percent" : "length"
    return undefined
  }
  // Keep the retained fraction exact, including for fractional test lengths.
  function retention() {
    if (source === "known") {
      const rate = read("rate")
      if (rate) return { n: 100n * rate.d - rate.n, d: 100n * rate.d }
    } else {
      const before = read("before")
      const after = read("after")
      if (before && after) {
        const n = after.n * before.d
        const d = before.n * after.d
        if (n <= d && n * 2n >= d) return { n, d }
        errors.after = "range"
      }
    }
    return undefined
  }

  const ratio = retention()
  const size = read("size")
  if (!ratio) return { errors }
  const { n, d } = ratio
  const length = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 4,
    useGrouping: false,
  })
  const pct = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  // Both four-place lengths and hundredths of a percent use a scale of 10,000.
  function format(a: bigint, b: bigint, formatter: Intl.NumberFormat) {
    const rounded = (a * 10000n + b / 2n) / b
    if (a > 0n && !rounded) return "< " + formatter.format(0.0001)
    return formatter.format(Number(rounded) / 10000)
  }
  const loss = format(d - n, d, pct)
  const increase = format(d - n, n, pct)
  const scale = format(d, n, pct)
  function dimensions() {
    if (!size) return
    const original = format(size.n, size.d, length)
    return given === "wet"
      ? { wet: original, fired: format(size.n * n, size.d * d, length) }
      : { wet: format(size.n * d, size.d * n, length), fired: original }
  }
  return {
    errors,
    stats: { loss, increase, scale },
    result: dimensions(),
    retained: Number(n) / Number(d),
  }
}
