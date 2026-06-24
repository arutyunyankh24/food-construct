const categorySettings = {
    soup: {
        gridId: "soup-grid",
        summaryId: "summary-soup",
        inputId: "selected-soup-input",
        emptyText: "Не выбран"
    },
    main: {
        gridId: "main-grid",
        summaryId: "summary-main",
        inputId: "selected-main-input",
        emptyText: "Не выбрано"
    },
    starter: {
        gridId: "starter-grid",
        summaryId: "summary-starter",
        inputId: "selected-starter-input",
        emptyText: "Не выбран"
    },
    drink: {
        gridId: "drink-grid",
        summaryId: "summary-drink",
        inputId: "selected-drink-input",
        emptyText: "Не выбран"
    },
    dessert: {
        gridId: "dessert-grid",
        summaryId: "summary-dessert",
        inputId: "selected-dessert-input",
        emptyText: "Не выбран"
    }
};

const selectedDishes = {
    soup: null,
    main: null,
    starter: null,
    drink: null,
    dessert: null
};

const activeFilters = {
    soup: null,
    main: null,
    starter: null,
    drink: null,
    dessert: null
};

function createDishCard(dish) {
    const card = document.createElement("div");
    card.classList.add("dish-card");
    card.dataset.dish = dish.keyword;
    card.tabIndex = 0;

    card.innerHTML = `
        <img src="${dish.image}" alt="${dish.name}">
        <p class="dish-price">${dish.price}₽</p>
        <p class="dish-name">${dish.name}</p>
        <p class="dish-weight">${dish.count}</p>
        <button type="button">Добавить</button>
    `;

    card.addEventListener("click", () => selectDish(dish.keyword));
    card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            selectDish(dish.keyword);
        }
    });

    return card;
}

function getSortedDishes(category) {
    return dishes
        .filter((dish) => dish.category === category)
        .filter((dish) => !activeFilters[category] || dish.kind === activeFilters[category])
        .sort((firstDish, secondDish) => firstDish.name.localeCompare(secondDish.name, "ru"));
}

function renderCategory(category) {
    const grid = document.getElementById(categorySettings[category].gridId);

    if (!grid) {
        return;
    }

    grid.innerHTML = "";

    getSortedDishes(category).forEach((dish) => {
        grid.append(createDishCard(dish));
    });

    updateSelectedCards();
}

function renderDishes() {
    Object.keys(categorySettings).forEach((category) => {
        renderCategory(category);
    });
}

function selectDish(keyword) {
    const dish = getDishByKeyword(keyword);

    if (!dish) {
        return;
    }

    selectedDishes[dish.category] = dish;
    saveCurrentSelection();
    updateSelectedCards();
    updateOrderSummary();
}

function updateSelectedCards() {
    document.querySelectorAll(".dish-card").forEach((card) => {
        const dish = getDishByKeyword(card.dataset.dish);
        card.classList.toggle("selected", dish && selectedDishes[dish.category]?.keyword === dish.keyword);
    });
}

function getSelectedTotalPrice() {
    return Object.values(selectedDishes).reduce((sum, dish) => sum + (dish ? dish.price : 0), 0);
}

function saveCurrentSelection() {
    saveSelectedDishKeywords(selectedDishes);
}

function restoreSelectedDishes() {
    const savedSelection = getSelectedDishesFromStorage();

    Object.keys(selectedDishes).forEach((category) => {
        selectedDishes[category] = savedSelection[category];
    });

    saveCurrentSelection();
}

function updateCheckoutPanel() {
    const panel = document.getElementById("checkout-panel");

    if (!panel) {
        return;
    }

    const hasSelectedDishes = Object.values(selectedDishes).some(Boolean);
    const totalPrice = getSelectedTotalPrice();
    const total = document.getElementById("checkout-panel-total");
    const message = document.getElementById("checkout-panel-message");
    const link = document.getElementById("checkout-link");

    panel.hidden = !hasSelectedDishes;

    if (!hasSelectedDishes) {
        return;
    }

    total.textContent = `${totalPrice}₽`;

    const validationMessage = window.getLunchValidationMessage ? window.getLunchValidationMessage() : "";
    const isReady = validationMessage === "";

    message.textContent = isReady
        ? "Заказ можно оформить"
        : validationMessage;
    link.classList.toggle("disabled", !isReady);
    link.setAttribute("aria-disabled", String(!isReady));

    if (isReady) {
        link.href = "checkout.html";
    } else {
        link.removeAttribute("href");
    }
}

function updateOrderSummary() {
    const hasSelectedDishes = Object.values(selectedDishes).some(Boolean);
    const emptyOrder = document.getElementById("empty-order");
    const summaryDetails = document.getElementById("summary-details");
    const totalPrice = getSelectedTotalPrice();

    if (emptyOrder && summaryDetails) {
        emptyOrder.hidden = hasSelectedDishes;
        summaryDetails.hidden = !hasSelectedDishes;
    }

    Object.keys(categorySettings).forEach((category) => {
        const dish = selectedDishes[category];
        const summary = document.getElementById(categorySettings[category].summaryId);
        const hiddenInput = document.getElementById(categorySettings[category].inputId);

        if (summary) {
            summary.textContent = dish ? `${dish.name} ${dish.price}₽` : categorySettings[category].emptyText;
        }

        if (hiddenInput) {
            hiddenInput.value = dish ? String(dish.id || dish.keyword) : "";
        }
    });

    const total = document.getElementById("total-price");
    const orderTotalInput = document.getElementById("order-total-input");

    if (total) {
        total.textContent = `${totalPrice}₽`;
    }

    if (orderTotalInput) {
        orderTotalInput.value = hasSelectedDishes ? String(totalPrice) : "";
    }

    updateCheckoutPanel();
}

function clearSelectedDishes() {
    Object.keys(selectedDishes).forEach((category) => {
        selectedDishes[category] = null;
    });

    clearSelectedDishKeywords();
    updateSelectedCards();
    updateOrderSummary();
}

function setupFormReset() {
    const form = document.querySelector(".order-section form");

    if (!form) {
        return;
    }

    form.addEventListener("reset", () => {
        setTimeout(() => {
            clearSelectedDishes();
            const subscribe = document.getElementById("subscribe");

            if (subscribe) {
                subscribe.checked = false;
            }
        });
    });
}

function setupFilters() {
    document.querySelectorAll(".menu-section").forEach((section) => {
        const category = section.dataset.category;
        const filterButtons = section.querySelectorAll(".filters button");

        filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const selectedKind = button.dataset.kind;
                const isActive = button.classList.contains("active");

                filterButtons.forEach((item) => item.classList.remove("active"));
                activeFilters[category] = isActive ? null : selectedKind;

                if (!isActive) {
                    button.classList.add("active");
                }

                renderCategory(category);
            });
        });
    });
}

window.getSelectedDishes = function () {
    return { ...selectedDishes };
};

document.addEventListener("DOMContentLoaded", async () => {
    await loadDishes();
    restoreSelectedDishes();
    renderDishes();
    updateOrderSummary();
    setupFormReset();
    setupFilters();
});
