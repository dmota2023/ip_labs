/*
 * Лабораторна робота №9
 * Тема: ініціалізація змінних, робота з JavaScript у консолі браузера
 * Виконав: Мота Дмитро, ТК-41
 *
 * Результат кожного рядка записано в коментарі поруч.
 * Код, що спричиняє помилку, огорнуто в try...catch, щоб решта завдань виконалась.
 */

// Однорядковий коментар: функція для виводу помилки в одному форматі
function showError(error) {
    console.log(error.name + ": " + error.message);
}

/* Багаторядковий коментар:
   далі йдуть п'ять завдань з методички. */

// ---------- Завдання 1. Hoisting ----------
console.log("--- Завдання 1: hoisting ---");

console.log(a); // undefined — var піднято нагору, але значення 10 ще не присвоєне
var a = 10;

try {
    console.log(b); // ReferenceError: Cannot access 'b' before initialization
} catch (error) {
    showError(error); // let у «тимчасовій мертвій зоні» до рядка з оголошенням
}
let b = 20;

try {
    console.log(c); // ReferenceError: Cannot access 'c' before initialization
} catch (error) {
    showError(error); // const поводиться так само, як let
}
const c = 30;

// ---------- Завдання 2. Область видимості ----------
console.log("--- Завдання 2: scope ---");

function testScope() {
    if (true) {
        var x = 5;     // функціональна область видимості
        let y = 10;    // блокова
        const z = 15;  // блокова
    }
    console.log(x); // 5

    try {
        console.log(y);
    } catch (error) {
        showError(error); // ReferenceError: y is not defined
    }

    try {
        console.log(z);
    } catch (error) {
        showError(error); // ReferenceError: z is not defined
    }
}
testScope();

// ---------- Завдання 3. Приведення типів ----------
console.log("--- Завдання 3: приведення типів ---");

console.log(5 + "5");        // "55"  — число перетворюється на рядок і відбувається конкатенація
console.log("5" - 2);        // 3     — рядок перетворюється на число
console.log(true + false);   // 1     — true це 1, false це 0
console.log(null + 1);       // 1     — null стає 0
console.log(undefined + 1);  // NaN   — undefined стає NaN
console.log(0 == false);     // true  — нестроге порівняння з приведенням типів
console.log(0 === false);    // false — строге порівняння: різні типи

// ---------- Завдання 4. const і Object.freeze() ----------
console.log("--- Завдання 4: const та Object.freeze ---");

const person = {
    name: "John",
    age: 30
};

person.age = 31;
person.city = "New York";
console.log(person); // { name: 'John', age: 31, city: 'New York' }
// const забороняє лише перепризначення змінної; вміст об'єкта можна змінювати.

try {
    person = { name: "Alice", age: 25 };
} catch (error) {
    showError(error); // TypeError: Assignment to constant variable.
}

Object.freeze(person);
person.age = 50;        // тихо ігнорується
person.country = "UA";  // нова властивість не додається
delete person.name;     // видалення теж ігнорується
console.log(person);                  // { name: 'John', age: 31, city: 'New York' }
console.log(Object.isFrozen(person)); // true

// ---------- Завдання 5. Функція checkType ----------
console.log("--- Завдання 5: checkType ---");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));        // "number"
console.log(checkType("Hello"));   // "string"
console.log(checkType(null));      // "object" — відома особливість JavaScript
console.log(checkType(true));      // "boolean"
console.log(checkType(undefined)); // "undefined"
console.log(checkType([1, 2]));    // "object"
console.log(checkType(() => 1));   // "function"
