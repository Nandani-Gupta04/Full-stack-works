// TASK 1: Hello JavaScript

console.log("Hello, JavaScript!");
console.info("This is an information message.");
console.warn("This is a warning message.");
console.error("This is an error message.");

// TASK 2: Script placement and defer
console.log(document.querySelector("h1"));

//Task 3: let and const
let studentName="Nandani";
let age = 20;
let isStudent = true;
console.log(studentName);
console.log(age);
console.log(isStudent);
// studentName = "Riya";

//Task 4: undefined
let score;

console.log(score);

score = 10;
console.log(score);

let mentor = null;

console.log(mentor);
// undefined means a variable has been declared but has no assigned value.
// null means an intentional absence of a value.

//Task 5: typeof
let myString = "JavaScript";
let myNumber = 100;
let myBoolean = true;
let myUndefined;
let myNull = null;

console.log(typeof myString);     
console.log(typeof myNumber);     
console.log(typeof myBoolean);    
console.log(typeof myUndefined);  
console.log(typeof myNull);

//Task 6: Number quirks
console.log(0.1 + 0.2);           // 0.30000000000000004
console.log(10 / 0);              // Infinity
console.log("abc" * 2);           // NaN
console.log(Number("42"));        // 42
console.log(Number("hello"));     // NaN
console.log(typeof NaN);          // number

//Task 7: Strings
let firstString = "Hello";
let secondString = 'World';
let thirdString = "It's JavaScript";

console.log(firstString);
console.log(secondString);
console.log(thirdString);

let firstName = "Asha";
let lastName = "Sharma";

let fullName = firstName + " " + lastName;

console.log(fullName);
console.log(fullName.length);

console.log("5" + 3);  // 53
console.log("5" - 3);  // 2

// Task 8: Naming Rules
// Invalid variable names:
// 1stName   - Cannot start with a number.
// first-name - Hyphen is not allowed in variable names.
// let       - Reserved JavaScript keyword.

// Valid variable names:

let firstNameValid = "Asha";
let _count = 10;
let $price = 500;

console.log(firstNameValid, _count, $price);

// Task 9: prompt
let userAge = prompt("Enter your age:");

console.log(typeof userAge);

let convertedAge = Number(userAge);

console.log(typeof convertedAge);

let birthYear = 2026 - convertedAge;

console.log("Your birth year is:", birthYear);

// Task 10: Debug challenge

//const studentName = "Asha";
//let age = 20;
// Mistake 1: Duplicate declaration of age.
//let age = 25;
//const city = "Pune";
// Mistake 2: Reassigning a const variable.
//city = "Delhi";
//let 2ndCourse = "Node"; // Mistake 3: Variable name cannot start with a number.
//let isStudent = true; // Mistake 4: Boolean must be lowercase.
//console.log("Name: " + nme);// Mistake 5: Incorrect variable name 
//console.Log("City:  "+ city);
