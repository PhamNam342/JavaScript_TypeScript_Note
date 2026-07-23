const lessons = ["HTML", "CSS"];

// push thêm phần tử vào cuối array.
lessons.push("JavaScript");
lessons.push("DOM");

const firstLesson = lessons[0];
const lastLesson = lessons[lessons.length - 1];

console.log({
  lessons,
  firstLesson,
  lastLesson,
  isArray: Array.isArray(lessons),
});
