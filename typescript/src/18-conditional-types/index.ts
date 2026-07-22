export {};

// Conditional type có dạng T extends X ? A : B.
type IsString<T> = T extends string ? true : false;

// infer dùng để rút một kiểu con ra khỏi kiểu lớn.
type ArrayItem<T> = T extends Array<infer Item> ? Item : never;
type FunctionReturn<T> = T extends (...args: never[]) => infer Return
  ? Return
  : never;

type A = IsString<"hello">;
type B = IsString<123>;
type UserNames = ArrayItem<string[]>;

function createUser() {
  return { id: 1, name: "Nam" };
}

type CreatedUser = FunctionReturn<typeof createUser>;

const isStringExample: A = true;
const isNumberString: B = false;
const nameExample: UserNames = "Linh";
const user: CreatedUser = createUser();

console.log({ isStringExample, isNumberString, nameExample, user });
