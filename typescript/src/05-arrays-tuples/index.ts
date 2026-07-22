export {};

// Array nên đồng nhất kiểu để việc xử lý đơn giản và an toàn.
const scores: number[] = [8, 9, 10];
const names: Array<string> = ["Nam", "Linh", "Mai"];
const identifiers: Array<string | number> = ["u_1", 1002, "u_3"];

// Tuple có số lượng phần tử và kiểu tại từng vị trí được cố định.
const userEntry: [number, string, boolean] = [1, "Nam", true];
const readonlyRoles: readonly string[] = ["admin", "editor", "viewer"];

function average(values: number[]): number {
  const total = values.reduce((sum, value) => sum + value, 0);
  return total / values.length;
}

console.log({
  averageScore: average(scores),
  firstName: names[0],
  identifiers,
  userEntry,
  readonlyRoles,
});
