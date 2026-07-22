# 12 - Classes

Class trong TypeScript vẫn là class JavaScript, nhưng được bổ sung kiểu cho property, constructor, method và phạm vi truy cập. Nó phù hợp khi dữ liệu và hành vi đi cùng nhau, ví dụ một `Course` có giá, có cách giảm giá và có cách tự mô tả.

## Class trong TypeScript

TypeScript bổ sung type annotation, access modifier và nhiều tiện ích cho class JavaScript.

```ts
class User {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
}
```

## Access modifiers

- `public`: truy cập được từ mọi nơi, mặc định nếu không ghi.
- `private`: chỉ dùng trong class khai báo.
- `protected`: dùng trong class khai báo và class con.

## Parameter properties

TypeScript cho phép khai báo property ngay trong constructor.

```ts
class User {
  constructor(public name: string, private password: string) {}
}
```

## Implements interface

Class có thể cam kết tuân theo interface.

```ts
interface Printable {
  print(): string;
}
```

## Ghi nhớ

Class phù hợp khi bạn cần state, behavior và inheritance. Với dữ liệu thuần, object type hoặc interface thường đơn giản hơn.
