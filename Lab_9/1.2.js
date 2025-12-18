// Генерация случайного числа
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Запуск интервала
const intervalId = setInterval(() => {
    const randomNum = getRandomNumber(1, 100);
    console.log(`Случайное число: ${randomNum}`);
}, 2000); // Каждые 2 секунды

// Остановить через 10 секунд
setTimeout(() => {
    clearInterval(intervalId);
    console.log('Генерация остановлена');
}, 10000);