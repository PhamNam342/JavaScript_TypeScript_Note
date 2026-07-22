# 23 - TypeScript With React

Trong React, TypeScript phát huy rất mạnh ở props, state và event. Component trở nên dễ dùng hơn vì editor biết prop nào bắt buộc, prop nào optional, callback nhận gì và dữ liệu render ra có cấu trúc ra sao.

## TypeScript trong React

TypeScript giúp component rõ props, state, event handler và dữ liệu từ API. Lợi ích lớn nhất là phát hiện sai props ngay khi viết JSX.

## Props type

```ts
type ButtonProps = {
  label: string;
  disabled?: boolean;
  onClick: () => void;
};
```

## Component return

Trong nhiều project React hiện đại, bạn không cần annotation return type cho component nhỏ. TypeScript và React tooling suy luận tốt.

## Event handler

Khi dùng React thật, event thường được type như:

```ts
function handleChange(event: React.ChangeEvent<HTMLInputElement>) {}
```

## State

Với `useState`, TypeScript suy luận từ giá trị ban đầu:

```ts
const [count, setCount] = useState(0);
```

Nếu state ban đầu là `null`, nên ghi generic:

```ts
const [user, setUser] = useState<User | null>(null);
```

## Ghi nhớ

TypeScript không thay đổi cách React render. Nó giúp props, state và event trở thành hợp đồng rõ ràng giữa các component.
