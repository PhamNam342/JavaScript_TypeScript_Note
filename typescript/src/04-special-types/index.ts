export {};

// `any` cho phép gán và dùng gần như mọi thứ, nên chỉ dùng khi thật cần.
let flexibleValue: any = "co the la bat cu thu gi";
flexibleValue = 42;

// `unknown` an toàn hơn: phải kiểm tra kiểu trước khi sử dụng.
let safeValue: unknown = "TypeScript";

if (typeof safeValue === "string") {
  console.log(safeValue.toUpperCase());
}

function logInfo(message: string): void {
  console.log(`[info] ${message}`);
}

// `never` dành cho hàm không bao giờ trả về bình thường.
function fail(message: string): never {
  throw new Error(message);
}

logInfo(`any value hien tai: ${flexibleValue}`);

const shouldFail = false;
if (shouldFail) {
  fail("Vi du never");
}
