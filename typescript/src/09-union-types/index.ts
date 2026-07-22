export {};

// Id có thể đến từ database dạng number hoặc từ API dạng string.
type Id = string | number;

// Discriminated union: mỗi biến thể có field `status` để TypeScript phân biệt.
type LoadState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };

function formatId(id: Id): string {
  // `typeof` giúp TypeScript biết nhánh nào là string, nhánh nào là number.
  return typeof id === "string" ? id.toUpperCase() : id.toString();
}

function renderState(state: LoadState): string {
  switch (state.status) {
    case "idle":
      return "Chua tai du lieu";
    case "loading":
      return "Dang tai...";
    case "success":
      return `Co ${state.data.length} item`;
    case "error":
      return `Loi: ${state.message}`;
  }
}

console.log(formatId("user_1"));
console.log(formatId(100));
console.log(renderState({ status: "success", data: ["TS", "JS"] }));
