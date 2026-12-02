console.log("SECTION 1 - forEach");


console.log("1: Print Array Elements");

let students = ["Arun", "Meera", "Rahul", "Anu", "John"];

students.forEach(function(name) {
    console.log(name);
});

console.log("");



console.log("2: Print Numbers with Index");

let numbers = [10, 20, 30, 40, 50];

numbers.forEach(function(number, index) {
    console.log("Index " + index + ": " + number);
});

console.log("");



console.log("3: Calculate Total Marks");

let marks = [80, 75, 90, 85, 70];
let total = 0;

marks.forEach(function(mark) {
    total = total + mark;
});

console.log("Total Marks: " + total);

console.log("");




console.log("4: Print Even Numbers");

let evenNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

evenNumbers.forEach(function(number) {
    if (number % 2 === 0) {
        console.log(number);
    }
});

console.log("");




console.log("5: Display Products");

let products = ["Laptop", "Mobile", "TV", "Keyboard", "Mouse"];

products.forEach(function(product, index) {
    console.log((index + 1) + ". " + product);
});

console.log("");




console.log("SECTION 2 - map");





console.log("6: Double the Numbers");

let numbers6 = [2, 4, 6, 8, 10];

let doubled = numbers6.map(function(number) {
    return number * 2;
});

console.log(doubled);

console.log("");




console.log("7: Square the Numbers");

let numbers7 = [1, 2, 3, 4, 5];

let squared = numbers7.map(function(number) {
    return number * number;
});

console.log(squared);

console.log("");




console.log("Task 8: Convert Names to Uppercase");

let students8 = ["Arun", "Meera", "Rahul", "Anu", "John"];

let uppercaseNames = students8.map(function(name) {
    return name.toUpperCase();
});

console.log(uppercaseNames);

console.log("");





console.log("9: Add Tax to Prices");

let prices = [100, 200, 300, 400];

let taxPrices = prices.map(function(price) {
    return price + (price * 10 / 100);
});

console.log(taxPrices);

console.log("");



console.log("10: Convert Temperatures");

let celsius = [0, 10, 20, 30, 40];

let fahrenheit = celsius.map(function(temperature) {
    return (temperature * 9 / 5) + 32;
});

console.log(fahrenheit);

console.log("");





console.log("SECTION 3 - filter");




console.log("11: Filter Even Numbers");

let numbers11 = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    11, 12, 13, 14, 15, 16, 17, 18, 19, 20
];

let filteredEven = numbers11.filter(function(number) {
    return number % 2 === 0;
});

console.log(filteredEven);

console.log("");




console.log("12: Filter Numbers Greater Than 50");

let numbers12 = [10, 65, 30, 80, 45, 90, 20];

let greaterThan50 = numbers12.filter(function(number) {
    return number > 50;
});

console.log(greaterThan50);

console.log("");




console.log("13: Filter Passing Students");

let marks13 = [35, 80, 45, 90, 25, 70];

let passingMarks = marks13.filter(function(mark) {
    return mark >= 40;
});

console.log(passingMarks);

console.log("");




console.log("14: Filter Long Names");

let names = ["Arun", "Meera", "Rahul", "Abhishek", "Anjali", "John"];

let longNames = names.filter(function(name) {
    return name.length > 5;
});

console.log(longNames);

console.log("");


