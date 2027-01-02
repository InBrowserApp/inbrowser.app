import { useEffect, useId, useState } from "react"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Input } from "@workspace/ui/components/ui/input"
import { RotateCcw } from "@workspace/ui/icons"
import {
  plan,
  read,
  shapes,
  target,
  maximum,
  type Shape,
  type Unit,
  type Portion,
} from "./core/cake"
import { Diagram } from "./diagram"
import type english from "./messages/en.json"
export type Messages = typeof english
const initial = {
  in: { round: "8", square: "8", rectangle: "13", depth: "9" },
  cm: { round: "20", square: "20", rectangle: "30", depth: "20" },
}
const panel =
  "grid min-w-0 grid-cols-1 content-start gap-4 rounded-xl border bg-card p-4 sm:p-5"
const label = "grid min-w-0 gap-1.5 text-sm font-medium"
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"
const bar = "flex flex-wrap items-center justify-between gap-2"
const action = "h-auto min-h-10 max-w-full whitespace-normal"
export default function CakeServingCalculator({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const id = useId()
  const [unit, setUnit] = useState<Unit>("in")
  const [shape, setShape] = useState<Shape>("round")
  const [portion, setPortion] = useState<Portion>("party")
  const [values, set] = useState(initial)
  const input = values[unit]
  const size = read(input[shape], unit, lang)
  const depth = shape === "rectangle" ? read(input.depth, unit, lang) : size
  const invalidSize = !!input[shape].trim() && !size
  const invalidDepth = shape === "rectangle" && !!input.depth.trim() && !depth
  const result =
    size && depth ? plan(shape, unit, portion, size, depth) : undefined
  const fmt = new Intl.NumberFormat(lang, { maximumFractionDigits: 2 }).format
  // Round the cut spacing in hundredths so exact half steps round up.
  const spacing = (side: number, count: number) =>
    Math.round(Math.round(side * 100) / count) / 100
  const dimensions = (x: number, y: number) =>
    fmt(x) + " × " + fmt(y) + " " + unit
  const inch = unit === "cm" ? 2.54 : 1
  const targetSize = dimensions(target[portion] * inch, 2 * inch)
  const cakeSize =
    size && depth
      ? shape === "rectangle"
        ? dimensions(size, depth)
        : fmt(size) + " " + unit
      : ""
  const details: [string, string][] = []
  let guide = ""
  if (result?.total) {
    if (result.kind === "grid") {
      details.push(
        [m.grid, fmt(result.columns) + " × " + fmt(result.rows)],
        [
          m.slice,
          dimensions(
            spacing(result.width, result.columns),
            spacing(result.height, result.rows)
          ),
        ]
      )
      guide = m.gridGuide
    } else if (result.rings.length === 1) {
      if (result.total > 1) {
        details.push([m.angle, fmt(360 / result.total) + "°"])
        guide = m.wedges
      }
    } else {
      details.push(
        [m.rings, result.rings.map(fmt).join(" + ")],
        [
          m.band,
          fmt(spacing(result.diameter, 2 * result.rings.length)) + " " + unit,
        ]
      )
      guide = m.roundGuide
    }
  }
  function isolate(value: string) {
    return lang === "ar" || lang === "he" ? "\u2066" + value + "\u2069" : value
  }
  function line(key: string, value: string) {
    return key + " " + isolate(value)
  }
  const copy = result?.total
    ? [
        line(m[shape], cakeSize),
        line(m[portion], targetSize),
        line(m.servings, fmt(result.total)),
        ...details.map(([k, v]) => line(k, v)),
        guide,
      ]
        .join("\n")
        .trim()
    : ""
  function field(key: Shape | "depth", invalid: boolean) {
    const name =
      key === "round"
        ? m.diameter
        : key === "square"
          ? m.side
          : key === "rectangle"
            ? m.width
            : m.depth
    return (
      <div className={label}>
        <label htmlFor={id + key}>
          {name} <bdi dir="ltr">({unit})</bdi>
        </label>
        <Input
          id={id + key}
          dir="ltr"
          inputMode="decimal"
          autoComplete="off"
          className="h-11 font-normal"
          value={input[key]}
          aria-invalid={invalid}
          aria-describedby={invalid ? id + key + "error" : undefined}
          onChange={(e) =>
            set({
              ...values,
              [unit]: {
                ...input,
                [key]: e.target.value.replace(/\p{Bidi_Control}/gu, ""),
              },
            })
          }
        />
        {invalid && (
          <p
            className="font-normal text-destructive"
            role="alert"
            id={id + key + "error"}
          >
            {m.sizeError.replace(
              "{max}",
              isolate(fmt(maximum[unit]) + " " + unit)
            )}
          </p>
        )}
      </div>
    )
  }
  return (
    <div className="grid min-w-0 items-start gap-4 [overflow-wrap:anywhere] md:grid-cols-2">
      <fieldset disabled={!ready} className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.cake}</h2>
          <Button
            className={action}
            size="sm"
            variant="ghost"
            onClick={() => {
              set(initial)
              setShape("round")
              setPortion("party")
              setUnit("in")
            }}
          >
            <RotateCcw />
            {m.reset}
          </Button>
        </div>
        <div className="grid grid-cols-[minmax(0,2fr)_minmax(5rem,1fr)] items-end gap-3">
          <label className={label}>
            {m.shape}
            <select
              className={select}
              value={shape}
              onChange={(e) => setShape(e.target.value as Shape)}
            >
              {shapes.map((s) => (
                <option key={s} value={s}>
                  {m[s]}
                </option>
              ))}
            </select>
          </label>
          <label className={label}>
            {m.unit}
            <select
              className={select}
              dir="ltr"
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
            >
              <option>in</option>
              <option>cm</option>
            </select>
          </label>
        </div>
        {field(shape, invalidSize)}
        {shape === "rectangle" && field("depth", invalidDepth)}
        <label className={label}>
          {m.portion}
          <select
            className={select}
            value={portion}
            onChange={(e) => setPortion(e.target.value as Portion)}
          >
            <option value="party">{m.party}</option>
            <option value="wedding">{m.wedding}</option>
          </select>
        </label>
        <div className={bar + " text-sm"}>
          <span>{m.target}</span>
          <bdi dir="ltr">{targetSize}</bdi>
        </div>
        <p className="text-sm text-muted-foreground">{m.hint}</p>
      </fieldset>
      <section className={panel}>
        <div className={bar}>
          <h2 className="font-medium">{m.servings}</h2>
          <ToolCopyButton
            className={action}
            key={copy}
            value={copy}
            disabled={!ready}
            copyLabel={m.copy}
            copiedLabel={m.copied}
            failedLabel={m.failed}
          />
        </div>
        <div role="status" className="grid min-w-0 gap-4 tabular-nums">
          {result?.total ? (
            <>
              <strong className="text-4xl">{fmt(result.total)}</strong>
              <Diagram plan={result} label={m.diagram} />
              <dl className="grid gap-2 text-sm">
                {details.map(([k, v]) => (
                  <div key={k} className={bar}>
                    <dt>{k}</dt>
                    <dd className="font-medium">
                      <bdi dir="ltr">{v}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
              {guide && (
                <p className="text-sm text-muted-foreground">{guide}</p>
              )}
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              {result ? m.small : invalidSize || invalidDepth ? "—" : m.empty}
            </p>
          )}
        </div>
      </section>
    </div>
  )
}
