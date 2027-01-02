export type Player = 0 | 1
type Pair = [number, number]
export type RallyMatch = {
  names: [string, string]
  first: Player
  swapped: boolean
  history: string
}
export type RallyMessages = {
  board: string
  format: string
  hint: string
  first: string
  second: string
  server: string
  switchServer: string
  deuce: string
  winner: string
  point: string
  undo: string
  swap: string
  reset: string
  restore: string
  copy: string
  copied: string
  failed: string
  open: string
  close: string
  noStorage: string
  game: string
  gamesWon: string
  ends: string
}
type Score = {
  games: Pair[]
  points: Pair
  won: Pair
  winner: Player | null
  server: Player
  swapped: boolean
  changeEnds: boolean
  deuce: boolean
}
export function rallyDisplay(
  board: RallyMatch,
  m: RallyMessages,
  result: Score,
  format: string
) {
  const { games, points, won, winner, server, swapped, changeEnds, deuce } =
    result
  const finished = winner !== null
  const fallback = [m.first, m.second]
  const names = board.names.map((s) =>
    /[^\s\u2800\p{Cc}\p{Default_Ignorable_Code_Point}]/u.test(s) ? s : ""
  )
  const name = (i: Player) => names[i]!.trim() || fallback[i]!
  const game = (n: number) => m.game.replace("{n}", String(n))
  const status = finished
    ? m.winner + " · " + name(winner)
    : [game(games.length + 1), changeEnds ? m.ends : deuce ? m.deuce : ""]
        .filter(Boolean)
        .join(" · ")
  // Keep scores in player order when pasted into a right-to-left paragraph.
  const rtl = /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(
    m.format + name(0) + name(1)
  )
  const pair = (value: string) => (rtl ? `\u2066${value}\u2069` : value)
  const player = (i: Player) => (rtl ? `\u2068${name(i)}\u2069` : name(i))
  const players = pair(player(0) + " – " + player(1))
  const gamesWon = m.gamesWon + " · " + pair(won.join("–"))
  const live = finished
    ? [status, gamesWon]
    : [status + " · " + pair(points.join("–")), m.server + " · " + name(server)]
  const announcement = [players, ...live].join("\n")
  const summary = [
    format,
    players,
    gamesWon,
    ...games.map((g, n) => game(n + 1) + " · " + pair(g.join("–"))),
    ...(finished ? [status] : live),
  ].join("\n")
  return {
    games,
    points,
    won,
    winner,
    server,
    service: m.server,
    finished,
    fallback,
    name,
    status,
    names,
    announcement,
    summary,
    swapped,
    format,
    game,
  }
}

export function readRally(
  raw: string | null
): (RallyMatch & Record<string, unknown>) | null {
  if (!raw) return null
  try {
    const match = JSON.parse(raw)
    if (
      Array.isArray(match?.names) &&
      match.names.length === 2 &&
      match.names.every(
        (s: unknown) => typeof s === "string" && s.length <= 32
      ) &&
      (match.first === 0 || match.first === 1) &&
      typeof match.swapped === "boolean" &&
      typeof match.history === "string" &&
      /^[01]*$/.test(match.history)
    )
      return match
  } catch {
    // Ignore a damaged tab session.
  }
  return null
}
