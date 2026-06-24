const dishes = [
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
