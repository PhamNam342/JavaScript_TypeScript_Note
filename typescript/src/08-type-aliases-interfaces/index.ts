export {};

// Type alias linh hoạt: đặt tên cho union, object, tuple, function...
type UserId = string | number;

// Interface rất hợp để mô tả shape của object hoặc model.
interface User {
  id: UserId;
  name: string;
  email?: string;
}

// Interface có thể mở rộng interface khác bằng extends.
interface Admin extends User {
  permissions: string[];
}

type Auditable = {
  createdAt: Date;
  updatedAt: Date;
};

type AuditedAdmin = Admin & Auditable;

const admin: AuditedAdmin = {
  id: "admin_1",
  name: "Nam",
  permissions: ["users:read", "users:write"],
  createdAt: new Date(),
  updatedAt: new Date(),
};

console.log(admin);
