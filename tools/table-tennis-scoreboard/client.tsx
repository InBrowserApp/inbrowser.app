import { RallyScoreboard } from "@workspace/ui/components/tool/rally-scoreboard"
import { TableTennis } from "@workspace/ui/icons"
import { initial, restore } from "./core/match"
import { scoreDisplay } from "./score-display"
import type english from "./messages/en.json"
export type Messages = typeof english
export default function TableTennisScoreboard({
  messages: m,
}: {
  messages: Messages
}) {
  return (
    <RallyScoreboard
      messages={m}
      icon={TableTennis}
      initial={initial}
      restore={restore}
      storageKey="tools:table-tennis-scoreboard"
      formats={(board) =>
        ([3, 5, 7] as const).map((best) => ({
          label: m[`best${best}`],
          next: { ...board, best },
        }))
      }
      scoreDisplay={(board) => scoreDisplay(board, m)}
    />
  )
}
