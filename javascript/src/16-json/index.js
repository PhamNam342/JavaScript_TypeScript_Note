const user = {
  id: 1,
  name: "Nam",
  skills: ["JavaScript", "TypeScript"],
};

// stringify biến object thành chuỗi để lưu trữ hoặc gửi qua network.
const jsonText = JSON.stringify(user);

try {
  // parse có thể lỗi nếu chuỗi không phải JSON hợp lệ.
  const parsedUser = JSON.parse(jsonText);
  console.log({ jsonText, parsedUser });
} catch (error) {
  console.error("JSON không hợp lệ:", error.message);
}
