// Project này dùng CommonJS để chạy trực tiếp bằng Node không cần cấu hình thêm.
function sum(a, b) {
  return a + b;
}

function createLesson(id, title) {
  return { id, title };
}

// Trong file thật, bạn có thể export bằng module.exports hoặc dùng ES Modules.
const lesson = createLesson(20, "Modules");

console.log({
  lesson,
  exampleTotal: sum(10, 5),
});
