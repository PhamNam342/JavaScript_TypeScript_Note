export {};

// Type annotation `: string` nói rõ biến này chỉ nên chứa chuỗi.
const message: string = "Hello TypeScript";
const year: number = 2026;

// Tham số và giá trị trả về được gắn kiểu để compiler bắt lỗi sớm.
function greet(name: string): string {
  return `Xin chao, ${name}!`;
}

console.log(message);
console.log(greet("Nam"));
console.log(`Nam hoc TypeScript nam ${year}.`);
