## 从 Chrome、Edge 或 Firefox 导出书签

在 Chrome 中打开书签管理器，从菜单中选择“导出书签”。在 Edge 中打开“收藏夹”，选择“导出收藏夹”。在 Firefox 的书签管理窗口中，打开“导入和备份”，选择将书签导出为 HTML 文件。Firefox 的 JSON 备份采用另一种格式。

把 HTML 文件拖到这里，检查 Markdown 源码，然后复制到笔记中，或下载 `bookmarks.md`。你可以用 Obsidian 打开文件，也可以把列表加到 README 中。想查看排版效果，可将内容粘贴到 [Markdown 预览器](/zh-CN/tools/markdown-previewer/)。

## 书签文件夹如何转换成 Markdown 列表？

每个有名称的文件夹都会变成一个加粗的列表项。文件夹下的链接会缩进一级，顺序与导出文件一致。例如，“阅读清单”文件夹中名为 MDN 的书签会生成以下列表。

```text
- **阅读清单**
  - [MDN](<https://developer.mozilla.org/>)
```

重复的链接会保留在原来的位置。没有标题的链接会用网址作为显示文字。网址两端的尖括号可以确保网址中的圆括号仍是链接的一部分。如果需要包含文件夹路径和日期的电子表格，可用[浏览器书签转 CSV](/zh-CN/tools/bookmarks-to-csv-converter/)。

## 哪些链接会保留？

请使用浏览器导出的 UTF-8 编码书签 HTML 文件，大小不超过 20 MiB。列表层级过深或内容过多也可能超出转换限制。仅保留网址中不含登录凭据的 HTTP 和 HTTPS 链接。工具会跳过书签脚本（bookmarklet）、本地文件和浏览器设置页面，并省略图标、说明和日期。

工具在浏览器中读取文件，不会访问收藏的网页或加载图标。分享 Markdown 前，请检查是否含有私人链接或访问令牌。
