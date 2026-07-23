function parsePositiveNumber(value) {
  const number = Number(value);

  if (!Number.isFinite(number) || number <= 0) {
    throw new Error("Giá trị phải là số dương.");
  }

  return number;
}

try {
  // try dùng cho đoạn code có khả năng phát sinh lỗi.
  const quantity = parsePositiveNumber("3");
  console.log(`Số lượng hợp lệ: ${quantity}`);
} catch (error) {
  console.error(error.message);
} finally {
  console.log("Hoàn tất bước kiểm tra dữ liệu.");
}
