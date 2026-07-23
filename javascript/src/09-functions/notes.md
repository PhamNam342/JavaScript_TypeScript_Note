# 09 - Functions

Function gom một khối logic có tên để tái sử dụng. Một function tốt nên có mục đích rõ, nhận input rõ và trả output dễ đoán.

## Hiểu nhanh

Function là cách đặt tên cho một hành động. Khi tên function tốt, người đọc có thể hiểu ý định trước khi đọc chi tiết bên trong.

## Function declaration

```js
function add(a, b) {
  return a + b;
}
```

Function declaration được hoisted, nên có thể gọi trước khi khai báo trong cùng scope.

## Function expression và arrow function

```js
const add = function (a, b) {
  return a + b;
};

const multiply = (a, b) => a * b;
```

Arrow function ngắn gọn và không có `this` riêng, nên rất phổ biến trong callback.

## Parameter và return

Parameter là dữ liệu đi vào. `return` là kết quả đi ra. Nếu không có `return`, function trả về `undefined`.

## Lỗi dễ gặp

- Quên `return`, khiến function trả về `undefined`.
- Để function vừa tính toán, vừa log, vừa sửa dữ liệu ngoài, làm khó test.
- Dùng arrow function rồi mong có `this` riêng như function thường.

## Tự luyện

Viết một hàm `calculateCartTotal(items)` nhận danh sách sản phẩm có `price` và `quantity`, trả về tổng tiền. Sau đó viết thêm hàm `formatCurrency(total)` để tách việc tính và việc hiển thị.

## Ghi nhớ

Đừng để function làm quá nhiều việc. Nếu tên function phải dùng chữ “and”, có thể nó đang nên được tách nhỏ.
