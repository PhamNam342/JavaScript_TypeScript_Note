# 04 - Operators

Operator là ký hiệu dùng để tính toán, so sánh, gán giá trị hoặc kết hợp điều kiện. Hiểu operator giúp bạn đọc được phần lớn biểu thức JavaScript.

## Hiểu nhanh

Operator là những “động từ ngắn” trong biểu thức. Chúng có thể cộng số, nối chuỗi, so sánh hai giá trị hoặc quyết định một điều kiện có đúng hay không.

## Nhóm operator chính

- Arithmetic: `+`, `-`, `*`, `/`, `%`, `**`.
- Assignment: `=`, `+=`, `-=`, `*=`.
- Comparison: `===`, `!==`, `>`, `<`, `>=`, `<=`.
- Logical: `&&`, `||`, `!`.
- Nullish coalescing: `??`.
- Optional chaining: `?.`.

## `===` và `==`

Nên dùng `===` thay vì `==`. `===` so sánh cả giá trị lẫn kiểu, tránh ép kiểu ngầm gây bất ngờ.

## `??` khác `||`

`||` dùng giá trị bên phải khi bên trái là falsy như `0`, `""`, `false`. `??` chỉ dùng bên phải khi bên trái là `null` hoặc `undefined`.

## Lỗi dễ gặp

- Dùng `==` rồi bị ép kiểu ngầm gây kết quả lạ.
- Dùng `||` để đặt mặc định cho giá trị `0` hoặc chuỗi rỗng, khiến dữ liệu hợp lệ bị thay thế.
- Viết điều kiện quá dài trong một dòng, làm người đọc khó hiểu.

## Tự luyện

So sánh kết quả của `0 || 10` và `0 ?? 10`, sau đó thử với `null`, `undefined`, `""` và `false`.

## Ghi nhớ

Operator ngắn nhưng có sức ảnh hưởng lớn. Khi biểu thức quá khó đọc, hãy tách thành biến trung gian có tên rõ ràng.
