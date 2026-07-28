const data = require('fs').readFileSync(0, 'utf8').trim();
let number = parseInt(data, 10);

console.log(number + " x 1 = " + number * 1);
console.log(number + " x 2 = " + number * 2);
console.log(number + " x 3 = " + number * 3);
console.log(number + " x 4 = " + number * 4);
console.log(number + " x 5 = " + number * 5);
console.log(number + " x 6 = " + number * 6);
console.log(number + " x 7 = " + number * 7);
console.log(number + " x 8 = " + number * 8);
console.log(number + " x 9 = " + number * 9);
console.log(number + " x 10 = " + number * 10);
