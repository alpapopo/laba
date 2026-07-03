// Асинхронный модуль получения данных о товарах из JSON-файла
const fs = require("fs").promises;
const path = require("path");

const FILE = path.join(__dirname, "..", "data", "products.json");

// Прочитать список товаров
async function getProducts() {
    const data = await fs.readFile(FILE, "utf8");
    return JSON.parse(data);
}

module.exports = { getProducts };
