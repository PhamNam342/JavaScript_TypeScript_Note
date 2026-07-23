const now = new Date();
const newYear = new Date("2026-01-01T00:00:00.000Z");

// getMonth trả tháng từ 0 đến 11, nên thường cần cộng thêm 1 khi hiển thị.
const currentMonth = now.getMonth() + 1;
const daysSinceNewYear = Math.floor((now.getTime() - newYear.getTime()) / 86400000);

console.log({
  iso: now.toISOString(),
  year: now.getFullYear(),
  currentMonth,
  daysSinceNewYear,
});
