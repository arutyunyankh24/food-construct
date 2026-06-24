const ORDER_API_URL = "https://edu.std-900.ist.mospolytech.ru/labs/api/orders";
const ORDER_API_KEY = "YOUR_API_KEY";

function getOrderUrl() {
    const url = new URL(ORDER_API_URL);
    url.searchParams.set("api_key", ORDER_API_KEY);
    return url;
}

function getSelectedDishId(category) {
    return window.getSelectedDishes()[category]?.id || null;
}

function isTimeEarlierThanNow(timeValue) {
    const [hours, minutes] = timeValue.split(":").map(Number);
    const now = new Date();
    const selectedDate = new Date();

    selectedDate.setHours(hours, minutes, 0, 0);
    return selectedDate < now;
}

function buildOrderPayload(form) {
    const deliveryType = form.elements.delivery_type.value;
    const payload = {
        full_name: form.elements.full_name.value.trim(),
        email: form.elements.email.value.trim(),
        subscribe: form.elements.subscribe.checked ? 1 : 0,
        phone: form.elements.phone.value.trim(),
        delivery_address: form.elements.delivery_address.value.trim(),
        delivery_type: deliveryType,
        comment: form.elements.comment.value.trim(),
        drink_id: getSelectedDishId("drink")
    };

    const soupId = getSelectedDishId("soup");
    const mainId = getSelectedDishId("main");
    const starterId = getSelectedDishId("starter");
    const dessertId = getSelectedDishId("dessert");

    if (soupId) {
        payload.soup_id = soupId;
    }

    if (mainId) {
        payload.main_course_id = mainId;
    }

    if (starterId) {
        payload.salad_id = starterId;
    }

    if (dessertId) {
        payload.dessert_id = dessertId;
    }

    if (deliveryType === "by_time") {
        payload.delivery_time = form.elements.delivery_time.value;
    }

    return payload;
}

async function submitOrder(event) {
    if (event.defaultPrevented) {
        return;
    }

    event.preventDefault();

    const form = event.currentTarget;
    const deliveryType = form.elements.delivery_type.value;
    const deliveryTime = form.elements.delivery_time.value;

    if (deliveryType === "by_time" && !deliveryTime) {
        showNotification("Укажите время доставки");
        return;
    }

    if (deliveryType === "by_time" && isTimeEarlierThanNow(deliveryTime)) {
        showNotification("Укажите время доставки позже текущего времени");
        return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    const payload = buildOrderPayload(form);

    submitButton.disabled = true;

    try {
        const response = await fetch(getOrderUrl(), {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        });

        let responseData = null;

        try {
            responseData = await response.json();
        } catch (error) {
            responseData = null;
        }

        if (!response.ok) {
            const message = responseData?.error || "Не удалось оформить заказ";
            throw new Error(message);
        }

        form.reset();
        window.clearCheckoutSelection();
        showNotification("Заказ успешно оформлен");
    } catch (error) {
        showNotification(error.message || "Не удалось оформить заказ");
    } finally {
        submitButton.disabled = false;
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("order-form");
    form.addEventListener("submit", submitOrder);
});
