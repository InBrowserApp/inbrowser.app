## Xuất dấu trang từ Chrome, Edge hoặc Firefox

Trong Chrome, mở Trình quản lý dấu trang rồi chọn “Xuất dấu trang” trong trình đơn. Trong Edge, mở mục Yêu thích rồi chọn “Xuất mục yêu thích”. Trong Firefox, mở thư viện dấu trang và dùng trình đơn “Nhập và sao lưu” để xuất dấu trang sang HTML. Bản sao lưu JSON của Firefox có định dạng khác.

Thả tệp HTML vào đây. Kiểm tra mã nguồn Markdown rồi sao chép vào ghi chú hoặc tải tệp `bookmarks.md`. Bạn có thể mở tệp trong Obsidian hoặc thêm danh sách vào README. Để kiểm tra cách hiển thị, hãy dán nội dung vào [trình xem trước Markdown](/vi/tools/markdown-previewer/).

## Thư mục được chuyển thành danh sách Markdown như thế nào?

Mỗi thư mục có tên sẽ trở thành một mục in đậm trong danh sách. Các liên kết bên dưới được thụt vào một cấp theo đúng thứ tự trong tệp đã xuất. Ví dụ, dấu trang có tên MDN trong thư mục “Đọc” sẽ tạo ra danh sách sau.

```text
- **Đọc**
  - [MDN](<https://developer.mozilla.org/>)
```

Các liên kết trùng lặp vẫn giữ nguyên vị trí. Nếu liên kết không có tiêu đề, địa chỉ sẽ được dùng làm văn bản hiển thị. Cặp dấu nhỏ hơn và lớn hơn bao quanh địa chỉ giúp giữ các dấu ngoặc đơn bên trong địa chỉ như một phần của liên kết. Nếu cần bảng tính có đường dẫn thư mục và ngày tháng, hãy dùng công cụ [chuyển dấu trang sang CSV](/vi/tools/bookmarks-to-csv-converter/).

## Những liên kết nào được giữ lại?

Dùng tệp HTML chứa dấu trang xuất từ trình duyệt, mã hóa UTF-8 và có dung lượng tối đa 20 MiB. Danh sách quá lớn hoặc có quá nhiều cấp lồng nhau có thể vượt giới hạn chuyển đổi. Công cụ chỉ giữ các địa chỉ HTTP và HTTPS không chứa thông tin đăng nhập. Dấu trang chạy mã lệnh (bookmarklet), tệp trên máy và trang cài đặt trình duyệt sẽ bị bỏ qua. Biểu tượng, mô tả và ngày tháng cũng không được đưa vào danh sách.

Công cụ đọc tệp trong trình duyệt mà không truy cập các trang đã lưu hoặc tải biểu tượng. Hãy kiểm tra xem có liên kết riêng tư hay mã truy cập nào không trước khi chia sẻ Markdown.
