import { useMatchSession } from "@workspace/ui/lib/use-match-session"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { useFullscreenDialog } from "@workspace/ui/lib/use-fullscreen-dialog"
import {
  ArrowLeftRight,
  Maximize2,
  Minimize2,
  Plus,
  RotateCcw,
  Undo2,
} from "@workspace/ui/icons"
import type { LucideIcon } from "lucide-react"
import type {
  Player,
  RallyMessages,
  RallyMatch,
  rallyDisplay,
} from "@workspace/ui/lib/rally-score"

export function RallyScoreboard<T extends RallyMatch>({
  messages: m,
  icon: Icon,
  initial,
  restore,
  storageKey,
  formats,
  scoreDisplay,
}: {
  messages: RallyMessages
  icon: LucideIcon
  initial: T
  restore: (raw: string | null) => T
  storageKey: string
  formats: (board: T) => { label: string; next: T }[]
  scoreDisplay: (board: T) => ReturnType<typeof rallyDisplay>
}) {
  const { state, set, previous, remember, unavailable } = useMatchSession(
    storageKey,
    initial,
    restore
  )
  const full = useFullscreenDialog()
  const board = state ?? initial
  const { history, first } = board
  const {
    games,
    points,
    won,
    swapped,
    format,
    game,
    winner,
    server,
    service,
    finished,
    fallback,
    name,
    status,
    names,
    announcement,
    summary,
  } = scoreDisplay(board)
  const colors = [
    "text-blue-800 dark:text-blue-200",
    "text-orange-900 dark:text-orange-200",
  ]
  const order: [Player, Player] = swapped ? [1, 0] : [0, 1]
  function display(expanded: boolean) {
    return (
      <fieldset
        disabled={!state}
        className={
          expanded ? "flex h-full min-w-0 flex-col gap-2" : "grid min-w-0 gap-3"
        }
        onKeyDownCapture={(e) => {
          if (
            e.repeat &&
            (e.key === "Enter" || e.key === " ") &&
            e.target instanceof HTMLButtonElement
          )
            e.preventDefault()
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          {history ? (
            <span className="text-muted-foreground">{format}</span>
          ) : (
            <div
              role="group"
              aria-label={m.format}
              className="flex flex-wrap gap-1"
            >
              {formats(board).map(({ label, next }) => (
                <Button
                  key={label}
                  aria-pressed={format === label}
                  variant={format === label ? "default" : "outline"}
                  className="h-auto min-h-10 whitespace-normal"
                  onClick={() => set(next)}
                >
                  {label}
                </Button>
              ))}
            </div>
          )}
          <strong className="text-base">{status}</strong>
        </div>
        <div
          className={`grid flex-1 grid-cols-2 gap-2 sm:gap-4 ${expanded ? "portrait:[@media(min-height:44rem)]:grid-cols-1 portrait:[@media(min-height:44rem)]:grid-rows-2" : ""}`}
        >
          {order.map((i) => {
            const value = String(finished ? won[i] : points[i])
            return (
              <div
                key={i}
                className={`flex min-w-0 flex-col items-center gap-2 rounded-2xl border p-2 sm:[@media(min-height:28rem)]:p-4 ${colors[i]} ${i === 0 ? "border-blue-500/30 bg-blue-500/10" : "border-orange-500/40 bg-orange-500/10"}`}
              >
                {expanded ? (
                  <bdi className="text-center text-xl font-semibold sm:text-3xl">
                    {name(i)}
                  </bdi>
                ) : (
                  <Input
                    maxLength={32}
                    dir="auto"
                    aria-label={fallback[i]}
                    autoComplete="off"
                    placeholder={fallback[i]}
                    className="h-11 text-center font-semibold placeholder:text-current md:text-xl"
                    value={names[i]}
                    onChange={(e) => {
                      const updated: RallyMatch["names"] = [...board.names]
                      updated[i] = e.target.value.trimStart()
                      set({ ...board, names: updated })
                    }}
                  />
                )}
                <span
                  className={`flex items-center gap-1 text-center text-sm font-semibold ${(winner ?? server) === i ? "" : "invisible"}`}
                >
                  <Icon className="size-4 shrink-0" />
                  {finished ? m.winner : service}
                </span>
                <button
                  type="button"
                  className={`flex w-full flex-1 touch-manipulation flex-col items-center justify-center gap-2 rounded-xl font-semibold focus-visible:outline-2 focus-visible:outline-current enabled:hover:bg-background/40 enabled:active:bg-background/70 ${expanded ? "[container-type:size] min-h-24" : "[container-type:inline-size] min-h-36 sm:min-h-48"}`}
                  disabled={finished}
                  aria-label={[
                    finished ? m.gamesWon : m.point,
                    name(i),
                    value,
                  ].join(" · ")}
                  onClick={(event) => {
                    const button = event.currentTarget
                    // A keyboard match point disables the focused score button.
                    if (event.detail === 0)
                      requestAnimationFrame(() => {
                        if (button.disabled)
                          button
                            .closest("fieldset")
                            ?.querySelector<HTMLButtonElement>("[data-undo]")
                            ?.focus()
                      })
                    remember(null)
                    set({ ...board, history: history + i })
                  }}
                >
                  <bdi
                    dir="ltr"
                    className="leading-none tracking-tight tabular-nums"
                    style={{
                      fontSize: `min(${expanded ? "100cqh - 3rem" : "9rem"},${Math.min(76, 120 / value.length)}cqi)`,
                    }}
                  >
                    {value}
                  </bdi>
                  <span
                    className={`inline-flex items-center justify-center gap-1 rounded-xl px-3 py-1 text-sm text-white ${i === 0 ? "bg-blue-700" : "bg-orange-800"}`}
                  >
                    {!finished && <Plus className="size-4 shrink-0" />}
                    {finished ? m.gamesWon : m.point}
                  </span>
                </button>
                {!finished && (
                  <div className="text-center font-medium">
                    {m.gamesWon} · {won[i]}
                  </div>
                )}
              </div>
            )
          })}
        </div>
        {games.length > 0 && (
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm">
            {games.map((g, n) => (
              <span key={n}>
                {game(n + 1)}{" "}
                <span className="inline-flex font-semibold tabular-nums">
                  <span className={colors[order[0]]}>{g[order[0]]}</span>–
                  <span className={colors[order[1]]}>{g[order[1]]}</span>
                </span>
              </span>
            ))}
          </div>
        )}
        <span className="sr-only" role="status">
          {announcement}
        </span>
        <div
          className={`items-stretch justify-center gap-2 ${expanded ? "flex flex-wrap" : "grid grid-cols-2 sm:flex sm:flex-wrap"} [&_button]:h-auto [&_button]:min-h-11 [&_button]:max-w-full [&_button]:whitespace-normal`}
        >
          {history ? (
            <Button
              data-undo
              variant="outline"
              onClick={() => set({ ...board, history: history.slice(0, -1) })}
            >
              <Undo2 />
              {m.undo}
            </Button>
          ) : (
            <Button
              variant="outline"
              onClick={() => set({ ...board, first: first === 0 ? 1 : 0 })}
            >
              <Icon />
              {m.switchServer}
            </Button>
          )}
          <Button
            variant="outline"
            onClick={() => set({ ...board, swapped: !board.swapped })}
          >
            <ArrowLeftRight />
            {m.swap}
          </Button>
          {expanded ? (
            <Button variant="outline" onClick={full.close}>
              <Minimize2 />
              {m.close}
            </Button>
          ) : (
            <>
              <ToolCopyButton
                key={summary}
                value={summary}
                size="default"
                copyLabel={m.copy}
                copiedLabel={m.copied}
                failedLabel={m.failed}
              />
              <Button onClick={(e) => full.open(e.currentTarget)}>
                <Maximize2 />
                {m.open}
              </Button>
            </>
          )}
          {(history || previous) && (
            <Button
              className="col-span-2"
              variant="ghost"
              onClick={() => {
                remember(previous ? null : board)
                set(previous ? previous : { ...board, swapped, history: "" })
              }}
            >
              {previous ? <Undo2 /> : <RotateCcw />}
              {previous ? m.restore : m.reset}
            </Button>
          )}
        </div>
      </fieldset>
    )
  }
  return (
    <div className="grid min-w-0 gap-3 [overflow-wrap:anywhere]">
      <p className="text-sm text-muted-foreground">{m.hint}</p>
      {display(false)}
      {unavailable && (
        <p role="alert" className="text-sm text-destructive">
          {m.noStorage}
        </p>
      )}
      <dialog
        ref={full.dialog}
        onCancel={full.cancel}
        aria-label={m.board}
        className="fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none border-0 bg-background p-0 text-foreground"
      >
        <div
          ref={full.surface}
          className="size-full overflow-auto bg-background p-2 text-foreground sm:[@media(min-height:28rem)]:p-4"
        >
          {display(true)}
        </div>
      </dialog>
    </div>
  )
}
