import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { Button } from "@workspace/ui/components/ui/button"
import { Printer } from "@workspace/ui/icons"
import type english from "./messages/en.json"
import "./print.css"

export type Messages = typeof english
const columns = ["medicine", "dose", "when", "reason", "prescriber"] as const
const select =
  "h-11 w-full min-w-0 rounded-lg border border-input bg-background px-2 text-base font-normal dark:scheme-dark"

export default function MedicationList({
  messages: m,
}: {
  messages: Messages
}) {
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [paper, setPaper] = useState("A4")
  const [rows, setRows] = useState(10)
  const sheet = (
    <div className="medlist-sheet">
      <h2>{m.title}</h2>
      <div className="medlist-pair">
        <div>{m.name}</div>
        <div>{m.updated}</div>
      </div>
      <div className="medlist-line">{m.allergies}</div>
      <div className="medlist-line">{m.pharmacy}</div>
      <div
        role="region"
        aria-label={m.title}
        className="medlist-scroll"
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard scrolling on narrow screens.
        tabIndex={0}
      >
        <table aria-label={m.title}>
          <thead>
            <tr>
              {columns.map((k) => (
                <th key={k} scope="col">
                  {m[k]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody style={{ "--rows": rows } as React.CSSProperties}>
            {Array.from({ length: rows }, (_, i) => (
              <tr key={i}>
                {columns.map((k) => (
                  <td key={k} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="medlist-notes">{m.notes}</div>
    </div>
  )
  return (
    <div className="grid min-w-0 gap-4">
      <fieldset
        disabled={!ready}
        className="grid min-w-0 items-end gap-3 sm:grid-cols-3"
      >
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.paper}
          <select
            className={select}
            value={paper}
            onChange={(e) => setPaper(e.target.value)}
          >
            <option>A4</option>
            <option value="Letter">{m.letter}</option>
          </select>
        </label>
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          {m.rows}
          <select
            className={select}
            value={rows}
            onChange={(e) => setRows(Number(e.target.value))}
          >
            {[6, 10, 14].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <Button
          className="h-auto min-h-11 whitespace-normal"
          onClick={() => window.print()}
        >
          <Printer />
          {m.print}
        </Button>
      </fieldset>
      <p className="text-sm text-muted-foreground">{m.hint}</p>
      {sheet}
      {ready &&
        createPortal(
          <div className="medlist-print" data-size={paper}>
            {sheet}
          </div>,
          document.body
        )}
    </div>
  )
}
