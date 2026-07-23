function mockFetchUser() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: 1, name: "Nam" });
    }, 10);
  });
}

async function loadUser() {
  try {
    // await giúp đọc Promise giống như đang lấy giá trị tuần tự.
    const user = await mockFetchUser();
    return `Xin chào ${user.name}`;
  } catch (error) {
    return `Không tải được user: ${error.message}`;
  }
}

loadUser().then((message) => {
  console.log(message);
});
