# 18 - DOM Events

Event là tín hiệu xảy ra khi người dùng hoặc trình duyệt thực hiện một hành động: click, nhập chữ, submit form, scroll, load trang. JavaScript dùng event listener để phản ứng với những hành động này.

## Hiểu nhanh

Event là cách browser báo cho code biết “có chuyện vừa xảy ra”. Bạn không cần kiểm tra liên tục xem user đã click chưa; bạn đăng ký listener, browser sẽ gọi handler đúng lúc.

## `addEventListener`

```js
button.addEventListener("click", function (event) {
  console.log("Clicked");
});
```

## Event object

Callback nhận một object chứa thông tin về sự kiện, ví dụ target, tọa độ chuột, phím được bấm hoặc dữ liệu form.

## `preventDefault`

Dùng để chặn hành vi mặc định, thường gặp khi xử lý submit form bằng JavaScript.

## Lỗi dễ gặp

- Gọi handler ngay lập tức thay vì truyền function cho `addEventListener`.
- Quên `preventDefault()` khi tự xử lý submit form.
- Gắn quá nhiều listener giống nhau do render hoặc khởi tạo lặp lại.

## Tự luyện

Tạo input và button. Khi click button, đọc giá trị input và hiển thị ra một thẻ khác. Sau đó thử xử lý sự kiện `input` để cập nhật ngay khi đang gõ.

## Ghi nhớ

Event giúp UI sống động. Khi có nhiều event, hãy đặt handler thành function có tên rõ để code dễ đọc và dễ test.
