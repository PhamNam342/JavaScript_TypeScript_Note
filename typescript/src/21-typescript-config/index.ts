export {};

// Mô phỏng một vài compilerOptions quan trọng trong tsconfig.json.
const compilerOptions = {
  strict: true,
  target: "ESNext",
  module: "NodeNext",
  noUncheckedIndexedAccess: true,
  exactOptionalPropertyTypes: true,
};

function explainOption(option: keyof typeof compilerOptions): string {
  // keyof typeof đảm bảo option phải là một key có thật của compilerOptions.
  const value = compilerOptions[option];
  return `${option}: ${String(value)}`;
}

console.log(explainOption("strict"));
console.log(explainOption("target"));
