import {
  parse,
  defaultTreeAdapter as tree,
  html,
  type DefaultTreeAdapterTypes as Nodes,
} from "parse5"

export type Failure = { error: "empty" | "large" | "error" }
type Entry = { depth: number; title: string } & (
  | { url: string; added: string }
  | { url?: never }
)
type Scope = { depth: number; pending: string }
const large = { error: "large" } as const

function attr(node: Nodes.Element, name: string) {
  return node.attrs.find((a) => a.name === name)?.value ?? ""
}
const ignored = new Set(["script", "style", "template", "noscript"])
function label(node: Nodes.Element) {
  const stack = [...node.childNodes].reverse()
  const text: string[] = []
  while (stack.length) {
    const child = stack.pop()!
    if (tree.isTextNode(child)) text.push(child.value)
    else if (tree.isElementNode(child) && !ignored.has(child.tagName)) {
      for (let i = child.childNodes.length - 1; i >= 0; i--)
        stack.push(child.childNodes[i]!)
    }
  }
  return text.join("").trim()
}
function webAddress(value: string) {
  if (!/^https?:\/\/[^/\s]/i.test(value) || /[\s\p{Cc}\\]/u.test(value))
    return false
  try {
    const u = new URL(value)
    return !u.username && !u.password && !/[,;]/.test(u.hostname)
  } catch {
    return false
  }
}

// A false return from the visitor stops expansion at the caller's output limit.
export async function readBookmarks(
  file: File,
  add: (entry: Entry) => boolean
): Promise<Failure | { skipped: number }> {
  if (file.size > 20 * 1024 * 1024) return large
  let source: string
  try {
    source = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer()
    )
  } catch {
    return { error: "error" }
  }
  let skipped = 0
  function visit(
    parent: Nodes.ParentNode,
    depth: number,
    scope?: Scope
  ): boolean {
    if (depth > 128) return false
    for (const node of parent.childNodes) {
      if (
        !tree.isElementNode(node) ||
        node.namespaceURI !== html.NS.HTML ||
        ignored.has(node.tagName)
      )
        continue
      if (node.tagName === "dl") {
        let level = scope?.depth ?? 0
        if (scope?.pending) {
          if (!add({ depth: level, title: scope.pending })) return false
          level++
          scope.pending = ""
        }
        if (!visit(node, depth + 1, { depth: level, pending: "" })) return false
      } else if (scope && node.tagName === "h3") {
        scope.pending = label(node)
      } else if (scope && node.tagName === "a") {
        const url = attr(node, "href").trim()
        if (!webAddress(url)) {
          skipped++
          continue
        }
        if (
          !add({
            depth: scope.depth,
            url,
            title: label(node),
            added: attr(node, "add_date"),
          })
        )
          return false
      } else if (!visit(node, depth + 1, scope)) return false
    }
    return true
  }
  if (!visit(parse(source), 0)) return large

  return { skipped }
}
