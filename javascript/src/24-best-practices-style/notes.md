# 24 - Best Practices & Style

JavaScript cho phép viết cùng một ý theo nhiều cách. Best practices giúp code dễ đọc, ít lỗi và dễ làm việc nhóm hơn.

## Hiểu nhanh

Best practices không phải luật cứng tuyệt đối. Chúng là những thói quen đã được chứng minh là giúp code ít bất ngờ hơn, nhất quán hơn và dễ bảo trì hơn.

## Thói quen nên có

- Dùng `const` mặc định, `let` khi cần gán lại.
- Tránh `var` trong code mới.
- Dùng `===` và `!==`.
- Đặt tên biến/function rõ nghĩa.
- Giữ function nhỏ và có một nhiệm vụ chính.
- Xử lý lỗi thay vì bỏ qua.
- Tách dữ liệu magic number/string thành hằng số có tên.

## Format code

Hãy dùng formatter như Prettier trong project thật. Format nhất quán giúp review tập trung vào logic thay vì style.

## Comment

Comment tốt giải thích “vì sao”. Code tốt tự thể hiện “đang làm gì”.

## Lỗi dễ gặp

- Tối ưu quá sớm khi code còn chưa rõ.
- Viết function quá dài vì ngại tách nhỏ.
- Đặt tên chung chung như `handleData`, `process`, `doSomething`.

## Tự luyện

Lấy một đoạn code đang có nhiều logic trong một function, tách thành 2-3 function nhỏ có tên rõ. Sau đó đọc lại xem flow có dễ hiểu hơn không.

## Ghi nhớ

Code dễ đọc là code tiết kiệm thời gian cho chính bạn trong tương lai. Người đọc tiếp theo có thể là bạn sau vài tuần.
