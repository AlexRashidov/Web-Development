function Car(year, brand, price) {
    this.year = year;
    this.brand = brand;
    this.price = price;

    this.getprice = function() {
        console.log(`Цена машины ${this.brand} ${this.year} года: ${this.price}`);
    };
}

const myCar = new Car(2025, 'BMW', 89000000);
myCar.getprice(); // Цена машины BMW 2025 года: 89000000