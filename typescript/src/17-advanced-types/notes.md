# 17 - Advanced Types

Nhóm advanced types không phải để làm code “ngầu” hơn, mà để mô tả dữ liệu chính xác hơn khi mô hình bắt đầu có nhiều biến thể. Intersection, literal type, template literal type và exhaustive checking giúp bạn biến quy tắc nghiệp vụ thành kiểu có thể được compiler kiểm tra.

## Intersection type

Intersection `&` kết hợp nhiều kiểu thành một kiểu có đủ tất cả thành phần.

```ts
type Employee = Person & Worker;
```

## Literal type

Literal type giới hạn giá trị chính xác.

```ts
type Size = "sm" | "md" | "lg";
```

## Nullable type

```ts
type MaybeUser = User | null;
```

Khi có `null`, bắt buộc kiểm tra trước khi dùng.

## Exhaustive checking

Kỹ thuật dùng `never` để đảm bảo switch đã xử lý đủ mọi biến thể.

```ts
function assertNever(value: never): never {
  throw new Error(String(value));
}
```

## Template literal type

Tạo kiểu chuỗi từ các literal type.

```ts
type EventName = `user:${"created" | "deleted"}`;
```

## Ghi nhớ

Advanced types nên phục vụ tính rõ ràng. Nếu kiểu quá thông minh đến mức khó đọc hơn logic runtime, hãy đơn giản hóa.
