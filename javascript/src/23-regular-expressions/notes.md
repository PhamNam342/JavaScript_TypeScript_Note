# 23 - Regular Expressions

Regular expression, thường gọi là regex, dùng để tìm kiếm, kiểm tra hoặc thay thế chuỗi theo mẫu. Regex rất mạnh nhưng cũng dễ khó đọc, nên hãy đặt tên biến rõ và tách mẫu phức tạp thành phần nhỏ khi cần.

## Hiểu nhanh

Regex giống như một mẫu tìm kiếm nâng cao cho chuỗi. Nó không chỉ tìm chữ cố định, mà có thể tìm “một hoặc nhiều chữ số”, “khoảng trắng liên tiếp” hoặc “chuỗi có dạng email cơ bản”.

## Tạo regex

```js
const pattern = /hello/i;
```

## Method thường dùng

- `test`: kiểm tra chuỗi có khớp không.
- `match`: lấy kết quả khớp.
- `replace`: thay thế phần khớp.
- `split`: tách chuỗi theo pattern.

## Flag phổ biến

- `i`: không phân biệt hoa thường.
- `g`: tìm toàn bộ.
- `m`: xử lý nhiều dòng.

## Lỗi dễ gặp

- Viết regex quá phức tạp trong một dòng mà không đặt tên rõ.
- Quên escape ký tự đặc biệt như `.`, `?`, `+`, `*`.
- Dùng regex email quá đơn giản cho validation quan trọng.

## Tự luyện

Viết regex kiểm tra chuỗi chỉ gồm chữ số. Sau đó dùng `replace(/\s+/g, " ")` để chuẩn hóa khoảng trắng trong một câu.

## Ghi nhớ

Regex hợp cho pattern vừa phải như email đơn giản, phone, slug, khoảng trắng. Với validation phức tạp, đôi khi logic rõ ràng sẽ dễ bảo trì hơn regex quá dài.
