const email = "nam@example.com";
const messyText = "JavaScript     is   flexible";

// Regex đơn giản để kiểm tra email ở mức cơ bản.
const basicEmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// \s+ khớp một hoặc nhiều ký tự khoảng trắng.
const normalizedText = messyText.replace(/\s+/g, " ");

console.log({
  isValidEmail: basicEmailPattern.test(email),
  normalizedText,
});
