export {};

// String enum dễ đọc hơn khi log, debug hoặc gửi qua API.
enum OrderStatus {
  Pending = "PENDING",
  Paid = "PAID",
  Shipped = "SHIPPED",
  Cancelled = "CANCELLED",
}

// Union literal là cách gọn nhẹ cho các lựa chọn cố định.
type PaymentMethod = "cash" | "banking" | "card";

function describeOrder(status: OrderStatus, method: PaymentMethod): string {
  return `Order status: ${status}, payment: ${method}`;
}

console.log(describeOrder(OrderStatus.Paid, "card"));
