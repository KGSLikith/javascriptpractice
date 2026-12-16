
let num1 = 20;
let num2 = 10;
let operator = "+";

function addition(a, b) {
    return a + b;
}

function subtraction(a, b) {
    return a - b;
}

function multiplication(a, b) {
    return a * b;
}

function division(a, b) {
    if (b === 0) {
        return "Cannot divide by zero";
    } else {
        return a / b;
    }
}

function calculator(a, b, operator) {

    let result;

    if (operator === "+") {
        result = addition(a, b);
    }
    else if (operator === "-") {
        result = subtraction(a, b);
    }
    else if (operator === "*") {
        result = multiplication(a, b);
    }
    else if (operator === "/") {
        result = division(a, b);
    }
    else {
        result = "Invalid operator";
    }

    return result;
}

let answer = calculator(num1, num2, operator);

console.log("First Number:", num1);
console.log("Second Number:", num2);
console.log("Operator:", operator);
console.log("Result:", answer);
