// Лабораторна робота №10 — цикли та розгалуження в JavaScript
// Виконав: Мота Дмитро, ТК-41

// У браузері дані вводяться через prompt(); у Node.js (де prompt немає)
// береться значення за замовчуванням, щоб скрипт можна було перевірити командою node.
function ask(question, byDefault) {
    if (typeof prompt === "function") {
        const answer = prompt(question, String(byDefault));
        return answer === null ? byDefault : answer;
    }
    return String(byDefault);
}

function say(text) {
    console.log(text);
    if (typeof alert === "function") {
        alert(text);
    }
}

// ===== Завдання 1. Візерунок n x n із двох символів (вкладені цикли) =====
console.log("--- Завдання 1: візерунок ---");
const n = Number(ask("Розмір візерунка n:", 5));

for (let line = 1; line <= n; line++) {
    let text = "";
    for (let column = 1; column <= n; column++) {
        text += (line + column) % 2 === 0 ? "X" : "O";
        if (column < n) {
            text += " ";
        }
    }
    console.log(text);
}
// Результат для n = 5:
// X O X O X
// O X O X O
// X O X O X
// O X O X O
// X O X O X

// ===== Завдання 2. Сума n членів геометричної прогресії =====
console.log("--- Завдання 2: прогресія ---");
const b1 = Number(ask("Перший член:", 2));
const q = Number(ask("Знаменник:", 4));
const count = Number(ask("Кількість членів:", 5));

let sum = 0;
let member = b1;
const list = [];
for (let k = 0; k < count; k++) {
    list.push(member);
    sum += member;
    member *= q;
}
console.log(list.join(" + ") + " = " + sum);
say("Сума прогресії: " + sum);
// Для b1 = 2, q = 4, n = 5:
// 2 + 8 + 32 + 128 + 512 = 682

// ===== Завдання 3. Калькулятор (while + switch) =====
console.log("--- Завдання 3: калькулятор ---");
// У Node.js проганяємо готові приклади, у браузері все вводить користувач
const samples = [["+", 17, 5], ["-", 17, 5], ["*", 17, 5], ["/", 17, 0], ["%", 17, 5], ["^", 2, 3]];
let position = 0;

while (true) {
    let sign, first, second;

    if (typeof prompt === "function") {
        sign = prompt("Операція (+ - * / %) або end для виходу:");
        if (sign === null || sign.trim() === "end") {
            break;
        }
        sign = sign.trim();
        first = Number(prompt("Перше число:"));
        second = Number(prompt("Друге число:"));
    } else {
        if (position >= samples.length) {
            break;
        }
        [sign, first, second] = samples[position];
        position++;
    }

    let outcome;
    switch (sign) {
        case "+":
            outcome = first + second;
            break;
        case "-":
            outcome = first - second;
            break;
        case "*":
            outcome = first * second;
            break;
        case "/":
            outcome = second === 0 ? "ділити на нуль не можна" : first / second;
            break;
        case "%":
            outcome = second === 0 ? "ділити на нуль не можна" : first % second;
            break;
        default:
            outcome = "невідома операція";
    }
    say(first + " " + sign + " " + second + " = " + outcome);
}
// 17 + 5 = 22
// 17 - 5 = 12
// 17 * 5 = 85
// 17 / 0 = ділити на нуль не можна
// 17 % 5 = 2
// 2 ^ 3 = невідома операція
