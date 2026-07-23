// Mô phỏng rất nhỏ cơ chế addEventListener để ví dụ chạy được trong Node.
function createButton(label) {
  const listeners = {};
  return {
    label,
    addEventListener(eventName, handler) {
      listeners[eventName] = handler;
    },
    click() {
      listeners.click?.({ type: "click", target: this });
    },
  };
}

const button = createButton("Lưu");

// Handler có tên rõ giúp event code dễ đọc hơn.
button.addEventListener("click", (event) => {
  console.log(`Đã click nút: ${event.target.label}`);
});

button.click();
