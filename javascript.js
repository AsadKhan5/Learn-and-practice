// JavaScript
// 🚀 JavaScript Complete Roadmap (Beginner → Expert)
// 🟢 1. Basics of JavaScript (Foundations)

// Ques: What is JavaScript, how it runs (browser + Node.js) <<=============

// Answer:
// javascript is a high level interpreted programming language that primarly used as scripting langauage for web pages but after the node js
//  it can be used outside the browser also
// like on serverside development, desktop and mobile application development etc. it is a prototype based ( object can inherit properties of
//  other object directly)
//   multi paradigm language (that supports object oriented programming , functional programming and event driven programming) and it is event
//  driven language (it uses events to trigger the code block)

// One object inherits from another(prototype based inheritance)

// const animal = { eats: true };
// const rabbit = Object.create(animal);
// console.log(rabbit.eats);

// oops and class based
// class Car {
//   drive() {
//     console.log('Vroom!');
//   }
// }
// const myCar = new Car();
// myCar.drive();

// functional programming
// const numbers = [1, 2, 3];
// const doubled = numbers.map((n) => n * 2);
// console.log(doubled);

// event driven programming
// document.getElementById('btn').addEventListener('click', () => {
//   alert('Button clicked!');
// });

// Variables (var, let, const)

//var .functional scope(non-block scope) .can be redeclared and updated .hoisted to the top of the function or global scope
// (not initialized until code runs)

// let .block scope only exist inside {} .can be updated but not redeclared in the same scope 
// let variables are hoisted but not initialized, and accessing them before declaration results in a Temporal Dead Zone error.

// const  .block scope only exist inside {} .cannot be updated or redeclared .not hoisted (must be initialized at declaration)

// Question: Data Types (string, number, boolean, null, undefined, symbol, bigint)  <<=================

// Answer:
// String: it is a sequence of character stores in double , single or backtick quotes
// Number: it represent both integer and floating point number
// Boolean : it represent true and false
// Null: it represent intentionsl abscence of any object value
// undefined: itrepresent a variable has been declared but not assigned avalue
// BigInt: it represnt numbers larger or smaller the 2^53-1
// symbol: it is a unique and imutable primitive value
// Object: it is a collection of key value pairs

// Operators (arithmetic (+, -, /, *, %, ++, --, **), comparison(==, ===, !==, >, <, >=, <=, !=), logical(&&, ||, !), ternary(?))

// Type Conversion (implicit vs explicit)
// implicit type conversion is the conversion wich is done by javascript engine automatically
let result = "5" + 2;
console.log(result);      // "52"
console.log(typeof result); // string

// let result = "10" - 3;
console.log(result);      // 7
console.log(typeof result); // number

console.log(true + 1);   // 2
console.log(false + 1);  // 1

console.log("5" == 5);   // true


// explicit type conversion is the conversion wich is done by programmer manually using functions like String(), Number(), Boolean()

let num = Number("10");
console.log(num);        // 10
console.log(typeof num); // number
let str = String(123);
console.log(str);        // "123"
console.log(typeof str); // string
let bool = Boolean(1);
console.log(bool);      // true
console.log(typeof bool); // boolean



// Template Literals
//   `Hello, ${name}!`;
//    template literals are the improved way to work with string in js

// 🟡 2. Control Flow

// Conditional Statements (if, else if, switch)

// examples

let marks = 77;
if(marks>=90){
    console.log("A+ grade");
}
else if (marks>=80){
    console.log("A grade");
}
else if (marks>=70){
    console.log("B grade");
}

switch(marks){
    case 90:
        console.log("A+ grade");
        break;
    case 80:
        console.log("A grade");
        break;
    case 70:
        console.log("B grade");
        break;
    default:
        console.log("No grade");
}

// Loops (for, while, do...while)

for(let i=1; i<=5; i++){
    console.log(i);
}

let i=1;
while(i<=5){
    console.log(i);
    i++;
}

do{
    console.log(i);
    i++;
}
while(i<=5);

// Loop control (break, continue)

for(let i=1; i<=10; i++){
    if(i==6){
        break; // it will terminate the loop when i=6
    }
}

for(let i=1; i<=10; i++){
    if(i==6){
        continue; 
    }
}


// 🟡 3. Functions

// Function Declaration vs Function Expression
function greet(){
    console.log("Hello World");
}  // hoisted an can be called before declaration

const greet = function(){
    console.log("Hello World");
} // not hoisted an cannot be called before declaration

// Arrow Functions

const add=(a,b)=>{
    return a+b;
} // no this binding , no argument object, shorter syntax

// They inherit this from the surrounding scope (lexical this) and cannot be used as constructors.

// Parameters & Default Values

function multiplying(a, b=1){
    return a*b;
}


// Rest & Spread Operators

// rest collect the values into an array
function sum(...numbers){
    return numbers.reduce((acc, curr)=> acc+curr, 0);
}

sum(1,2,3,4)

// spread expand the values from an array
const arr = [2,3,4]
const array = [...arr, 5,6,7,8]

// Higher-Order Functions
// a function which uses another function as an argument or return the function 

function higherOrder(fn, a, b){
    return fn(a,b)
}

function diffrence(a,b){
    return a-b ;
}

higherOrder(diffrence, 5,3)

// Callbacks
// a callback is a function which is passed as an argument to other function to call it later after some operation is completed
// and it is for asynchronous operation

function fetchData(callback){
    setTimeout(()=>{
        callback("Data recieved")
    }, 2000)
}

fetchData((data)=>console.log(data))

// 🟠 4. Objects & Arrays

// Objects: keys, values, methods

const user = {
  name: "Asad",
  age: 24,
  greet: function () {
    return `Hello, ${this.name}`;
  }
};


// Object destructuring & shorthand

// const user = {
//   name: "Asad",
//   role: "Developer",
//   experience: 2
// };

// const { name, role } = user;
// console.log(name, role);

// const { name: userName } = user;
// console.log(userName);

// When key and variable name are the same, shorthand can be used.
// let name = "Asad";
// let age = 24;

// const user = { name, age };
// console.log(user);



// Object methods: Object.keys, Object.values, Object.entries

// const user = { name: "Asad", age: 24 };

// Object.keys(user);
// ["name", "age"]

// Object.values(user);
// ["Asad", 24]

// Object.entries(user);
// [["name", "Asad"], ["age", 24]]


// Arrays: push, pop, shift, unshift
// An array is a data structure used to store multiple values in a single variable, accessed by index. it type is object
const fruits = ["apple", "banana", "cherry"];
fruits.push("date");      // adds "date" to the end
fruits.pop();         // removes "date" from the end
fruits.shift();      // removes "apple" from the start
fruits.unshift("mango");  // adds "mango" to the start

// Array methods: map, filter, reduce, forEach, find, some, every, sort

// map : creates a new array by applying a function to each element of the original array
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2); // [2, 4, 6, 8, 10]

// filter : creates a new array with elements that pass a test
const evenNumbers = numbers.filter(num => num % 2 === 0); // [2, 4]

// reduce : reduces the array to a single value by applying a function
const sum = numbers.reduce((acc, curr) => acc + curr, 0); // 15

// forEach : executes a function for each array element
numbers.forEach(num => console.log(num));
// find : returns the first element that satisfies a condition
const firstEven = numbers.find(num => num % 2 === 0); // 2
// some : checks if at least one element satisfies a condition
const hasEven = numbers.some(num => num % 2 === 0); // true
// every : checks if all elements satisfy a condition
const allPositive = numbers.every(num => num > 0);
// sort : sorts the array elements
const sorted = [...numbers].sort((a, b) => b - a); // [5, 4, 3, 2, 1]

// Array & Object cloning (...spread, Object.assign)
// const arr1 = [1, 2, 3];
// const arr2 = [...arr1]; // shallow copy using spread operator 

// const obj1 = { a: 1, b: 2 };
// const obj2 = Object.assign({}, obj1);  shallow copy using Object.assign

// Deep vs Shallow Copy
// shallow copy copies object or array at firds level only but deep copy copies all the levels of object or array

const obj1 = { a: 1, b: { c: 2 } };
const obj2 = { ...obj1 };

obj2.b.c = 5;
console.log(obj1.b.c); // 5 ❗

// for deep copy we can use JSON methods or structuredClone() method
// const obj3 = JSON.parse(JSON.stringify(obj1));
// obj3.b.c = 10
// console.log(obj3.b.c)

// Why is spread not a deep copy?
// 👉 Nested objects still share reference.

// Drawbacks of JSON deep copy?
// 👉 Loses functions, undefined, Date.

// 🟠 5. Strings & Numbers

// String methods (slice, substring, replace, includes, split, trim)
const text = "  JavaScript is Awesome  ";
text.slice(2, 12) // JavaScript
// negative indexes
text.slice(-8, -1); // "Awesom"

text.substring(2, 12); // "JavaScript"
// Similar to slice, but does not support negative indexes.

// replace 
text.replace("Awesome", "Great");
// "  JavaScript is Great  "
// includes
text.includes("is"); // true
// split
text.split(" "); 
// ["", "", "JavaScript", "is", "Awesome", "", ""]

// array.splice(startIndex, deleteCount, item1, item2, ...)

// trim
text.trim(); 
// "JavaScript is Awesome"

// Template literals and string interpolation

// Template literals use backticks (`) to embed variables and expressions.

// let name = "Asad";
// let role = "Developer";

// console.log(`Hello, I am ${name} and I work as a ${role}`);


// Numbers & Math (Math.random, Math.floor, rounding)

Math.random(); // 0.0 → 0.999
Math.floor(4.7); // 4
Math.ceil(4.3); // 5
Math.round(4.5); // 5   

// How to generate a random number in a range?
Math.floor(Math.random() *(max-min+1)) + min;

// Working with dates (Date object)



// 🔵 6. Advanced Functions

// Closures (function inside function, lexical scope)

// a closure is a function that remembers variable from its outer scope even when the function is executed 

function outer(){
    count =0;
    function inner(){
        count ++;
    }
    return inner;
}

const closure = outer();
closure()
closure()

// IIFE (Immediately Invoked Function Expression)
// an IIFE are the function that is executed immediately after it is defined 
// we use it for immediate execution and for reduceing global pollution and avoid globals variables 

(function print(name){
    console.log('print: ', name)
})('Asad');


// Currying
// curring is the technique which takes one argument at a time and return the another function
// until all argument are return

function add(a){
    return function(b){
        return a+b;
    }
}
add(a)(b);

// use for function reusability
// cleaner and more redable 



// Function Composition
// function composition is the technique where output of one function become the input of another function
// and forming the pipelines of function

const addBy2=(a)=>a+2;
const multiplyBy3=(b)=>b*3;

console.log(multiplyBy3(addBy2(3)));

// Pure Functions & Side Effects
// pure function return the same output on same input no modify and apply the side effects 

// side effect is any operation that changes or depends on external state outside the function 

// Memoization
// it is the optimization technique in which function result are chached so repeted calls with the same 
// return the store result instead of recomputing 
// example 

function memoizedAdd(){
    const cache = {};
    return function (num){
        if(num in cache){   
            console.log('Fetching from cache');
            return cache[num];
        }
        else{
            console.log('Calculating result');
            let result = num + 10;
            cache[num] = result;
            return result;
        }
    }
}

const add = memoizedAdd();
add(5); // Calculating result
add(5); // Fetching from cache

// 🔵 7. DOM Manipulation

// Selecting Elements (getElementById, querySelector, querySelectorAll)

// DOM element selection is the process of accessing HTML elements using JavaScript so we can read, modify, or interact with them.
// getElementById()

<p id='title'>Hello world!</p>

const title = document.getElementById('title');
title.textContent = 'Hello JS!'

// querySelector()
// select the first Element that matches the css selector 
{/* <p class="text">Paragraph 1</p>
<p class="text">Paragraph 2</p>

const para = document.querySelector(".text");
console.log(para.textContent); */}

// querySelectorAll 
// Selects all elements that match a CSS selector and returns a NodeList.


// Changing content (innerHTML, textContent, innerText)
// innerhtml
{/* <div id="box"></div>
const box = document.getElementById("box");
box.innerHTML = "<h2>Hello <span>World</span></h2>"; */}

// text content
// textContent sets or returns only text, ignoring HTML tags. 

// innerText
// innerText returns visible text of an element, respecting CSS styles.

// Modifying attributes & styles

// You can change an element’s attributes (like id, src, href) or inline styles dynamically using JavaScript.
{/* <img id="logo" src="logo1.png" alt="Logo"> */}
const logo = document.getElementById("logo");
logo.src = "logo2.png";       // Change image source
logo.setAttribute("alt", "New Logo"); // Change alt text


// Creating, Appending, Removing Elements

// You can dynamically create new DOM elements, append them to the document, or remove existing elements.
// Create a new element
const p = document.createElement("p");
p.textContent = "Hello World";

// Append it to a div
document.getElementById("container").appendChild(p);

// Remove element
p.remove(); // Deletes from DOM


// Event Listeners (addEventListener)
// const btn = document.getElementById("myBtn");

// btn.addEventListener("click", () => {
//   alert("Button clicked!");
// });


// Event Bubbling & Capturing

// Event Bubbling: Event starts from target element → bubbles up to parent elements.
// Event Capturing: Event starts from outermost parent → propagates down to target.

// How to stop propagation of an event?
// event.stopPropagation();


// Event Delegation
// it is the technique of using the single event listner on a parent instead of calling multiple event listner on each child element

// 🟣 8. ES6+ Features

// Modules (import / export)
// Es6 module allow us to break our code into simpler small pieces of file called modules
// we can export the variable , function or class from one module and import it in another module

// for...of, for...in loops
// for...of → Iterates over iterable values (arrays, strings, maps)

// for...in → Iterates over object keys (enumerable properties)

let arr123 = [1,2,3,4,5,,6]
for(let value of arr123){
    console.log(value);
}

let obj123 = {a:1, b:2, c:3}
for(let key in obj123){
    console.log(key, obj123[key]);
}

// Optional Chaining (?.)
user.getName?.(); // calls only if function exists


// Nullish Coalescing (??)
// Returns the right-hand value only if the left-hand value is null or undefined
// Unlike ||, it does not treat 0, false, or "" as null.

// 🟣 9. Asynchronous JavaScript

// Synchronous vs Asynchronous execution
// synchronous: task are executed one by one in squence and wait for each task to complete before moving to next task

// asynchronous: task are executed independently and do not wait for each other to complete before moving to next task

// Call Stack & Event Loop

// call stack execute the synchronous code line by line and maintain the order of execution it LIFO structure

// event loop is responsible for handling asynchronous code it monitor the call stack and callback queue if the call stack is empty
// it push the first task from the callback queue to call stack for execution

// setTimeout, setInterval
// setTimeout: runs once after a given delay 
// setInterval : runs repeatidly at specified intervals

// example:
setTimeout(()=>{
    console.log("Hello after 2 seconds");
}, 2000);

setInterval(()=>{
    console.log("Hello every 3 seconds");
}, 3000);

// Promises (then, catch, finally)
// Promisse is the object that represent the eventual completion (or failure) of asynchronous operation and its resulting value
// it haS three state : pending, fulfilled, rejected

// example:
// fetch('https://api.example.com/data')
// .then(response => response.json())
// .then(data => console.log(data))
// .catch(error => console.error('Error:', error))
// .finally(() => console.log('Fetch attempt finished'));

new Promise((resolve, reject)=>{
    let success = true;
    if(success){
        resolve("Operation successful");
    }
    else{
        reject("Operation failed");
    }

}).then((message)=>{
    console.log(message);
}).catch((error)=>{
    console.log(error);
}).finally(()=>{
    console.log("Operation completed");
});
// Async/Await
// it is the syntactic sugar over promises that allow us to write asynchronous code in synchronous manner

async function fetchData(){
    try{
        let response = await fetch('https://api.example.com/data');
        let data = await response.json();
        console.log(data);
    }
    catch(error){
        console.error('Error:', error);
    }
}
fetchData();

// Promise.all, Promise.race, Promise.any
    // Promise.all → resolves when all succeed
    // Promise.race → resolves/rejects with first result
    // Promise.any → resolves with first fulfilled promise

// Promise.all([p1, p2]);
// Promise.race([p1, p2]);
// Promise.any([p1, p2]);


// Fetch API (GET, POST, headers, body)

fetch("/api/users")
  .then(res => res.json())
  .then(data => console.log(data));

  fetch("/api/users", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
//   IF EXPECTING FILE UPLOAD USE 'multipart/form-data'
// headers: { "Content-Type": "multipart/form-data" },
  body: JSON.stringify({ name: "Asad" })
});


// Error Handling (try...catch)
// Handles runtime errors in synchronous & async code.
// try {
//   const data = JSON.parse("invalid");
// } catch (err) {
//   console.error(err.message);
// }


// 🔴 10. Advanced Objects

// this keyword (global, inside object, inside function, arrow functions)
// this refers to the object that is currently executing the function, and its value depends on how the function is called.

// Object Prototypes & Inheritance
// javascript uses prototype-based inheritance where objects can inherit properties and methods from other objects via prototypes.
// example :
function Person(name, age){
    this.name = name;
    this.age = age;
}
Person.prototype.greet = function(){
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
}
const person1 = new Person("Asad", 24);
person1.greet(); // Hello, my name is Asad and I am 24 years old.

// class and constructor
// class is syntactic sugar over prototypes. 
// constructor initializes object properties.
class Animal {
  constructor(name, species) {
    this.name = name;
    this.species = species;
  }
greet() {
    console.log(`I am a ${this.species} named ${this.name}.`);
  }
}

const u1 = new Animal("Leo", "Lion");
u1.greet(); // I am a Lion named Leo.


// Static methods & properties
// static methods belong to the class itself, not instances. 

class MathUtil {
  static square(x) {
    return x * x;
  }
}
console.log(MathUtil.square(5)); // 25

// Getters & Setters
// they allow controlled access to object properties. 
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
    get area() {
    return this.width * this.height;
  }
    set area(value) {
    this.width = Math.sqrt(value);
    this.height = Math.sqrt(value);
  }
}

const rect = new Rectangle(4, 5);
console.log(rect.area); // 20

// super & extends
// extends is used to create a subclass that inherits from a parent class.
// super is used to call the parent class constructor or methods.
class Dog extends Animal {
  constructor(name, breed) {
    super(name, "Dog"); // Call parent constructor
    this.breed = breed;
  }
    bark() {
    console.log("Woof!");
  }
}

const dog1 = new Dog("Buddy", "Golden Retriever");
dog1.greet(); // I am a Dog named Buddy.
dog1.bark();  // Woof!

// 🔴 11. Advanced Topics

// Execution Context
// It is the javascript enviroment where js code is evaluated and executed it consist of variable object, scope chain and this keyword
// Type 
// Global Execution context 
// Function Execution context
// Eval Execution context

// Phases
// Creation Phase
// Memory allocation
// Hoisting (var, functions)
// Execution Phase
// Code runs line by line

// Closures (practical use cases)
// A closure is the function which remember the variable from the outer scope even the execution of ther function is completed 

function memoizedAdd(){
    const cache = {};
    return function (num=10){
        if(num in cache){   
            console.log('Fetching from cache');
            return cache[num];
        }
        else{
            console.log('Calculating result');
            let result = num + 10;
            cache[num] = result;
            return result;
        }
    }
}

const add = memoizedAdd();
add(5)
add(5)

// Call, Apply, Bind
//  these are method of js which are used to borrow the function of one object to another object on its data 
const myObj = {
    name:'asad',
    lastName:'khan',
    greet:()=>console.log(`hello ${this.name} ${this.lastName}`)
}

function sayHello(city, country){
console.log(`hello ${this.name} ${this.lastName} you are from ${city}, ${country}`);
}
const myObj2 = {
    name:'john',
    lastName:'doe',
}

sayHello.call(myObj2, "New York", "USA"); // using call method
sayHello.apply(myObj2, ["New York", "USA"]); // using apply method here we need to pass the array list
const boundSayHello = sayHello.bind(myObj2, "New York", "USA");
boundSayHello(); // using bind method
myObj.greet.call(myObj2); // using call method


// Polyfills (implementing map, filter manually)
// A polyfill is a custom implementation of a JS feature for older environments. 

Array.prototype.myMap = function (cb) {
  let result = [];
  for (let i = 0; i < this.length; i++) {
    result.push(cb(this[i], i, this));
  }
  return result;
};
Array.prototype.myFilter = function (cb) {
  let result = [];
    for (let i = 0; i < this.length; i++) {
    if (cb(this[i], i, this)) {
      result.push(this[i]);
    }
    }
    return result;
};

// Debouncing & Throttling
// Debouncing: Executes function after delay, only once user stops action. 
// Debounce delays execution; throttle limits execution rate. 
// function debounce(delay, fn){
//     let timer;
//     return function myFun(...args){
//         clearTimeout(timer)
//         timer = setTimeout(()=>{ const result = fn(...args)
//             console.log(result)
            
//         }, delay)
//     }
// }


// const callingDebounce = debounce(2000, (a, b)=> a+b);
// callingDebounce(3,6)
// Throttling: Executes function at regular intervals, limiting the rate of execution.

// function thott(fn, delay){
//     let flag = true;
//     return function(...args){
//         if(flag){
//             fn(...args);
//             flag=false;
//             setTimeout(()=>flag=true, delay)
//         }
//     }
// }

// const callinTottering = thott((a, b)=> console.log(a+b), 2000);
// callinTottering(3,6)

// Event Loop & Microtasks vs Macrotasks
// Event loop: it is the mechanism that handle asynchronous code in js it monitor the call stack and callback queue
// if the call stack is empty it push the first task from the callback queue to call stack for execution

// MicroTasks: Promises, MutationObserver(the tasks that need to be executed after the current
//  operation completes and before the next event loop tick)
// MacroTasks: setTimeout, setInterval, I/O

// Garbage Collection
// JavaScript automatically frees memory using Garbage Collection, mainly via mark-and-sweep algorithm. 
// How It Works
// Mark reachable objects
// Remove unreachable objects

// How to avoid memory leaks?
// A: Clear timers, remove event listeners, avoid global variables.

// 🟢 12. Error Handling & Debugging

// try...catch...finally
// Used to handle runtime errors gracefully without crashing the application. 
try {
  const data = JSON.parse("invalid");
} catch (error) {
  console.log("Error:", error.message);
} finally {
  console.log("Always runs");
}


// Throwing custom errors
// You can create and throw your own errors using throw. 

// function withdraw(amount) {
//   if (amount <= 0) {
//     throw new Error("Invalid withdrawal amount");
//   }
//   return amount;
// }


// Error object
// Built-in object containing error details. 

// Debugging with console.log, console.table, breakpoints in browser
// console.log() → basic debugging
// console.table() → structured data
// Browser breakpoints → step-by-step execution

// 🟡 13. Storage & Browser APIs

// localStorage, sessionStorage
// localStorage: Persistent storage
// sessionStorage: Cleared when tab closes

// cookies
// Small data stored and sent with every HTTP request. 

// Geolocation API
// Fetches user’s current location (with permission). 

// navigator.geolocation.getCurrentPosition(pos => {
//   console.log(pos.coords.latitude, pos.coords.longitude);
// });


// Notifications API
// Displays system notifications. 

Notification.requestPermission().then(permission => {
  if (permission === "granted") {
    new Notification("Hello!");
  }
});


// Clipboard API
// Read/write text to clipboard. 
// navigator.clipboard.writeText("Copied!");


// Drag & Drop API

// Enables drag-and-drop UI interactions. 
// element.addEventListener("dragstart", () => {
//   console.log("Dragging started");
// });

// dropZone.addEventListener("drop", () => {
//   console.log("Dropped");
// });

// to be continue ....
// 🟡 14. JavaScript & JSON

// JSON syntax

// JSON.stringify & JSON.parse

// Fetching JSON data from API

// 🟠 15. Modules & Tooling

// ES Modules (import/export)

// CommonJS (require/module.exports)

// Bundlers (Webpack, Vite, Parcel basics)

// Transpilers (Babel basics)

// 🟣 17. Advanced Patterns

// Module Pattern

// Singleton Pattern

// Observer Pattern (pub/sub)

// Factory & Constructor Functions

// Prototype Pattern

// MVC/MVVM Basics

// 🔴 18. Performance Optimization

// Big O Notation (time complexity basics)

// Optimizing loops

// Avoiding memory leaks

// Lazy Loading

// Code splitting

// 🟢 19. TypeScript Basics (optional but recommended)

// Why TypeScript?

// Types (string, number, boolean, union, any)

// Interfaces & Types

// Generics

// Classes in TS

// Working with JS + TS together

// 🟡 20. Expert Level

// Understanding JS Engines (V8, SpiderMonkey)

// Memory Management in JS

// Event Loop in depth (tasks, microtasks, rendering)

// Web Workers & Service Workers

// Security in JS (XSS, CSRF basics)

// Writing your own polyfills & utilities

// 1. what is the difference between High level language and Low level language ?

// a) high level language is a human ridable and more abstract(in programming it is a concept of simplicity by hiding the complex hardware
//  details ie. it hides the brief details and focus on feature and functionality)
//   machine independent and can run on different device.  eg. javascript, java , python
// b) They interact directly with computer hardware and offer a great control over the hardware have no abstraction. they are machine dependent and
//  cannot run on different machine eg. Assembly language, machine code.

// 2. what is the difference between interpreted and compiled  language ?
//   a) interpreted language are executed by an interpreter line by line at runtime where as compiled language are generally
// compiled not interpreted in this the whole set of instruction are compiled at once eg. c , C++ are compiled language and javascript,
// python are interpreted language.
