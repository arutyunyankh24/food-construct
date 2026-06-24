const categorySettings = {
    soup: {
        gridId: "soup-grid",
        summaryId: "summary-soup",
        inputId: "selected-soup-input",
        emptyText: "Блюдо не выбрано"
    },
    main: {
        gridId: "main-grid",
        summaryId: "summary-main",
        inputId: "selected-main-input",
        emptyText: "Блюдо не выбрано"
    },
    drink: {
        gridId: "drink-grid",
        summaryId: "summary-drink",
        inputId: "selected-drink-input",
        emptyText: "Напиток не выбран"
    }
};

const selectedDishes = {
    soup: null,
    main: null,
    drink: null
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

function renderDishes() {
    Object.keys(categorySettings).forEach((category) => {
        const grid = document.getElementById(categorySettings[category].gridId);
        const sortedDishes = dishes
            .filter((dish) => dish.category === category)
            .sort((firstDish, secondDish) => firstDish.name.localeCompare(secondDish.name, "ru"));

        sortedDishes.forEach((dish) => {
            grid.append(createDishCard(dish));
        });
    });
}

function selectDish(keyword) {
    const dish = dishes.find((item) => item.keyword === keyword);

    if (!dish) {
        return;
    }

    selectedDishes[dish.category] = dish;
    updateSelectedCards();
    updateOrderSummary();
}

function updateSelectedCards() {
    document.querySelectorAll(".dish-card").forEach((card) => {
        const dish = dishes.find((item) => item.keyword === card.dataset.dish);
        card.classList.toggle("selected", selectedDishes[dish.category]?.keyword === dish.keyword);
    });
}

function updateOrderSummary() {
    const hasSelectedDishes = Object.values(selectedDishes).some(Boolean);
    const emptyOrder = document.getElementById("empty-order");
    const summaryDetails = document.getElementById("summary-details");
    const totalPrice = Object.values(selectedDishes).reduce((sum, dish) => sum + (dish ? dish.price : 0), 0);

    emptyOrder.hidden = hasSelectedDishes;
    summaryDetails.hidden = !hasSelectedDishes;

    Object.keys(categorySettings).forEach((category) => {
        const dish = selectedDishes[category];
        const summary = document.getElementById(categorySettings[category].summaryId);
        const hiddenInput = document.getElementById(categorySettings[category].inputId);

        summary.textContent = dish ? `${dish.name} ${dish.price}₽` : categorySettings[category].emptyText;
        hiddenInput.value = dish ? dish.keyword : "";
    });

    document.getElementById("total-price").textContent = `${totalPrice}₽`;
    document.getElementById("order-total-input").value = hasSelectedDishes ? String(totalPrice) : "";
}

function clearSelectedDishes() {
    Object.keys(selectedDishes).forEach((category) => {
        selectedDishes[category] = null;
    });

    updateSelectedCards();
    updateOrderSummary();
}

function setupFormReset() {
    const form = document.querySelector(".order-section form");

    form.addEventListener("reset", () => {
        setTimeout(() => {
            clearSelectedDishes();
            document.getElementById("subscribe").checked = false;
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderDishes();
    updateOrderSummary();
    setupFormReset();
});
