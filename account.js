const API_URL = "http://localhost:3000/api";

const token = localStorage.getItem("westtoneToken");

const accountGreeting = document.getElementById("accountGreeting");
const accountName = document.getElementById("accountName");
const accountEmail = document.getElementById("accountEmail");
const ordersList = document.getElementById("ordersList");
const logoutButton = document.getElementById("logoutButton");

// Проверка авторизации
if (!token) {
    window.location.href = "login.html";
}

// Выход из аккаунта
logoutButton.addEventListener("click", () => {
    localStorage.removeItem("westtoneToken");
    localStorage.removeItem("westtoneUser");

    window.location.href = "index.html";
});

// Получение профиля
async function loadProfile() {
    try {
        const response = await fetch(`${API_URL}/me`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Не удалось загрузить профиль");
        }

        const user = data.user;

        accountGreeting.textContent = `Рады видеть тебя, ${user.name}!`;
        accountName.textContent = user.name;
        accountEmail.textContent = user.email;

    } catch (error) {
        console.error(error);

        accountGreeting.textContent = "Не удалось загрузить профиль";
        
        if (error.message.includes("token") || error.message.includes("авториза")) {
            localStorage.removeItem("westtoneToken");
            localStorage.removeItem("westtoneUser");
            window.location.href = "login.html";
        }
    }
}

// Получение истории заказов
async function loadOrders() {
    try {
        const response = await fetch(`${API_URL}/orders`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Не удалось загрузить заказы");
        }

        const orders = data.orders;

        ordersList.innerHTML = "";

        if (!orders || orders.length === 0) {
            ordersList.textContent = "У тебя пока нет заказов.";
            return;
        }

        orders.forEach(order => {
            const orderCard = document.createElement("div");
            orderCard.className = "account-order";

            const title = document.createElement("h3");
            title.textContent = `ЗАКАЗ №${order.id}`;

            const date = document.createElement("p");
            date.textContent = `Дата: ${new Date(order.created_at).toLocaleDateString("ru-RU")}`;

            const status = document.createElement("p");
            status.textContent = `Статус: ${order.status}`;

            orderCard.append(title, date, status);

            if (order.order_items) {
                order.order_items.forEach(item => {
                    const product = document.createElement("p");
                    product.textContent =
                        `${item.products?.name || "Товар"} × ${item.quantity}`;
                    orderCard.appendChild(product);
                });
            }

            ordersList.appendChild(orderCard);
        });

    } catch (error) {
        console.error(error);
        ordersList.textContent = "Не удалось загрузить историю заказов.";
    }
}

// Запуск
if (token) {
    loadProfile();
    loadOrders();
}
