export {};

// T là type parameter: truyền vào kiểu nào thì hàm trả về đúng kiểu đó.
function identity<T>(value: T): T {
  return value;
}

// Generic giữ được kiểu của từng phần tử trong array.
function first<T>(items: T[]): T | undefined {
  return items[0];
}

// Constraint yêu cầu T phải có property length.
function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}

// Generic interface cho phép data thay đổi theo từng response.
interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
}

type User = {
  id: number;
  name: string;
};

const userResponse: ApiResponse<User> = {
  success: true,
  data: { id: 1, name: "Nam" },
};

console.log(identity("TypeScript"));
console.log(first([10, 20, 30]));
console.log(getLength(["a", "b"]));
console.log(userResponse.data.name);
