const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware для статических файлов
app.use(express.static(path.join(__dirname, 'public')));

// Маршрут для главной страницы
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Маршрут для страницы "О нас"
app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

// Маршрут для страницы "Контакты"
app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// Дополнительный маршрут с JSON ответом
app.get('/api/info', (req, res) => {
    res.json({
        server: 'Express.js Server',
        version: '1.0.0',
        status: 'running',
        timestamp: new Date().toISOString(),
        endpoints: ['/', '/about', '/contact', '/api/info']
    });
});

// Обработка 404 ошибки
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`✅ Сервер запущен на http://localhost:${PORT}`);
    console.log('📄 Доступные маршруты:');
    console.log(`   - Главная: http://localhost:${PORT}/`);
    console.log(`   - О нас: http://localhost:${PORT}/about`);
    console.log(`   - Контакты: http://localhost:${PORT}/contact`);
    console.log(`   - API информация: http://localhost:${PORT}/api/info`);
});