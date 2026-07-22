# 06 - Object Types

Object type là cách TypeScript mô tả hình dạng dữ liệu: object có field nào, field đó bắt buộc hay optional, có được sửa hay không. Khi API, form hoặc model bắt đầu phức tạp, object type chính là phần giúp bạn giữ mọi thứ có trật tự.

## Object type cơ bản

Object type mô tả các property và kiểu của chúng.

```ts
const user: { id: number; name: string } = {
  id: 1,
  name: "Nam",
};
```

## Optional property

Dùng `?` khi property có thể không tồn tại.

```ts
type User = {
  id: number;
  email?: string;
};
```

Khi bật `exactOptionalPropertyTypes`, optional property khác với property luôn tồn tại nhưng có thể là `undefined`.

## Readonly property

`readonly` ngăn gán lại property sau khi object đã được tạo.

```ts
type Course = {
  readonly id: string;
  title: string;
};
```

## Index signature

Dùng khi object có key động nhưng value cùng kiểu.

```ts
type Scores = {
  [studentName: string]: number;
};
```

## Ghi nhớ

Object type là nền móng của TypeScript. Khi object được dùng nhiều nơi, hãy chuyển nó thành `type` hoặc `interface` để tái sử dụng.
