// Функция конструктор Person
function Person(height, weight, age) {
    this.height = height;
    this.weight = weight;
    this.age = age;
}

// Добавляем методы через prototype
Person.prototype.walk = function() {
    console.log('человек идет');
};

Person.prototype.sit = function() {
    console.log('человек сидит');
};

// Добавляем свойство birthYear через prototype
Person.prototype.birthYear = new Date().getFullYear() - this.age;

// Создаем два объекта
const person1 = new Person(180, 75, 25);
const person2 = new Person(165, 60, 30);

// Проверяем методы
person1.walk(); // человек идет
person2.sit();  // человек сидит

// Проверяем свойство birthYear
console.log(person1.birthYear); // год рождения