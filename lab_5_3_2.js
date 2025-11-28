a = Number(prompt("Введите любое целое положительное число"))
if (a < 0 || (a % 1 !== 0)){
    alert("Число не положительное или нецелое")
}
else {
    for (let i = 0; i <= a; i++) {
        if (i % 2 === 0) {
            console.log(i)
        } else {
            continue;
        }

    }
}