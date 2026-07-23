# 01 - Output, Syntax & Comments

JavaScript có nhiều cách tạo output tùy môi trường. Khi học hoặc debug, `console.log()` là cách an toàn và phổ biến nhất. Trong trình duyệt, bạn còn có thể ghi vào HTML, mở hộp thoại hoặc thay đổi DOM.

## Hiểu nhanh

Output là cách chương trình “nói chuyện” lại với bạn. Khi mới học, output quan trọng vì nó giúp bạn nhìn thấy giá trị thật đang chạy bên trong code.

## Output thường gặp

- `console.log(value)`: in ra console, dùng để debug.
- `document.write(value)`: ghi trực tiếp vào trang, chỉ nên dùng khi học.
- `alert(value)`: hiện hộp thoại, dễ gây phiền nếu dùng nhiều.
- `innerHTML` hoặc `textContent`: cập nhật nội dung phần tử HTML.

## Cú pháp cơ bản

JavaScript gồm các statement. Mỗi statement thường là một hành động như khai báo biến, gọi hàm hoặc gán giá trị. Dấu chấm phẩy không luôn bắt buộc, nhưng dùng nhất quán sẽ giúp code rõ hơn.

## Comment

Comment giúp giải thích ý định của đoạn code. Đừng comment những điều quá hiển nhiên; hãy comment lý do, giả định hoặc điểm dễ nhầm.

```js
// Comment một dòng

/*
  Comment nhiều dòng
*/
```

## Lỗi dễ gặp

- Dùng `alert()` quá nhiều làm trải nghiệm khó chịu.
- Dùng `document.write()` trong trang thật, có thể ghi đè nội dung nếu gọi sai thời điểm.
- Comment lại điều hiển nhiên như “tăng i lên 1” thay vì giải thích lý do.

## Tự luyện

Hãy tạo vài biến, in ra bằng `console.log()`, rồi thử in object, array và kết quả của một phép tính. Console là bạn đồng hành rất tốt khi học JavaScript.

## Ghi nhớ

Khi mới học, hãy dùng `console.log()` nhiều. Khi làm sản phẩm thật, hãy xóa log không cần thiết và dùng công cụ debug phù hợp.
