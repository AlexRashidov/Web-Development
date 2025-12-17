const products = [
    { id: 3, price: 200 },
    { id: 4, price: 900 }
];

products.forEach(product => {
    product.price = product.price * 0.85; // уменьшаем на 15%
});

console.log(products);