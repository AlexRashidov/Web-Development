// mathModule.js
function power(base, exponent) {
    return Math.pow(base, exponent);
}

function squareRoot(number) {
    return Math.sqrt(number);
}

function factorial(n) {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;

    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

module.exports = { power, squareRoot, factorial };