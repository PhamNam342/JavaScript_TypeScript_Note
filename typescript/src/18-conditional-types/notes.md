# 18 - Conditional Types

Conditional type là logic điều kiện ở cấp độ type. Nó giúp TypeScript chọn kiểu dựa trên kiểu đầu vào, ví dụ “nếu là array thì lấy kiểu phần tử, nếu là function thì lấy kiểu return”. Đây là nền tảng của nhiều utility type nâng cao.

## Conditional type là gì?

Conditional type chọn kiểu dựa trên điều kiện ở type level.

```ts
type IsString<T> = T extends string ? true : false;
```

Nó giống toán tử ba ngôi, nhưng chạy trong hệ thống kiểu.

## `infer`

`infer` trích xuất một phần kiểu bên trong conditional type.

```ts
type ArrayItem<T> = T extends Array<infer Item> ? Item : never;
```

## Distributive conditional type

Khi `T` là union, conditional type thường phân phối qua từng thành viên.

```ts
type ToArray<T> = T extends unknown ? T[] : never;
type Result = ToArray<string | number>; // string[] | number[]
```

## Ví dụ thực tế

- Lấy kiểu item trong array.
- Lấy return type của function.
- Chuyển đổi response type theo trạng thái.
- Tạo helper type cho thư viện.

## Ghi nhớ

Conditional type rất mạnh nhưng dễ làm type khó đọc. Hãy đặt tên rõ và chia nhỏ nếu logic type phức tạp.
