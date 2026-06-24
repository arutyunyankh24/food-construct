const ORDERS_API_URL = "https://edu.std-900.ist.mospolytech.ru/labs/api/orders";
const ORDERS_API_KEY = "YOUR_API_KEY";
const DEMO_ORDERS_STORAGE_KEY = "food-construct-demo-orders";

const orderDishFields = {
    soup: "soup_id",
    main: "main_course_id",
    starter: "salad_id",
    drink: "drink_id",
    dessert: "dessert_id"
};

const orderCategoryLabels = {
    soup: "Суп",
    main: "Основное блюдо",
    starter: "Салат или стартер",
    drink: "Напиток",
    dessert: "Десерт"
};

let orders = [];

function hasApiKey() {
    return ORDERS_API_KEY !== "YOUR_API_KEY" && ORDERS_API_KEY.trim() !== "";
}

function getOrdersUrl(orderId = "") {
    const url = new URL(`${ORDERS_API_URL}${orderId ? `/${orderId}` : ""}`);
    url.searchParams.set("api_key", ORDERS_API_KEY);
    return url;
}

function getDemoOrders() {
    const savedOrders = localStorage.getItem(DEMO_ORDERS_STORAGE_KEY);

    if (savedOrders) {
        return JSON.parse(savedOrders);
    }

    const demoOrders = [
        {
            id: 1,
            created_at: "2024-11-25T13:24:00",
            full_name: "Иванов Иван Иванович",
            email: "example@mospolytech.ru",
            phone: "+74952230523",
            delivery_address: "г. Москва, ул. Большая Семёновская, 38",
            delivery_type: "by_time",
            delivery_time: "17:00",
            comment: "Позвонить от поста охраны.",
            soup_id: 5,
            main_course_id: 11,
            salad_id: 15,
            drink_id: 21,
            dessert_id: 26
        },
        {
            id: 2,
            created_at: "2024-11-24T10:11:00",
            full_name: "Петров Пётр Петрович",
            email: "petr@example.com",
            phone: "+79000000000",
            delivery_address: "г. Москва, ул. Тверская, 7",
            delivery_type: "now",
            delivery_time: "",
            comment: "",
            main_course_id: 11,
            salad_id: 16,
            drink_id: 21
        },
        {
            id: 3,
            created_at: "2024-11-23T20:01:00",
            full_name: "Иванов Иван Иванович",
            email: "example@mospolytech.ru",
            phone: "+74952230523",
            delivery_address: "г. Москва, ул. Большая Семёновская, 38",
            delivery_type: "by_time",
            delivery_time: "21:00",
            comment: "Позвонить от поста охраны.",
            main_course_id: 11,
            drink_id: 19,
            dessert_id: 28
        }
    ];

    localStorage.setItem(DEMO_ORDERS_STORAGE_KEY, JSON.stringify(demoOrders));
    return demoOrders;
}

function saveDemoOrders() {
    localStorage.setItem(DEMO_ORDERS_STORAGE_KEY, JSON.stringify(orders));
}

function getDishById(id) {
    if (!id) {
        return null;
    }

    return dishes.find((dish) => Number(dish.id) === Number(id)) || null;
}

function getOrderDish(order, category) {
    const field = orderDishFields[category];
    const nestedDish = order[category] || order[field.replace("_id", "")];

    if (nestedDish && typeof nestedDish === "object") {
        return nestedDish;
    }

    return getDishById(order[field]);
}

function getOrderDishes(order) {
    return Object.keys(orderDishFields)
        .map((category) => ({
            category,
            label: orderCategoryLabels[category],
            dish: getOrderDish(order, category)
        }))
        .filter((item) => item.dish);
}

function getOrderTotal(order) {
    return getOrderDishes(order).reduce((sum, item) => sum + Number(item.dish.price || 0), 0);
}

function formatDateTime(value) {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return value || "";
    }

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    return `${day}.${month}.${year} ${hours}:${minutes}`;
}

function formatDeliveryTime(order) {
    if (order.delivery_type === "by_time" && order.delivery_time) {
        return order.delivery_time.slice(0, 5);
    }

    return "Как можно скорее (с 7:00 до 23:00)";
}

function escapeHtml(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll("\"", "&quot;");
}

function icon(name) {
    const icons = {
        view: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Zm10 3.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5Z"/></svg>',
        edit: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 17.5V21h3.5L18.1 10.4l-3.5-3.5L4 17.5Zm16.8-9.8a1 1 0 0 0 0-1.4l-3.1-3.1a1 1 0 0 0-1.4 0l-1.5 1.5 3.5 3.5 1.5-1.5Z"/></svg>',
        delete: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 21a2 2 0 0 1-2-2V7h14v12a2 2 0 0 1-2 2H7ZM9 4h6l1 2h4v2H4V6h4l1-2Zm0 7v7h2v-7H9Zm4 0v7h2v-7h-2Z"/></svg>'
    };

    return icons[name] || "";
}

function showNotice(message, type = "success") {
    const oldNotice = document.querySelector(".order-notice");

    if (oldNotice) {
        oldNotice.remove();
    }

    const notice = document.createElement("div");
    notice.className = `order-notice ${type}`;
    notice.textContent = message;
    document.body.append(notice);

    setTimeout(() => notice.remove(), 3500);
}

async function parseApiResponse(response) {
    let data = null;

    try {
        data = await response.json();
    } catch (error) {
        data = null;
    }

    if (!response.ok) {
        throw new Error(data?.error || "Ошибка при выполнении запроса");
    }

    return data;
}

async function loadOrders() {
    if (!hasApiKey()) {
        orders = getDemoOrders();
        return;
    }

    const response = await fetch(getOrdersUrl());
    orders = await parseApiResponse(response);
}

async function updateOrder(orderId, payload) {
    if (!hasApiKey()) {
        orders = orders.map((order) => (
            Number(order.id) === Number(orderId)
                ? { ...order, ...payload, updated_at: new Date().toISOString() }
                : order
        ));
        saveDemoOrders();
        return;
    }

    const response = await fetch(getOrdersUrl(orderId), {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    await parseApiResponse(response);
}

async function deleteOrder(orderId) {
    if (!hasApiKey()) {
        orders = orders.filter((order) => Number(order.id) !== Number(orderId));
        saveDemoOrders();
        return;
    }

    const response = await fetch(getOrdersUrl(orderId), {
        method: "DELETE"
    });

    await parseApiResponse(response);
}

function renderOrders() {
    const message = document.getElementById("orders-message");
    const wrapper = document.getElementById("orders-table-wrapper");
    const tbody = document.getElementById("orders-table-body");
    const sortedOrders = [...orders].sort((first, second) => new Date(second.created_at) - new Date(first.created_at));

    tbody.innerHTML = "";

    if (sortedOrders.length === 0) {
        wrapper.hidden = true;
        message.hidden = false;
        message.textContent = "Заказов пока нет";
        return;
    }

    message.hidden = true;
    wrapper.hidden = false;

    sortedOrders.forEach((order, index) => {
        const row = document.createElement("tr");
        const composition = getOrderDishes(order).map((item) => item.dish.name).join(", ");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${formatDateTime(order.created_at)}</td>
            <td>${escapeHtml(composition)}</td>
            <td>${getOrderTotal(order)}₽</td>
            <td>${escapeHtml(formatDeliveryTime(order))}</td>
            <td>
                <div class="order-actions">
                    <button type="button" aria-label="Подробнее">${icon("view")}</button>
                    <button type="button" aria-label="Редактировать">${icon("edit")}</button>
                    <button type="button" aria-label="Удалить">${icon("delete")}</button>
                </div>
            </td>
        `;

        const [viewButton, editButton, deleteButton] = row.querySelectorAll("button");
        viewButton.addEventListener("click", () => openViewModal(order));
        editButton.addEventListener("click", () => openEditModal(order));
        deleteButton.addEventListener("click", () => openDeleteModal(order));
        tbody.append(row);
    });
}

function closeModal() {
    document.getElementById("modal-root").innerHTML = "";
}

function openModal(title, content, actions, className = "") {
    const root = document.getElementById("modal-root");
    root.innerHTML = "";

    const overlay = document.createElement("div");
    overlay.className = "orders-modal-overlay";

    const modal = document.createElement("div");
    modal.className = `orders-modal ${className}`.trim();
    modal.innerHTML = `
        <div class="orders-modal-header">
            <h2>${title}</h2>
            <button type="button" class="orders-modal-close" aria-label="Закрыть">×</button>
        </div>
        <div class="orders-modal-body">${content}</div>
        <div class="orders-modal-actions"></div>
    `;

    const actionsContainer = modal.querySelector(".orders-modal-actions");
    actions.forEach((action) => {
        const button = document.createElement("button");
        button.type = action.type || "button";
        button.className = action.className || "";
        button.textContent = action.text;
        button.addEventListener("click", action.onClick);
        actionsContainer.append(button);
    });

    modal.querySelector(".orders-modal-close").addEventListener("click", closeModal);
    overlay.addEventListener("click", (event) => {
        if (event.target === overlay) {
            closeModal();
        }
    });

    overlay.append(modal);
    root.append(overlay);
}

function getOrderInfoRows(order) {
    return `
        <div class="modal-info-row">
            <span>Дата оформления</span>
            <span>${formatDateTime(order.created_at)}</span>
        </div>
        <h3>Доставка</h3>
        <div class="modal-info-row">
            <span>Имя получателя</span>
            <span>${escapeHtml(order.full_name)}</span>
        </div>
        <div class="modal-info-row">
            <span>Адрес доставки</span>
            <span>${escapeHtml(order.delivery_address)}</span>
        </div>
        <div class="modal-info-row">
            <span>Время доставки</span>
            <span>${escapeHtml(formatDeliveryTime(order))}</span>
        </div>
        <div class="modal-info-row">
            <span>Телефон</span>
            <span>${escapeHtml(order.phone)}</span>
        </div>
        <div class="modal-info-row">
            <span>Email</span>
            <span>${escapeHtml(order.email)}</span>
        </div>
    `;
}

function getOrderCompositionRows(order) {
    const rows = getOrderDishes(order).map((item) => `
        <div class="modal-info-row">
            <span>${item.label}</span>
            <span>${escapeHtml(item.dish.name)} (${Number(item.dish.price)}₽)</span>
        </div>
    `).join("");

    return `
        <h3>Состав заказа</h3>
        ${rows}
        <p class="modal-total">Стоимость: ${getOrderTotal(order)}₽</p>
    `;
}

function openViewModal(order) {
    const content = `
        ${getOrderInfoRows(order)}
        <h3>Комментарий</h3>
        <p>${escapeHtml(order.comment || "Комментарий не указан")}</p>
        ${getOrderCompositionRows(order)}
    `;

    openModal("Просмотр заказа", content, [
        { text: "ОК", onClick: closeModal }
    ]);
}

function openEditModal(order) {
    const content = `
        <form id="edit-order-form" class="edit-order-form">
            <div class="modal-info-row">
                <span>Дата оформления</span>
                <span>${formatDateTime(order.created_at)}</span>
            </div>
            <h3>Доставка</h3>
            <div class="modal-form-row">
                <label for="edit-full-name">Имя получателя</label>
                <input id="edit-full-name" name="full_name" type="text" value="${escapeHtml(order.full_name)}" required>
            </div>
            <div class="modal-form-row">
                <label for="edit-address">Адрес доставки</label>
                <input id="edit-address" name="delivery_address" type="text" value="${escapeHtml(order.delivery_address)}" required>
            </div>
            <div class="modal-form-row">
                <span>Тип доставки</span>
                <div class="modal-radio-group">
                    <label><input type="radio" name="delivery_type" value="now" ${order.delivery_type !== "by_time" ? "checked" : ""}> Как можно скорее</label>
                    <label><input type="radio" name="delivery_type" value="by_time" ${order.delivery_type === "by_time" ? "checked" : ""}> К указанному времени</label>
                </div>
            </div>
            <div class="modal-form-row">
                <label for="edit-delivery-time">Время доставки</label>
                <input id="edit-delivery-time" name="delivery_time" type="time" min="07:00" max="23:00" step="300" value="${escapeHtml((order.delivery_time || "").slice(0, 5))}">
            </div>
            <div class="modal-form-row">
                <label for="edit-phone">Телефон</label>
                <input id="edit-phone" name="phone" type="tel" value="${escapeHtml(order.phone)}" required>
            </div>
            <div class="modal-form-row">
                <label for="edit-email">Email</label>
                <input id="edit-email" name="email" type="email" value="${escapeHtml(order.email)}" required>
            </div>
            <h3>Комментарий</h3>
            <textarea name="comment">${escapeHtml(order.comment || "")}</textarea>
            ${getOrderCompositionRows(order)}
        </form>
    `;

    openModal("Редактирование заказа", content, [
        { text: "Отмена", onClick: closeModal },
        {
            text: "Сохранить",
            className: "primary",
            onClick: () => saveEditedOrder(order)
        }
    ], "edit-modal");
}

async function saveEditedOrder(order) {
    const form = document.getElementById("edit-order-form");

    if (!form.reportValidity()) {
        return;
    }

    const payload = {
        full_name: form.elements.full_name.value.trim(),
        email: form.elements.email.value.trim(),
        phone: form.elements.phone.value.trim(),
        delivery_address: form.elements.delivery_address.value.trim(),
        delivery_type: form.elements.delivery_type.value,
        delivery_time: form.elements.delivery_type.value === "by_time" ? form.elements.delivery_time.value : "",
        comment: form.elements.comment.value.trim()
    };

    if (payload.delivery_type === "by_time" && !payload.delivery_time) {
        showNotice("Укажите время доставки", "error");
        return;
    }

    try {
        await updateOrder(order.id, payload);
        closeModal();
        showNotice("Заказ успешно изменён");
        await refreshOrders();
    } catch (error) {
        showNotice(error.message || "Не удалось изменить заказ", "error");
    }
}

function openDeleteModal(order) {
    const content = "<p>Вы уверены, что хотите удалить заказ?</p>";

    openModal("Удаление заказа", content, [
        { text: "Отмена", onClick: closeModal },
        {
            text: "Да",
            className: "danger",
            onClick: async () => {
                try {
                    await deleteOrder(order.id);
                    closeModal();
                    showNotice("Заказ успешно удалён");
                    await refreshOrders();
                } catch (error) {
                    showNotice(error.message || "Не удалось удалить заказ", "error");
                }
            }
        }
    ], "delete-modal");
}

async function refreshOrders() {
    await loadOrders();
    renderOrders();
}

document.addEventListener("DOMContentLoaded", async () => {
    try {
        await loadDishes();
        await refreshOrders();
    } catch (error) {
        const message = document.getElementById("orders-message");
        message.hidden = false;
        message.textContent = "Не удалось загрузить заказы";
        showNotice(error.message || "Не удалось загрузить заказы", "error");
    }
});
