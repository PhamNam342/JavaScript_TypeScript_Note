# 10 - Objects

Object lưu dữ liệu theo cặp key-value. Đây là cấu trúc trung tâm của JavaScript: user, product, config, response từ API, option truyền vào function đều thường là object.

## Hiểu nhanh

Object giúp gom nhiều thông tin liên quan vào cùng một giá trị. Thay vì có nhiều biến rời rạc như `userName`, `userAge`, `userRole`, bạn có thể có một object `user`.

## Tạo object

```js
const user = {
  name: "Nam",
  age: 20,
};
```

## Truy cập property

- Dot notation: `user.name`.
- Bracket notation: `user["name"]`, hữu ích khi key là biến.

## Method

Property có giá trị là function được gọi là method.

## Destructuring

Destructuring giúp lấy property ra biến ngắn gọn:

```js
const { name, age } = user;
```

## Lỗi dễ gặp

- Truy cập property không tồn tại và nhận `undefined`.
- Destructure sâu khi object có thể thiếu, gây lỗi runtime.
- Dùng `this` trong method nhưng gọi method tách khỏi object, làm mất context.

## Tự luyện

Tạo object `course` có `title`, `lessons`, `author` và method `describe()`. Sau đó thử truy cập property bằng dot notation và bracket notation.

## Ghi nhớ

Object nên đại diện cho một thực thể hoặc một nhóm dữ liệu có liên quan. Nếu object quá lớn, hãy xem lại cách chia trách nhiệm.
