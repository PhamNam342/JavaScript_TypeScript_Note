# 16 - Type Guards

Type guard là cách kiểm tra dữ liệu để TypeScript hiểu chính xác hơn trong từng nhánh code. Nó rất thực tế khi làm việc với union type hoặc dữ liệu từ bên ngoài như API, form, localStorage, vì compiler không thể tự tin nếu bạn chưa kiểm tra.

## Type guard là gì?

Type guard là điều kiện giúp TypeScript thu hẹp kiểu trong một nhánh code.

## `typeof`

Dùng cho primitive.

```ts
if (typeof value === "string") {}
```

## `instanceof`

Dùng với class hoặc constructor.

```ts
if (date instanceof Date) {}
```

## `in`

Kiểm tra property tồn tại trong object.

```ts
if ("email" in user) {}
```

## Custom type predicate

```ts
function isUser(value: unknown): value is User {
  return typeof value === "object" && value !== null && "id" in value;
}
```

`value is User` nói với TypeScript rằng nếu hàm trả `true`, giá trị là `User`.

## Ghi nhớ

Type guard đặc biệt quan trọng khi xử lý dữ liệu từ API, localStorage, form input hoặc bất cứ nguồn nào ngoài quyền kiểm soát của compiler.
