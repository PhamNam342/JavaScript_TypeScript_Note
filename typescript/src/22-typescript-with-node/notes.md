# 22 - TypeScript With Node.js

Khi dùng TypeScript với Node.js, bạn thường viết `.ts`, compile sang `.js`, rồi để Node chạy JavaScript đầu ra. Phần quan trọng nhất là cấu hình module system, thư mục output và type definition cho các API riêng của Node như `fs`, `path`, `process`.

## TypeScript trong Node.js

Node.js không chạy TypeScript trực tiếp trong workflow phổ biến. Bạn thường compile `.ts` sang `.js`, sau đó chạy bằng Node.

## Cài đặt cơ bản

```bash
npm install -D typescript
npx tsc --init
```

Nếu dùng API Node như `fs`, `path`, `process`, thường cài thêm type definition:

```bash
npm install -D @types/node
```

## Script thường dùng

```json
{
  "scripts": {
    "build": "tsc",
    "start": "node dist/index.js"
  }
}
```

## CommonJS và ESM

Node.js có hai hệ module phổ biến:

- CommonJS: `require`, `module.exports`.
- ESM: `import`, `export`.

TypeScript cần cấu hình `module`, `moduleResolution` và `package.json` phù hợp để tránh lỗi import/export.

## Ghi nhớ

Với Node.js, hãy thống nhất module system sớm. Nếu project mới, `NodeNext` hoặc ESM rõ ràng thường là lựa chọn tốt, nhưng cần đồng bộ với runtime và package.
