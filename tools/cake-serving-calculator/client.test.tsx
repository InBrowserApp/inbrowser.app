import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { expect, test, afterEach } from "vitest"
import { plan, read } from "./core/cake"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
test("counts party and wedding slices separately for each circular band", () => {
  expect(plan("round", "in", "party", 8, 8)).toMatchObject({
    total: 16,
    rings: [12, 4],
    diameter: 8,
  })
  expect(plan("round", "cm", "wedding", 20.32, 20.32)).toMatchObject({
    total: 24,
    rings: [18, 6],
    diameter: 20.32,
  })
  expect(plan("round", "cm", "party", 15.24, 15.24)).toMatchObject({
    rings: [7, 2],
  })
})
test("chooses the better grid in either orientation and includes exact metric fits", () => {
  expect(plan("rectangle", "in", "party", 13, 9)).toMatchObject({
    columns: 6,
    rows: 6,
    total: 36,
  })
  expect(plan("rectangle", "cm", "party", 3.81, 5.08)).toMatchObject({
    columns: 1,
    rows: 1,
    total: 1,
  })
  expect(plan("square", "in", "wedding", 8, 8)).toMatchObject({
    columns: 4,
    rows: 8,
    total: 32,
  })
})
test("accepts localized decimal dimensions and rejects out-of-range values", () => {
  expect(read("２０，３２", "cm", "de")).toBe(20.32)
  for (const s of [
    "",
    "0",
    "-1",
    "1,000",
    "1.234",
    "NaN",
    "2e1",
    "32.01",
    "1".repeat(25),
  ])
    expect(read(s, "in", "en")).toBeUndefined()
})
function setup(lang = "en") {
  render(<Calculator lang={lang} messages={m} />)
  const select = (name: string, value: string) =>
    fireEvent.change(screen.getByRole("combobox", { name }), {
      target: { value },
    })
  const edit = (value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[0]!, { target: { value } })
  return {
    select,
    edit,
    status: screen.getByRole("status"),
  }
}
test("matches the drawing to the count and clears stale plans on invalid input", () => {
  const { edit, status } = setup()
  expect(status.querySelectorAll("circle")).toHaveLength(2)
  expect(status.querySelectorAll("line")).toHaveLength(16)
  edit("4")
  expect(status.textContent).toContain("90°")
  edit("2")
  expect(status.querySelectorAll("line")).toHaveLength(0)
  edit("1")
  expect(status.textContent).toBe(m.small)
  edit("")
  expect(status.textContent).toBe(m.empty)
  edit("100")
  expect(status.textContent).toBe("—")
  expect(screen.getByRole("alert").textContent).toContain("32 in")
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  expect(status.querySelector("svg")).toBeNull()
})
test("keeps separate shape and unit drafts and resets the cut plan", () => {
  const { select, edit, status } = setup("he")
  select(m.shape, "rectangle")
  expect(status.textContent).toContain("2.17 × 1.5 in")
  expect(status.querySelectorAll("line")).toHaveLength(10)
  fireEvent.change(screen.getAllByRole("textbox")[1]!, {
    target: { value: "-1" },
  })
  expect(status.textContent).toBe("—")
  fireEvent.change(screen.getAllByRole("textbox")[1]!, {
    target: { value: "9" },
  })
  edit("12")
  select(m.shape, "square")
  select(m.portion, "wedding")
  expect(status.textContent).toContain("4 × 8")
  select(m.unit, "cm")
  expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("20")
  select(m.shape, "rectangle")
  select(m.unit, "in")
  expect(status.textContent).toContain("6 × 9")
  fireEvent.click(screen.getByRole("button", { name: m.reset }))
  expect(status.textContent).toContain("12 + 4")
})
test("rounds half steps up for displayed ring widths and grid spacing", () => {
  const { edit, status, select } = setup()
  edit("10.11")
  expect(status.textContent).toContain("1.69 in")
  edit("9.99")
  expect(status.querySelector("strong")?.textContent).toBe("25")
  edit("10")
  expect(status.querySelector("strong")?.textContent).toBe("24")
  select(m.shape, "rectangle")
  edit("12.45")
  expect(status.textContent).toContain("2.08 × 1.5 in")
})
