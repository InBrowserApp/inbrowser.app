import { expect, test } from "vitest"
import { calculate, type Entries } from "./duration"

const sample: Entries = {
  rate: "5",
  ytm: "5",
  years: "5",
  frequency: "semiannual",
  shift: "100",
}
const calc = (override: Partial<Entries>, lang = "en") =>
  calculate({ ...sample, ...override }, lang)
test("contrasts linear duration with full discounted cash flows", () => {
  expect(calc({}).result).toEqual({
    modified: "4.3760",
    macaulay: "4.4854",
    price: "100.0000",
    newYield: "6.0000%",
    newPrice: "95.7349",
    estimate: "-4.3760%",
    actual: "-4.2651%",
  })
})
test("uses remaining years for zero coupons and handles a negative yield", () => {
  expect(
    calc({
      rate: "0",
      years: "2",
      ytm: "0",
      frequency: "annual",
      shift: "−100",
    }).result
  ).toMatchObject({
    modified: "2.0000",
    macaulay: "2.0000",
    price: "100.0000",
    newPrice: "102.0304",
    newYield: "-1.0000%",
    estimate: "2.0000%",
    actual: "2.0304%",
  })
  expect(
    calc({ rate: "0", years: "1", frequency: "annual", ytm: "-5", shift: "0" })
      .result
  ).toMatchObject({
    modified: "1.0526",
    price: "105.2632",
    actual: "0.0000%",
    estimate: "0.0000%",
  })
})
test("keeps full coupon periods and localized inputs, including exact ties", () => {
  expect(
    calc(
      {
        frequency: "quarterly",
        years: "０，２５",
        rate: "０，０００２",
        ytm: "0",
        shift: "＋０",
      },
      "de"
    ).result?.price
  ).toBe("100,0001")
  expect(
    calc({
      frequency: "quarterly",
      years: "100",
      ytm: "50",
      rate: "0",
      shift: "500",
    }).result?.price
  ).toBe("< 0.0001")
})
test("rejects malformed rates, fractional basis points, ranges and partial periods", () => {
  const bad = { rate: "101", ytm: "-5.0001", years: "2.25", shift: "1.5" }
  expect(calc(bad).errors).toEqual({
    rate: "rateError",
    ytm: "ytmError",
    years: "yearsError",
    shift: "shiftError",
  })
  for (const input of [
    { rate: "-1" },
    { ytm: "51" },
    { years: "0" },
    { years: "101" },
    { shift: "501" },
    { shift: "-501" },
    { rate: "0.00001" },
    { rate: "０".repeat(33) },
    { ytm: "1e1" },
    { years: "abc" },
    { shift: "" },
  ])
    expect(calc(input).result).toBeNull()
})
test("accepts pasted localized percentages only in rate fields", () => {
  for (const [lang, ytm] of [
    ["en", "-2.0000%"],
    ["fr", "−2,0000 %"],
    ["tr", "-%2,0000"],
    ["th", "-๒.๐๐๐๐%"],
    ["ar", "-٢٫٠٠٠٠٪"],
  ] as const) {
    expect(calc({ ytm, rate: "５％" }, lang).result).toEqual(
      calc({ ytm: "-2" }, lang).result
    )
  }
  expect(
    calc({ rate: "5%%", ytm: "%2%", years: "5%", shift: "1%" }).errors
  ).toEqual({
    rate: "rateError",
    ytm: "ytmError",
    years: "yearsError",
    shift: "shiftError",
  })
})
