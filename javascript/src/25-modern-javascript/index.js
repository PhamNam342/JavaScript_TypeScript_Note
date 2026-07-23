const user = {
  id: 1,
  name: "Nam",
  profile: {
    city: "Ho Chi Minh City",
  },
};

// Destructuring lấy dữ liệu cần dùng ra khỏi object.
const { name, profile } = user;

// Spread tạo object mới thay vì sửa trực tiếp object cũ.
const activeUser = {
  ...user,
  active: true,
};

// Optional chaining và nullish coalescing giúp xử lý dữ liệu có thể thiếu.
const avatar = user.profile?.avatar ?? "default-avatar.png";

const numbers = [1, 2, 3];
const doubled = numbers.map((number) => number * 2);

console.log({ name, city: profile.city, activeUser, avatar, doubled });
