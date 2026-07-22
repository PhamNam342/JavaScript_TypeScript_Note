export {};

const rawValue: unknown = "typescript";

// Assertion chỉ đổi cách compiler hiểu giá trị, không biến đổi dữ liệu khi chạy.
const text = rawValue as string;
console.log(text.toUpperCase());

type ApiUser = {
  id: number;
  name: string;
};

const parsedJson: unknown = { id: 1, name: "Nam" };

// Type guard thật sự kiểm tra dữ liệu trước khi coi nó là ApiUser.
function isApiUser(value: unknown): value is ApiUser {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value
  );
}

if (isApiUser(parsedJson)) {
  console.log(parsedJson.name);
}
