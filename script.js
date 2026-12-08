
// ==========================================
// WESTTONE GUITAR COMPANY
// ==========================================

const API_URL = "http://localhost:3000/api";

const ORDER_LINK = "#";

const DEFAULT_TEXT =
    "Напишите нам, чтобы уточнить наличие, комплектацию и доставку.";


// ==========================================
// ДОПОЛНИТЕЛЬНЫЕ ХАРАКТЕРИСТИКИ ГИТАР
// ==========================================

const GUITAR_DETAILS = {
    "Fender Stratocaster": {
        specs: {
            "Корпус": "Цельный",
            "Звукосниматели": "3 сингла",
            "Мензура": "648 мм",
            "Гриф": "На болтах"
        }
    },
    "Fender Telecaster": {
        specs: {
            "Корпус": "Цельный",
            "Звукосниматели": "2 сингла",
            "Мензура": "648 мм",
            "Гриф": "На болтах"
        }
    },
    "Gibson Les Paul": {
        specs: {
            "Корпус": "Цельный",
            "Звукосниматели": "2 хамбакера",
            "Мензура": "628 мм",
            "Гриф": "Вклеенный"
        }
    },
    "Gibson SG Standard": {
        specs: {
            "Корпус": "Цельный",
            "Звукосниматели": "2 хамбакера",
            "Мензура": "628 мм",
            "Гриф": "Вклеенный"
        }
    },
    "Ibanez RG Series": {
        specs: {
            "Корпус": "Цельный",
            "Звукосниматели": "Зависит от версии",
            "Мензура": "648 мм",
            "Гриф": "На болтах"
        }
    },
    "Yamaha Pacifica 112V": {
        specs: {
            "Корпус": "Цельный",
            "Звукосниматели": "HSS",
            "Мензура": "648 мм",
            "Гриф": "На болтах"
        }
    },
    "Fender Jazzmaster": {
        specs: {
            "Корпус": "Цельный",
            "Звукосниматели": "2 широких сингла",
            "Мензура": "648 мм",
            "Гриф": "На болтах"
        }
    },
    "PRS SE Custom 24": {
        specs: {
            "Корпус": "Цельный",
            "Звукосниматели": "2 хамбакера",
            "Мензура": "635 мм",
            "Гриф": "Вклеенный"
        }
    },
    "Epiphone Casino": {
        specs: {
            "Корпус": "Полый",
            "Звукосниматели": "2 P-90",
            "Мензура": "628 мм",
            "Гриф": "Вклеенный"
        }
    },
    "Gibson Flying V": {
        specs: {
            "Корпус": "Цельный",
            "Звукосниматели": "2 хамбакера",
            "Мензура": "628 мм",
            "Гриф": "Вклеенный"
        }
    },
    "Gibson Explorer": {
        specs: {
            "Корпус": "Цельный",
            "Звукосниматели": "2 хамбакера",
            "Мензура": "628 мм",
            "Гриф": "Вклеенный"
        }
    },
    "Jackson Rhoads V": {
        specs: {
            "Корпус": "Цельный",
            "Звукосниматели": "2 хамбакера",
            "Мензура": "648 мм"
        }
    },
    "Ibanez AZ Series": {
        specs: {
            "Корпус": "Цельный",
            "Звукосниматели": "Зависит от версии",
            "Мензура": "648 мм",
            "Гриф": "На болтах"
        }
    },
    "Yamaha Revstar Standard": {
        specs: {
            "Корпус": "С полостями",
            "Звукосниматели": "Зависит от версии",
            "Мензура": "628 мм",
            "Гриф": "Вклеенный"
        }
    },
    "Fender Jaguar": {
        specs: {
            "Корпус": "Цельный",
            "Звукосниматели": "2 сингла",
            "Мензура": "610 мм",
            "Гриф": "На болтах"
        }
    }
};


// ==========================================
// ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// ==========================================

function createElement(tag, className, text) {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined && text !== null) {
        element.textContent = text;
    }

    return element;
}


function formatPrice(price) {
    return Number(price).toLocaleString("ru-RU") + " ₸";
}


function getProductBrand(product) {
    return product.name.split(" ")[0].toUpperCase();
}


function getProductImage(product) {
    return product.image || "images/placeholder.png";
}


function isAccessoryPage() {
    return window.location.pathname.endsWith("accessories.html");
}


// ==========================================
// ПОЛУЧЕНИЕ ТОВАРОВ ИЗ POSTGRESQL
// ==========================================

async function getProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);

        if (!response.ok) {
            throw new Error("Не удалось получить товары");
        }

        const data = await response.json();

        return data.products || [];

    } catch (error) {
        console.error("Ошибка загрузки товаров:", error);

        return [];
    }
}


// ==========================================
// СОЗДАНИЕ КАРТОЧКИ ТОВАРА
// ==========================================

function createCard(product) {
    const card = createElement("a", "guitar-card");

    card.href = `product.html?id=${product.id}`;

    const picture = createElement("div", "guitar-image");

    const image = createElement("img");

    image.src = getProductImage(product);
    image.alt = product.name;

    image.onerror = () => {
        image.onerror = null;
        image.src = "images/placeholder.png";
    };

    picture.append(image);

    const info = createElement("div", "guitar-info");

    info.append(
        createElement("p", "", getProductBrand(product)),
        createElement("h3", "", product.name),
        createElement("div", "guitar-price", formatPrice(product.price)),
        createElement("span", "", "СМОТРЕТЬ →")
    );

    card.append(picture, info);

    return card;
}


// ==========================================
// ОТОБРАЖЕНИЕ КАТАЛОГА
// ==========================================

async function renderCatalog() {
    const grids = document.querySelectorAll(".guitar-grid");

    if (!grids.length) return;

    const products = await getProducts();

    const filteredProducts = isAccessoryPage()
        ? products.filter(product => product.category === "Accessories")
        : products.filter(product => product.category.includes("Guitars"));

    if (!filteredProducts.length) {
        grids.forEach(grid => {
            grid.replaceChildren(
                createElement("p", "", "Товары пока не найдены.")
            );
        });

        return;
    }

    let startIndex = 0;

    grids.forEach((grid, index) => {
        // Сохраняем количество карточек, которое было предусмотрено в HTML.
        const oldCardCount = grid.querySelectorAll(".guitar-card").length;

        const count = index === grids.length - 1
            ? filteredProducts.length - startIndex
            : Math.min(oldCardCount || 4, filteredProducts.length - startIndex);

        const currentProducts = filteredProducts.slice(
            startIndex,
            startIndex + count
        );

        grid.replaceChildren(...currentProducts.map(createCard));

        startIndex += count;
    });
}


// ==========================================
// ПОИСК
// ==========================================

function setupSearch() {
    const searchBox = document.querySelector(".search-box");
    const searchInput = document.getElementById("searchInput");
    const searchToggle = document.getElementById("searchToggle");

    if (!searchBox || !searchInput || !searchToggle) return;

    searchToggle.addEventListener("click", () => {
        searchBox.classList.toggle("active");

        if (searchBox.classList.contains("active")) {
            searchInput.focus();
        }
    });

    searchInput.addEventListener("input", () => {
        const value = searchInput.value.toLowerCase().trim();

        const cards = document.querySelectorAll(".guitar-card");

        cards.forEach(card => {
            const name = card.textContent.toLowerCase();

            card.style.display = name.includes(value) ? "" : "none";
        });
    });
}


// ==========================================
// СТРАНИЦА ОТДЕЛЬНОГО ТОВАРА
// ==========================================

async function showProduct() {
    const productContainer = document.getElementById("product");

    if (!productContainer) return;

    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));

    const notFound = document.getElementById("notFound");
    const related = document.getElementById("related");

    if (!id) {
        productContainer.hidden = true;
        if (notFound) notFound.hidden = false;
        if (related) related.hidden = true;
        return;
    }

    try {
        const response = await fetch(`${API_URL}/products/${id}`);

        if (!response.ok) {
            throw new Error("Товар не найден");
        }

        const data = await response.json();

        const product = data.product;

        if (!product) {
            throw new Error("Товар не найден");
        }

        productContainer.hidden = false;

        if (notFound) notFound.hidden = true;

        document.title = `${product.name} — Westtone`;

        const image = document.getElementById("productImage");
        const brand = document.getElementById("productBrand");
        const name = document.getElementById("productName");
        const price = document.getElementById("productPrice");
        const description = document.getElementById("productText");
        const crumb = document.getElementById("crumbName");
        const orderButton = document.getElementById("orderButton");
        const specsContainer = document.getElementById("productSpecs");

        if (!image || !brand || !name || !price || !description ||
            !crumb || !orderButton || !specsContainer) {
            console.error("Не найдены элементы страницы товара.");
            return;
        }

        image.src = getProductImage(product);
        image.alt = product.name;

        image.onerror = () => {
            image.onerror = null;
            image.src = "images/placeholder.png";
        };

        brand.textContent = getProductBrand(product);
        name.textContent = product.name;
        price.textContent = formatPrice(product.price);
        description.textContent = product.description || DEFAULT_TEXT;
        crumb.textContent = product.name;

        orderButton.href = "#";

        orderButton.onclick = (event) => {
            event.preventDefault();

            const CART_KEY = "westtoneCart";

            let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

            const existingProduct = cart.find(item => item.id === product.id);

            if (existingProduct) {
                existingProduct.quantity += 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: Number(product.price),
                    image: getProductImage(product),
                    quantity: 1
                });
            }

            localStorage.setItem(CART_KEY, JSON.stringify(cart));

            window.location.href = "cart.html";
        };

        // ХАРАКТЕРИСТИКИ

        specsContainer.replaceChildren();

        const details = GUITAR_DETAILS[product.name];
        const specs = Object.entries(details?.specs || {});

        if (specs.length === 0) {
            specsContainer.hidden = true;
        } else {
            specsContainer.hidden = false;

            specs.forEach(([label, value]) => {
                const row = createElement("div", "spec-row");

                row.append(
                    createElement("dt", "", label),
                    createElement("dd", "", value)
                );

                specsContainer.append(row);
            });
        }

        // ПОХОЖИЕ ТОВАРЫ

        const relatedGrid = document.getElementById("relatedGrid");

        if (relatedGrid) {
            const allProducts = await getProducts();

            const sameCategory = allProducts.filter(item =>
                item.id !== product.id &&
                item.category === product.category
            );

            relatedGrid.replaceChildren(
                ...sameCategory.slice(0, 3).map(createCard)
            );
        }

    } catch (error) {
        console.error("Ошибка загрузки товара:", error);

        productContainer.hidden = true;

        if (notFound) notFound.hidden = false;
        if (related) related.hidden = true;
    }
}


// ==========================================
// ЗАПУСК САЙТА
// ==========================================

document.addEventListener("DOMContentLoaded", async () => {
    setupSearch();

    await renderCatalog();

    await showProduct();
});
