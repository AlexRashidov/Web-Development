function NumberArray(arr) {
    this.numbers = arr;

    this.getsum = function() {
        let sum = 0;
        for (let i = 0; i < this.numbers.length; i++) {
            sum += this.numbers[i];
        }
        console.log(`Сумма массива: ${sum}`);
        return sum;
    };
}

const numObj = new NumberArray([10, 20, 30, 40]);
numObj.getsum(); // Сумма массива: 100