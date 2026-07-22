# 02 - Type Inference

Không phải lúc nào cũng cần ghi kiểu bằng tay. TypeScript đọc giá trị khởi tạo và tự suy luận kiểu hợp lý cho biến, object, array hoặc giá trị trả về của hàm. Biết tận dụng inference giúp code gọn hơn mà vẫn an toàn.

## Type inference là gì?

Type inference là khả năng TypeScript tự suy luận kiểu dựa trên giá trị và ngữ cảnh.vKhông cần viết `: string`, `: number` ở mọi nơi.

```ts
let course = "TypeScript"; // string
let total = 100; // number
let active = true; // boolean
```

## Khi nào TypeScript suy luận tốt?

TypeScript suy luận tốt khi:

- Biến có giá trị khởi tạo rõ ràng.
- Function return trực tiếp từ biểu thức rõ kiểu.
- Array chứa các phần tử cùng kiểu.
- Object literal có đầy đủ field ban đầu.

## Literal inference

Với `const`, TypeScript thường suy luận hẹp hơn:

```ts
const status = "success"; // kiểu "success"
let status2 = "success"; // kiểu string
```

`const` không thể gán lại, nên TypeScript có thể biết chính xác giá trị literal.

## Best practice

- Không annotation thừa cho biến đơn giản.
- Nên annotation tham số function vì TypeScript không tự biết người gọi sẽ truyền gì.
- Nên annotation return type cho public API hoặc hàm phức tạp.

## Ghi nhớ

Inference giúp code gọn, nhưng không thay thế việc thiết kế kiểu. Hãy để TypeScript suy luận phần hiển nhiên và chủ động ghi kiểu ở biên của hệ thống.
