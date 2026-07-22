# 21 - TypeScript Config

`tsconfig.json` là nơi bạn nói với TypeScript project này muốn nghiêm ngặt đến đâu, code nguồn nằm ở đâu và JavaScript sau build sẽ đi về đâu. Một cấu hình tốt giúp cả team có cùng tiêu chuẩn compile thay vì mỗi người hiểu một kiểu.

## `tsconfig.json`

`tsconfig.json` cấu hình compiler TypeScript. Khi chạy `tsc`, compiler đọc file này để biết nên compile file nào và compile như thế nào.

## Các option quan trọng

### `target`

Phiên bản JavaScript đầu ra.

```json
{ "target": "ES2022" }
```

### `module`

Cách xuất module: CommonJS, ESNext, NodeNext...

### `rootDir` và `outDir`

- `rootDir`: thư mục chứa source TypeScript.
- `outDir`: thư mục chứa JavaScript sau khi build.

### `strict`

Bật nhóm kiểm tra nghiêm ngặt. Đây là option nên bật cho project mới.

### `noUncheckedIndexedAccess`

Khi truy cập array/object bằng index, TypeScript thêm khả năng `undefined`, buộc bạn xử lý an toàn hơn.

### `exactOptionalPropertyTypes`

Giúp optional property chính xác hơn, tránh nhầm giữa "không có field" và "field có giá trị undefined".

## Ghi nhớ

`tsconfig.json` là hợp đồng chất lượng của project. Càng rõ từ đầu, càng ít lỗi mơ hồ khi codebase lớn lên.
