# 08 - Type Aliases & Interfaces

`type` và `interface` đều giúp đặt tên cho kiểu để tái sử dụng. Cứ xem chúng như cách biến một cấu trúc dữ liệu thành khái niệm có tên: `User`, `Admin`, `ApiResponse`, `Course`. Khi kiểu có tên tốt, code sẽ đọc gần như tài liệu.

## Type alias

`type` đặt tên cho một kiểu bất kỳ: primitive, union, object, tuple, function hoặc kiểu phức tạp.

```ts
type UserId = string | number;
type User = { id: UserId; name: string };
```

## Interface

`interface` thường dùng để mô tả object shape hoặc class contract.

```ts
interface User {
  id: number;
  name: string;
}
```

## Mở rộng

Interface dùng `extends`; type alias dùng intersection `&`.

```ts
interface Admin extends User {
  permissions: string[];
}

type Auditable = User & { createdAt: Date };
```

## Declaration merging

Interface có thể được khai báo nhiều lần và TypeScript sẽ gộp lại. Đây là lý do interface hay được dùng khi mở rộng type của thư viện.

## Chọn `type` hay `interface`?

- Dùng `interface` cho object public, class, model có thể mở rộng.
- Dùng `type` cho union, tuple, mapped type, conditional type hoặc alias phức tạp.

## Ghi nhớ

Cả hai đều quan trọng. Hãy ưu tiên consistency với codebase đang làm việc.
