export {};

// File này là module vì có `export {}` ở trên, tránh trùng tên biến toàn cục.
type Lesson = {
  id: number;
  title: string;
};

// Trong module thật, function này có thể export sang file khác.
function createLesson(id: number, title: string): Lesson {
  return { id, title };
}

function printLesson(lesson: Lesson): string {
  return `${lesson.id}. ${lesson.title}`;
}

const lesson = createLesson(20, "Modules");
console.log(printLesson(lesson));

// Trong project thật, hãy tách type/function ra file riêng rồi import/export.
