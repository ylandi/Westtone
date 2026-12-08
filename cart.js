
const CART_KEY = "westtoneCart";

const cartItemsContainer = document.getElementById("cartItems");
const cartCountElement = document.getElementById("cartCount");
const cartTotalElement = document.getElementById("cartTotal");
const checkoutButton = document.getElementById("checkoutButton");

// Получение корзины
function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

// Сохранение корзины
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Форматирование цены
function formatPrice(price) {
    return Number(price).toLocaleString("ru-RU") + " ₸";
}

// Отображение корзины
function renderCart() {
    const cart = getCart();

    cartItemsContainer.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML =
            '<p class="cart-empty">Твоя корзина пока пуста.</p>';
    }

    cart.forEach((item, index) => {
        const price = Number(item.price);
        const quantity = Number(item.quantity);

        total += price * quantity;
        count += quantity;

        const card = document.createElement("div");
        card.className = "cart-item";

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const priceElement = document.createElement("p");
        priceElement.textContent = formatPrice(price);

        const controls = document.createElement("div");
        controls.className = "cart-item-controls";

        const minusButton = document.createElement("button");
        minusButton.textContent = "−";
        minusButton.className = "qty-btn";
        minusButton.setAttribute("aria-label", "Уменьшить количество");
        minusButton.addEventListener("click", () => {
            changeQuantity(index, -1);
        });

        const quantityElement = document.createElement("span");
        quantityElement.className = "qty-value";
        quantityElement.textContent = quantity;

        const plusButton = document.createElement("button");
        plusButton.textContent = "+";
        plusButton.className = "qty-btn";
        plusButton.setAttribute("aria-label", "Увеличить количество");
        plusButton.addEventListener("click", () => {
            changeQuantity(index, 1);
        });

        const removeButton = document.createElement("button");
        removeButton.textContent = "УДАЛИТЬ";
        removeButton.className = "remove-cart-item";
        removeButton.addEventListener("click", () => {
            removeItem(index);
        });

        controls.append(
            minusButton,
            quantityElement,
            plusButton,
            removeButton
        );

        info.append(name, priceElement, controls);
        card.append(image, info);

        cartItemsContainer.appendChild(card);
    });

    cartCountElement.textContent = count;
    cartTotalElement.textContent = formatPrice(total);

    checkoutButton.disabled = cart.length === 0;
}

// Изменение количества
function changeQuantity(index, amount) {
    const cart = getCart();

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart(cart);
    renderCart();
}

// Удаление товара
function removeItem(index) {
    const cart = getCart();

    cart.splice(index, 1);

    saveCart(cart);
    renderCart();
}

// Переход к оформлению заказа
checkoutButton.addEventListener("click", () => {
    const cart = getCart();

    if (cart.length === 0) return;

    if (!localStorage.getItem("westtoneToken")) {
        alert("Для оформления заказа необходимо войти в аккаунт.");
        window.location.href = "login.html";
        return;
    }

    window.location.href = "checkout.html";
});

// Запуск
renderCart();
