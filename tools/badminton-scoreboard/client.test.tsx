import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { initial, restore, score } from "./core/match"
import Board from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  sessionStorage.clear()
})
test.each([15, 21] as const)(
  "plays to %i by two, with a sudden-death cap",
  (target) => {
    const run = (history: string) => score({ ...initial, history, target })
    const tied = "01".repeat(target - 1)
    const cap = target === 15 ? 21 : 30
    expect(run(tied + "1")).toMatchObject({ games: [], server: 1 })
    expect(run(tied + "11")).toMatchObject({
      games: [[target - 1, target + 1]],
      server: 1,
      points: [0, 0],
      changeEnds: true,
    })
    const end = "01".repeat(cap - 1)
    expect(run(end).deciding).toBe(true)
    expect(run(end + "0").games).toEqual([[cap, cap - 1]])
    const split = "0".repeat(target) + "1".repeat(target)
    const midway = "01".repeat(target === 15 ? 7 : 10)
    expect(run(split + midway + "1")).toMatchObject({
      changeEnds: true,
      swapped: true,
    })
    expect(run(split + midway + "10")).toMatchObject({
      changeEnds: false,
      swapped: true,
    })
    expect(run(split + end + "100")).toMatchObject({
      winner: 1,
      won: [1, 2],
      server: 1,
      points: [cap - 1, cap],
    })
  }
)
test("restores a bounded match or starts fresh for a damaged session", () => {
  for (const raw of [
    null,
    "{",
    "null",
    JSON.stringify({ ...initial, target: 11 }),
    JSON.stringify({ ...initial, history: "1".repeat(178) }),
  ])
    expect(restore(raw)).toEqual(initial)
  const match = { ...initial, first: 1, history: "01" }
  expect(restore(JSON.stringify(match))).toEqual(match)
})
test("shows the new serving court, undoes changes and identifies a deciding point", () => {
  const view = render(<Board messages={m} />)
  const status = () => screen.getByRole("status").textContent
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.to21)
  click(m.switchServer)
  expect(status()).toContain("Serving · Right · Side 2")
  click("Add point · Side 1 · 0")
  expect(status()).toContain("Serving · Left · Side 1")
  click(m.undo)
  expect(status()).toContain("Serving · Right · Side 2")
  view.unmount()
  sessionStorage.setItem(
    "tools:badminton-scoreboard",
    JSON.stringify({ ...initial, history: "01".repeat(20) })
  )
  render(<Board messages={m} />)
  expect(status()).toContain(m.deciding)
  click("Add point · Side 2 · 20")
  expect(status()).toContain("Serving · Right · Side 2")
})
