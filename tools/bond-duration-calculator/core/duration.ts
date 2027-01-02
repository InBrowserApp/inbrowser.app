/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"

export const periods = { annual: 1, semiannual: 2, quarterly: 4 }
export const fields = ["rate", "ytm", "years", "frequency", "shift"] as const
type Field = Exclude<(typeof fields)[number], "frequency">
export type Entries = Record<Field, string> & {
  frequency: keyof typeof periods
}
const scale = 1_000_000n // Rates as fractions, in steps of 0.0001 percentage point.

// Discount backwards, keeping price and time-weighted price over the same
// denominator. Each coupon is rate/base of par and principal is paid once.
function value(base: bigint, rate: bigint, yieldRate: bigint, count: bigint) {
  const discount = base + yieldRate
  let price = 0n,
    weighted = 0n,
    den = 1n
  for (let i = count; i > 0n; i--) {
    const payment = (rate + (i === count ? base : 0n)) * den
    price = base * price + payment
    weighted = base * weighted + i * payment
    den *= discount
  }
  return { price, weighted, den }
}

export function calculate(input: Entries, lang: string) {
  const frequency = BigInt(periods[input.frequency])
  const errors: Partial<Record<Field, `${Field}Error`>> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return null
    const parsed =
      raw.length > 32
        ? null
        : parseDecimalText(
            raw
              .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
              .replace(/−/g, "-")
              .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50)),
            lang,
            { allowGrouping: false }
          )
    if (
      parsed?.kind === "valid" &&
      /^[+-]?\d{1,8}(?:\.\d{0,4})?$/.test(parsed.value)
    ) {
      const [whole, fraction = ""] = parsed.value.split(".")
      const n = BigInt(whole + fraction.padEnd(4, "0"))
      if (key === "shift") {
        if (n % 10000n === 0n && n >= -5n * scale && n <= 5n * scale)
          return n / 100n
      } else if (key === "years") {
        if (n > 0n && n <= scale && (n * frequency) % 10000n === 0n)
          return (n * frequency) / 10000n
      } else if (
        key === "rate" ? n >= 0n && n <= scale : n >= -50000n && n <= 500000n
      )
        return n
    }
    errors[key] = `${key}Error`
    return null
  }
  const rate = read("rate"),
    ytm = read("ytm"),
    count = read("years"),
    shift = read("shift")
  if (rate === null || ytm === null || !count || shift === null)
    return { errors, result: null }
  const base = frequency * scale
  const before = value(base, rate, ytm, count)
  const after = value(base, rate, ytm + shift, count)
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  })
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    minimumFractionDigits: 4,
    maximumFractionDigits: 4,
  })
  function format(n: bigint, d: bigint, pct = false) {
    const magnitude = n < 0n ? -n : n
    const rounded = (magnitude * (pct ? scale : 10000n) + d / 2n) / d
    const digits = n < 0n ? -rounded : rounded
    if (pct) return percent.format(`${digits}e-6` as `${number}`)
    if (!rounded) return "< " + money.format(0.0001)
    return money.format(`${digits}e-4` as `${number}`)
  }
  const current = before.price * after.den
  const modifiedDen = before.price * (base + ytm)
  return {
    errors,
    result: {
      modified: format(before.weighted * scale, modifiedDen),
      macaulay: format(before.weighted, before.price * frequency),
      price: format(100n * before.price, before.den),
      newYield: format(ytm + shift, scale, true),
      newPrice: format(100n * after.price, after.den),
      estimate: format(-before.weighted * shift, modifiedDen, true),
      actual: format(after.price * before.den - current, current, true),
    },
  }
}
