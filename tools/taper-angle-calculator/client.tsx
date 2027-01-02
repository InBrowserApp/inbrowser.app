import { useEffect, useId, useRef, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { Label } from "@workspace/ui/components/ui/label"
import { BookOpen, Eraser } from "@workspace/ui/icons"
import { calculate, example, type Field, type Source } from "./core/taper"
import type english from "./messages/en.json"
export type Messages = typeof english
const panel =
  "grid min-w-0 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const row = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
const labels = { large: "D", small: "d", length: "L", ratio: "" }
const outputs = ["half", "full", "ratio", "per", "foot"] as const
const sources = ["dimensions", "ratio"] as const

function Diagram({ m }: { m: Messages }) {
  return (
    <figure className="grid gap-1">
      <svg
        viewBox="0 0 340 152"
        className="w-full max-w-sm justify-self-center"
        direction="ltr"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1.5" fill="none">
          <path d="M48 12L208 44V84L48 116Z" className="fill-muted" />
          <path d="M208 44L308 64L208 84M36 64H326" strokeDasharray="5 4" />
          <path d="M42 12H20M42 116H20M26 12V116M48 122V144M208 90V144M48 137H208M208 44H232M208 84H232M226 44V84" />
          <path d="M22 20L26 12L30 20M22 108L26 116L30 108M56 133L48 137L56 141M200 133L208 137L200 141M222 52L226 44L230 52M222 76L226 84L230 76" />
          <path
            d="M48 12L208 44M102 12Q102 17 101 22.6M48 12H108"
            className="stroke-blue-700 dark:stroke-blue-400"
          />
          <path
            d="M266 55.6Q264 64 266 72.4"
            className="stroke-orange-700 dark:stroke-orange-400"
          />
        </g>
        <g fill="currentColor" fontSize="15" textAnchor="middle">
          <text x="11" y="69">
            D
          </text>
          <text x="228" y="103">
            d
          </text>
          <text x="128" y="132">
            L
          </text>
          <text x="119" y="21" className="fill-blue-700 dark:fill-blue-400">
            α
          </text>
          <text x="284" y="96" className="fill-orange-700 dark:fill-orange-400">
            2α
          </text>
        </g>
      </svg>
      <figcaption className="text-center text-sm text-muted-foreground">
        {m.schematic}
      </figcaption>
    </figure>
  )
}

export default function TaperAngleCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [input, setInput] = useState(example)
  const [source, setSource] = useState<Source>("dimensions")
  const id = useId()
  const first = useRef<HTMLInputElement>(null)
  const fields: Field[] =
    source === "dimensions" ? ["large", "small", "length"] : ["ratio"]
  const blank = fields.every((k) => !input[k].trim())
  const { errors, result } = calculate(input, source, lang)
  const copy = result
    ? outputs
        .map(
          (k) =>
            m[k] +
            " · " +
            (lang === "ar" || lang === "he"
              ? "\u2066" + result[k] + "\u2069"
              : result[k])
        )
        .join("\n")
    : ""
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={row}>
          <h2 className="font-medium">{m.source}</h2>
          <Button
            className={action}
            variant="ghost"
            onClick={() => {
              setInput(
                blank
                  ? example
                  : { large: "", small: "", length: "", ratio: "" }
              )
              first.current?.focus()
            }}
          >
            {blank ? <BookOpen /> : <Eraser />}
            {blank ? m.example : m.clear}
          </Button>
        </div>
        <div
          role="group"
          aria-label={m.source}
          className="flex flex-wrap gap-2"
        >
          {sources.map((k) => (
            <Button
              key={k}
              className={action}
              variant={source === k ? "default" : "outline"}
              aria-pressed={source === k}
              onClick={() => setSource(k)}
            >
              {m[k]}
            </Button>
          ))}
        </div>
        {fields.map((k, i) => {
          const error = errors[k]
          return (
            <div key={k} className="grid gap-2">
              <Label htmlFor={id + k}>
                {m[k]} {labels[k] && <bdi dir="ltr">({labels[k]})</bdi>}
              </Label>
              <div dir="ltr" className="flex items-center gap-2">
                {k === "ratio" && !/[:：]/u.test(input.ratio) && (
                  <span className="shrink-0 whitespace-nowrap">1:</span>
                )}
                <Input
                  ref={i === 0 ? first : undefined}
                  inputMode="decimal"
                  autoComplete="off"
                  id={id + k}
                  className="h-11 tabular-nums md:text-base"
                  value={input[k]}
                  aria-invalid={!!error}
                  aria-describedby={error ? id + k + "error" : id + "hint"}
                  onChange={(e) => setInput({ ...input, [k]: e.target.value })}
                />
              </div>
              {error && (
                <p
                  role="alert"
                  className="text-sm text-destructive"
                  id={id + k + "error"}
                >
                  {m[error]}
                </p>
              )}
            </div>
          )
        })}
        <p className="text-sm text-muted-foreground" id={id + "hint"}>
          {source === "dimensions" ? m.hint : m.ratioHint}
        </p>
      </fieldset>
      <section className={panel}>
        <div className={row}>
          <h2 className="font-medium">
            {m.half}{" "}
            <bdi dir="ltr" className="text-blue-700 dark:text-blue-400">
              α
            </bdi>
          </h2>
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
        <div aria-live="polite" aria-atomic="true">
          {result ? (
            <>
              <p className="rounded-lg bg-muted p-3 text-2xl font-semibold tabular-nums">
                <span className="sr-only">{m.half} </span>
                <bdi dir="ltr">{result.half}</bdi>
              </p>
              <dl className="divide-y">
                {outputs.slice(1).map((k) => (
                  <div key={k} className={row + " py-2"}>
                    <dt className="text-sm">
                      {m[k]}{" "}
                      {k === "full" && (
                        <bdi
                          dir="ltr"
                          className="text-orange-700 dark:text-orange-400"
                        >
                          2α
                        </bdi>
                      )}
                    </dt>
                    <dd dir="ltr" className="font-medium tabular-nums">
                      {result[k]}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {Object.keys(errors).length ? "—" : m.empty}
            </p>
          )}
        </div>
        <Diagram m={m} />
      </section>
    </div>
  )
}
