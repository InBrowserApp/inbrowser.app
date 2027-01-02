import { readBookmarks, type Failure } from "@workspace/bookmarks-html"
export type Result =
  | Failure
  | { markdown: string; total: number; skipped: number }

// Keep titles on one line and prevent labels from opening Markdown or HTML.
function label(value: string) {
  return value.replace(/\s+/gu, " ").replace(/[\\\x60*_[\]~<>|&$]/g, "\\$&")
}
function destination(url: string) {
  return url
    .replace(/&(?=#|[a-zA-Z0-9]+;)/g, "&amp;")
    .replaceAll("<", "%3C")
    .replaceAll(">", "%3E")
}

export async function convert(file: File): Promise<Result> {
  const lines: string[] = []
  let total = 0
  let remaining = 32 * 1024 * 1024
  const result = await readBookmarks(file, ({ title, url, depth }) => {
    if (title.length > 65536 || (url && url.length > 65536)) return false
    title = title.replace(/\p{Bidi_Control}/gu, "").trim()
    url = url?.replace(/\p{Bidi_Control}/gu, encodeURIComponent)
    const text = label(
      /[^\s\p{Default_Ignorable_Code_Point}]/u.test(title)
        ? title
        : (url ?? "…")
    )
    // A folder that looks like a URL or email must not add a link in GFM.
    const item = url
      ? `[${text}](<${destination(url)}>)`
      : `**${text.replace(/[@.:]/g, "\\$&")}**`
    const line = "  ".repeat(depth) + "- " + item + "\n"
    remaining -= line.length
    if (remaining < 0 || depth > 32) return false
    if (url) total++
    lines.push(line)
    return true
  })
  if ("error" in result) return result
  if (!total) return { error: "empty" }
  return { markdown: lines.join(""), total, skipped: result.skipped }
}
