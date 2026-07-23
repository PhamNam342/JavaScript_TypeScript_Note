# Tài liệu tổng hợp JavaScript

Đây là tài liệu tổng hợp JavaScript bằng tiếng Việt, đi từ nền tảng đến các phần thường dùng trong dự án hiện đại. Mỗi chủ đề được tách thành một thư mục riêng để dễ đọc, dễ chạy ví dụ và dễ ôn lại.

## Cấu trúc mỗi bài

- `notes.md`: lý thuyết trọng tâm, phần hiểu nhanh, lỗi dễ gặp, tự luyện và ghi nhớ.
- `index.js`: ví dụ JavaScript ngắn, chạy được bằng Node.js, có chú thích tiếng Việt có dấu.

## Mục lục

```text
src/
  00-get-started/                 JavaScript là gì, dùng ở đâu
  01-output-syntax-comments/       Output, cú pháp, comment
  02-variables-let-const/          Biến, let, const, var
  03-data-types-typeof/            Kiểu dữ liệu, typeof
  04-operators/                    Toán tử và biểu thức
  05-strings/                      Chuỗi và string methods
  06-numbers-math/                 Number, Math, ép kiểu số
  07-conditions/                   if, else, switch, truthy/falsy
  08-loops/                        for, for...of, for...in, while
  09-functions/                    Function, parameter, return
  10-objects/                      Object, property, method
  11-arrays/                       Array cơ bản
  12-array-methods/                map, filter, reduce, find
  13-sets-maps/                    Set và Map
  14-dates/                        Date, timestamp, timezone
  15-errors/                       try, catch, throw, finally
  16-json/                         JSON.parse, JSON.stringify
  17-dom-basics/                   DOM cơ bản
  18-dom-events/                   Event và event listener
  19-classes/                      Class, constructor, inheritance
  20-modules/                      Module, import, export
  21-callbacks-promises/           Callback và Promise
  22-async-await-fetch/            async, await, fetch
  23-regular-expressions/          Regex cơ bản
  24-best-practices-style/         Best practices và code style
  25-modern-javascript/            Cú pháp JavaScript hiện đại
```

## Cách chạy

Kiểm tra cú pháp toàn bộ ví dụ:

```bash
npm run check
```

Chạy bài đầu tiên:

```bash
npm start
```

Chạy một bài bất kỳ:

```bash
node src/09-functions/index.js
```

## Cách học đề xuất

Nếu mới học, hãy đi lần lượt từ `00` đến `25`. Với mỗi bài, đọc `notes.md` trước, sau đó chạy `index.js`, rồi sửa thử dữ liệu trong code để quan sát kết quả.

Nếu đã có nền tảng, nên ôn kỹ các phần xuất hiện nhiều trong dự án thật:

- `09-functions`
- `10-objects`
- `12-array-methods`
- `17-dom-basics`
- `18-dom-events`
- `21-callbacks-promises`
- `22-async-await-fetch`
- `25-modern-javascript`

## Ghi nhớ

JavaScript là nền tảng của web frontend và cũng có thể dùng ở backend với Node.js. Học chắc JavaScript trước sẽ giúp việc học TypeScript, React, Node.js hoặc bất kỳ framework nào sau này dễ hơn nhiều.
