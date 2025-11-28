let a_str = prompt("Введите любое число a ")
let b_str = prompt("Введите любое число b ")
a = Number(a_str)
b = Number(b_str)
if (a >= 0 && b >= 0) {
    console.log(a - b)
}
else if (a < 0 && b < 0) {
    console.log(a * b)
}
else if ((a * b) < 0 || (b * a) < 0){
    console.log(a + b)
}
