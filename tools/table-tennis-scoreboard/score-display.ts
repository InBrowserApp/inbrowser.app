import { rallyDisplay } from "@workspace/ui/lib/rally-score"
import { score, type Match } from "./core/match"
import type english from "./messages/en.json"
export function scoreDisplay(board: Match, m: typeof english) {
  return rallyDisplay(board, m, score(board), m[`best${board.best}`])
}
