const checkoutCategorySettings = {
    soup: {
        summaryId: "summary-soup",
        inputId: "selected-soup-input",
        emptyText: "Не выбран"
    },
    main: {
        summaryId: "summary-main",
        inputId: "selected-main-input",
        emptyText: "Не выбрано"
    },
    starter: {
        summaryId: "summary-starter",
        inputId: "selected-starter-input",
        emptyText: "Не выбран"
    },
    drink: {
        summaryId: "summary-drink",
        inputId: "selected-drink-input",
        emptyText: "Не выбран"
    },
    dessert: {
        summaryId: "summary-dessert",
        inputId: "selected-dessert-input",
        emptyText: "Не выбран"
    }
};

let checkoutSelectedDishes = getEmptySelection();

function getCheckoutTotalPrice() {
    return Object.values(checkoutSelectedDishes).reduce((sum, dish) => sum + (dish ? dish.price : 0), 0);
}

function createCheckoutDishCard(dish) {
    const card = document.createElement("div");
    card.className = "dish-card checkout-dish-card";
    card.dataset.dish = dish.keyword;

    card.innerHTML = `
        <img src="${dish.image}" alt="${dish.name}">
        <p class="dish-price">${dish.price}₽</p>
        <p class="dish-name">${dish.name}</p>
        <p class="dish-weight">${dish.count}</p>
        <button type="button">Удалить</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
        removeDishFromOrder(dish.category);
    });

    return card;
}

function renderCompositionCards() {
    const grid = document.getElementById("composition-grid");
    const emptyComposition = document.getElementById("empty-composition");
    const selectedList = Object.values(checkoutSelectedDishes).filter(Boolean);

    grid.innerHTML = "";
    emptyComposition.hidden = selectedList.length > 0;
    grid.hidden = selectedList.length === 0;

    selectedList.forEach((dish) => {
        grid.append(createCheckoutDishCard(dish));
    });
}

function updateCheckoutSummary() {
    const totalPrice = getCheckoutTotalPrice();

    Object.keys(checkoutCategorySettings).forEach((category) => {
        const dish = checkoutSelectedDishes[category];
        const settings = checkoutCategorySettings[category];
        const summary = document.getElementById(settings.summaryId);
        const hiddenInput = document.getElementById(settings.inputId);

        summary.textContent = dish ? `${dish.name} ${dish.price}₽` : settings.emptyText;
        hiddenInput.value = dish ? String(dish.id || "") : "";
    });

    document.getElementById("total-price").textContent = `${totalPrice}₽`;
    document.getElementById("order-total-input").value = totalPrice > 0 ? String(totalPrice) : "";
}

function renderCheckoutPage() {
    renderCompositionCards();
    updateCheckoutSummary();
}

function removeDishFromOrder(category) {
    checkoutSelectedDishes[category] = null;
    saveSelectedDishKeywords(checkoutSelectedDishes);
    renderCheckoutPage();
}

function clearCheckoutSelection() {
    checkoutSelectedDishes = getEmptySelection();
    clearSelectedDishKeywords();
    renderCheckoutPage();
}

window.getSelectedDishes = function () {
    return { ...checkoutSelectedDishes };
};

window.renderCheckoutPage = renderCheckoutPage;
window.clearCheckoutSelection = clearCheckoutSelection;

document.addEventListener("DOMContentLoaded", async () => {
    await loadDishes();
    checkoutSelectedDishes = getSelectedDishesFromStorage();
    saveSelectedDishKeywords(checkoutSelectedDishes);
    renderCheckoutPage();

    const form = document.getElementById("order-form");

    form.addEventListener("reset", () => {
        setTimeout(renderCheckoutPage);
    });
});
