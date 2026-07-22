export {};

// Function type đặt tên cho kiểu tham số và kiểu trả về của một hàm.
type Calculator = (a: number, b: number) => number;

const multiply: Calculator = (a, b) => a * b;

// Default parameter giúp TypeScript suy luận name là string.
function greet(name = "Guest"): string {
  return `Hello ${name}`;
}

// Optional parameter nên đặt sau required parameter.
function createLabel(name: string, prefix?: string): string {
  return prefix ? `${prefix}: ${name}` : name;
}

// Rest parameter gom nhiều tham số thành một array.
function total(...numbers: number[]): number {
  return numbers.reduce((sum, number) => sum + number, 0);
}

console.log(greet("Nam"));
console.log(createLabel("TypeScript", "Course"));
console.log(multiply(4, 5));
console.log(total(1, 2, 3, 4));
