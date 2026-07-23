# 17 - DOM Basics

DOM là mô hình object của trang HTML. Trình duyệt biến HTML thành cây node để JavaScript có thể đọc, tìm, sửa, thêm hoặc xóa phần tử.

## Hiểu nhanh

DOM là cây đại diện cho giao diện đang hiển thị. Khi bạn đổi `textContent`, thêm class hoặc tạo element mới, bạn đang thay đổi cây DOM, và browser sẽ cập nhật giao diện tương ứng.

## Chọn phần tử

- `document.getElementById("id")`.
- `document.querySelector(".class")`.
- `document.querySelectorAll("button")`.

## Thay đổi nội dung

- `textContent`: thay text an toàn.
- `innerHTML`: thay HTML, cần cẩn thận với dữ liệu người dùng.

## Thay đổi style và class

Bạn có thể đổi `element.style` hoặc dùng `classList.add/remove/toggle` để bật tắt class.

## Lỗi dễ gặp

- Chạy script trước khi element tồn tại trong HTML.
- Dùng `innerHTML` với dữ liệu người dùng, có thể tạo rủi ro bảo mật.
- Query sai selector và nhận `null`, sau đó gọi method trên `null`.

## Tự luyện

Trong một file HTML nhỏ, tạo thẻ `h1` và button. Khi click button, đổi `textContent` của `h1` và toggle một class CSS.

## Ghi nhớ

DOM chỉ có trong trình duyệt, không có sẵn trong Node.js. Vì vậy ví dụ trong bài này mô phỏng một element nhỏ để vẫn chạy được bằng Node.
