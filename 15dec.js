// primitve data types
// 1 BigInt
const bigIntValue = 1234567890123456789012345678901234567890n;
console.log(`BigInt value: ${bigIntValue}`);

// 2 Symbol
const symbolValue = Symbol('mySymbol');
console.log(symbolValue);

//non primitive data types
// 1 Object
const person = {
    name: "Likith", 
    age: 22,
    course: "JavaScript"
};
console.log(person);
console.log(person.name);

// 2 Array
const fruits = ["Apple", "Banana", "Mango", "Orange"];
console.log(fruits);
console.log(fruits[0]);
console.log(fruits[2]);

// 3 Function
function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet("Likith"));

// parseInt and parseFloat
const num1 = parseInt("123");
console.log(`Parsed integer: ${num1+45}`);
const num2 = parseFloat("123.45");
console.log(`Parsed float: ${num2+45.51}`);

// operators
const a = 10;
const b = 20;
console.log(`Addition: ${a + b}`);
console.log(`Subtraction: ${a - b}`);
console.log(`Multiplication: ${a * b}`);
console.log(`Division: ${a / b}`);
console.log(`Modulus: ${a % b}`);

// assignment operators
let c = 10;
c += 5; // c = c + 5
console.log(`c after += 5: ${c}`);
c -= 3; // c = c - 3
console.log(`c after -= 3: ${c}`);
c *= 2; // c = c * 2
console.log(`c after *= 2: ${c}`);
c /= 4; // c = c / 4
console.log(`c after /= 4: ${c}`);
c %= 3; // c = c % 3
console.log(`c after %= 3: ${c}`);          

//comparison operators
const x = 10;
const y = 20;
console.log(`x == y: ${x == y}`);       
console.log(`x != y: ${x != y}`);
console.log(`x === y: ${x === y}`);     
console.log(`x !== y: ${x !== y}`);     
console.log(`x > y: ${x > y}`);
console.log(`x < y: ${x < y}`);
console.log(`x >= y: ${x >= y}`);
console.log(`x <= y: ${x <= y}`);

//logical operators
const p = true; 
const q = false;
console.log(`p && q: ${p && q}`); // logical AND
console.log(`p || q: ${p || q}`); // logical OR
console.log(`!p: ${!p}`); // logical NOT


// conditional statements
const age = 18;
if (age >= 18) {
    console.log("You are eligible to vote.");
} else {
    console.log("You are not eligible to vote.");
}

// switch statement
const person1 = "student";
switch (person1) {
    case "student":
        console.log("You are a student.");
        break;
    case "teacher":
        console.log("You are a teacher.");
        break;
    default:
        console.log("You are neither a student nor a teacher.");
}


// loops
// for loop
for (let i = 0; i < 5; i++) {
    console.log(`For loop iteration: ${i}`);
}
//console.log(i); // This will throw an error because i is block scoped and not accessible outside the loop

// while loop
let j = 0;
while (j < 5) {
    console.log(`While loop iteration: ${j}`);
    j++;
}

// do-while loop
let k = 0;
do {
    console.log(`Do-While loop iteration: ${k}`);
    k++;
} while (k < 5){
    console.log(`Do-While loop iteration: ${k}`);
}

// map  and filter methods
let numbers = [1, 2, 3, 4, 5];

let result = numbers.map(function(num) {
    return num * num;
});

console.log(result);

// filter method

let evenNumbers = numbers.filter(function(num) {
    return num % 2 === 0;
});
console.log(evenNumbers);


//arrow functions
const add = (a, b) => a + b;
console.log(`Arrow function result: ${add(5, 10)}`);
