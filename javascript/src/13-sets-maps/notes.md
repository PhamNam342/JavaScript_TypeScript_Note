# 13 - Sets & Maps

Set và Map là hai cấu trúc dữ liệu hiện đại hơn object/array trong một số tình huống.

## Hiểu nhanh

Set trả lời câu hỏi “giá trị này có duy nhất không?”. Map trả lời câu hỏi “với key này, value tương ứng là gì?”. Khi dùng đúng, chúng giúp code rõ hơn object hoặc array thủ công.

## Set

Set lưu các giá trị không trùng lặp. Rất tiện khi cần loại bỏ duplicate hoặc kiểm tra một giá trị đã tồn tại chưa.

## Map

Map lưu key-value giống object, nhưng key có thể là bất kỳ kiểu dữ liệu nào. Map cũng giữ thứ tự insert và có API rõ như `set`, `get`, `has`, `delete`.

## Khi nào dùng?

- Dùng Set khi quan tâm đến tính duy nhất.
- Dùng Map khi cần key-value động, key không nhất thiết là string hoặc cần thao tác thêm/xóa rõ ràng.
- Dùng object cho dữ liệu có shape cố định như user, product, config.

## Lỗi dễ gặp

- Nghĩ Set tự loại trùng object có nội dung giống nhau. Thực tế object khác reference vẫn là giá trị khác.
- Convert Map sang JSON trực tiếp và nhận `{}`.
- Dùng Map cho model cố định, khiến code dài hơn object thường.

## Tự luyện

Dùng Set để loại trùng danh sách tag. Sau đó dùng Map để lưu số lượt xem của từng bài học.

## Ghi nhớ

Array, object, Set và Map không thay thế tuyệt đối cho nhau. Hãy chọn theo mục đích dữ liệu.
