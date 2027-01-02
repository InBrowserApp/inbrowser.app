import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import {
  calculate,
  example,
  type Source,
  type Size,
  type Field,
} from "./core/clay"
import type english from "./messages/en.json"
export type Messages = typeof english

const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const row = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const metrics = ["loss", "increase", "scale"] as const
const sizes = ["wet", "fired"] as const
export default function ClayShrinkageCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [source, setSource] = useState<Source>("known")
  const [given, setGiven] = useState<Size>("fired")
  const [input, setInput] = useState(example)
  const first = useRef<HTMLInputElement>(null)
  const id = useId()
  const { errors, result, stats, retained } = calculate(
    input,
    source,
    given,
    lang
  )
  const target = given === "wet" ? "fired" : "wet"
  const blank =
    !input.size.trim() &&
    (source === "known"
      ? !input.rate.trim()
      : !input.before.trim() && !input.after.trim())
  const line = (key: keyof Messages, value: string) =>
    m[key] +
    " · " +
    (lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value)
  const copy =
    stats && !errors.size
      ? [
          ...(result ? sizes.map((k) => line(k, result[k])) : []),
          ...metrics.map((k) => line(k, stats[k])),
        ].join("\n")
      : ""
  function field(key: Field) {
    const error = errors[key]
    return (
      <div key={key} className="grid min-w-0 gap-2">
        <Label className="leading-snug" htmlFor={id + key}>
          {m[key === "size" ? given : key]}
        </Label>
        <Input
          dir="ltr"
          className="h-11 tabular-nums md:text-base"
          autoComplete="off"
          ref={key === "rate" || key === "before" ? first : undefined}
          id={id + key}
          value={input[key]}
          aria-invalid={!!error}
          aria-describedby={error ? id + key + "error" : id + "hint"}
          onChange={(e) => setInput({ ...input, [key]: e.target.value })}
        />
        {error && (
          <p
            role="alert"
            className="text-sm text-destructive"
            id={id + key + "error"}
          >
            {m[error]}
          </p>
        )}
      </div>
    )
  }
  function choices<T extends Source | Size>(
    title: string,
    options: readonly T[],
    value: T,
    choose: (choice: T) => void
  ) {
    return (
      <div role="group" aria-label={title} className="flex flex-wrap gap-2">
        {options.map((k) => (
          <Button
            className={action}
            key={k}
            variant={value === k ? "default" : "outline"}
            aria-pressed={value === k}
            onClick={() => choose(k)}
          >
            {m[k]}
          </Button>
        ))}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={row}>
          <h2 className="font-medium">{m.source}</h2>
          <Button
            className={action}
            size="sm"
            variant="ghost"
            onClick={() => {
              setInput(
                blank ? example : { rate: "", before: "", after: "", size: "" }
              )
              first.current?.focus()
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        {choices(m.source, ["known", "bar"], source, setSource)}
        {source === "known" ? (
          field("rate")
        ) : (
          <>
            {field("before")}
            {field("after")}
          </>
        )}
        <h2 className="border-t pt-4 font-medium">{m.given}</h2>
        {choices(m.given, ["fired", "wet"], given, setGiven)}
        {field("size")}
        <p id={id + "hint"} className="text-sm text-muted-foreground">
          {m.hint}
        </p>
      </fieldset>
      <section className={panel}>
        <div className={row}>
          <h2 className="font-medium">{m[target]}</h2>
          <ToolCopyButton
            key={copy}
            className={action}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div
          aria-live="polite"
          aria-atomic="true"
          className="grid min-w-0 gap-4"
        >
          {result ? (
            <p className="rounded-lg bg-muted p-4 text-2xl font-semibold tabular-nums">
              <span className="sr-only">{m[target]} </span>
              <bdi dir="ltr">{result[target]}</bdi>
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? "—" : stats ? m.missing : m.empty}
            </p>
          )}
          {result && (
            <div className="grid gap-3">
              {sizes.map((k) => (
                <div
                  key={k}
                  aria-hidden={k === target}
                  className="grid gap-1 text-sm"
                >
                  <div className={row}>
                    <span>{m[k]}</span>
                    <bdi dir="ltr" className="tabular-nums">
                      {result[k]}
                    </bdi>
                  </div>
                  <div aria-hidden="true" className="rounded bg-muted">
                    <div
                      className={
                        k === "wet"
                          ? "h-2 rounded bg-orange-700 dark:bg-orange-400"
                          : "h-2 rounded bg-blue-700 dark:bg-blue-400"
                      }
                      style={{
                        width: (k === "wet" ? 100 : retained * 100) + "%",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
          {stats && (
            <dl className="divide-y">
              {metrics.map((k) => (
                <div key={k} className={row + " py-2.5"}>
                  <dt className="text-sm text-muted-foreground">{m[k]}</dt>
                  <dd dir="ltr" className="font-medium tabular-nums">
                    {stats[k]}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        {stats && <p className="text-sm text-muted-foreground">{m.note}</p>}
      </section>
    </div>
  )
}
