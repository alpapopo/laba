// Основной файл приложения
const express = require("express");
const path = require("path");
const store = require("./models/store");       // асинхронный модуль пользователей
const products = require("./models/products");  // асинхронный модуль товаров

const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: false }));

// Главная -> регистрация
app.get("/", (req, res) => {
    res.redirect("/register.html");
});

// ---------- Регистрация (асинхронно) ----------
app.post("/register", async (req, res) => {
    const { login, password, name } = req.body;

    if (!login || !password || !name) {
        return res.status(400).send("Все поля обязательны для заполнения.");
    }
    if (login.length < 3) {
        return res.status(400).send("Логин должен содержать не менее 3 символов.");
    }
    if (password.length < 6) {
        return res.status(400).send("Пароль должен содержать не менее 6 символов.");
    }
    if (await store.findUser(login)) {
        return res.status(409).send("Пользователь с таким логином уже существует.");
    }

    await store.addUser({ login, password, name });
    res.redirect("/login.html");
});

// ---------- Вход (асинхронно) ----------
app.post("/login", async (req, res) => {
    const { login, password } = req.body;

    if (!login || !password) {
        return res.status(400).send("Введите логин и пароль.");
    }

    const user = await store.findUser(login);
    if (!user || user.password !== password) {
        return res.status(401).send("Неверный логин или пароль.");
    }

    res.redirect("/profile/" + user.login);
});

// ---------- Профиль ----------
app.get("/profile/:login", async (req, res) => {
    const user = await store.findUser(req.params.login);
    if (!user) {
        return res.status(404).send("Пользователь не найден.");
    }
    res.send(`
        <!DOCTYPE html>
        <html lang="ru">
        <head><meta charset="UTF-8"><title>Профиль</title><link rel="stylesheet" href="/css/styles.css"></head>
        <body>
            <div class="box">
                <h1>Профиль пользователя</h1>
                <p><strong>Имя:</strong> ${user.name}</p>
                <p><strong>Логин:</strong> ${user.login}</p>
                <p><a href="/catalog.html">Перейти в каталог</a></p>
                <p><a href="/settings.html">Настройки</a></p>
                <p><a href="/login.html">Выйти</a></p>
            </div>
        </body>
        </html>
    `);
});

// ---------- API: отдать данные о товарах в формате JSON ----------
app.get("/api/products", async (req, res) => {
    try {
        const list = await products.getProducts();
        res.json(list);
    } catch (err) {
        res.status(500).json({ error: "Не удалось загрузить товары." });
    }
});

// Запуск сервера
app.listen(3000, () => {
    console.log("Сервер запущен на http://localhost:3000");
});
