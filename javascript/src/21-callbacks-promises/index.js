function wait(ms, callback) {
  setTimeout(callback, ms);
}

function fetchLessonTitle() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Callbacks & Promises");
    }, 10);
  });
}

// Callback được gọi sau khi timer hoàn tất.
wait(10, () => {
  console.log("Callback đã chạy sau khi chờ.");
});

// Promise giúp mô tả tác vụ bất đồng bộ có kết quả trong tương lai.
fetchLessonTitle()
  .then((title) => {
    console.log(`Bài học: ${title}`);
  })
  .catch((error) => {
    console.error(error.message);
  });
