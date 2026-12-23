// Практична робота №4, варіант 2 — «Онлайн-магазин»
// Виконав: Мота Дмитро, ТК-41
// Тематика магазину: рибальське та туристичне спорядження «Привал»

// ---------- Базовий "клас" зі спільними методами ----------
function Entity(id) {
    this.id = id;
}

// Спільні методи зберігаються в прототипі й доступні всім нащадкам
Entity.prototype.kind = function () {
    return this.constructor.name;
};

Entity.prototype.money = function (amount) {
    return amount.toFixed(2) + " грн";
};

Entity.prototype.show = function () {
    console.log("[" + this.kind() + " " + this.id + "] " + this.describe());
};

Entity.prototype.describe = function () {
    return "без опису";
};

// Допоміжна функція, яка вмикає прототипне наслідування
function inherit(Child, Parent) {
    Child.prototype = Object.create(Parent.prototype);
    Child.prototype.constructor = Child;
}

// ---------- Product: назва, ціна, категорія ----------
function Product(id, name, price, category) {
    Entity.call(this, id);
    this.name = name;
    this.price = price;
    this.category = category;
}
inherit(Product, Entity);

Product.prototype.describe = function () {
    return this.name + ", " + this.category + ", " + this.money(this.price);
};

// ---------- Order: список товарів, сума, метод додавання ----------
function Order(id) {
    Entity.call(this, id);
    this.lines = [];  // елементи виду { product, qty }
    this.total = 0;   // загальна сума замовлення
}
inherit(Order, Entity);

Order.prototype.addProduct = function (product, qty) {
    qty = qty || 1;
    const line = this.lines.find(function (l) {
        return l.product === product;
    });
    if (line) {
        line.qty += qty;
    } else {
        this.lines.push({ product: product, qty: qty });
    }
    this.total += product.price * qty;
    return this;
};

Order.prototype.describe = function () {
    const parts = this.lines.map(function (l) {
        return l.product.name + " x" + l.qty;
    });
    return parts.join("; ") + ". Разом: " + this.money(this.total);
};

// ---------- Customer: ім'я, замовлення, перегляд замовлень ----------
function Customer(id, name) {
    Entity.call(this, id);
    this.name = name;
    this.orders = [];
}
inherit(Customer, Entity);

Customer.prototype.placeOrder = function (order) {
    this.orders.push(order);
    return this;
};

Customer.prototype.viewOrders = function () {
    console.log("Замовлення клієнта " + this.name + ":");
    if (!this.orders.length) {
        console.log("   поки що немає");
        return;
    }
    for (const order of this.orders) {
        console.log("   №" + order.id + ": " + order.describe());
    }
};

Customer.prototype.describe = function () {
    return this.name + ", кількість замовлень: " + this.orders.length;
};

// ================= Перевірка роботи =================
console.log("=== Товари ===");
const tent = new Product(1, "Намет двомісний", 3450, "Намети");
const bag = new Product(2, "Спальний мішок -10", 1280.5, "Спальні мішки");
const rod = new Product(3, "Спінінг 2.4 м", 1650, "Риболовля");
const pot = new Product(4, "Казанок похідний 3 л", 420, "Посуд");

[tent, bag, rod, pot].forEach(function (p) {
    p.show();
});
// [Product 1] Намет двомісний, Намети, 3450.00 грн
// [Product 2] Спальний мішок -10, Спальні мішки, 1280.50 грн
// [Product 3] Спінінг 2.4 м, Риболовля, 1650.00 грн
// [Product 4] Казанок похідний 3 л, Посуд, 420.00 грн

console.log("=== Замовлення ===");
const order1 = new Order(501);
order1.addProduct(tent).addProduct(bag, 2).addProduct(pot);
order1.show();
// [Order 501] Намет двомісний x1; Спальний мішок -10 x2; Казанок похідний 3 л x1. Разом: 6431.00 грн

const order2 = new Order(502);
order2.addProduct(rod, 2).addProduct(rod); // повторне додавання збільшує кількість
order2.show();
// [Order 502] Спінінг 2.4 м x3. Разом: 4950.00 грн

console.log("=== Клієнти ===");
const client = new Customer(1, "Андрій Литвин");
client.placeOrder(order1).placeOrder(order2);
client.show();
// [Customer 1] Андрій Литвин, кількість замовлень: 2
client.viewOrders();
// Замовлення клієнта Андрій Литвин:
//    №501: Намет двомісний x1; Спальний мішок -10 x2; Казанок похідний 3 л x1. Разом: 6431.00 грн
//    №502: Спінінг 2.4 м x3. Разом: 4950.00 грн

const guest = new Customer(2, "Леся Мельник");
guest.viewOrders();
// Замовлення клієнта Леся Мельник:
//    поки що немає

console.log("=== Прототипний ланцюжок ===");
console.log(Object.getPrototypeOf(tent) === Product.prototype);               // true
console.log(Object.getPrototypeOf(Product.prototype) === Entity.prototype);   // true
console.log(order1 instanceof Entity);                                        // true
console.log(order1.hasOwnProperty("lines"));                                  // true  (власна властивість)
console.log(order1.hasOwnProperty("money"));                                  // false (метод у прототипі)
console.log(Entity.prototype.isPrototypeOf(client));                          // true

console.log("=== Інші способи створення об'єктів ===");
// 1) літерал із методом
const store = {
    name: "Привал",
    catalog: [tent, bag, rod, pot],
    cheaperThan(limit) {
        return this.catalog.filter((p) => p.price < limit).map((p) => p.name);
    }
};
console.log(store.cheaperThan(1500)); // [ 'Спальний мішок -10', 'Казанок похідний 3 л' ]

// 2) конструктор Object і квадратні дужки
const courier = new Object();
courier.company = "Укрпошта";
courier["city"] = "Херсон";
console.log(courier.company + ", " + courier.city); // Укрпошта, Херсон

// 3) Object.create від звичайного об'єкта
const promo = {
    apply(sum) {
        return sum - (sum * this.percent) / 100;
    }
};
const autumnSale = Object.create(promo);
autumnSale.percent = 10;
console.log(autumnSale.apply(order1.total)); // 5787.9
