# 00 - Get Started

TypeScript nên được hiểu đơn giản là JavaScript có thêm một lớp kiểm tra kiểu ở phía trước. Vẫn viết logic theo cách JavaScript, nhưng trước khi chạy, compiler sẽ đọc code và nhắc những chỗ dữ liệu không khớp với hợp đồng đã khai báo. Vì vậy TypeScript đặc biệt hữu ích khi project bắt đầu có nhiều file, nhiều người cùng làm hoặc dữ liệu truyền qua nhiều tầng.

## TypeScript là gì?

TypeScript là JavaScript được bổ sung hệ thống kiểu tĩnh. Bạn vẫn viết cú pháp JavaScript quen thuộc, nhưng có thêm khả năng mô tả kiểu dữ liệu cho biến, tham số, giá trị trả về, object, class, module và nhiều cấu trúc phức tạp khác.

Điểm quan trọng:

- TypeScript là superset về cú pháp của JavaScript.
- Code TypeScript cần được biên dịch thành JavaScript trước khi chạy trong Node.js hoặc trình duyệt.
- TypeScript phát hiện nhiều lỗi ngay lúc compile-time, trước khi chương trình chạy.
- TypeScript không thay thế JavaScript runtime. Khi chạy thật, code vẫn là JavaScript.

## Vì sao nên dùng TypeScript?

JavaScript rất linh hoạt nhưng cũng dễ sai khi dự án lớn dần. Ví dụ một hàm cần `number` nhưng người khác truyền nhầm `string`; JavaScript vẫn chạy đến khi lỗi logic xuất hiện. TypeScript giúp mô tả hợp đồng dữ liệu ngay trong code.

Lợi ích thực tế:

- Tự động gợi ý code tốt hơn trong editor.
- Refactor an toàn hơn vì compiler báo nơi bị ảnh hưởng.
- Đọc code dễ hơn vì kiểu dữ liệu đóng vai trò như tài liệu sống.
- Giảm lỗi do truyền sai kiểu, quên field, dùng nhầm cấu trúc object.

## Quy trình chạy TypeScript

1. Viết file `.ts`.
2. Chạy TypeScript compiler (`tsc`).
3. Compiler tạo file `.js`.
4. Node.js hoặc browser chạy file JavaScript đã biên dịch.

## Lệnh thường dùng

```bash
npx tsc --init
npx tsc
node dist/index.js
```

Trong project này, chạy:

```bash
npm run build
```

## Ghi nhớ

TypeScript không làm code chạy nhanh hơn. Giá trị lớn nhất của nó là giúp bạn phát hiện lỗi sớm, thiết kế API rõ hơn và quản lý độ phức tạp khi codebase tăng kích thước.
