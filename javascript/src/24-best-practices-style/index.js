const FREE_SHIPPING_MINIMUM = 250000;

function canUseFreeShipping(orderTotal) {
  return orderTotal >= FREE_SHIPPING_MINIMUM;
}

function createOrderSummary(items) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return {
    total,
    freeShipping: canUseFreeShipping(total),
  };
}

// Tách hằng số và function nhỏ giúp logic dễ đọc, dễ sửa.
const summary = createOrderSummary([
  { name: "Book", price: 120000, quantity: 2 },
  { name: "Pen", price: 15000, quantity: 1 },
]);

console.log(summary);
