## Export bookmarks from Chrome, Edge or Firefox

In Chrome, open Bookmark Manager and choose **Export bookmarks** from its menu. In Edge, open Favorites and choose **Export favorites**. In Firefox, open the bookmarks library and use **Import and Backup** to export bookmarks as HTML. A Firefox JSON backup uses a different format.

Drop the HTML file here. Check the Markdown source, then copy it into a note or download `bookmarks.md`. You can open the file in Obsidian or add the list to a README. For a visual check, paste it into the [Markdown previewer](/tools/markdown-previewer/).

## How folders become a Markdown list

Each named folder becomes a bold list item. Links are indented beneath it in the same order as in the export. For example, a bookmark named MDN inside Reading becomes the following list.

```text
- **Reading**
  - [MDN](<https://developer.mozilla.org/>)
```

Repeated links stay in place. A link with no title uses its address as the label. The angle brackets around the address keep parentheses inside the link. For a spreadsheet with folder paths and dates, use [Bookmarks to CSV](/tools/bookmarks-to-csv-converter/).

## Which links are included?

Use a UTF-8 browser bookmarks HTML export up to 20 MiB. Very deep or large lists may exceed the conversion limit. Only HTTP and HTTPS addresses without embedded login credentials are included. Bookmarklets, local files and browser settings pages are skipped. Icons, descriptions and dates are omitted.

The converter reads the file in your browser without visiting saved pages or fetching icons. Check for private links and access tokens before sharing the Markdown.
