# 19 - Classes

Class là cú pháp để tạo object theo khuôn mẫu. Nó giúp gom dữ liệu và hành vi liên quan vào cùng một nơi. JavaScript class là lớp cú pháp trên prototype, nhưng bạn có thể dùng nó theo phong cách hướng đối tượng quen thuộc.

## Hiểu nhanh

Class phù hợp khi nhiều object có cùng cấu trúc và cùng hành vi. Ví dụ nhiều khóa học đều có title, price, discount và cách hiển thị mô tả.

## Constructor

`constructor` chạy khi tạo instance bằng `new`.

## Method

Method là function nằm trong class và dùng được trên instance.

## Inheritance

`extends` cho phép class con kế thừa class cha. `super()` gọi constructor của class cha.

## Private field

Field bắt đầu bằng `#` là private thật ở runtime.

## Lỗi dễ gặp

- Quên dùng `new` khi tạo instance.
- Lạm dụng inheritance khi composition đơn giản hơn.
- Truy cập private field `#field` từ bên ngoài class.

## Tự luyện

Tạo class `Product` có `name`, `price`, method `applyDiscount(percent)` và method `describe()`. Sau đó tạo hai instance khác nhau.

## Ghi nhớ

Class hợp khi object có state và hành vi đi cùng nhau. Với dữ liệu thuần, object literal thường đơn giản hơn.
