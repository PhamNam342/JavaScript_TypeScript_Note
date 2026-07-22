# 04 - Special Types

Ngoài các kiểu cơ bản, TypeScript có vài kiểu đặc biệt dùng cho những tình huống biên: dữ liệu chưa biết, hàm không trả về, hoặc code không bao giờ chạy tiếp. Đây là nhóm kiểu giúp bạn diễn đạt sự không chắc chắn một cách rõ ràng hơn.

## `any`

`any` tắt gần như toàn bộ kiểm tra kiểu. Nó hữu ích khi migrate code cũ hoặc nhận dữ liệu thật sự chưa biết, nhưng dùng nhiều sẽ làm mất giá trị của TypeScript.

```ts
let value: any = "hello";
value = 123;
value.toUpperCase(); // compiler không chặn, runtime có thể lỗi
```

## `unknown`

`unknown` cũng nhận mọi giá trị, nhưng bắt bạn kiểm tra kiểu trước khi sử dụng. Đây là lựa chọn an toàn hơn `any`.

```ts
let value: unknown = "hello";
if (typeof value === "string") {
  value.toUpperCase();
}
```

## `never`

`never` đại diện cho giá trị không bao giờ xảy ra. Thường gặp ở function luôn throw error hoặc vòng lặp vô hạn.

```ts
function fail(message: string): never {
  throw new Error(message);
}
```

## `void`

`void` thường dùng cho function không trả về giá trị có ý nghĩa.

```ts
function log(message: string): void {
  console.log(message);
}
```

## Ghi nhớ

Ưu tiên `unknown` thay vì `any` khi dữ liệu đến từ bên ngoài. Dùng `never` để kiểm tra exhaustive trong union type nâng cao.
