// Var variable practice


var age=25;
console.log(age);


var name="John";
console.log(name);

var age = 30;
console.log(age);

if(age > 18) {
    age=12;
    console.log(age);
    console.log("You are an adult.");
    console.log(age);
}


if(age > 18) {
    console.log(age);
    console.log("You are an adult.");
    console.log(age);
}


else{
    console.log(`You are not an adult. Your age is ${age}.`);
}

// var variable type  can be reassigned and redeclared within its scope. In the above code,
//  the variable `age` is declared with `var` and can be reassigned within the if block. 
// However, it is important to note that `var` has function scope, which means that the
//  variable `age` declared inside the if block will affect the outer `age` variable as well.



// let  variable practice
let age1=25;
console.log(age1);

let age1 = 30;
console.log(age1); // This will throw an error because age1 has already been declared with let


if(age1 > 18) {
    age1=12;
    console.log(age1);
    console.log("You are an adult.");
    console.log(age1);
}

if(age1 > 18) {
    let age1 = 12; // This will throw an error because age1 has already been declared with let in the same scope
    console.log(age1);
    console.log("You are an adult.");
    console.log(age1);
}

// in let the above code, the variable `age1` is declared with `let`, 
// which means it can be reassigned but cannot be redeclared within the same scope. 
// The second declaration of `age1` will throw an error because it has already been declared with `let`.



// const variable practice
const age2=25;
console.log(age2);


if(age2 > 18) {
    age2=12;    // This will throw an error because age2 is a constant and cannot be reassigned
    console.log(age2);
    console.log("You are an adult.");
    console.log(age2);
}


// const cannot be reassigned or redeclared within its scope.
//  In the above code, the variable `age2` is declared with `const`, which means it cannot be reassigned. 
//  Attempting to reassign `age2` will throw an error.


// writing for loop with var
var number =5;
for (var i=1;i<number;i++){
    console.log(i);
}
console.log(`after for loop i value: ${i}`); // This will print 5 because var has function scope and i is accessible outside the loop


// var hoisting example
console.log(a);
var a = 199;
console.log(a);

// let hoisting example
console.log(b);
let b = 200;        
console.log(b); // This will throw an error because let does not hoist the variable to the top of its scope(reference error

//const hoisting example
console.log(c);
const c = 300;        
console.log(c); // This will throw an error because const does not hoist the variable to the top of its scope(reference error)


//creating an object using const
const student = {
    name: "Likith",
    age: 22,
    course: "JavaScript",
    city: "Hyderabad"
};

console.log(student);


// modifying the properties of the object
student.city = "Visakhapatnam"; // This is allowed because we are modifying the property of the object, not reassigning the variable
console.log(student);


//creating an array using const
const numbers = [1, 2, 3, 4, 5];
console.log(numbers);


// modifying the elements of the array  
numbers.push(6); // This is allowed because we are modifying the elements of the array, not reassigning the variable
console.log(numbers)

// practice string length
const message = "Hello, World!";
console.log(`The length of the message is: ${message.length}`); // This will print the length of the string

// uppercase and lowercase
console.log(`Uppercase: ${message.toUpperCase()}`); // This will print the string in uppercase
console.log(`Lowercase: ${message.toLowerCase()}`); // This will print the string in lowercase

//trim
const message1 = "   Hello,World!   ";
console.log(`Trimmed message: ${message1.trim()}`); // This will print the string without leading and trailing whitespace

//includes
console.log(`Includes "World": ${message.includes("Worlds")}`); // This will print true if the string contains "World"

//slice
console.log(`Slice: ${message.slice(0, 5)}`); // This will print the substring from index 0 to 5 (not including 5)


//template literals
let name = "Likith";
let age = 22;
let course = "JavaScript";

let message5 = `My name is ${name}. I am ${age} years old. I am learning ${course}.`;

console.log(message5);


// primitive data types in javascript
// 1. String
let name1 = "Likith";
console.log(name1);
console.log(typeof name1);

// 2. Number
let age1 = 22;
console.log(age1);
console.log(typeof age1);

// 3. Boolean
let isStudent = true;
console.log(isStudent);
console.log(typeof isStudent);

// 4. Undefined
let salary;
console.log(salary);
console.log(typeof salary);

// 5. Null
let address = null;
console.log(address);
console.log(typeof address);

// array
const fruits = ["Apple", "Banana", "Mango", "Orange"];

console.log(fruits);
console.log(fruits[0]);
console.log(fruits[2]);
fruits.push("Grapes");
console.log(fruits);
fruits.pop();
console.log(fruits);