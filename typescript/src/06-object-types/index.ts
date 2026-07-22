export {};

// Object type mô tả field nào bắt buộc, optional hoặc readonly.
type UserProfile = {
  readonly id: number;
  name: string;
  email?: string;
  skills: string[];
};

// Index signature dùng cho object có key động nhưng value cùng một kiểu.
type ScoreBoard = {
  [studentName: string]: number;
};

const user: UserProfile = {
  id: 1,
  name: "Nam",
  email: "nam@example.com",
  skills: ["JavaScript", "TypeScript"],
};

const scores: ScoreBoard = {
  Nam: 9,
  Linh: 8.5,
};

console.log({ user, scores });
