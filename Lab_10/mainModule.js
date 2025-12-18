// mainModule.js
const serverModule = require('./serverModule.js');
const mathModule = require('./mathModule.js');

async function runAllFunctions() {
    console.log('=== Запуск всех функций из модулей ===\n');

    // Используем функции из mathModule
    console.log('1. Математические операции:');
    console.log(`  2 в степени 3 = ${mathModule.power(2, 3)}`);
    console.log(`  Квадратный корень из 16 = ${mathModule.squareRoot(16)}`);
    console.log(`  Факториал 5 = ${mathModule.factorial(5)}`);

    // Используем функцию из serverModule
    console.log('\n2. Получение данных с сервера:');
    try {
        const userData = await serverModule.fetchUserData();
        console.log('  Данные пользователя:');
        console.log(`  ID: ${userData.id}`);
        console.log(`  Имя: ${userData.name}`);
        console.log(`  Email: ${userData.email}`);
        console.log(`  Компания: ${userData.company}`);
    } catch (error) {
        console.error('  Ошибка при получении данных:', error.message);
    }

    console.log('\n=== Все функции выполнены ===');
}

// Запуск
runAllFunctions();