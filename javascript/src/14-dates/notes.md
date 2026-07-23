# 14 - Dates

`Date` dùng để làm việc với thời gian trong JavaScript. Nó có thể biểu diễn ngày giờ hiện tại, parse chuỗi ngày hoặc tính toán thời gian, nhưng API gốc hơi cũ và dễ nhầm về timezone.

## Hiểu nhanh

Date không chỉ là “ngày tháng”. Nó còn liên quan đến timezone, timestamp, format hiển thị và cách truyền dữ liệu giữa client/server. Vì vậy Date là phần nhỏ nhưng dễ sai trong ứng dụng thật.

## Tạo Date

```js
const now = new Date();
const birthday = new Date("2000-01-01");
```

## Method thường dùng

- `getFullYear()`: năm.
- `getMonth()`: tháng, bắt đầu từ 0.
- `getDate()`: ngày trong tháng.
- `getTime()`: timestamp milliseconds.
- `toISOString()`: chuỗi chuẩn ISO.

## Lưu ý timezone

Ngày giờ có thể hiển thị khác nhau tùy múi giờ. Khi làm API, thường dùng ISO string hoặc timestamp để truyền dữ liệu.

## Lỗi dễ gặp

- Quên `getMonth()` bắt đầu từ 0.
- Parse chuỗi ngày không rõ timezone rồi hiển thị lệch ngày.
- So sánh Date object trực tiếp thay vì so sánh timestamp trong nhiều trường hợp.

## Tự luyện

Tạo hai Date, lấy `getTime()` của mỗi Date rồi tính số ngày chênh lệch giữa chúng.

## Ghi nhớ

Với logic thời gian phức tạp, hãy cân nhắc thư viện chuyên dụng. Với bài học nền tảng, nắm `Date`, timestamp và ISO string là đủ để bắt đầu.
