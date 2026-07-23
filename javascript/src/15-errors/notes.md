# 15 - Errors

Error handling giúp chương trình phản ứng tốt hơn khi có lỗi. Lỗi có thể đến từ input sai, network fail, JSON không hợp lệ, file không tồn tại hoặc bug trong code.

## Hiểu nhanh

Lỗi không phải lúc nào cũng là bug. Nhiều lỗi là tình huống bình thường cần được xử lý: người dùng nhập sai, server tạm lỗi, dữ liệu thiếu field. Error handling giúp ứng dụng không “vỡ” một cách khó hiểu.

## `try...catch`

```js
try {
  // code có thể lỗi
} catch (error) {
  // xử lý lỗi
}
```

## `throw`

Dùng `throw` để chủ động báo lỗi khi dữ liệu không hợp lệ.

## `finally`

`finally` chạy dù có lỗi hay không. Thường dùng để dọn tài nguyên hoặc tắt loading.

## Lỗi dễ gặp

- Catch lỗi rồi không làm gì, khiến bug bị che mất.
- Hiển thị toàn bộ error kỹ thuật cho người dùng cuối.
- Throw string thay vì `Error`, làm mất stack trace và thông tin hữu ích.

## Tự luyện

Viết hàm parse số dương từ string. Nếu dữ liệu không hợp lệ thì throw `Error`, bên ngoài dùng `try...catch` để hiển thị thông báo thân thiện.

## Ghi nhớ

Đừng nuốt lỗi im lặng. Nếu không xử lý được ngay, ít nhất hãy log hoặc trả thông báo có ý nghĩa cho tầng gọi phía trên.
