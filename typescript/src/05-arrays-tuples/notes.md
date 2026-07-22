# 05 - Arrays & Tuples

Array dùng khi bạn có một danh sách nhiều phần tử cùng bản chất. Tuple dùng khi bạn có một cấu trúc ngắn mà từng vị trí mang ý nghĩa riêng. Sự khác nhau này rất quan trọng: array trả lời “có nhiều item”, tuple trả lời “vị trí thứ nhất là gì, vị trí thứ hai là gì”.

## Array

Array lưu nhiều giá trị cùng kiểu hoặc một union type rõ ràng.

```ts
const scores: number[] = [8, 9, 10];
const names: Array<string> = ["Nam", "Linh"];
```

Hai cách `number[]` và `Array<number>` tương đương trong hầu hết trường hợp.

## Array với union

```ts
const ids: Array<string | number> = ["u1", 100];
```

Nên dùng union khi mảng thật sự được thiết kế để nhận nhiều kiểu. Nếu không, hãy giữ mảng đồng nhất để dễ xử lý.

## Tuple

Tuple là array có số lượng phần tử và kiểu từng vị trí đã biết.

```ts
const userEntry: [number, string] = [1, "Nam"];
```

Tuple phù hợp cho dữ liệu dạng cặp hoặc kết quả trả về ngắn. Với dữ liệu nhiều field, object thường dễ đọc hơn.

## Readonly array

```ts
const roles: readonly string[] = ["admin", "user"];
```

Readonly giúp tránh sửa mảng ngoài ý muốn.

## Ghi nhớ

Array dùng cho danh sách cùng bản chất. Tuple dùng cho cấu trúc vị trí cố định. Nếu vị trí làm code khó hiểu, hãy đổi sang object.
