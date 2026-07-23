# 06 - Numbers & Math

JavaScript chỉ có một kiểu `number` cho cả số nguyên và số thực thông thường. Bên dưới, nó dùng chuẩn số thực 64-bit, nên có một số sai số khi tính toán thập phân.

## Hiểu nhanh

Khi tính toán trong JavaScript, điều quan trọng không chỉ là phép tính đúng, mà còn là dữ liệu đầu vào đã thật sự là số chưa. Rất nhiều lỗi đến từ việc cộng chuỗi thay vì cộng số.

## Number thường gặp

- `Number("123")`: chuyển sang số.
- `parseInt("10px", 10)`: đọc số nguyên từ đầu chuỗi.
- `parseFloat("9.5")`: đọc số thực.
- `Number.isNaN(value)`: kiểm tra `NaN`.
- `Number.isFinite(value)`: kiểm tra số hữu hạn.

## Math object

`Math` chứa các hàm toán học như `round`, `floor`, `ceil`, `random`, `max`, `min`, `pow`.

## Sai số thập phân

`0.1 + 0.2` không ra đúng tuyệt đối `0.3`. Khi làm tiền tệ, thường lưu đơn vị nhỏ nhất như cents hoặc dùng thư viện chuyên dụng.

## Lỗi dễ gặp

- Dùng `Number("abc")` rồi không kiểm tra kết quả là `NaN`.
- Dùng `parseInt("08")` mà không truyền radix trong code cũ.
- Tính tiền bằng số thập phân mà không nghĩ đến sai số.

## Tự luyện

Thử chuyển các chuỗi `"10"`, `"10px"`, `"9.5"`, `""`, `"abc"` bằng `Number`, `parseInt`, `parseFloat` rồi so sánh kết quả.

## Ghi nhớ

Luôn chuyển đổi dữ liệu từ input sang number một cách rõ ràng. Đừng dựa vào ép kiểu ngầm khi tính toán quan trọng.
