const tags = ["js", "web", "js", "frontend", "web"];

// Set tự loại bỏ giá trị trùng lặp.
const uniqueTags = new Set(tags);
uniqueTags.add("dom");

const lessonViews = new Map();
lessonViews.set("functions", 120);
lessonViews.set("objects", 95);
lessonViews.set("arrays", 140);

console.log({
  uniqueTags: [...uniqueTags],
  hasWeb: uniqueTags.has("web"),
  arrayViews: lessonViews.get("arrays"),
});
