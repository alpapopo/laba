const form = document.getElementById("settingsForm");
const status = document.getElementById("status");

// При открытии подставляем сохранённое значение из локального хранилища
const saved = localStorage.getItem("view") || "grid";
form.view.value = saved;

// Сохранение выбранного представления в localStorage
form.addEventListener("submit", (event) => {
    event.preventDefault();
    const choice = form.view.value;
    localStorage.setItem("view", choice);
    status.textContent = "Сохранено: " + (choice === "grid" ? "Сетка" : "Список");
});
