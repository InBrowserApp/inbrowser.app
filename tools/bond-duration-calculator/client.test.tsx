import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
test("changing frequency validates the term, clearing and reloading restores the example", () => {
  render(<Client lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const years = screen.getByLabelText(m.years)
  fireEvent.change(years, { target: { value: "2.25" } })
  expect(screen.getByRole("alert").textContent).toBe(m.yearsError)
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.change(screen.getByLabelText(m.frequency), {
    target: { value: "quarterly" },
  })
  expect(screen.getByText("100.0000")).toBeTruthy()
  expect(button(m.copy)).toHaveProperty("disabled", false)
  fireEvent.click(button(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(document.activeElement).toBe(screen.getByLabelText(m.rate))
  fireEvent.click(button(m.example))
  expect(screen.getByText("4.3760")).toBeTruthy()
})
test("renders a localized bond comparison in a right-to-left locale", () => {
  render(<Client lang="ar" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.shift), {
    target: { value: "−100" },
  })
  expect(
    screen.getByText(
      new Intl.NumberFormat("ar", { minimumFractionDigits: 4 }).format(104.4913)
    )
  ).toBeTruthy()
})
