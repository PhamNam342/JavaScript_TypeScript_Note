const total = 320;
const memberLevel = "gold";

// Đặt tên cho điều kiện giúp code đọc giống câu tự nhiên hơn.
const canUseFreeShipping = total >= 250;
const discountRate = memberLevel === "gold" ? 0.15 : 0.05;

if (canUseFreeShipping) {
  console.log("Đơn hàng được miễn phí vận chuyển.");
} else {
  console.log("Đơn hàng chưa đủ điều kiện miễn phí vận chuyển.");
}

switch (memberLevel) {
  case "gold":
    console.log(`Giảm giá ${discountRate * 100}% cho thành viên gold.`);
    break;
  case "silver":
    console.log("Giảm giá nhẹ cho thành viên silver.");
    break;
  default:
    console.log("Không có ưu đãi thành viên.");
}
