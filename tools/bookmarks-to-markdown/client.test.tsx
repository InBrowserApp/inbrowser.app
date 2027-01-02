import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { convert, type Result } from "./core/bookmarks"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const file = (s: string) => new File([s], "export.html")
const link =
  '<DT><A HREF="https://example.org/?a=1&amp;b=2" ADD_DATE="1704067200">A <b>&amp;</b> B<!--ignore--><script>ignored</script></A>'
test("keeps the order and depth of named folders, repeated URLs and untitled links", async () => {
  const data = await convert(
    file(`<dl><dt><h3>Work/Study</h3><dl><dt><h3>Web</h3><dl><dt><a href="https://example.com/a(b)">Docs [1]</a></dl>
 <dt><a href="https://example.com/a(b)">Again</a></dl><dt><a href="https://example.com/"></a><a href="javascript:void(0)">action</a></dl>`)
  )
  expect(data).toEqual({
    total: 3,
    skipped: 1,
    markdown: [
      "- **Work/Study**",
      "  - **Web**",
      "    - [Docs \\[1\\]](<https://example.com/a(b)>)",
      "  - [Again](<https://example.com/a(b)>)",
      "- [https://example.com/](<https://example.com/>)",
      "",
    ].join("\n"),
  })
})
test("treats Markdown and HTML in titles as text, preserves query strings and excludes credentials", async () => {
  const data = await convert(
    file(`<dl><h3>*Notes*</h3><dl><a href="https://example.org/?q=1&amp;x=2&amp;amp;">&lt;img&gt;
 ![x](bad)</a><a href="https://u:p@example.org">Private</a></dl></dl>`)
  )
  expect(data).toMatchObject({
    skipped: 1,
    markdown:
      "- **\\*Notes\\***\n  - [\\<img\\> !\\[x\\](bad)](<https://example.org/?q=1&x=2&amp;amp;>)\n",
  })
})
test("rejects oversized entries and excessive nesting without returning a partial list", async () => {
  const huge = "x".repeat(65537)
  for (const input of [
    `<dl><h3>${huge}</h3><dl>`,
    `<dl><a href="https://example.org/${huge}">x</a>`,
    "<dl><h3>test</h3>".repeat(34) + "<dl>" + link,
  ])
    expect(await convert(file(input))).toEqual({ error: "large" })
})
test("downloads every row and discards stale results when replacing the file", async () => {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent<Result>) => void
      async postMessage(f: File) {
        this.onmessage(new MessageEvent("message", { data: await convert(f) }))
      }
      terminate() {}
    }
  )
  const { container } = render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  await screen.findByText(/W3C/)
  const load = (html: string) =>
    fireEvent.change(container.querySelector("input")!, {
      target: { files: [file(html)] },
    })
  load("<dl>" + link.repeat(550) + "<a href='file:///tmp'></a></dl>")
  await screen.findByText(m.truncated)
  expect(container.querySelector("code")!.textContent).toHaveLength(12000)
  fireEvent.click(screen.getByText(m.download))
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("bookmarks.md")
  expect((await blob.text()).trim().split("\n")).toHaveLength(550)
  load("no bookmarks")
  expect(screen.queryByText(m.download)).toBeNull()
  await screen.findByText(m.empty)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.chooseFile)).toBeTruthy()
})
test("shows an error when a worker cannot start", () => {
  vi.stubGlobal("Worker", undefined)
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.error)).toBeTruthy()
})

test("prevents folder autolinks, ignores directional overrides and keeps joined emoji", async () => {
  const data = await convert(
    file(
      '<dl><h3>www.example.org foo@example.org</h3><dl><a href="https://example.org/">\u200b\u202e</a><a href="https://example.org/x">👩‍🔧\u202e</a><h3>\u200b</h3><dl></dl></dl></dl>'
    )
  )
  expect(data).toEqual({
    total: 2,
    skipped: 0,
    markdown:
      "- **www\\.example\\.org foo\\@example\\.org**\n  - [https://example.org/](<https://example.org/>)\n  - [👩‍🔧](<https://example.org/x>)\n  - **…**\n",
  })
})
