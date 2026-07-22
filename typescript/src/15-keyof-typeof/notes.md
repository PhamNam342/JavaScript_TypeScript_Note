# 15 - Keyof & Typeof

`keyof` và `typeof` giúp bạn nối thế giới runtime với thế giới type. Bạn có thể lấy kiểu từ một object thật, lấy danh sách key hợp lệ từ kiểu đó, rồi viết helper chỉ cho phép truy cập những key tồn tại.

## `keyof`

`keyof` lấy ra union các key của một object type.

```ts
type User = { id: number; name: string };
type UserKey = keyof User; // "id" | "name"
```

## `typeof`

Trong type position, `typeof` lấy kiểu từ một giá trị đã tồn tại.

```ts
const config = { mode: "dark", debug: true };
type Config = typeof config;
```

## Kết hợp `keyof` với generic

```ts
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
```

Hàm này đảm bảo key truyền vào tồn tại trong object, và return type đúng theo key đó.

## `as const`

`as const` giúp giữ literal type và readonly sâu cho object/array literal.

```ts
const routes = ["home", "settings"] as const;
type Route = typeof routes[number];
```

## Ghi nhớ

`keyof` và `typeof` là cầu nối giữa giá trị runtime và kiểu compile-time. Chúng rất hữu ích để tránh viết lặp type thủ công.
