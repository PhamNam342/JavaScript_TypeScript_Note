# 09 - Union Types

Union type diễn tả một giá trị có thể rơi vào nhiều trường hợp hợp lệ. Thay vì dùng `any`, bạn liệt kê các khả năng thật sự xảy ra, rồi xử lý từng trường hợp bằng narrowing. Đây là một trong những phần làm TypeScript rất hợp để mô hình hóa trạng thái ứng dụng.

## Union type là gì?

Union type cho phép một giá trị thuộc một trong nhiều kiểu.

```ts
type Id = string | number;
```

## Narrowing

Khi dùng union, bạn cần kiểm tra kiểu trước khi gọi method riêng của từng kiểu.

```ts
function formatId(id: string | number) {
  if (typeof id === "string") {
    return id.toUpperCase();
  }
  return id.toFixed(0);
}
```

## Union literal

Union literal rất hữu ích để mô tả state hoặc option cố định.

```ts
type Status = "idle" | "loading" | "success" | "error";
```

## Discriminated union

Khi mỗi biến thể object có một field chung như `kind` hoặc `type`, TypeScript có thể narrow rất tốt.

```ts
type Result =
  | { status: "success"; data: string }
  | { status: "error"; message: string };
```

## Ghi nhớ

Union type giúp mô hình hóa dữ liệu thật hơn so với `any`. Hãy kết hợp union với type guard để xử lý từng trường hợp rõ ràng.
