let result = {
    salary: [
        { name: "ivan", salary: 122000, department: "web" },
        { name: "Semen", salary: 130000, department: "backend" },
        { name: "Alena", salary: 110000, department: "seo" },
        { name: "Vera", salary: 140000, department: "devops" }
    ]
};

function sumSalaries(obj) {
    let total = 0;
    for (let emp of obj.salary) {
        total += emp.salary;
    }
    console.log(`Общая зарплата: ${total}`);
    return total;
}

const totalSalary = sumSalaries(result); // Общая зарплата: 502000