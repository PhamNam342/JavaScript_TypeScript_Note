// JavaScript gắn kiểu với giá trị, không gắn cố định với biến.
let value = "Nam";
console.log(typeof value);

value = 20;
console.log(typeof value);

const isActive = true;
const emptyValue = null;
const missingValue = undefined;
const skills = ["HTML", "CSS", "JavaScript"];

// `typeof null` là "object", đây là hành vi lịch sử cần ghi nhớ.
console.log({
  isActive: typeof isActive,
  emptyValue: typeof emptyValue,
  missingValue: typeof missingValue,
  skills: Array.isArray(skills) ? "array" : typeof skills,
});
