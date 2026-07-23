# 20 - Modules

Module giúp chia code thành nhiều file nhỏ. Mỗi module có scope riêng, export phần cần dùng và import từ module khác. Đây là nền tảng để tổ chức project JavaScript hiện đại.

## Hiểu nhanh

Module giúp mỗi file có trách nhiệm rõ hơn. Thay vì nhét mọi thứ vào một file lớn, bạn tách function, config, component hoặc service ra các file riêng và import khi cần.

## Named export

```js
export function sum(a, b) {
  return a + b;
}
```

## Default export

```js
export default function main() {}
```

## CommonJS và ES Modules

Node.js hỗ trợ cả CommonJS (`require`, `module.exports`) và ES Modules (`import`, `export`) tùy cấu hình. Frontend hiện đại thường dùng ES Modules.

## Lỗi dễ gặp

- Trộn CommonJS và ES Modules mà chưa cấu hình rõ.
- Export quá nhiều thứ từ một file, khiến module khó hiểu.
- Tạo dependency vòng tròn giữa các module.

## Tự luyện

Tách một hàm `sum` sang file riêng, export nó, rồi import vào file chính để sử dụng. Sau đó thử đổi sang default export để thấy sự khác nhau.

## Ghi nhớ

Hãy export ít nhất có thể. Một module càng có API nhỏ và rõ, càng dễ dùng và dễ refactor.
