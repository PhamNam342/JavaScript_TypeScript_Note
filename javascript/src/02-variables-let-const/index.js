// Ưu tiên const khi biến không cần gán lại.
const courseName = "JavaScript Mastery";
const maxLessons = 26;

// Dùng let khi giá trị thay đổi theo thời gian.
let completedLessons = 0;
completedLessons += 1;
completedLessons += 1;

const progress = `${completedLessons}/${maxLessons}`;

console.log({ courseName, progress });
