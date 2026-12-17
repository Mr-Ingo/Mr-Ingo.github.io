
const tg = window.Telegram.WebApp;

// Подготовка Telegram Mini App
tg.ready();
tg.expand();

// Получение сохранённого прогресса
let coins = Number(localStorage.getItem("coins")) || 0;
let power = Number(localStorage.getItem("power")) || 1;
let price = Number(localStorage.getItem("price")) || 50;

// Элементы HTML
const coinsElement = document.getElementById("coins");
const powerElement = document.getElementById("power");
const priceElement = document.getElementById("price");

const clickButton = document.getElementById("clickButton");
const upgradeButton = document.getElementById("upgradeButton");
const resetButton = document.getElementById("resetButton");

// Обновление интерфейса
function update() {
    coinsElement.textContent = coins;
    powerElement.textContent = power;
    priceElement.textContent = price;

    // Сохранение прогресса
    localStorage.setItem("coins", coins);
    localStorage.setItem("power", power);
    localStorage.setItem("price", price);
}

// Нажатие на монету
clickButton.addEventListener("click", function() {
    coins += power;

    tg.HapticFeedback.impactOccurred("light");

    update();
});

// Покупка улучшения
upgradeButton.addEventListener("click", function() {
    if (coins >= price) {
        coins -= price;

        power++;
        price = Math.floor(price * 1.5);

        update();
    } else {
        tg.showAlert("Недостаточно монет!");
    }
});

// Сброс прогресса
resetButton.addEventListener("click", function() {
    tg.showConfirm("Вы действительно хотите сбросить прогресс?", function(confirmed) {
        if (confirmed) {
            coins = 0;
            power = 1;
            price = 50;

            update();
        }
    });
});

// Первоначальное отображение
update();
