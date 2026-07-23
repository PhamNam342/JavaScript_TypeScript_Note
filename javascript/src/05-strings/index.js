const rawName = "  pham quang nam  ";

// String method thường trả về chuỗi mới, không sửa chuỗi ban đầu.
const normalizedName = rawName.trim();
const displayName = normalizedName
  .split(" ")
  .map((word) => word[0].toUpperCase() + word.slice(1))
  .join(" ");

const message = `Xin chào ${displayName}!`;

console.log({
  rawName,
  normalizedName,
  displayName,
  hasNam: displayName.includes("Nam"),
  message,
});
