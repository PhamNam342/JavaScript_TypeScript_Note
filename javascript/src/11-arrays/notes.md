# 11 - Arrays

Array lưu danh sách nhiều phần tử theo thứ tự. Phần tử trong array có index bắt đầu từ `0`. JavaScript không bắt buộc mọi phần tử cùng kiểu, nhưng trong thực tế bạn nên giữ array đồng nhất để dễ xử lý.

## Hiểu nhanh

Array phù hợp khi dữ liệu có tính danh sách: nhiều sản phẩm, nhiều comment, nhiều điểm số, nhiều route, nhiều bài học. Điểm mạnh của array là có thứ tự và có nhiều method xử lý sẵn.

## Tạo và truy cập array

```js
const names = ["Nam", "Linh"];
console.log(names[0]);
```

## Thay đổi array

- `push`: thêm cuối.
- `pop`: lấy cuối.
- `unshift`: thêm đầu.
- `shift`: lấy đầu.

## Kiểm tra array

Vì `typeof []` là `"object"`, hãy dùng `Array.isArray(value)`.

## Lỗi dễ gặp

- Quên index bắt đầu từ `0`.
- Truy cập phần tử ngoài phạm vi array và nhận `undefined`.
- Dùng `delete arr[index]`, tạo lỗ trống trong array thay vì xóa phần tử đúng cách.

## Tự luyện

Tạo array bài học, thêm một bài bằng `push`, lấy bài cuối cùng, rồi kiểm tra độ dài array trước và sau khi thêm.

## Ghi nhớ

Array rất mạnh khi kết hợp với method như `map`, `filter`, `find`, `some`, `every`, `reduce`. Bài sau sẽ đi sâu nhóm này.
