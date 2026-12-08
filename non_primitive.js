// object datatypes
const person = {
    firstName: "john",
    lastName: "peter"
}
person.firstName = "andrew";
person.age = 25;
console.log(person.firstName); // andrew

const newPerson = {
    firstName: "joe",
    lastName: "nwatu"
}
console.log(newPerson.firstName); // joe


// array datatypes
const numbers = [1, 2, 3, 4, 5];
numbers.push(6);
console.log(numbers); // [1, 2, 3, 4, 5, 6]


// operators
let x = 10;
let y = 5;

// arithmetic operators
console.log(x + y);
const sumNumbers = 3 + 6;
console.log(sumNumbers); // 9

// modulus operator
const remainder = 10 % 3;
console.log(remainder); // 1

// exponential operator
const power = 2 ** 3;
console.log(power); // 8

// increment and decrement operators
let a = 5;
a++;
console.log(a); // 6


let count = 0;
count++;
console.log(count); // 1

// decrement operator
count = 10;
count--;
console.log(count); // 9

// assignment operators
let z = 10;
z += 5; // "+=" is equivalent to z = z + 5
console.log(z); // 15

// addition assignment operator
let m = 20;
m += 10;
console.log(m); // 30

// subtraction assignment operator
let n = 15;
n -= 5;
console.log(n); // 10

// multiplication operator
let p = 4;
p *= 3;
console.log(p); // 12

// modulus assignment operator
let q = 10;
q %= 3;
console.log(q); // 1

// logical operators
let isTrue = true;
let isFalse = false;
console.log(isTrue && isFalse); // false   //&& = AND
console.log(isTrue && isTrue); // true    //&& = AND
console.log(isTrue || isFalse); // true    //|| = OR
console.log(isFalse || isFalse); // false    //|| = OR
console.log(!isTrue); // false   //! = NOT
console.log(!isFalse); // true   //! = NOT

console.log(isTrue && !isFalse); // true   //&& = AND, ! = NOT
console.log( 500|| (12*5));

// 
"creating a string"
let name = "John";
let greeting = "Hello, " + name + "!";

'single quotes'
let country = 'NIgeria';


`backticks`
let city = `Lagos`;
let welcomeMessage = `Welcome to ${city}!`;
console.log(welcomeMessage);

"template literals"
let age = 30;
let message = `I am ${age} years old.`;
console.log(message); // I am 30 years old.

// concatenation
let firstName = `micahel`;
let lastName = `nwatu`
console.log(firstName +" " +lastName)
let info = ` my name is ${firstName} ${lastName}`
console.log(info)
console.log(`my name is ${firstName} ${lastName} `)

const test1 = `hello`;
const test2 = `world`;
const test3 = test1.concat(` `, test2);

console.log(test3.length); 
console.log(test3.includes(`world`)); 
console.log(test3.indexOf(`r`)); 

let sentence = `The quick brown fox jumps over the lazy dog.`;
console.log(sentence.replace(`fox`, `cat`));
let sentence2 = `I like cats.`;
//console.log(sentence2.replaceAll(`I like cats`, `dogs`));
console.log(sentence2.replaceAll(`dogs`));


const user = "Alice";
const items = 5;
const item = 75;
const message2 = `hello, ${user}! You have ${items} items. The total cost is $${item}.`;
console.log(message2);

// trim
let text = "   Hello, World!   ";
let trimmedText = text.trim();
console.log(trimmedText); // "Hello, World!"

// split
let fruits = "apple, banana, cherry";
let fruitArray = fruits.split(", ");
console.log(fruitArray); // ["apple", "banana", "cherry"]

// toUpperCase and toLowerCase
let lowerCaseText = "hello";
let upperCaseText = lowerCaseText.toUpperCase();
console.log(upperCaseText); // "HELLO"

// charAt
let str = "Hello";
let char = str.charAt(1);
console.log(char); // "e"