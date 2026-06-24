const API_URL = "https://edu.std-900.ist.mospolytech.ru/labs/api/dishes";
const API_TIMEOUT = 5000;
const DISHES_STORAGE_KEY = "food-construct-dishes";
const SELECTED_DISHES_STORAGE_KEY = "food-construct-selected-dishes";
const CATEGORY_KEYS = ["soup", "main", "starter", "drink", "dessert"];

let dishes = [];

const localDishes = [
    {
        keyword: "fish-soup",
        name: "Уха с судаком",
        price: 310,
        category: "soup",
        kind: "fish",
        count: "330 г",
        image: "images/norwegian-soup.jpg"
    },
    {
        keyword: "salmon-cream-soup",
        name: "Сливочный суп с лососем",
        price: 340,
        category: "soup",
        kind: "fish",
        count: "330 г",
        image: "images/norwegian-soup.jpg"
    },
    {
        keyword: "chicken-broth",
        name: "Куриный бульон",
        price: 230,
        category: "soup",
        kind: "meat",
        count: "320 г",
        image: "images/mushroom-soup.jpg"
    },
    {
        keyword: "beef-ramen",
        name: "Рамен с говядиной",
        price: 390,
        category: "soup",
        kind: "meat",
        count: "360 г",
        image: "images/norwegian-soup.jpg"
    },
    {
        keyword: "gazpacho",
        name: "Гаспачо",
        price: 195,
        category: "soup",
        kind: "veg",
        count: "350 г",
        image: "images/gazpacho.jpg"
    },
    {
        keyword: "mushroom-soup",
        name: "Грибной суп-пюре",
        price: 185,
        category: "soup",
        kind: "veg",
        count: "330 г",
        image: "images/mushroom-soup.jpg"
    },
    {
        keyword: "salmon-steak",
        name: "Стейк из лосося",
        price: 470,
        category: "main",
        kind: "fish",
        count: "260 г",
        image: "images/norwegian-soup.jpg"
    },
    {
        keyword: "fish-with-vegetables",
        name: "Рыба с овощами",
        price: 430,
        category: "main",
        kind: "fish",
        count: "280 г",
        image: "images/fried-potatoes.jpg"
    },
    {
        keyword: "chicken-cutlets-with-mashed-potatoes",
        name: "Котлеты из курицы с картофельным пюре",
        price: 225,
        category: "main",
        kind: "meat",
        count: "280 г",
        image: "images/chicken-cutlets.jpg"
    },
    {
        keyword: "lasagna",
        name: "Лазанья",
        price: 385,
        category: "main",
        kind: "meat",
        count: "310 г",
        image: "images/lasagna.jpg"
    },
    {
        keyword: "fried-potatoes-with-mushrooms",
        name: "Жареная картошка с грибами",
        price: 150,
        category: "main",
        kind: "veg",
        count: "250 г",
        image: "images/fried-potatoes.jpg"
    },
    {
        keyword: "vegetable-pasta",
        name: "Паста с овощами",
        price: 320,
        category: "main",
        kind: "veg",
        count: "300 г",
        image: "images/lasagna.jpg"
    },
    {
        keyword: "tuna-salad",
        name: "Салат с тунцом",
        price: 290,
        category: "starter",
        kind: "fish",
        count: "220 г",
        image: "images/norwegian-soup.jpg"
    },
    {
        keyword: "chicken-caesar",
        name: "Цезарь с курицей",
        price: 260,
        category: "starter",
        kind: "meat",
        count: "230 г",
        image: "images/chicken-cutlets.jpg"
    },
    {
        keyword: "bruschetta",
        name: "Брускетта с томатами",
        price: 180,
        category: "starter",
        kind: "veg",
        count: "160 г",
        image: "images/gazpacho.jpg"
    },
    {
        keyword: "greek-salad",
        name: "Греческий салат",
        price: 240,
        category: "starter",
        kind: "veg",
        count: "230 г",
        image: "images/fried-potatoes.jpg"
    },
    {
        keyword: "hummus-with-pita",
        name: "Хумус с питой",
        price: 210,
        category: "starter",
        kind: "veg",
        count: "200 г",
        image: "images/mushroom-soup.jpg"
    },
    {
        keyword: "vegetable-salad",
        name: "Овощной салат",
        price: 190,
        category: "starter",
        kind: "veg",
        count: "210 г",
        image: "images/fried-potatoes.jpg"
    },
    {
        keyword: "apple-juice",
        name: "Яблочный сок",
        price: 90,
        category: "drink",
        kind: "cold",
        count: "300 мл",
        image: "images/apple-juice.jpg"
    },
    {
        keyword: "carrot-juice",
        name: "Морковный сок",
        price: 110,
        category: "drink",
        kind: "cold",
        count: "300 мл",
        image: "images/carrot-juice.jpg"
    },
    {
        keyword: "orange-juice",
        name: "Апельсиновый сок",
        price: 120,
        category: "drink",
        kind: "cold",
        count: "300 мл",
        image: "images/orange-juice.jpg"
    },
    {
        keyword: "black-tea",
        name: "Черный чай",
        price: 80,
        category: "drink",
        kind: "hot",
        count: "300 мл",
        image: "images/apple-juice.jpg"
    },
    {
        keyword: "cocoa",
        name: "Какао",
        price: 130,
        category: "drink",
        kind: "hot",
        count: "300 мл",
        image: "images/carrot-juice.jpg"
    },
    {
        keyword: "coffee",
        name: "Кофе",
        price: 140,
        category: "drink",
        kind: "hot",
        count: "200 мл",
        image: "images/apple-juice.jpg"
    },
    {
        keyword: "eclair",
        name: "Эклер",
        price: 150,
        category: "dessert",
        kind: "small",
        count: "90 г",
        image: "images/lasagna.jpg"
    },
    {
        keyword: "macaron",
        name: "Макарон",
        price: 120,
        category: "dessert",
        kind: "small",
        count: "60 г",
        image: "images/orange-juice.jpg"
    },
    {
        keyword: "muffin",
        name: "Маффин",
        price: 160,
        category: "dessert",
        kind: "small",
        count: "100 г",
        image: "images/chicken-cutlets.jpg"
    },
    {
        keyword: "cheesecake",
        name: "Чизкейк",
        price: 250,
        category: "dessert",
        kind: "medium",
        count: "150 г",
        image: "images/lasagna.jpg"
    },
    {
        keyword: "tiramisu",
        name: "Тирамису",
        price: 270,
        category: "dessert",
        kind: "medium",
        count: "160 г",
        image: "images/mushroom-soup.jpg"
    },
    {
        keyword: "chocolate-cake",
        name: "Шоколадный торт",
        price: 420,
        category: "dessert",
        kind: "large",
        count: "300 г",
        image: "images/lasagna.jpg"
    }
];

const FALLBACK_IMAGE_BY_CATEGORY = {
    soup: "images/gazpacho.jpg",
    main: "images/lasagna.jpg",
    starter: "images/fried-potatoes.jpg",
    drink: "images/apple-juice.jpg",
    dessert: "images/lasagna.jpg"
};

const LOCAL_IMAGE_BY_KEYWORD = localDishes.reduce((images, dish) => {
    images[dish.keyword] = dish.image;
    return images;
}, {
    gaspacho: "images/gazpacho.jpg",
    gribnoy: "images/mushroom-soup.jpg"
});

function getLocalDishImage(dish) {
    const keyword = dish.keyword || "";
    const name = String(dish.name || "").toLowerCase();

    if (LOCAL_IMAGE_BY_KEYWORD[keyword]) {
        return LOCAL_IMAGE_BY_KEYWORD[keyword];
    }

    if (name.includes("гаспачо")) {
        return "images/gazpacho.jpg";
    }

    if (name.includes("гриб")) {
        return "images/mushroom-soup.jpg";
    }

    if (name.includes("норвеж")) {
        return "images/norwegian-soup.jpg";
    }

    return FALLBACK_IMAGE_BY_CATEGORY[dish.category] || dish.image;
}

function readStoredDishes() {
    try {
        const savedDishes = localStorage.getItem(DISHES_STORAGE_KEY);
        return savedDishes ? JSON.parse(savedDishes) : null;
    } catch (error) {
        return null;
    }
}

function saveStoredDishes(loadedDishes) {
    try {
        localStorage.setItem(DISHES_STORAGE_KEY, JSON.stringify(loadedDishes));
    } catch (error) {
        return;
    }
}

function normalizeDish(dish, index) {
    return {
        ...dish,
        id: Number(dish.id || index + 1),
        image: getLocalDishImage(dish),
        price: Number(dish.price)
    };
}

async function loadDishes() {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);

    try {
        const response = await fetch(API_URL, {
            signal: controller.signal
        });

        if (!response.ok) {
            throw new Error(`API response status: ${response.status}`);
        }

        const loadedDishes = await response.json();
        dishes = loadedDishes.map(normalizeDish);
        saveStoredDishes(dishes);
    } catch (error) {
        const storedDishes = readStoredDishes();
        dishes = (storedDishes || localDishes).map(normalizeDish);
        console.warn("Dishes were loaded from local storage because the API is unavailable.");
    } finally {
        clearTimeout(timeoutId);
    }

    return dishes;
}

function getEmptySelection() {
    return CATEGORY_KEYS.reduce((selection, category) => {
        selection[category] = null;
        return selection;
    }, {});
}

function readSelectedDishKeywords() {
    try {
        const savedSelection = localStorage.getItem(SELECTED_DISHES_STORAGE_KEY);
        const selection = savedSelection ? JSON.parse(savedSelection) : {};

        return CATEGORY_KEYS.reduce((result, category) => {
            result[category] = typeof selection[category] === "string" ? selection[category] : null;
            return result;
        }, {});
    } catch (error) {
        return getEmptySelection();
    }
}

function saveSelectedDishKeywords(selection) {
    const keywords = CATEGORY_KEYS.reduce((result, category) => {
        const value = selection[category];
        const keyword = typeof value === "string" ? value : value?.keyword;

        if (keyword) {
            result[category] = keyword;
        }

        return result;
    }, {});

    if (Object.keys(keywords).length > 0) {
        localStorage.setItem(SELECTED_DISHES_STORAGE_KEY, JSON.stringify(keywords));
    } else {
        clearSelectedDishKeywords();
    }
}

function clearSelectedDishKeywords() {
    localStorage.removeItem(SELECTED_DISHES_STORAGE_KEY);
}

function getDishByKeyword(keyword) {
    return dishes.find((dish) => dish.keyword === keyword) || null;
}

function getSelectedDishesFromStorage() {
    const selectedKeywords = readSelectedDishKeywords();

    return CATEGORY_KEYS.reduce((selection, category) => {
        selection[category] = selectedKeywords[category]
            ? getDishByKeyword(selectedKeywords[category])
            : null;
        return selection;
    }, {});
}
