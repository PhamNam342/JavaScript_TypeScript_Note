# 21 - Callbacks & Promises

JavaScript thường xử lý tác vụ bất đồng bộ như gọi API, đọc file, đợi timer hoặc thao tác database. Callback và Promise là hai cách quan trọng để làm việc với kết quả đến sau.

## Hiểu nhanh

Bất đồng bộ nghĩa là chương trình không đứng yên chờ một tác vụ lâu hoàn tất. Nó đăng ký việc cần làm tiếp theo, rồi tiếp tục xử lý những việc khác. Khi kết quả sẵn sàng, callback hoặc Promise handler được gọi.

## Callback

Callback là function được truyền vào function khác để gọi sau.

## Promise

Promise đại diện cho một tác vụ sẽ hoàn thành trong tương lai. Nó có ba trạng thái: pending, fulfilled, rejected.

## `.then`, `.catch`, `.finally`

- `.then`: xử lý thành công.
- `.catch`: xử lý lỗi.
- `.finally`: chạy sau cùng dù thành công hay lỗi.

## Lỗi dễ gặp

- Callback lồng nhau quá sâu làm code khó đọc.
- Quên `return` Promise trong chuỗi `.then`.
- Chỉ xử lý success mà quên `.catch`.

## Tự luyện

Viết một Promise giả lập tải user bằng `setTimeout`. Cho nó resolve trong một lần và reject trong lần khác để luyện `.then` và `.catch`.

## Ghi nhớ

Promise giúp tránh callback lồng nhau quá sâu. Bài sau sẽ dùng `async/await`, cú pháp làm Promise đọc giống code tuần tự hơn.
