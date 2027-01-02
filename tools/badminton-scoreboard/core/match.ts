import {
  readRally,
  type Player,
  type RallyMatch,
} from "@workspace/ui/lib/rally-score"

export type Match = RallyMatch & { target: 15 | 21 }
export const initial: Match = {
  names: ["", ""],
  first: 0,
  swapped: false,
  history: "",
  target: 15,
}

export function restore(raw: string | null): Match {
  const match = readRally(raw)
  // A game can last at most 41 or 59 rallies.
  if (
    !match ||
    (match.target !== 15 && match.target !== 21) ||
    match.history.length > 3 * (match.target === 15 ? 41 : 59)
  )
    return initial
  return { ...match, target: match.target }
}

type Pair = [number, number]
// A rally winner also serves next, including across a game boundary.
export function score({ history, first, swapped, target }: Match) {
  const cap = target === 15 ? 21 : 30
  const halfway = target === 15 ? 8 : 11
  const games: Pair[] = []
  const won: Pair = [0, 0]
  let points: Pair = [0, 0]
  let server = first
  let winner: Player | null = null
  let changeEnds = false
  for (const rally of history) {
    server = rally === "0" ? 0 : 1
    const lead = ++points[server]
    const opposing = points[1 - server]!
    changeEnds = games.length === 2 && lead === halfway && opposing < halfway
    if (changeEnds) swapped = !swapped
    if (lead < target || (lead < cap && lead - opposing < 2)) continue
    games.push(points)
    if (++won[server] === 2) {
      winner = server
      break
    }
    points = [0, 0]
    swapped = !swapped
    changeEnds = true
  }
  const deuce = points[0] === points[1] && points[0] >= target - 1
  return {
    games,
    won,
    points,
    server,
    winner,
    swapped,
    changeEnds,
    deuce,
    deciding: deuce && points[0] === cap - 1,
  }
}
