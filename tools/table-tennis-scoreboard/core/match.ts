import {
  readRally,
  type Player,
  type RallyMatch,
} from "@workspace/ui/lib/rally-score"
type Pair = [number, number]
export type Match = RallyMatch & { best: 3 | 5 | 7 }
export const initial: Match = {
  names: ["", ""],
  first: 0,
  best: 5,
  swapped: false,
  history: "",
}

export function restore(raw: string | null): Match {
  const match = readRally(raw)
  return match && (match.best === 3 || match.best === 5 || match.best === 7)
    ? { ...match, best: match.best }
    : initial
}

function other(i: Player): Player {
  return i === 0 ? 1 : 0
}

// Replaying rally winners restores the service order and ends on undo.
export function score({ history, first, swapped, best }: Match) {
  const games: Pair[] = []
  const won: Pair = [0, 0]
  let points: Pair = [0, 0]
  let opener = first
  let winner: Player | null = null
  let changeEnds = false
  for (const rally of history) {
    const i = rally === "0" ? 0 : 1
    points[i]++
    changeEnds =
      games.length === best - 1 && points[i] === 5 && points[other(i)] < 5
    if (changeEnds) swapped = !swapped
    if (points[i] < 11 || points[i] - points[other(i)] < 2) continue
    games.push(points)
    won[i]++
    if (won[i] > best / 2) {
      winner = i
      break
    }
    points = [0, 0]
    opener = other(opener)
    swapped = !swapped
    changeEnds = true
  }
  const total = points[0] + points[1]
  const turns = total >= 20 ? total - 20 : Math.floor(total / 2)
  const server = turns % 2 === 0 ? opener : other(opener)
  const deuce = points[0] === points[1] && points[0] >= 10
  return { games, points, won, server, winner, swapped, changeEnds, deuce }
}
