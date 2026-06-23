// Инициализация параметров питомца
let hunger = 100;
let happiness = 100;
let energy = 100;
let isAlive = true;
let gameInterval;

// Получение DOM-элементов
const hungerBar = document.getElementById('hunger-bar');
const happinessBar = document.getElementById('happiness-bar');
const energyBar = document.getElementById('energy-bar');

const petAvatar = document.getElementById('pet-avatar');
const petStatusText = document.getElementById('pet-status-text');

const btnFeed = document.getElementById('btn-feed');
const btnPlay = document.getElementById('btn-play');
const btnSleep = document.getElementById('btn-sleep');
const btnRestart = document.getElementById('btn-restart');

// Функция обновления интерфейса (DOM)
function updateUI() {
    // Обновляем ширину шкал
    hungerBar.style.width = hunger + '%';
    happinessBar.style.width = happiness + '%';
    energyBar.style.width = energy + '%';

    // Логика смены визуала в зависимости от состояния
    if (!isAlive) {
        petAvatar.className = "pet dead";
        petStatusText.textContent = "Питомец погиб... 👻";
        toggleButtons(true);
        btnRestart.classList.remove('hidden');
    } else if (hunger < 30 || happiness < 30 || energy < 30) {
        petAvatar.className = "pet sad";
        petStatusText.textContent = "Мне плохо! Нужен уход! 😟";
    } else {
        petAvatar.className = "pet normal";
        petStatusText.textContent = "Я в порядке! 😊";
    }
}

// Включение/выключение игровых кнопок
function toggleButtons(disabled) {
    btnFeed.disabled = disabled;
    btnPlay.disabled = disabled;
    btnSleep.disabled = disabled;
}

// Функция "тика" времени (ухудшение состояния)
function gameTick() {
    if (!isAlive) return;

    // Каждую секунду отнимаем очки
    hunger = Math.max(0, hunger - 3);
    happiness = Math.max(0, happiness - 2);
    energy = Math.max(0, energy - 1.5);

    // Проверка на смерть
    if (hunger === 0 || happiness === 0 || energy === 0) {
        isAlive = false;
        clearInterval(gameInterval);
    }

    updateUI();
}

// Функции-действия (обработчики кликов)
btnFeed.addEventListener('click', () => {
    hunger = Math.min(100, hunger + 20);
    energy = Math.max(0, energy - 5); // Поел — немного устал
    updateUI();
});

btnPlay.addEventListener('click', () => {
    happiness = Math.min(100, happiness + 25);
    hunger = Math.max(0, hunger - 10);   // Поиграл — проголодался
    energy = Math.max(0, energy - 15);   // Поиграл — устал
    updateUI();
});

btnSleep.addEventListener('click', () => {
    energy = Math.min(100, energy + 40);
    hunger = Math.max(0, hunger - 15);   // Пока спал — проголодался
    updateUI();
});

// Перезапуск игры
btnRestart.addEventListener('click', () => {
    hunger = 100;
    happiness = 100;
    energy = 100;
    isAlive = true;
    
    btnRestart.classList.add('hidden');
    toggleButtons(false);
    initGame();
});

// Запуск игры
function initGame() {
    updateUI();
    gameInterval = setInterval(gameTick, 1000); // Тик каждую 1 секунду
}

initGame();