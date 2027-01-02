import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
test("switches to measured shrinkage, clears and restores the example", () => {
  render(<Client lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  fireEvent.click(button(m.bar))
  fireEvent.click(button(m.wet))
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  edit(m.after, "120")
  expect(screen.getByRole("alert").textContent).toBe(m.range)
  expect(button(m.copy)).toHaveProperty("disabled", true)
  edit(m.after, "90")
  expect(screen.getAllByText("19.8")).toHaveLength(2)
  edit(m.wet, "")
  expect(screen.getByText(m.missing)).toBeTruthy()
  expect(button(m.copy)).toHaveProperty("disabled", false)
  fireEvent.click(button(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(document.activeElement).toBe(screen.getByLabelText(m.before))
  fireEvent.click(button(m.example))
  expect(screen.getByText("113.64%")).toBeTruthy()
})
test("accepts a localized percentage pasted from the results", () => {
  render(<Client lang="ar" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.fired), { target: { value: "" } })
  const percent = new Intl.NumberFormat("ar", { style: "percent" }).format(0.2)
  fireEvent.change(screen.getByLabelText(m.rate), {
    target: { value: percent },
  })
  expect(screen.getByText(percent)).toBeTruthy()
})
