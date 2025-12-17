const person = {
    name: '',
    surname: '',
    age: 0,
    greet() {
        console.log(`Привет ${this.name} ${this.surname}, возрастом ${this.age} лет`);
    }
};

function createPerson(name, surname, age) {
    person.name = name;
    person.surname = surname;
    person.age = age;
    person.greet();
}

createPerson('Иван', 'Иванов', 17); // Привет Иван Иванов, возрастом 17 лет