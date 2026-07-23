# 25 - Modern JavaScript

JavaScript hiện đại có nhiều cú pháp giúp code ngắn và an toàn hơn. Đây là những thứ bạn sẽ gặp thường xuyên trong dự án frontend và Node.js ngày nay.

## Hiểu nhanh

Modern JavaScript không chỉ là cú pháp mới cho đẹp. Mỗi cú pháp thường giải quyết một vấn đề cụ thể: tránh lặp, xử lý dữ liệu thiếu an toàn hơn, copy object gọn hơn hoặc viết async dễ đọc hơn.

## Cú pháp nên quen

- Template literal: `` `Hello ${name}` ``.
- Destructuring: `const { name } = user`.
- Spread: `{ ...user, active: true }`.
- Rest parameter: `function sum(...numbers)`.
- Optional chaining: `user.profile?.avatar`.
- Nullish coalescing: `value ?? defaultValue`.
- Arrow function: `(x) => x * 2`.

## Module và tooling

Project hiện đại thường dùng bundler, package manager, formatter, linter và test runner. JavaScript không chỉ là ngôn ngữ, mà còn là cả hệ sinh thái công cụ.

## Lỗi dễ gặp

- Dùng cú pháp mới nhưng không hiểu vấn đề nó giải quyết.
- Spread object nông rồi tưởng đã clone sâu toàn bộ dữ liệu.
- Dùng optional chaining để che lỗi dữ liệu thiếu thay vì xử lý nguyên nhân.

## Tự luyện

Lấy một object user có nested profile. Dùng destructuring, spread, optional chaining và nullish coalescing để tạo object hiển thị an toàn.

## Ghi nhớ

Đừng học cú pháp mới như mẹo vặt rời rạc. Hãy hiểu vấn đề nó giải quyết: giảm lặp, tránh lỗi null, copy object an toàn hơn hoặc tổ chức module rõ hơn.
