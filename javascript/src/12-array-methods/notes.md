# 12 - Array Methods

Array method giúp xử lý danh sách theo hướng khai báo hơn. Thay vì viết từng vòng lặp thủ công, bạn mô tả muốn biến đổi, lọc, tìm hoặc gom dữ liệu thế nào.

## Hiểu nhanh

Nếu array là danh sách dữ liệu, thì array methods là bộ công cụ để hỏi và biến đổi danh sách đó: lấy cái cần, bỏ cái không cần, đổi format, tính tổng hoặc tìm một item cụ thể.

## Method thường dùng

- `map`: biến đổi từng item thành item mới.
- `filter`: giữ lại item thỏa điều kiện.
- `find`: tìm item đầu tiên thỏa điều kiện.
- `some`: có ít nhất một item thỏa điều kiện không.
- `every`: tất cả item có thỏa điều kiện không.
- `reduce`: gom array thành một giá trị.
- `sort`: sắp xếp array.

## Mutating và non-mutating

Một số method sửa array gốc như `sort`, `reverse`, `push`. Một số method trả array mới như `map`, `filter`, `slice`. Hãy cẩn thận khi không muốn dữ liệu gốc bị đổi.

## Lỗi dễ gặp

- Dùng `map` nhưng không return giá trị trong callback.
- Dùng `forEach` rồi mong nó trả về array mới.
- Dùng `sort` trực tiếp trên array gốc mà không biết nó mutate.

## Tự luyện

Tạo danh sách sản phẩm, dùng `filter` lấy sản phẩm còn hàng, `map` tạo label hiển thị, `reduce` tính tổng tiền.

## Ghi nhớ

Nếu đọc `reduce` thấy khó hiểu, có thể vòng lặp thường sẽ rõ hơn. Code dễ đọc quan trọng hơn việc dùng method “cao cấp”.
