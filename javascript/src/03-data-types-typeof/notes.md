# 03 - Data Types & Typeof

JavaScript là ngôn ngữ dynamic typing: biến không cố định kiểu, giá trị mới là thứ có kiểu. Một biến có thể đang chứa chuỗi, sau đó được gán sang số. Điều này linh hoạt nhưng cũng dễ tạo lỗi nếu bạn không kiểm soát dữ liệu.

## Hiểu nhanh

Trong JavaScript, câu hỏi đúng không phải là “biến này có kiểu gì mãi mãi”, mà là “giá trị hiện tại bên trong biến này có kiểu gì”. Vì vậy cùng một biến có thể chứa nhiều kiểu khác nhau qua thời gian.

## Primitive types

- `string`: chuỗi.
- `number`: số.
- `bigint`: số nguyên rất lớn.
- `boolean`: đúng hoặc sai.
- `undefined`: chưa có giá trị.
- `null`: chủ động biểu diễn không có giá trị.
- `symbol`: định danh duy nhất.

## Object types

Object, array, function, date, map, set đều thuộc nhóm object hoặc có hành vi object.

## `typeof`

`typeof` trả về chuỗi mô tả kiểu cơ bản. Có một điểm lịch sử cần nhớ: `typeof null` trả về `"object"`, dù `null` không phải object thật sự.

## Lỗi dễ gặp

- Dùng `typeof value === "array"`; kết quả này không tồn tại. Hãy dùng `Array.isArray(value)`.
- Nhầm `null` và `undefined`. `undefined` thường là chưa có giá trị, còn `null` thường là chủ động đặt rỗng.
- Tin dữ liệu từ form là number, trong khi input HTML thường trả về string.

## Tự luyện

Tạo một array chứa nhiều giá trị như `"1"`, `1`, `true`, `null`, `undefined`, `{}` rồi dùng `typeof` in từng giá trị ra console.

## Ghi nhớ

Khi dữ liệu đến từ form, API hoặc localStorage, đừng vội tin kiểu dữ liệu. Hãy kiểm tra hoặc chuyển đổi rõ ràng trước khi xử lý.
