
const API_URL = "http://localhost:3000/api";
const CART_KEY = "westtoneCart";

const checkoutItems = document.getElementById("checkoutItems");
const checkoutTotal = document.getElementById("checkoutTotal");
const checkoutForm = document.getElementById("checkoutForm");
const placeOrderButton = document.getElementById("placeOrderButton");

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
} catch {
    cart = [];
}

function formatPrice(price) {
    return Number(price).toLocaleString("ru-RU") + " ₸";
}

function renderCheckout() {
    checkoutItems.innerHTML = "";

    if (cart.length === 0) {
        checkoutItems.textContent = "Корзина пуста";
        checkoutTotal.textContent = "0 ₸";
        placeOrderButton.disabled = true;
        return;
    }

    let total = 0;

    cart.forEach(item => {
        const price = Number(item.price);
        const quantity = Number(item.quantity);

        total += price * quantity;

        const product = document.createElement("div");
        product.className = "checkout-product";

        const name = document.createElement("p");
        name.textContent = item.name;

        const quantityText = document.createElement("span");
        quantityText.textContent = `Количество: ${quantity}`;

        const priceText = document.createElement("p");
        priceText.textContent = formatPrice(price * quantity);

        product.append(name, quantityText, priceText);
        checkoutItems.appendChild(product);
    });

    checkoutTotal.textContent = formatPrice(total);
}

checkoutForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const token = localStorage.getItem("westtoneToken");

    if (!token) {
        alert("Для оформления заказа необходимо войти в аккаунт.");
        window.location.href = "login.html";
        return;
    }

    if (cart.length === 0) {
        alert("Корзина пуста.");
        window.location.href = "cart.html";
        return;
    }

    const items = cart.map(item => ({
        productId: Number(item.id),
        quantity: Number(item.quantity)
    }));

    try {
        placeOrderButton.disabled = true;
        placeOrderButton.textContent = "ОФОРМЛЯЕМ ЗАКАЗ...";

        const response = await fetch(`${API_URL}/orders`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ items })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Ошибка оформления заказа");
        }

        localStorage.removeItem(CART_KEY);

        alert("ЗАКАЗ УСПЕШНО ОФОРМЛЕН!");

        window.location.href = "account.html";

    } catch (error) {
        console.error(error);
        alert(error.message);

        placeOrderButton.disabled = false;
        placeOrderButton.textContent = "ПОДТВЕРДИТЬ ЗАКАЗ";
    }
});

renderCheckout();
