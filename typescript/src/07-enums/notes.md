# 07 - Enums

Enum giúp gom một nhóm hằng số có liên quan vào cùng một tên. Thay vì rải các chuỗi hoặc số “ma thuật” khắp codebase, bạn có thể dùng enum hoặc union literal để biểu diễn trạng thái, vai trò, hướng đi, loại thanh toán và các lựa chọn cố định.

## Enum là gì?

Enum tạo một tập hợp hằng số có tên. Nó giúp thay thế các giá trị rời rạc như `"pending"`, `"done"` hoặc `0`, `1`, `2` bằng tên có ý nghĩa.

```ts
enum Status {
  Pending,
  Done,
}
```

## Numeric enum

Nếu không gán giá trị, enum số bắt đầu từ `0`.

```ts
enum Direction {
  Up,
  Down,
}
```

## String enum

String enum thường rõ ràng hơn khi debug hoặc serialize.

```ts
enum Role {
  Admin = "ADMIN",
  User = "USER",
}
```

## Union literal thay cho enum

Trong nhiều codebase hiện đại, union literal được ưa chuộng vì nhẹ và tương thích tốt với JavaScript.

```ts
type Status = "pending" | "done";
```

## Ghi nhớ

Enum hữu ích khi bạn muốn một namespace chứa các hằng số. Với API payload hoặc state đơn giản, union literal thường gọn hơn.
