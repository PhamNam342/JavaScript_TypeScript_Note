# 01 - Basic Types

Phần này là nền móng của TypeScript: học cách gọi tên những kiểu dữ liệu cơ bản mà JavaScript vốn đã có. Khi bạn biết một biến là chuỗi, số hay boolean, TypeScript có thể giúp ngăn các thao tác sai kiểu như gọi `.toUpperCase()` trên một số hoặc cộng nhầm chuỗi với dữ liệu cần tính toán.

## Các kiểu cơ bản

TypeScript hỗ trợ những kiểu primitive giống JavaScript:

- `string`: chuỗi văn bản.
- `number`: số nguyên và số thực.
- `boolean`: `true` hoặc `false`.
- `bigint`: số nguyên rất lớn.
- `symbol`: giá trị định danh duy nhất.
- `null`: không có giá trị.
- `undefined`: chưa có giá trị.

## Khai báo kiểu

```ts
let username: string = "Nam";
let age: number = 20;
let isStudent: boolean = true;
```

Phần sau dấu `:` là type annotation. Nó cho compiler biết biến đó được phép nhận kiểu gì.

## `number` trong TypeScript

Không có `int`, `float`, `double` riêng như một số ngôn ngữ khác. TypeScript dùng chung `number` cho hầu hết số trong JavaScript.

```ts
let quantity: number = 10;
let price: number = 19.99;
```

## `null` và `undefined`

Khi bật `strictNullChecks` thông qua `strict: true`, `null` và `undefined` không tự động gán được cho mọi kiểu. Điều này giúp tránh lỗi phổ biến như gọi method trên giá trị rỗng.

```ts
let title: string = "TypeScript";
// title = null; // lỗi khi strict mode bật
```

## Ghi nhớ

Hãy để TypeScript suy luận kiểu khi giá trị khởi tạo đã rõ ràng. Chỉ ghi type annotation khi nó làm code dễ hiểu hơn hoặc cần ràng buộc rõ hợp đồng.
