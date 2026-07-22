# 20 - Modules

Module là cách chia code thành các phần nhỏ có scope riêng. Khi một file có `import` hoặc `export`, các biến trong file đó không còn trôi ra global scope, giúp project lớn dễ tổ chức và ít va chạm tên hơn.

## Module là gì?

Trong TypeScript, file có `import` hoặc `export` được xem là module. Module có scope riêng, giúp tránh biến toàn cục va chạm nhau.

```ts
export function sum(a: number, b: number) {
  return a + b;
}
```

```ts
import { sum } from "./math";
```

## Named export

Một file có thể export nhiều giá trị có tên.

```ts
export const version = "1.0.0";
export function build() {}
```

## Default export

Một file có một default export.

```ts
export default class User {}
```

Nhiều team ưu tiên named export vì refactor và autocomplete rõ hơn.

## Type-only import

Dùng `import type` khi chỉ cần kiểu.

```ts
import type { User } from "./types";
```

## Ghi nhớ

Module là cách tổ chức code lớn. Hãy giữ module nhỏ, có trách nhiệm rõ và export API tối thiểu cần thiết.
