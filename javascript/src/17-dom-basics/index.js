// Node.js không có DOM thật, nên ví dụ này mô phỏng một element đơn giản.
const titleElement = {
  textContent: "Tiêu đề cũ",
  classList: new Set(["title"]),
};

function updateTitle(element, text) {
  element.textContent = text;
  element.classList.add("is-updated");
  return element;
}

const updatedTitle = updateTitle(titleElement, "Học DOM với JavaScript");

console.log({
  textContent: updatedTitle.textContent,
  classList: [...updatedTitle.classList],
});
