class Course {
  #price;

  constructor(title, price) {
    this.title = title;
    this.#price = price;
  }

  applyDiscount(percent) {
    this.#price = this.#price * (1 - percent / 100);
  }

  describe() {
    return `${this.title}: ${this.#price.toLocaleString("vi-VN")}đ`;
  }
}

class PremiumCourse extends Course {
  constructor(title, price, mentor) {
    super(title, price);
    this.mentor = mentor;
  }
}

const course = new PremiumCourse("JavaScript Mastery", 500000, "Nam");
course.applyDiscount(20);

console.log(course.describe());
console.log(`Mentor: ${course.mentor}`);
