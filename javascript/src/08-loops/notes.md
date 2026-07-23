# 08 - Loops

Loop dùng để lặp qua dữ liệu hoặc lặp lại một hành động. JavaScript có nhiều loại loop, mỗi loại hợp với một tình huống khác nhau.

## Hiểu nhanh

Loop giúp bạn tránh viết lặp cùng một đoạn code nhiều lần. Khi có danh sách sản phẩm, danh sách user hoặc danh sách bài học, bạn gần như chắc chắn sẽ cần duyệt qua chúng.

## `for`

Phù hợp khi bạn cần index hoặc biết rõ số lần lặp.

## `for...of`

Phù hợp để duyệt giá trị trong array, string, set hoặc iterable.

## `for...in`

Duyệt key của object. Không nên dùng `for...in` để duyệt array trong code hiện đại.

## `while`

Phù hợp khi chưa biết trước số lần lặp, chỉ biết điều kiện dừng.

## `break` và `continue`

- `break`: thoát khỏi vòng lặp.
- `continue`: bỏ qua lượt hiện tại và sang lượt kế tiếp.

## Lỗi dễ gặp

- Quên cập nhật biến đếm trong `while`, tạo vòng lặp vô hạn.
- Dùng `for...in` cho array rồi gặp key dạng string hoặc property không mong muốn.
- Vừa duyệt vừa sửa array gốc khiến logic khó đoán.

## Tự luyện

Tạo array điểm số, dùng `for...of` để tính tổng, sau đó thử dùng `filter` để lấy các điểm lớn hơn hoặc bằng 8.

## Ghi nhớ

Với array, nhiều trường hợp dùng method như `map`, `filter`, `reduce` sẽ rõ hơn loop thủ công.
