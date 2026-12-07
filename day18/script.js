//Task 1: Arithmetic

let a = 17 ;
let b=5;
console.log("Addition: ", a+b);
console.log("Subtraction: ", a-b);
console.log("Multiplication: ", a*b);
console.log("Division: ", a/b);
console.log("Modulus:", a % b);       
console.log("Exponent:", a ** b);
// Check 10 numbers even or odd
for (let n = 1; n <= 10; n++) {
    console.log(n, n % 2 === 0 ? "Even" : "Odd");
}

// Task 2: Increment
let count = 5;

console.log(count++); 
console.log(++count); 
console.log(count--); 

console.log(count++); 
console.log(++count); 

// TASK 3: ASSIGNMENT OPERATORS
let total = 100;

total += 20;
console.log(total); 

total -= 10;
console.log(total); 

total *= 2;
console.log(total); 

total /= 4;
console.log(total); 

total %= 7;
console.log(total);

//Task 4: PRECEDENCE
console.log(2 + 3 * 4);    
console.log((2 + 3) * 4);  
console.log(10 - 4 - 3);   
console.log(2 ** 3 ** 2);  
console.log(10 / 2 * 5);   
console.log(8 % 3 * 2); 
// Multiplication has higher precedence than addition.
// Exponentiation is evaluated right to left.

//Task 5:  COMPARISON
console.log(5 == "5");          
console.log(5 === "5");         
console.log(0 == false);        
console.log(0 === false);       
console.log(null == undefined); 
console.log(null === undefined);
console.log(NaN === NaN);       
console.log("apple" < "banana");
console.log("10" < "9");        
console.log(10 < 9);     

//Task 6: LOGICAL OPERATORS AND FALSY VALUES
let age = 20;
let hasId = true;

console.log(age >= 18 && hasId); 
console.log(age < 18 || hasId);   
console.log(!hasId);             

console.log("" || "Guest");  
console.log(0 || 10);        
console.log(0 ?? 10);        
console.log(null ?? "none"); 

// Boolean conversion

console.log(Boolean(false));   
console.log(Boolean(0));          
console.log(Boolean(""));   
console.log(Boolean(null));        
console.log(Boolean(undefined));  
console.log(Boolean(NaN));         
console.log(Boolean("0"));         
console.log(Boolean(" "));        
console.log(Boolean([]));          
console.log(Boolean({}));          
// Falsy values: false, 0, "", null, undefined, NaN.
// Task 7:TYPE CONVERSION
console.log(Number(""));          
console.log(Number(" 42 "));      
console.log(Number("42px"));      
console.log(parseInt("42px"));    
console.log(parseFloat("3.14abc")); 
console.log(Number(true));        
console.log(Number(null));        
console.log(Number(undefined));   

console.log("5" + 3);       
console.log("5" - 3);       
console.log("5" * "2");    
console.log(true + 1);

//Task 8: MATH AND NUMBERS
console.log(Math.round(4.5));       
console.log(Math.floor(4.9));       
console.log(Math.ceil(4.1));        
console.log(Math.trunc(-4.9));      
console.log(Math.max(3, 9, 1));     
console.log(Math.sqrt(81));         
console.log(Math.abs(-7));

for (let i = 1; i <= 5; i++) {
    let randomNumber = Math.floor(Math.random() * 10) + 1;
    console.log("Random number:", randomNumber);
}

console.log((3.14159).toFixed(2));        // "3.14"
console.log(typeof (3.14159).toFixed(2));
//Task 9: TEMPLATE LITERALS

let studentName = "Asha";
let studentAge = 20;
let city = "Pune";
//using concatenation
console.log(
    "My name is " + studentName +
    ", I am " + studentAge +
    " years old and I live in " + city + "."
);
// Using template literal
console.log(
    `My name is ${studentName}, I am ${studentAge} 
    years old and I live in ${city}.`
);
// Next year
console.log(`Next year I will be ${studentAge + 1} years old.`);

// Multi-line address
let address = `
Asha Sharma
Pune, Maharashtra
India
`;

console.log(address);

// TASK 10: STRING METHODS
const str="Javascript is fun";
const text=str.trim();
console.log("Before Trim: ",str.length);
console.log("After Trim: ",text.length);
console.log(text.slice(0, 10));          // JavaScript
console.log(text.slice(-3));             // Fun
console.log(text.indexOf("is"));         // 11
console.log(text.includes("Fun"));       // true
console.log(text.startsWith("Java"));    // true
console.log(text.endsWith("Fun"));       // true
console.log(text.replace("Fun", "Awesome"));
console.log(text.split(" "));
console.log("Ha".repeat(3));             // HaHaHa

console.log(text); 

//Task 11: PATTERNS
// (a) Fix the name
let name = " aSHA ";

let correctName = name.trim().toLowerCase();

correctName = correctName.charAt(0).toUpperCase() + correctName.slice(1);

console.log(correctName); 
//(b) Mask phone number
let phone = "9876543210";
let correct = phone.slice(0, 2) + "XXXXXX" + phone.slice(-2);
console.log(correct);
// (c) Invoice number
let invoiceNumber = 27;

let invoice = "INV-00" + invoiceNumber;

console.log(invoice);

//Task 12: Debug Challenge
//const a = 10;
//const b = 5;
//console.log(a + b);
//console.log(a == 10);
//const userName = asha ;
//userName.toUpperCase();
//console.log(Hello + userName.trim);
//const percent = 45.678;
//console.log(percent.toFixed(2) + 1);
//console.log(0.1 + 0.2 === 0.3);
//console.log(It;s&quot; + &#039; a &quot;test&quot;&#039; + &#039;don&#039;t&#039;);

// Mistake 1: String + number causes concatenation.
// Mistake 2: == allows type conversion.
// Mistake 3: toUpperCase() returns a new string.
// Mistake 4: trim is a method and needs parentheses.
// Mistake 5: toFixed() returns a string.
// Mistake 6: Floating-point precision issue.
// 0.1 + 0.2 is not exactly equal to 0.3.
// Mistake 7: Incorrect quote usage.