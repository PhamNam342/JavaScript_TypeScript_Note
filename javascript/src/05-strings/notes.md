# 05 - Strings

String dùng để lưu văn bản. JavaScript cho phép tạo chuỗi bằng dấu nháy đơn, nháy kép hoặc template literal. Trong code hiện đại, template literal rất tiện khi cần chèn biến hoặc viết chuỗi nhiều dòng.

## Hiểu nhanh

Chuỗi xuất hiện ở khắp nơi: tên người dùng, email, thông báo lỗi, URL, nội dung tìm kiếm. Vì vậy xử lý string tốt sẽ giúp bạn làm form, API và UI chắc tay hơn.

## Template literal

```js
const name = "Nam";
const message = `Xin chào ${name}`;
```

## Method thường dùng

- `length`: độ dài chuỗi.
- `toUpperCase()`, `toLowerCase()`: đổi chữ hoa/thường.
- `trim()`: bỏ khoảng trắng hai đầu.
- `includes()`: kiểm tra chứa chuỗi con.
- `slice()`: cắt chuỗi.
- `replace()`: thay thế.
- `split()`: tách chuỗi thành array.

## String là immutable

Method của string không sửa chuỗi gốc, mà trả về chuỗi mới.

## Lỗi dễ gặp

- Quên `trim()` input trước khi validate.
- Nghĩ `replace()` mặc định thay tất cả kết quả khớp. Nếu cần thay toàn bộ, thường dùng regex với flag `g` hoặc `replaceAll`.
- Truy cập ký tự đầu tiên của chuỗi rỗng rồi xử lý như có giá trị.

## Tự luyện

Viết một hàm nhận họ tên có khoảng trắng thừa, rồi trả về tên đã trim và viết hoa chữ cái đầu từng từ.

## Ghi nhớ

Khi xử lý input người dùng, thường nên `trim()` trước, sau đó kiểm tra độ dài hoặc format.
