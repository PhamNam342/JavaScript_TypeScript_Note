# 22 - Async, Await & Fetch

`async/await` là cú pháp làm Promise dễ đọc hơn. Một function có `async` luôn trả về Promise. Bên trong function đó, `await` tạm dừng cho đến khi Promise hoàn tất.

## Hiểu nhanh

`async/await` không thay thế Promise; nó là cú pháp viết Promise theo kiểu dễ đọc hơn. Bạn vẫn cần hiểu Promise để biết lỗi đi đâu, khi nào function trả về và vì sao cần `try...catch`.

## `async`

```js
async function loadData() {
  return "done";
}
```

Giá trị trả về sẽ được bọc trong Promise.

## `await`

`await` chỉ dùng trực tiếp trong async function hoặc top-level module. Nó giúp lấy kết quả resolved từ Promise.

## `fetch`

Trong trình duyệt và Node.js hiện đại, `fetch` dùng để gọi HTTP API. Sau khi fetch, thường cần gọi `response.json()` để đọc JSON body.

## Lỗi dễ gặp

- Quên `await response.json()`.
- Nghĩ `fetch` sẽ throw khi server trả HTTP 404 hoặc 500. Thực tế cần kiểm tra `response.ok`.
- Gọi async function nhưng quên await hoặc quên xử lý Promise trả về.

## Tự luyện

Viết `async function loadData()`, bên trong await một Promise giả lập API. Sau đó thêm nhánh reject để luyện `try...catch`.

## Ghi nhớ

Luôn xử lý lỗi khi gọi API. Network có thể fail, server có thể trả lỗi, dữ liệu có thể không đúng format.
