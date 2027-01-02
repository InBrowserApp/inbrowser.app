import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
test("editing a taper clears stale values and preserves inputs when changing source", () => {
  render(<Client lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const small = screen.getByLabelText(/Small diameter/)
  fireEvent.change(small, { target: { value: "35" } })
  expect(screen.getByRole("alert").textContent).toBe(m.order)
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.ratio))
  expect(screen.getByText("2.8624°")).toBeTruthy()
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "1:20" } })
  expect(screen.getByText("1.4321°")).toBeTruthy()
  fireEvent.click(button(m.dimensions))
  expect(screen.getByLabelText(/Small diameter/)).toHaveProperty("value", "35")
  fireEvent.click(button(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(document.activeElement).toBe(screen.getByLabelText(/Large diameter/))
  fireEvent.click(button(m.example))
  expect(screen.getByText("5.7248°")).toBeTruthy()
})
test("uses localized decimals for right-to-left summaries", () => {
  render(<Client lang="ar" messages={m} />)
  expect(
    screen.getByText(
      new Intl.NumberFormat("ar", { maximumFractionDigits: 4 }).format(2.8624) +
        "°"
    )
  ).toBeTruthy()
})
