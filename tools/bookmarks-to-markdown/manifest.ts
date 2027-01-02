import { defineTool } from "@workspace/tool-sdk"
export const tool = defineTool({
  category: "web",
  secondaryCategories: ["text"],
  icon: "bookmark",
  relatedGroups: ["urls"],
  relatedTools: [
    "bookmarks-to-csv-converter",
    "duplicate-bookmark-remover",
    "markdown-previewer",
    "html-to-markdown-converter",
  ],
  tags: [
    "bookmarks to Markdown",
    "favorites to Markdown",
    "Chrome bookmarks",
    "Firefox bookmarks",
    "Edge favorites",
    "Netscape bookmarks HTML",
    "Obsidian",
    "reading list",
  ],
})
