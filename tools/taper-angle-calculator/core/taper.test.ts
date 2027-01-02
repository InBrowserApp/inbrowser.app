import { expect, test } from "vitest"
import { calculate, example } from "./taper"

test("uses diameter change for taper and radius change for the angle", () => {
  const shaft = calculate(example, "dimensions", "en")
  expect(shaft.result).toEqual({
    half: "2.8624°",
    full: "5.7248°",
    ratio: "1:10",
    per: "0.1",
    foot: "1.2 in/ft",
  })
  expect(calculate({ ...example, ratio: "1:10" }, "ratio", "en")).toEqual(shaft)
  expect(
    calculate(
      { large: "０．２５", small: "0.2", length: "1", ratio: "" },
      "dimensions",
      "en"
    ).result?.half
  ).toBe("1.4321°")
})
test("accepts points, comma decimals and localized ratios", () => {
  const point = {
    ...example,
    large: "2,5",
    small: "0",
    length: "1,25",
    ratio: "０，５",
  }
  const out = calculate(point, "dimensions", "de")
  expect(out.result?.full).toBe("90°")
  expect(out.result?.ratio).toBe("1:0,5")
  expect(calculate(point, "ratio", "de")).toEqual(out)
})
test("does not lose tiny differences or round near-vertical surfaces to 90 degrees", () => {
  const narrow = {
    ...example,
    large: "1000000",
    small: "999999.999999",
    length: "1000000",
  }
  expect(calculate(narrow, "dimensions", "en").result?.ratio).toBe(
    "1:1000000000000"
  )
  expect(calculate(narrow, "dimensions", "en").result?.half).toBe(
    "0.00000000002864789°"
  )
  const wide = calculate(
    { ...narrow, small: "0", length: "0.000001" },
    "dimensions",
    "en"
  )
  expect(wide.result?.half).toBe("> 89.9999°")
  expect(wide.result?.full).toBe("> 179.9999°")
})
test("distinguishes missing fields, reversed diameters and invalid entries", () => {
  for (const key of ["small", "large", "length"] as const) {
    const source = "dimensions"
    expect(calculate({ ...example, [key]: "" }, source, "en")).toEqual({
      errors: {},
    })
    for (const value of ["-1", "1e3", "0.0000001", "1000001", "x"]) {
      expect(
        calculate({ ...example, [key]: value }, source, "en").errors[key]
      ).toBe(
        key === "small"
          ? value === "1000001"
            ? "order"
            : "invalidSmall"
          : "invalid"
      )
    }
  }
  expect(
    calculate({ ...example, small: "30" }, "dimensions", "en").errors.small
  ).toBe("order")
  expect(
    calculate({ ...example, length: "0" }, "dimensions", "en").errors.length
  ).toBe("invalid")
  expect(calculate({ ...example, ratio: "" }, "ratio", "en")).toEqual({
    errors: {},
  })
  for (const ratio of ["0", "1:0", "foo", "1e3", "1000000000001"]) {
    expect(calculate({ ...example, ratio }, "ratio", "en").errors.ratio).toBe(
      "invalidRatio"
    )
  }
})
test("rounds ratios and per-foot values directly from the measured lengths", () => {
  const point = (large: string, length: string) =>
    calculate({ ...example, large, small: "0", length }, "dimensions", "en")
      .result!
  expect(point("64", "773").ratio).toBe("1:12.07813")
  expect(point("219", "2560").foot).toBe("1.026563 in/ft")
  for (const result of [
    point("3", "1"),
    point("1000000", "0.000001"),
    point("0.000001", "1000000"),
  ]) {
    const pasted = calculate({ ...example, ratio: result.ratio }, "ratio", "en")
    expect(pasted.result?.half).toBe(result.half)
  }
})
