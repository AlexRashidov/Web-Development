function powerAndMod(num, pow) {
    const result = Math.pow(num, pow);
    const mod = result % 2;
    console.log(`${num} в степени ${pow} = ${result}, остаток от деления на 2 = ${mod}`);
    return { result, mod };
}

powerAndMod(3, 4); // 81, остаток 1
powerAndMod(2, 3); // 8, остаток 0