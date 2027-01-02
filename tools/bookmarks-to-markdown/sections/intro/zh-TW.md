## 從 Chrome、Edge 或 Firefox 匯出書籤

在 Chrome 開啟書籤管理員，從選單選擇「匯出書籤」。在 Edge 開啟「我的最愛」，選擇「匯出我的最愛」。在 Firefox 開啟「收藏庫」，從「匯入與備份」選擇「將書籤匯出為 HTML」。Firefox 的 JSON 備份檔使用不同的格式。

將 HTML 檔拖曳到這裡。確認 Markdown 原始碼後，就能複製到筆記中或下載 `bookmarks.md`。你可以用 Obsidian 開啟檔案，也可以將清單加入 README。想查看排版效果，可將內容貼到 [Markdown 預覽器](/zh-TW/tools/markdown-previewer/)。

## 資料夾如何轉成 Markdown 清單？

每個有名稱的資料夾都會變成粗體的清單項目。底下的連結會縮排一層，並保留匯出時的順序。例如，「閱讀」資料夾中名為 MDN 的書籤會轉成以下清單。

```text
- **閱讀**
  - [MDN](<https://developer.mozilla.org/>)
```

重複的連結會留在原位。沒有標題的連結會以網址作為顯示文字。網址前後加上角括號，可避免網址中的小括號被當成連結的結尾。如果需要包含資料夾路徑與日期的試算表，請用[書籤轉 CSV 工具](/zh-TW/tools/bookmarks-to-csv-converter/)。

## 會保留哪些連結？

請使用瀏覽器匯出的 UTF-8 編碼書籤 HTML 檔，大小上限為 20 MiB。清單層級太深或內容太多也可能超出轉換限制。僅保留網址中未嵌入登入憑證的 HTTP 與 HTTPS 連結。工具會略過書籤小程式（bookmarklet）、本機檔案與瀏覽器設定頁面，也會省略圖示、說明和日期。

工具在瀏覽器內讀取檔案，不會連線到書籤中的網頁或下載圖示。分享 Markdown 前，請檢查是否包含私人連結與存取權杖。
