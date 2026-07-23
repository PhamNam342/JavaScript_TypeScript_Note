const user = {
  id: 1,
  name: "Nam",
  role: "admin",
  skills: ["JavaScript", "TypeScript"],
  introduce() {
    return `${this.name} đang học ${this.skills.join(", ")}.`;
  },
};

// Destructuring giúp lấy property ra biến một cách gọn gàng.
const { name, role } = user;
const dynamicKey = "skills";

console.log({ name, role });
console.log(user[dynamicKey]);
console.log(user.introduce());
