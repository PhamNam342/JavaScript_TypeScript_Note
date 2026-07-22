export {};

// Object có thật khi chạy này sẽ được dùng để suy ra type bằng typeof.
const appConfig = {
  appName: "TypeScript Mastery",
  version: 1,
  debug: true,
};

type AppConfig = typeof appConfig;
type AppConfigKey = keyof AppConfig;

// K bị ràng buộc phải là key của T, nên không thể truyền key sai.
function getProperty<T, K extends keyof T>(object: T, key: K): T[K] {
  return object[key];
}

// as const giữ lại literal type của từng phần tử.
const routes = ["home", "lessons", "settings"] as const;
type Route = (typeof routes)[number];

const currentRoute: Route = "lessons";
const selectedKey: AppConfigKey = "appName";

console.log(getProperty(appConfig, selectedKey));
console.log(currentRoute);
