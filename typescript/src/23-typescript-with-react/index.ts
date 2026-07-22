export {};

// Props type là hợp đồng giữa component và nơi gọi component.
type ButtonProps = {
  label: string;
  disabled?: boolean;
  onClick: () => void;
};

type UserCardProps = {
  user: {
    id: number;
    name: string;
    role: "admin" | "user";
  };
};

// Vì project này chưa cài React, ví dụ render thành string để tập trung vào type.
function renderButton(props: ButtonProps): string {
  const state = props.disabled ? "disabled" : "enabled";
  return `<button data-state="${state}">${props.label}</button>`;
}

// Destructuring props vẫn giữ được type của user.
function renderUserCard({ user }: UserCardProps): string {
  return `<article>${user.name} - ${user.role}</article>`;
}

const button = renderButton({
  label: "Save",
  onClick: () => console.log("clicked"),
});
const card = renderUserCard({ user: { id: 1, name: "Nam", role: "admin" } });

console.log(button);
console.log(card);
