# 10 - Functions

Function là nơi dữ liệu đi vào và đi ra, nên TypeScript đặc biệt có ích ở đây. Khi tham số và return type rõ ràng, người gọi biết cần truyền gì, người viết hàm biết phải trả gì, và compiler có thể bắt lỗi ngay khi hai bên không khớp.

## Kiểu cho tham số và return

Function là nơi explicit type rất quan trọng vì tham số là dữ liệu đi vào từ bên ngoài.

```ts
function sum(a: number, b: number): number {
  return a + b;
}
```

## Optional parameter

Dùng `?` cho tham số có thể bỏ qua.

```ts
function greet(name?: string) {}
```

Optional parameter nên đứng sau required parameter.

## Default parameter

```ts
function greet(name = "Guest") {
  return `Hello ${name}`;
}
```

TypeScript suy luận `name` là `string`.

## Rest parameter

```ts
function total(...numbers: number[]): number {
  return numbers.reduce((sum, n) => sum + n, 0);
}
```

## Function type

```ts
type Calculator = (a: number, b: number) => number;
```

## Ghi nhớ

Hãy type rõ input của function. Return type có thể suy luận với hàm nhỏ, nhưng nên ghi rõ cho hàm public hoặc logic quan trọng.
