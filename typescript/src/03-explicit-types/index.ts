export {};

// Biến chưa gán giá trị ngay từ đầu nên cần khai báo kiểu rõ.
let accessToken: string;
accessToken = "token_123";

// Hàm nên nói rõ kiểu dữ liệu đầu vào và kết quả trả về.
function add(a: number, b: number): number {
  return a + b;
}

function formatUser(name: string, age: number, active: boolean): string {
  const state = active ? "active" : "inactive";
  return `${name} (${age}) is ${state}`;
}

const total: number = add(10, 15);
const description: string = formatUser("Nam", 20, true);

console.log({ accessToken, total, description });
