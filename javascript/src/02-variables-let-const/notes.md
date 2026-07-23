# 02 - Variables, Let & Const

Biến dùng để lưu dữ liệu. Trong JavaScript hiện đại, bạn nên ưu tiên `const`, dùng `let` khi cần gán lại và tránh `var` trong code mới.

## Hiểu nhanh

Biến giống như nhãn dán lên một giá trị. Tên biến tốt giúp người đọc hiểu dữ liệu đang đại diện cho điều gì, không cần đoán từ ngữ cảnh xung quanh.

## `const`

`const` tạo biến không thể gán lại. Với object hoặc array, `const` không làm dữ liệu bên trong bất biến; nó chỉ ngăn trỏ biến sang giá trị khác.

## `let`

`let` dùng khi giá trị sẽ thay đổi, ví dụ biến đếm trong vòng lặp hoặc trạng thái được cập nhật.

## `var`

`var` là cú pháp cũ, có function scope và hành vi hoisting dễ gây nhầm.Vẫn gặp nó trong code cũ, nhưng không nên dùng cho project mới.

## Quy tắc đặt tên

- Dùng tên có nghĩa: `totalPrice` tốt hơn `x`.
- Dùng camelCase cho biến và function.
- Dùng UPPER_CASE cho hằng số cấu hình thật sự cố định.

## Lỗi dễ gặp

- Dùng `let` cho mọi thứ dù giá trị không bao giờ gán lại.
- Nghĩ `const` làm object bất biến hoàn toàn. Thực tế, bạn vẫn có thể sửa property bên trong object.
- Đặt tên quá ngắn như `a`, `b`, `data`, `temp` khiến code khó hiểu khi lớn dần.

## Tự luyện

Viết một object `user`, khai báo bằng `const`, sau đó thử đổi `user.name`. Bạn sẽ thấy biến không gán lại được sang object khác, nhưng property bên trong vẫn có thể thay đổi.

## Ghi nhớ

Hỏi nhanh trước khi khai báo: giá trị này có cần gán lại không? Nếu không, dùng `const`. Nếu có, dùng `let`.
