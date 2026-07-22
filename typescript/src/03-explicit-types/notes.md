# 03 - Explicit Types

Explicit type là lúc bạn chủ động ghi kiểu ra code. Nó giống như đặt biển báo ở những điểm quan trọng: dữ liệu nào được phép đi vào, hàm phải trả về gì, object cần có cấu trúc nào. Ghi đúng chỗ sẽ làm code dễ hiểu hơn nhiều.

## Explicit type là gì?

Explicit type là kiểu được ghi trực tiếp trong code bằng type annotation.

```ts
let username: string = "Nam";
function sum(a: number, b: number): number {
  return a + b;
}
```

## Khi nào cần ghi kiểu rõ?

Nên ghi explicit type khi:

- Khai báo biến nhưng chưa gán giá trị.
- Tham số function.
- Return type của hàm public, service, utility quan trọng.
- Object hoặc array cần ràng buộc cấu trúc.
- Muốn ngăn TypeScript suy luận quá rộng hoặc quá hẹp.

## Biến chưa khởi tạo

```ts
let token: string;
token = "abc";
```

Nếu không ghi `string`, biến có thể bị suy luận thành `any` trong một số tình huống không mong muốn.

## Return type

Ghi return type giúp phát hiện lỗi khi sửa hàm.

```ts
function getPrice(): number {
  return 100;
}
```

Nếu sau này lỡ return chuỗi, compiler báo ngay.

## Ghi nhớ

Explicit type không phải càng nhiều càng tốt. Mục tiêu là làm hợp đồng dữ liệu rõ hơn, không biến TypeScript thành phần lặp lại của JavaScript.
