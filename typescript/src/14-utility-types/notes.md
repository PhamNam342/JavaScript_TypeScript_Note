# 14 - Utility Types

Utility types là bộ công cụ có sẵn để biến đổi kiểu. Thay vì viết lại một object type gần giống bản gốc, bạn có thể tạo bản `Partial`, bỏ field nhạy cảm bằng `Omit`, chọn vài field bằng `Pick` hoặc tạo map bằng `Record`.

## Utility type là gì?

TypeScript cung cấp sẵn nhiều kiểu tiện ích để biến đổi object type mà không cần viết lại thủ công.

## `Partial<T>`

Biến tất cả property thành optional.

```ts
type UserPatch = Partial<User>;
```

Phù hợp cho update form hoặc patch API.

## `Required<T>`

Biến tất cả property thành required.

## `Readonly<T>`

Ngăn sửa property sau khi tạo.

## `Pick<T, K>`

Chọn một số property.

```ts
type UserPreview = Pick<User, "id" | "name">;
```

## `Omit<T, K>`

Bỏ một số property.

```ts
type PublicUser = Omit<User, "password">;
```

## `Record<K, T>`

Tạo object có key thuộc `K` và value kiểu `T`.

## Ghi nhớ

Utility types giúp tránh duplicate type. Khi model thay đổi, các type phụ thuộc sẽ tự cập nhật theo.
