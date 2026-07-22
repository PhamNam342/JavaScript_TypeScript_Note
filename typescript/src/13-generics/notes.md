# 13 - Generics

Generic giúp bạn viết code tái sử dụng mà không đánh mất thông tin kiểu. Nếu `any` làm compiler “quên hết”, thì generic làm compiler “nhớ đúng kiểu được truyền vào” và giữ mối quan hệ đó xuyên suốt function, interface hoặc class.

## Generic là gì?

Generic cho phép viết kiểu linh hoạt nhưng vẫn an toàn. Thay vì dùng `any`, bạn dùng type parameter để giữ quan hệ giữa input và output.

```ts
function identity<T>(value: T): T {
  return value;
}
```

Nếu truyền `string`, hàm trả `string`. Nếu truyền `number`, hàm trả `number`.

## Generic với array

```ts
function first<T>(items: T[]): T | undefined {
  return items[0];
}
```

## Generic constraint

Ràng buộc generic bằng `extends`.

```ts
function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}
```

## Generic interface

```ts
interface ApiResponse<T> {
  data: T;
  error?: string;
}
```

## Ghi nhớ

Generic tốt khi cùng một logic áp dụng cho nhiều kiểu nhưng vẫn cần bảo toàn thông tin kiểu. Nếu generic không tạo thêm an toàn hoặc khả năng tái sử dụng, đừng dùng quá sớm.
