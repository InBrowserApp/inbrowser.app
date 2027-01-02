export function sampleBookmarks(m: {
  sampleFolder: string
  sampleChild: string
}) {
  return new File(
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
}
