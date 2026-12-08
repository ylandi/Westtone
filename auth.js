const API_URL = "http://localhost:3000/api";

// Регистрация
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const message = document.getElementById("authMessage");

        try {
            const response = await fetch(`${API_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                message.textContent = data.message || "Ошибка регистрации";
                return;
            }

            message.style.color = "#8fbd86";
            message.textContent = "Регистрация успешна! Теперь войди в аккаунт.";

            registerForm.reset();

        } catch (error) {
            console.error(error);
            message.textContent = "Не удалось подключиться к серверу";
        }
    });
}


// Вход
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const message = document.getElementById("authMessage");

        try {
            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                message.textContent = data.message || "Ошибка входа";
                return;
            }

            localStorage.setItem("westtoneToken", data.token);
            localStorage.setItem("westtoneUser", JSON.stringify(data.user));

            message.style.color = "#8fbd86";
            message.textContent = "Вход выполнен успешно!";

            window.location.href = "index.html";

        } catch (error) {
            console.error(error);
            message.textContent = "Не удалось подключиться к серверу";
        }
    });
}
