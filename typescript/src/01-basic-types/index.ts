export {};

// Các primitive type quen thuộc: string, number, boolean.
let username: string = "Nam";
let age: number = 20;
let isStudent: boolean = true;
let score: number = 9.5;

// bigint và symbol ít gặp hơn, nhưng vẫn là primitive type của JavaScript.
let largeId: bigint = 9007199254740993n;
let uniqueKey: symbol = Symbol("user-id");

console.log({ username, age, isStudent, score, largeId, uniqueKey });

username = "Quang Nam";
age = age + 1;
isStudent = !isStudent;

console.log({ username, age, isStudent });
