# 11 - Type Casting

Type casting là cách bạn nói với compiler rằng “ở điểm này tôi biết kiểu cụ thể hơn”. Nó hữu ích khi làm việc với dữ liệu ngoài hệ thống type, nhưng cũng là con dao sắc: assertion sai thì TypeScript vẫn im lặng, còn runtime vẫn có thể lỗi.

## Type casting là gì?

Type casting, hay type assertion, là cách nói với TypeScript rằng bạn biết kiểu cụ thể hơn compiler.

```ts
const input = value as string;
```

Nó không chuyển đổi dữ liệu runtime. Nó chỉ ảnh hưởng đến compiler.

## `as` syntax

```ts
const value: unknown = "hello";
const text = value as string;
```

## Angle bracket syntax

```ts
const text = <string>value;
```

Cách này ít dùng trong project có JSX/React vì dễ xung đột cú pháp.

## Non-null assertion

```ts
const element = document.querySelector("#app")!;
```

Dấu `!` nói rằng giá trị không phải `null` hoặc `undefined`. Dùng cẩn thận vì nếu sai, runtime vẫn lỗi.

## Casting an toàn hơn

Ưu tiên kiểm tra thật trước khi assertion:

```ts
if (typeof value === "string") {
  value.toUpperCase();
}
```

## Ghi nhớ

Type assertion là công cụ thoát hiểm, không phải cách sửa type design. Nếu phải dùng nhiều, có thể kiểu dữ liệu đang được mô hình hóa chưa đúng.
