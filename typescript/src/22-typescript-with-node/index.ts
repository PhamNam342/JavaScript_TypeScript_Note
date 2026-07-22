export {};

// Union literal rất hợp cho biến môi trường Node.
type Env = "development" | "test" | "production";

type AppSettings = {
  env: Env;
  port: number;
  logLevel: "debug" | "info" | "warn" | "error";
};

// Function tạo config theo env, giống cách project Node thực tế thường làm.
function createSettings(env: Env): AppSettings {
  return {
    env,
    port: env === "production" ? 8080 : 3000,
    logLevel: env === "development" ? "debug" : "info",
  };
}

const settings = createSettings("development");
console.log(settings);

// Khi dùng Node API thật, cài @types/node để TypeScript hiểu fs/path/process.
