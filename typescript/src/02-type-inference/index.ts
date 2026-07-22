export {};

// TypeScript tự suy luận: course là string, lessons là number.
let course = "TypeScript Mastery";
let lessons = 24;
let completed = false;

// Với const, kiểu có thể hẹp thành literal "beginner".
const level = "beginner";

function calculateProgress(done: number, total: number) {
  // Return type được suy luận là number từ biểu thức bên dưới.
  return Math.round((done / total) * 100);
}

const progress = calculateProgress(6, lessons);

const tags = ["typescript", "javascript", "static typing"];
const profile = {
  name: "Nam",
  currentLesson: 2,
  level,
};

console.log({ course, lessons, completed, progress, tags, profile });
