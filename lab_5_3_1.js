a = Number(prompt("Введите любое положительное число"));
let sum = 0;
if (a < 0 || (a % 1 !== 0)) {
    alert("Число не положительное или нецелое")
}
else{
    for (let i = 1; i <= a; ++i ){
        sum += i;
    }
}
console.log(sum);