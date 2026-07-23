const priceText = "199.90";
const quantityText = "3";

// Chuyển dữ liệu chuỗi thành số trước khi tính toán.
const price = Number(priceText);
const quantity = parseInt(quantityText, 10);
const total = price * quantity;

const roundedTotal = Math.round(total);
const randomPercent = Math.floor(Math.random() * 100) + 1;

console.log({
  price,
  quantity,
  total,
  roundedTotal,
  randomPercent,
  decimalIssue: 0.1 + 0.2,
});
