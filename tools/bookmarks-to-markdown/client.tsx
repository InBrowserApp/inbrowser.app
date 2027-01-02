import { useRef, useState } from "react"
import { FileDropPicker } from "@workspace/ui/components/tool/file-drop-picker"
import { ToolCopyButton } from "@workspace/ui/components/tool/tool-copy-button"
import { Button } from "@workspace/ui/components/ui/button"
import { Download, Eraser } from "@workspace/ui/icons"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { useWorkerTask } from "@workspace/ui/lib/use-worker-task"
import type { Result } from "./core/bookmarks"
import type english from "./messages/en.json"
export type Messages = typeof english
const action = "h-auto min-h-10 whitespace-normal"
export default function BookmarksToMarkdown({
  lang,
  messages: m,
}: {
  lang: string
  messages: Messages
}) {
  const [name, setName] = useState("")
  const [result, setResult] = useState<Result>()
  const button = useRef<HTMLButtonElement>(null)
  const { run, cancel } = useWorkerTask<File, Result>(
    () =>
      new Worker(new URL("./convert.worker.ts", import.meta.url), {
        type: "module",
      })
  )
  function open(file: File) {
    setName(file.name)
    setResult(undefined)
    run(file, setResult, () => setResult({ error: "error" }))
  }
  function sample() {
    open(
      new File(
        [
          `<!DOCTYPE NETSCAPE-Bookmark-file-1>
<DL><p>
<DT><H3>${m.sampleFolder}</H3>
<DL><p>
<DT><A HREF="https://developer.mozilla.org/" ADD_DATE="1704067200">MDN</A>
<DT><H3>${m.sampleChild}</H3>
<DL><p>
<DT><A HREF="https://www.w3.org/">W3C</A>
<DT><A HREF="https://html.spec.whatwg.org/">HTML</A>
</DL><p>
</DL><p>
<DT><A HREF="https://developer.mozilla.org/">MDN</A>
</DL><p>`,
        ],
        "bookmarks.html"
      )
    )
  }
  const data = result && "markdown" in result ? result : undefined
  const preview = data?.markdown.slice(0, 12000)
  const num = new Intl.NumberFormat(lang).format
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4">
      <FileDropPicker
        name={name}
        labels={m}
        buttonRef={button}
        accept=".html,.htm,text/html"
        formats="HTML · UTF-8 · 20 MiB"
        onFile={open}
        example={{ label: m.example, onClick: sample }}
      />
      {name && (
        <section className="grid min-w-0 grid-cols-1 gap-3 rounded-xl border bg-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {data ? (
              <div role="status" className="flex flex-wrap gap-3">
                <h2 className="font-semibold">
                  {m.total} <bdi>{num(data.total)}</bdi>
                </h2>
                {data.skipped > 0 && (
                  <span>
                    {m.skipped} <bdi>{num(data.skipped)}</bdi>
                  </span>
                )}
              </div>
            ) : result && "error" in result ? (
              <p role="alert" className="text-destructive">
                {m[result.error]}
              </p>
            ) : (
              <p role="status">{m.busy}</p>
            )}
            <div className="flex flex-wrap gap-2">
              <Button
                className={action}
                variant="ghost"
                onClick={() => {
                  cancel()
                  setName("")
                  setResult(undefined)
                  button.current?.focus()
                }}
              >
                <Eraser />
                {m.clear}
              </Button>
              {data && (
                <>
                  <ToolCopyButton
                    size="default"
                    className={action}
                    value={data.markdown}
                    copyLabel={m.copy}
                    copiedLabel={m.copied}
                    failedLabel={m.failed}
                  />
                  <Button
                    className={action}
                    onClick={() =>
                      downloadBlob(
                        new Blob([data.markdown], {
                          type: "text/markdown;charset=utf-8",
                        }),
                        "bookmarks.md"
                      )
                    }
                  >
                    <Download />
                    {m.download}
                  </Button>
                </>
              )}
            </div>
          </div>
          {data && (
            <>
              <h3 className="text-sm font-medium">{m.preview}</h3>
              <pre
                dir="ltr"
                role="region"
                // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Let keyboard users scroll the Markdown source.
                tabIndex={0}
                aria-label={m.preview}
                className="max-h-96 overflow-auto rounded-lg bg-muted p-4 text-sm [overflow-wrap:anywhere] whitespace-pre-wrap"
              >
                <code>{preview}</code>
              </pre>
              {preview !== data.markdown && (
                <p className="text-sm text-muted-foreground">{m.truncated}</p>
              )}
            </>
          )}
        </section>
      )}
    </div>
  )
}
