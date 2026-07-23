const lessons = ["variables", "functions", "objects", "arrays"];

// for...of đọc tự nhiên khi chỉ cần lấy từng giá trị trong array.
for (const lesson of lessons) {
  console.log(`Đang học: ${lesson}`);
}

const progress = {
  variables: true,
  functions: true,
  objects: false,
};

// for...in phù hợp để duyệt key của object.
for (const key in progress) {
  console.log(`${key}: ${progress[key] ? "xong" : "chưa xong"}`);
}

let count = 0;
while (count < 3) {
  count += 1;
}

console.log({ count });
