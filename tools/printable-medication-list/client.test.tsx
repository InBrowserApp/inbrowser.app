import { afterEach, expect, test, vi } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import MedicationList from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("keeps personal information on paper and distinguishes strength from dose", () => {
  const { container } = render(<MedicationList messages={m} />)
  expect(container.querySelector("input,textarea")).toBeNull()
  expect(container.querySelectorAll("tbody tr")).toHaveLength(10)
  expect(
    Array.from(container.querySelectorAll("th"), (th) => th.textContent)
  ).toEqual([m.medicine, m.dose, m.when, m.reason, m.prescriber])
  expect(container.textContent).toContain(m.allergies)
})
test("keeps the preview and printed rows in sync for both paper sizes", () => {
  const { container, unmount } = render(<MedicationList messages={m} />)
  const output = document.querySelector(".medlist-print")!
  expect(output.getAttribute("data-size")).toBe("A4")
  const print = vi.fn()
  vi.stubGlobal("print", print)
  for (const n of [6, 14, 10]) {
    fireEvent.change(screen.getByRole("combobox", { name: m.rows }), {
      target: { value: String(n) },
    })
    expect(container.querySelectorAll("tbody tr")).toHaveLength(n)
    expect(output.querySelectorAll("tbody tr")).toHaveLength(n)
  }
  fireEvent.change(screen.getByRole("combobox", { name: m.paper }), {
    target: { value: "Letter" },
  })
  expect(output.getAttribute("data-size")).toBe("Letter")
  expect(output.querySelector("button,select")).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: m.print }))
  expect(print).toHaveBeenCalledOnce()
  unmount()
  expect(document.querySelector(".medlist-print")).toBeNull()
})
