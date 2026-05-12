const nameInput = document.getElementById("nameInput");
const saveBtn = document.getElementById("saveBtn");
const result = document.getElementById("result");

// Проверка сохранённого имени при загрузке страницы
const savedName = localStorage.getItem("userName");

if (savedName) {
  result.textContent = `Сохранённое имя: ${savedName}`;
}

// Сохранение имени
saveBtn.addEventListener("click", () => {
  const name = nameInput.value;

  localStorage.setItem("userName", name);

  result.textContent = `Сохранённое имя: ${name}`;
});