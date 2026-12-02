const products = [
    {
        id: 1,
        name: "laptop",
        price: 50000,
        category: "electronics",
        stock: 10,
    },
    {
        id: 2,
        name: "mobile",
        price: 20000,
        category: "electronics",
        stock: 20,
    },
    {
        id: 3,
        name: "keyboard",
        price: 1000,
        category: "electronics",
        stock: 50,
    }, 
    {
        id: 4,
        name: "chairs",
        price: 1500,
        category: "furniture",
        stock: 1,
    }
];

products.forEach((product) => {
    console.log(product);
});

const names = products.map((product) => product.name);
console.log(names);

const result = products.filter((product) => product.price > 5000);
console.log(result);

const result2 = products.find((product) => product.id === 2);
console.log(result2);

const result3 = products.filter((product) => product.stock < 10);
console.log(result3);
