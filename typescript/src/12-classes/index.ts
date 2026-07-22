export {};

// Interface đóng vai trò như hợp đồng mà class phải thực hiện.
interface Printable {
  print(): string;
}

class Course implements Printable {
  // Parameter properties giúp khai báo field ngay trong constructor.
  constructor(
    public readonly id: string,
    public title: string,
    private price: number,
  ) {}

  // Method có thể thay đổi trạng thái bên trong của instance.
  applyDiscount(percent: number): void {
    this.price = this.price * (1 - percent / 100);
  }

  print(): string {
    return `${this.title} costs ${this.price}`;
  }
}

class PremiumCourse extends Course {
  constructor(id: string, title: string, price: number, public mentor: string) {
    super(id, title, price);
  }
}

const course = new PremiumCourse("ts-101", "TypeScript Mastery", 199, "Nam");
course.applyDiscount(20);

console.log(course.print());
console.log(course.mentor);
