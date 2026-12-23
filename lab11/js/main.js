// Лабораторна робота №11, варіант 2 (парний номер у журналі)
// Виконав: Мота Дмитро, ТК-41

// ===== Завдання 1. findMax — іменована функція (Function Declaration) =====
console.log("--- Завдання 1: findMax ---");
function findMax(a, b) {
    return a >= b ? a : b;
}
console.log(findMax(14, 9));   // 14
console.log(findMax(-5, -1));  // -1
console.log(findMax(6, 6));    // 6

// ===== Завдання 2. subtract — функціональний вираз =====
console.log("--- Завдання 2: subtract ---");
const subtract = function (a, b) {
    return a - b;
};
console.log(subtract(50, 18)); // 32
console.log(subtract(4, 9));   // -5

// ===== Завдання 3. sqrt — стрілкова функція =====
console.log("--- Завдання 3: sqrt ---");
const sqrt = (n) => (n < 0 ? NaN : Math.sqrt(n));
console.log(sqrt(81));  // 9
console.log(sqrt(10));  // 3.1622776601683795
console.log(sqrt(-9));  // NaN

// ===== Завдання 4. geometricProgression — рекурсія =====
console.log("--- Завдання 4: geometricProgression ---");
// Сума перших n членів: a + a*r + a*r^2 + ... + a*r^(n-1)
function geometricProgression(n, a, r) {
    if (n === 0) {
        return 0; // умова виходу з рекурсії
    }
    // S(n) = a + r * S(n - 1), бо a + a*r + ... = a + r * (a + a*r + ...)
    return a + r * geometricProgression(n - 1, a, r);
}
console.log(geometricProgression(5, 2, 3));   // 242  (2 + 6 + 18 + 54 + 162)
console.log(geometricProgression(4, 5, 2));   // 75   (5 + 10 + 20 + 40)
console.log(geometricProgression(3, 16, 0.5)); // 28  (16 + 8 + 4)
console.log(geometricProgression(0, 7, 2));   // 0

// ===== Завдання 5. createDivider — замикання =====
console.log("--- Завдання 5: createDivider ---");
function createDivider(divisor) {
    // внутрішня функція пам'ятає divisor навіть після завершення createDivider
    return function (value) {
        return divisor === 0 ? "ділити на нуль не можна" : value / divisor;
    };
}
const byFour = createDivider(4);
const byFive = createDivider(5);
const byZero = createDivider(0);
console.log(byFour(100)); // 25
console.log(byFive(42));  // 8.4
console.log(byZero(7));   // ділити на нуль не можна

// ===== Завдання 6*. processSet — колбек для Set =====
console.log("--- Завдання 6*: processSet ---");
function processSet(set, callback) {
    const result = new Set();
    set.forEach((item) => result.add(callback(item)));
    return result;
}
const numbers = new Set([16, 36, 64]);
console.log(processSet(numbers, sqrt));                       // Set(3) { 4, 6, 8 }
console.log(processSet(numbers, (x) => subtract(x, 6)));      // Set(3) { 10, 30, 58 }
console.log(processSet(numbers, byFour));                     // Set(3) { 4, 9, 16 }
console.log(processSet(new Set(["вудка", "котушка"]), (w) => w.toUpperCase())); // Set(2) { 'ВУДКА', 'КОТУШКА' }

// ===== Додатково: rest і spread =====
console.log("--- Додатково: rest і spread ---");
function findMaxOfAll(...values) {
    return values.reduce((best, current) => findMax(best, current));
}
const marks = [11, 4, 29, 17];
console.log(findMaxOfAll(3, 9, 6)); // 9
console.log(findMaxOfAll(...marks)); // 29
