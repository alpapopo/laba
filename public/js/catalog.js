const gallery = document.getElementById("gallery");

// Предпочитаемое представление каталога берём из локального хранилища
const view = localStorage.getItem("view") || "grid";
gallery.setAttribute("view", view);

const formatPrice = (n) => n.toLocaleString("ru-RU");

// Асинхронный запрос данных о товарах с сервера (в формате JSON)
async function loadProducts() {
    try {
        const response = await fetch("/api/products");
        if (!response.ok) throw new Error("Ошибка ответа сервера");
        const products = await response.json();
        render(products);
    } catch (err) {
        gallery.textContent = "Не удалось загрузить товары.";
    }
}

// Построение динамического списка товаров
function render(products) {
    gallery.innerHTML = "";
    products.forEach((item) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <div class="title">${item.title}</div>
            <div class="specs">${item.specs}</div>
            <div class="price">${formatPrice(item.price)} ₽</div>
            <div class="quantity">В наличии: ${item.quantity} шт.</div>
        `;
        gallery.append(card);
    });
}

loadProducts();
