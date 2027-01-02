import { readBookmarks, type Failure } from "@workspace/bookmarks-html"
import { writeCsv } from "@workspace/record-csv"

type Row = [url: string, title: string, folder: string, added: string]
export type Result =
  | Failure
  | { preview: Row[]; total: number; skipped: number; file: Blob }
// Some spreadsheets infer a semicolon or tab separator even for comma CSVs.
function guard(value: string) {
  return value.replace(
    /(^|[;\t\r\n])(?=[\p{Default_Ignorable_Code_Point}\p{Zs}]*[=+@\-＝＋＠－])/gu,
    "$1'"
  )
}
function added(value: string) {
  const seconds = Number(value)
  if (!/^\d{1,12}$/.test(value) || seconds <= 0 || seconds > 253402300799)
    return ""
  return new Date(seconds * 1000).toISOString().replace(".000Z", "Z")
}
export async function convert(file: File): Promise<Result> {
  const rows: Row[] = []
  const paths = [""]
  let skipped = 0
  // Repeating a long folder path for every bookmark can dwarf the original export.
  let remaining = 32 * 1024 * 1024
  const result = await readBookmarks(file, (entry) => {
    const path = paths[entry.depth]!
    if (entry.url === undefined) {
      const folder = entry.title.replaceAll("~", "~0").replaceAll("/", "~1")
      paths[entry.depth + 1] = path ? path + "/" + folder : folder
      return true
    }
    if (guard(entry.url) !== entry.url) {
      skipped++
      return true
    }
    const title = guard(entry.title)
    remaining -= entry.url.length + title.length + path.length + 32
    if (remaining < 0) return false
    rows.push([entry.url, title, guard(path), added(entry.added)])
    return true
  })
  if ("error" in result) return result
  skipped += result.skipped
  if (!rows.length) return { error: "empty" }
  const headers = ["URL", "Title", "Folder", "AddedUTC"]
  const csv = rows.some((row) => row[2].includes("~"))
    ? writeCsv(
        [...headers, "FolderEncoding"],
        rows.map((row) => [...row, row[2].includes("~") ? "JSONPointer" : ""])
      )
    : writeCsv(headers, rows)
  return {
    preview: rows.slice(0, 50),
    total: rows.length,
    skipped,
    file: new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
  }
}
