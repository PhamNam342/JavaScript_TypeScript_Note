const price = 100;
const quantity = 3;
const discount = 20;

// Arithmetic operator dùng để tính toán số học.
const subtotal = price * quantity;
const total = subtotal - discount;

// Comparison và logical operator thường dùng trong điều kiện.
const isFreeShipping = total >= 250 && quantity >= 2;

const userInput = "";
const fallbackWithOr = userInput || "Giá trị mặc định";
const fallbackWithNullish = userInput ?? "Giá trị mặc định";

console.log({ subtotal, total, isFreeShipping, fallbackWithOr, fallbackWithNullish });
