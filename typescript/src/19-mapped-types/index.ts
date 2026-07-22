export {};

type User = {
  id: number;
  name: string;
  active: boolean;
};

// Lặp qua mỗi key của T và biến property thành optional.
type MyPartial<T> = {
  [K in keyof T]?: T[K];
};

// Giữ key của T nhưng đổi tất cả value thành boolean.
type Flags<T> = {
  [K in keyof T]: boolean;
};

// Key remapping: đổi `id` thành `getId`, `name` thành `getName`.
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

const patch: MyPartial<User> = { active: true };
const validationFlags: Flags<User> = {
  id: true,
  name: true,
  active: false,
};

const userGetters: Getters<User> = {
  getId: () => 1,
  getName: () => "Nam",
  getActive: () => true,
};

console.log({ patch, validationFlags, name: userGetters.getName() });
