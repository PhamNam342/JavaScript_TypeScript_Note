export {};

type Auditable = {
  createdAt: Date;
};

type SoftDeletable = {
  deletedAt: Date | null;
};

type Entity = {
  id: string;
};

type DatabaseRecord = Entity & Auditable & SoftDeletable;
type Size = "sm" | "md" | "lg";
type UserEvent = `user:${"created" | "updated" | "deleted"}`;

// Dùng never để bảo đảm switch đã xử lý hết mọi trường hợp literal.
function assertNever(value: never): never {
  throw new Error(`Unhandled value: ${String(value)}`);
}

function sizeToPixels(size: Size): number {
  // Nếu thêm Size mới mà quên case, default sẽ báo lỗi compile-time.
  switch (size) {
    case "sm":
      return 12;
    case "md":
      return 16;
    case "lg":
      return 20;
    default:
      return assertNever(size);
  }
}

const record: DatabaseRecord = {
  id: "rec_1",
  createdAt: new Date(),
  deletedAt: null,
};
const eventName: UserEvent = "user:created";

console.log({ record, eventName, pixels: sizeToPixels("md") });
