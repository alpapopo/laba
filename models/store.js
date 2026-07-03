// Асинхронный модуль работы с данными пользователей (JSON-файл)
const fs = require("fs").promises;
const path = require("path");

const FILE = path.join(__dirname, "..", "data", "users.json");

// Прочитать всех пользователей
async function readUsers() {
    try {
        const data = await fs.readFile(FILE, "utf8");
        return JSON.parse(data || "[]");
    } catch (err) {
        return []; // файла ещё нет
    }
}

// Записать всех пользователей
async function writeUsers(users) {
    await fs.writeFile(FILE, JSON.stringify(users, null, 2));
}

// Найти пользователя по логину
async function findUser(login) {
    const users = await readUsers();
    return users.find(u => u.login === login);
}

// Добавить нового пользователя
async function addUser(user) {
    const users = await readUsers();
    users.push(user);
    await writeUsers(users);
}

module.exports = { readUsers, findUser, addUser };
