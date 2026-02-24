class User {
    constructor(login, password, username) {
        this.login = login;
        this.password = password;
        this.username = username;
    }
}

// Массив пользователей (создан через класс User)
const users = [
    new User("admin", "1234", "Администратор"),
    new User("user", "qwerty", "Обычный пользователь"),
    new User("rustam", "pass", "Rustam"),
];

const form = document.getElementById("loginForm");
const loginInput = document.getElementById("login");
const passwordInput = document.getElementById("password");

form.addEventListener("submit", (event) => {
    event.preventDefault(); // чтобы форма не перезагружала страницу

    const login = loginInput.value.trim();
    const password = passwordInput.value;

    // find ищет первого подходящего пользователя
    const foundUser = users.find(u => u.login === login && u.password === password);

    if (foundUser) {
        Swal.fire({
            icon: "success",
            title: "Успешно!",
            text: `Добро пожаловать, ${foundUser.username}!`,
            confirmButtonText: "Ок"
        });

        form.reset();
    } else {
        Swal.fire({
            icon: "error",
            title: "Ошибка входа",
            text: "Неверный логин или пароль",
            confirmButtonText: "Понятно"
        });
    }
});