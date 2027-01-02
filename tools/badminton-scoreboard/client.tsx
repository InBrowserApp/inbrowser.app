import { RallyScoreboard } from "@workspace/ui/components/tool/rally-scoreboard"
import { Shuttlecock } from "@workspace/ui/icons"
import { rallyDisplay } from "@workspace/ui/lib/rally-score"
import { initial, restore, score } from "./core/match"
import type english from "./messages/en.json"

export type Messages = typeof english
export default function BadmintonScoreboard({
  messages: m,
}: {
  messages: Messages
}) {
  return (
    <RallyScoreboard
      messages={m}
      icon={Shuttlecock}
      initial={initial}
      restore={restore}
      storageKey="tools:badminton-scoreboard"
      formats={(board) =>
        ([15, 21] as const).map((target) => ({
          label: m[`to${target}`],
          next: { ...board, target },
        }))
      }
      scoreDisplay={(board) => {
        const result = score(board)
        const court = result.points[result.server] % 2 === 0 ? m.right : m.left
        return rallyDisplay(
          board,
          {
            ...m,
            server: m.server + " · " + court,
            deuce: result.deciding ? m.deciding : m.deuce,
          },
          result,
          m[`to${board.target}`]
        )
      }}
    />
  )
}
