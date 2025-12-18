

// Или более наглядный вариант:
function printWithDelay(count) {
    for (let i = 1; i <= count; i++) {
        setTimeout(() => {
            console.log(`Повторение ${i}`);
        }, i * 1000);
    }
}
printWithDelay(5);