console.log("the total of 24, 56,76,98,27,87,37 is:");
let y = [24, 56,76,98,27,87,37];
let total =0;
for (let i = 0; i < y.length; i++) {
    total += y[i];
}
console.log(total);

console.log("the even numbers from 1 to 10 are:");
for (let i = 2; i<= 10; i+=2) {
    console.log(i);
}   

console.log("the numbers from 10 to 1 are:");
for (let v = 10; v >= 1; v--) {
    console.log(v);
}

console.log("the multiples of 5 are:");
for (let a = 5; a <= 50; a += 5) {
    console.log(a);
}

console.log("the average of 24, 56,76,98,27,87,37 is:");
let x = [24, 56,76,98,27,87,37];
let averageTotal = 0;
for (let e = 0; e < x.length; e++) {
    averageTotal += x[e];
}
let average = averageTotal / x.length;
console.log(average);

console.log("the sum of even numbers from 1 to 100 are:");
let evenSum = 0;
for (let i = 2; i <= 100; i += 2) {
    evenSum += i;
}
console.log(evenSum);