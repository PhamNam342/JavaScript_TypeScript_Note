export {};

// Model gốc dùng làm nguồn cho các utility type bên dưới.
type User = {
  id: number;
  name: string;
  email?: string;
  password: string;
  role: "admin" | "user";
};

// Tạo các biến thể của User mà không cần lặp lại từng field.
type UserPatch = Partial<User>;
type PublicUser = Omit<User, "password">;
type UserPreview = Pick<User, "id" | "name">;
type RoleLabels = Record<User["role"], string>;

const patch: UserPatch = { email: "new@example.com" };
const publicUser: PublicUser = {
  id: 1,
  name: "Nam",
  email: "nam@example.com",
  role: "admin",
};
const preview: UserPreview = { id: 1, name: "Nam" };
const roleLabels: RoleLabels = {
  admin: "Quan tri vien",
  user: "Nguoi dung",
};

console.log({ patch, publicUser, preview, roleLabels });
