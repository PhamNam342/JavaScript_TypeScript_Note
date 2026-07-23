# 07 - Conditions

Condition giúp chương trình rẽ nhánh. Tùy dữ liệu, JavaScript có thể chạy đoạn này hoặc đoạn khác. Đây là nền tảng của logic nghiệp vụ.

## Hiểu nhanh

Điều kiện là cách chương trình ra quyết định. Nếu user đã đăng nhập thì hiển thị dashboard; nếu giỏ hàng trống thì hiện thông báo; nếu API lỗi thì hiển thị trạng thái lỗi.

## `if`, `else if`, `else`

Dùng khi điều kiện có dạng biểu thức boolean hoặc cần kiểm tra theo thứ tự.

## `switch`

Dùng khi so sánh cùng một giá trị với nhiều trường hợp cụ thể. Hãy nhớ `break` để tránh chạy tiếp sang case sau.

## Truthy và falsy

Các giá trị falsy gồm: `false`, `0`, `""`, `null`, `undefined`, `NaN`. Hầu hết giá trị còn lại là truthy.

## Ternary operator

Toán tử ba ngôi phù hợp cho rẽ nhánh ngắn:

```js
const label = isActive ? "Active" : "Inactive";
```

## Lỗi dễ gặp

- Viết nested ternary quá dài làm code khó đọc.
- Quên `break` trong `switch`.
- Dựa vào truthy/falsy khi cần kiểm tra chính xác `null`, `undefined`, `0` hoặc chuỗi rỗng.

## Tự luyện

Viết logic xếp loại điểm: dưới 5 là chưa đạt, từ 5 đến dưới 8 là đạt, từ 8 trở lên là tốt. Sau đó thử viết lại bằng `switch` nếu dữ liệu là level `"low" | "medium" | "high"`.

## Ghi nhớ

Điều kiện nên rõ nghĩa. Nếu một biểu thức boolean quá dài, hãy đặt nó vào biến có tên như `canCheckout` hoặc `isValidEmail`.
