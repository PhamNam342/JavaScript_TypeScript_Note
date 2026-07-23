# 16 - JSON

JSON là định dạng dữ liệu dạng text, rất phổ biến khi frontend và backend trao đổi dữ liệu. JSON trông giống object JavaScript, nhưng vẫn là chuỗi và có quy tắc riêng.

## Hiểu nhanh

Khi dữ liệu đi qua network hoặc được lưu vào file/localStorage, nó thường cần trở thành text. JSON là định dạng text phổ biến để biểu diễn object và array theo cách nhiều ngôn ngữ hiểu được.

## `JSON.stringify`

Chuyển object JavaScript thành chuỗi JSON.

## `JSON.parse`

Chuyển chuỗi JSON thành dữ liệu JavaScript. Nếu chuỗi không hợp lệ, `JSON.parse` sẽ throw error.

## Quy tắc JSON

- Key phải dùng dấu nháy kép.
- Không có comment.
- Không hỗ trợ function, `undefined`, `Symbol`.
- Hỗ trợ string, number, boolean, null, object và array.

## Lỗi dễ gặp

- Viết key không có dấu nháy kép trong JSON text.
- Parse JSON không hợp lệ mà không bọc `try...catch`.
- Nghĩ parse thành công nghĩa là dữ liệu đã đúng cấu trúc ứng dụng cần.

## Tự luyện

Tạo object user, stringify thành JSON, parse lại, rồi thử parse một chuỗi sai format để quan sát lỗi.

## Ghi nhớ

Dữ liệu JSON từ bên ngoài vẫn cần được kiểm tra. Parse thành công không có nghĩa là object có đúng shape mà ứng dụng mong đợi.
