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

   