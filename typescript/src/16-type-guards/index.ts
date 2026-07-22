export {};

type User = {
  id: number;
  name: string;
};

type Admin = User & {
  permissions: string[];
};

// Predicate `user is Admin` giúp compiler thu hẹp kiểu nếu hàm trả về true.
function isAdmin(user: User | Admin): user is Admin {
  return "permissions" in user;
}

// Dữ liệu unknown cần được kiểm tra từng bước trước khi dùng như User.
function parseUser(value: unknown): User | null {
  if (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    "name" in value
  ) {
    const candidate = value as { id: unknown; name: unknown };
    if (typeof candidate.id === "number" && typeof candidate.name === "string") {
      return { id: candidate.id, name: candidate.name };
    }
  }
  return null;
}

function describePerson(person: User | Admin): string {
  // Sau isAdmin(person), TypeScript biết person là Admin ở nhánh true.
  return isAdmin(person) ? person.permissions.join(", ") : person.name;
}

const person: User | Admin =
  Math.random() > 0.5
    ? { id: 1, name: "Nam", permissions: ["read"] }
    : { id: 1, name: "Nam" };
const parsed = parseUser({ id: 2, name: "Linh" });

console.log(describePerson(person));
console.log(parsed);
