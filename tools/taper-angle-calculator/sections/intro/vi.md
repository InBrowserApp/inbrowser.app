## Nên dùng góc côn nào?

Nửa góc côn là góc giữa đường sinh của mặt côn và đường tâm trên mặt cắt dọc trục. Dùng góc này để vẽ một bên biên dạng trục tiện trong CAD. Khi chỉnh bàn trượt dọc trên của máy tiện, hãy kiểm tra vị trí vạch không trên thang chia độ. Nếu thang lấy hướng chạy dao ngang làm mốc, hãy dùng góc phụ của góc đo từ trục chính.

Góc côn toàn phần là góc giữa hai đường sinh khi kéo dài đến giao điểm. Dùng góc này khi bản vẽ ghi góc mở của hình nón. Với góc côn toàn phần 60°, mỗi bên tạo với trục một góc 30°.

## Đo trục côn hoặc lỗ côn

Đo đường kính lớn D và đường kính nhỏ d tại hai mặt cắt ngang. Đo khoảng cách L giữa hai mặt cắt theo phương dọc trục. Loại trừ phần vai thẳng và phần vát mép. Dùng chiều dài trên mặt nghiêng sẽ cho góc sai. Hãy dùng milimét cho tất cả các kích thước hoặc dùng inch cho tất cả.

Ví dụ, đường kính trục giảm từ 30 mm xuống 20 mm trên chiều dài dọc trục 100 mm. Đường kính giảm 10 mm nên mỗi bên thu vào 5 mm. Từ [tam giác vuông](/vi/tools/right-triangle-calculator/) ở một bên, ta tính được nửa góc côn `α = atan((D − d) / (2L))`. Trong ví dụ này, `atan(5 / 100) ≈ 2,8624°`. Nhân đôi góc trước khi làm tròn sẽ cho góc côn toàn phần 5,7248°.

## Đổi tỷ số côn sang độ

Tỷ số côn `1:10` nghĩa là đường kính thay đổi một đơn vị trên mỗi mười đơn vị chiều dài dọc trục. Chọn “Tỷ số côn” rồi nhập 10. Với tỷ số côn `1:N`, nửa góc côn là `atan(1 / (2N))`. Nếu bản vẽ chỉ ghi độ dốc của một bên, hãy nhân đôi độ dốc đó để tính mức thay đổi đường kính trên mỗi đơn vị chiều dài.

Theo hệ inch, với cùng độ côn này, đường kính thay đổi 0,1 inch trên mỗi inch chiều dài, tức 1,2 inch trên mỗi foot. Chia số inch trên mỗi foot cho 12 để tìm mức thay đổi trên mỗi inch. Bạn có thể đối chiếu các định nghĩa trong [bảng độ côn của LittleMachineShop](https://www.littlemachineshop.com/reference/tapers.php). Đường kính và chiều dài trong bảng có thể đã được làm tròn nên góc tính được có thể hơi khác giá trị danh nghĩa.
