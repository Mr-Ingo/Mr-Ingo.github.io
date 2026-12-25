
const tg = window.Telegram?.WebApp;

tg?.ready();
tg?.expand();

// Загрузка сохранённого прогресса
let coins = Number(localStorage.getItem("coins")) || 0;
let power = Number(localStorage.getItem("power")) || 1;
let price = Number(localStorage.getItem("price")) || 50;

let workers = Number(localStorage.getItem("workers")) || 0;
let workerPrice = Number(localStorage.getItem("workerPrice")) || 100;

// Элементы интерфейса
const coinsElement = document.getElementById("coins");
const powerElement = document.getElementById("power");
const priceElement = document.getElementById("price");

const workersElement = document.getElementById("workersCount");
const incomeElement = document.getElementById("income");
const workerPriceElement = document.getElementById("workerPrice");

const clickButton = document.getElementById("clickButton");
const upgradeButton = document.getElementById("upgradeButton");
const resetButton = document.getElementById("resetButton");
const buyWorkerButton = document.getElementById("buyWorkerButton");

// Обновление интерфейса
function update() {
    coinsElement.textContent = coins;
    powerElement.textContent = power;
    priceElement.textContent = price;

    workersElement.textContent = workers;
    incomeElement.textContent = workers;
    workerPriceElement.textContent = workerPrice;

    buyWorkerButton.disabled = coins < workerPrice;

    localStorage.setItem("coins", coins);
    localStorage.setItem("power", power);
    localStorage.setItem("price", price);
    localStorage.setItem("workers", workers);
    localStorage.setItem("workerPrice", workerPrice);
}

// Нажатие на монету
clickButton.addEventListener("click", function() {
    coins += power;
    update();
});

// Улучшение силы клика
upgradeButton.addEventListener("click", function() {
    if (coins >= price) {
        coins -= price;
        power++;
        price = Math.floor(price * 1.5);

        update();
    } else {
        alert("Недостаточно монет!");
    }
});

// Покупка рабочего
buyWorkerButton.addEventListener("click", function() {
    if (coins >= workerPrice) {
        coins -= workerPrice;
        workers++;

        workerPrice = Math.ceil(workerPrice * 1.25);

        update();
    }
});

// Пассивный доход каждую секунду
setInterval(function() {
    if (workers > 0) {
        coins += workers;
        update();
    }
}, 1000);

// Сброс прогресса
resetButton.addEventListener("click", function() {
    if (confirm("Сбросить весь прогресс?")) {
        coins = 0;
        power = 1;
        price = 50;
        workers = 0;
        workerPrice = 100;

        update();
    }
});

update();
