function getLunchValidationMessage() {
    const selected = window.getSelectedDishes();
    const hasSoup = Boolean(selected.soup);
    const hasMain = Boolean(selected.main);
    const hasStarter = Boolean(selected.starter);
    const hasDrink = Boolean(selected.drink);
    const hasDessert = Boolean(selected.dessert);
    const hasAny = hasSoup || hasMain || hasStarter || hasDrink || hasDessert;
    const hasCompleteFoodPart = hasMain || (hasSoup && hasStarter);

    if (!hasAny) {
        return "Ничего не выбрано. Выберите блюда для заказа";
    }

    if (!hasDrink && hasCompleteFoodPart) {
        return "Выберите напиток";
    }

    if (hasSoup && !hasMain && !hasStarter) {
        return "Выберите главное блюдо/салат/стартер";
    }

    if (hasStarter && !hasSoup && !hasMain) {
        return "Выберите суп или главное блюдо";
    }

    if ((hasDrink || hasDessert) && !hasMain && !(hasSoup && hasStarter)) {
        return "Выберите главное блюдо";
    }

    if (!hasDrink) {
        return "Выберите напиток";
    }

    return "";
}

function removeNotification() {
    const oldNotification = document.querySelector(".notification-overlay");

    if (oldNotification) {
        oldNotification.remove();
    }
}

function showNotification(message) {
    removeNotification();

    const overlay = document.createElement("div");
    overlay.classList.add("notification-overlay");

    const notification = document.createElement("div");
    notification.classList.add("notification");

    const title = document.createElement("h3");
    title.textContent = message;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Окей";
    button.addEventListener("click", removeNotification);

    notification.append(title, button);
    overlay.append(notification);
    document.body.append(overlay);
}

function validateLunch(event) {
    const message = getLunchValidationMessage();

    if (message) {
        event.preventDefault();
        showNotification(message);
        return false;
    }

    return true;
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".order-section form");

    if (!form) {
        return;
    }

    const submitButton = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", validateLunch);

    if (submitButton) {
        submitButton.addEventListener("click", removeNotification);
    }
});

window.getLunchValidationMessage = getLunchValidationMessage;
