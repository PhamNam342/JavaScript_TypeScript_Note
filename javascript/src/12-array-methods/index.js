const products = [
  { name: "Book", price: 120000, inStock: true },
  { name: "Pen", price: 10000, inStock: true },
  { name: "Bag", price: 250000, inStock: false },
];

// filter giữ lại sản phẩm còn hàng.
const availableProducts = products.filter((product) => product.inStock);

// map biến object thành chuỗi hiển thị.
const labels = availableProducts.map((product) => `${product.name}: ${product.price}đ`);

// reduce gom nhiều giá trị thành một tổng.
const totalAvailablePrice = availableProducts.reduce(
  (sum, product) => sum + product.price,
  0,
);

console.log({ labels, totalAvailablePrice });
