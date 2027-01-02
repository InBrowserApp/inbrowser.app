import { expect, test } from "vitest"
import { calculate, example } from "./clay"

test("distinguishes linear loss, enlargement and print scale", () => {
  const known = calculate({ ...example, rate: "12％" }, "known", "fired", "en")
  expect(known.stats).toEqual({
    loss: "12%",
    increase: "13.64%",
    scale: "113.64%",
  })
  expect(known.result).toEqual({ wet: "25", fired: "22" })
  expect(
    calculate({ ...example, rate: "", size: "25" }, "bar", "wet", "en")
  ).toEqual(known)
})
test("uses exact test lengths and rounds only the final dimension", () => {
  const bar = calculate(
    { ...example, before: "3½", after: "3 1/3", size: "1/3" },
    "bar",
    "fired",
    "en"
  )
  expect(bar.result).toEqual({ wet: "0.35", fired: "0.3333" })
  expect(bar.stats?.loss).toBe("4.76%")
  expect(
    calculate({ ...example, rate: "12,6", size: "3 1/2" }, "known", "wet", "fr")
      .result?.fired
  ).toBe("3,059")
})
test("retains stats for missing or invalid piece sizes", () => {
  for (const size of [
    "",
    "0",
    "0.0009",
    "1000001",
    "-2",
    "1/0",
    "1".repeat(33),
  ]) {
    const out = calculate({ ...example, size }, "known", "wet", "en")
    expect(out.stats?.scale).toBe("113.64%")
    expect(out.result).toBeUndefined()
    expect(out.errors.size).toBe(size ? "length" : undefined)
  }
})
test("distinguishes incomplete inputs from invalid shrinkage", () => {
  for (const rate of ["", "51", "−2"]) {
    const out = calculate({ ...example, rate }, "known", "wet", "en")
    expect(out.errors.rate).toBe(rate ? "percent" : undefined)
    expect(out.stats).toBeUndefined()
  }
  for (const after of ["", "49", "101"]) {
    const out = calculate({ ...example, after }, "bar", "wet", "en")
    expect(out.errors.after).toBe(after ? "range" : undefined)
    expect(out.stats).toBeUndefined()
  }
})
test("handles endpoints and nonzero loss below display precision", () => {
  expect(
    calculate({ ...example, rate: "0" }, "known", "wet", "en").stats
  ).toEqual({ loss: "0%", increase: "0%", scale: "100%" })
  expect(
    calculate({ ...example, after: "50", size: "0.001" }, "bar", "wet", "en")
      .result?.fired
  ).toBe("0.0005")
  expect(
    calculate(
      { ...example, rate: "50", size: "1000000" },
      "known",
      "fired",
      "en"
    ).result?.wet
  ).toBe("2000000")
  expect(
    calculate({ ...example, rate: "0.0001" }, "known", "wet", "en").stats?.loss
  ).toBe("< 0.01%")
})

test("accepts percentages isolated for right-to-left guides and copied summaries", () => {
  for (const [lang, number] of [
    ["ar", "12٫6%"],
    ["he", "12.6%"],
  ] as const) {
    const clipboard = new Intl.NumberFormat(lang, {
      style: "percent",
      maximumFractionDigits: 2,
    }).format(0.126)
    const expected = calculate(
      { ...example, rate: "12.6" },
      "known",
      "wet",
      lang
    )
    expect(expected.stats?.loss).toBe(clipboard)
    for (const text of [number, clipboard]) {
      const rate = "\u2066" + text + "\u2069"
      expect(calculate({ ...example, rate }, "known", "wet", lang)).toEqual(
        expected
      )
    }
  }
})
