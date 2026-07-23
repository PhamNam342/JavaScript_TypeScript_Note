// Function declaration phù hợp cho logic có tên rõ ràng.
function calculateTotal(price, quantity, discount = 0) {
  return price * quantity - discount;
}

// Arrow function rất gọn cho callback hoặc phép biến đổi nhỏ.
const formatCurrency = (amount) => `${amount.toLocaleString("vi-VN")}đ`;

function printInvoice(itemName, total) {
  console.log(`${itemName}: ${formatCurrency(total)}`);
}

const total = calculateTotal(120000, 2, 20000);
printInvoice("Sách JavaScript", total);
