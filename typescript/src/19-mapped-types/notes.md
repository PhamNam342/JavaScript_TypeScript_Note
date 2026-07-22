# 19 - Mapped Types

Mapped type là vòng lặp dành cho type. Bạn lấy từng key của một object type, rồi tạo ra type mới dựa trên các key đó. Nhờ vậy, khi model gốc đổi, các kiểu phái sinh cũng đổi theo thay vì bị lệch.

## Mapped type là gì?

Mapped type tạo object type mới bằng cách lặp qua key của type khác.

```ts
type ReadonlyUser = {
  readonly [K in keyof User]: User[K];
};
```

Các utility type như `Partial`, `Readonly`, `Pick` đều dựa trên ý tưởng này.

## Optional hóa property

```ts
type MyPartial<T> = {
  [K in keyof T]?: T[K];
};
```

## Đổi kiểu value

```ts
type Flags<T> = {
  [K in keyof T]: boolean;
};
```

## Key remapping

Dùng `as` để đổi tên key.

```ts
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};
```

## Ghi nhớ

Mapped type giúp biến đổi model một cách nhất quán. Đây là công cụ mạnh khi xây dựng form state, DTO, API schema hoặc helper types.
