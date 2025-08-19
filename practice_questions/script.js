// // Variables & Data Types
// // ➤ Create a variable name and assign your name to it. Then print:
// // "Hello, my name is <your name>" using console.log.

// // let myname = "sanjeet";
// // console.log("hello, my name is ", myname);

// //   **Conditional Statements**

// //     ➤ Write a program that checks if a number is **even or odd** using `if...else`.
// var arr = "7";
// if (arr % 2 === 0) {
//   console.log("arr is even");
// } else {
//   console.log("arr is odd");
// }
// - [ ]  **Loops**

//     ➤ Print all numbers from **1 to 10** using a `for` loop.
// let num = [1];
// for (let num = 0; num <= 10; num++) {
//   console.log(num);
// }
// ➤ Write a function add(a, b) that returns the sum of two numbers. Call it with 5 and 10.
// function add(a, b) {
//   return a + b;
// function add(a, b) {
//   return a + b;
// }
// let result = add(5, 10);
// console.log(result);
// ➤ Create an array of 5 fruits and print the first and last fruit.
// let fruits = ["apple", "bannana", "mango", "orange", "cherry"];
// console.log(fruits[0], fruits[fruits.length - 1]);
// ➤ Use a for loop to print each item in the array: ["apple", "banana", "cherry"].
// let fruits = ["apple", "bannana", "mango", "orange", "cherry"];
// for (let i = 0; i < fruits.length; i++) {
//   console.log(fruits[0]);
//   console.log(fruits[1]);
//   console.log(fruits[4]);
// }
// ➤ Create an object person with properties: name, age, city. Print each value.
// let person={
//     name:'sanjeet',
//     age:24,
//     city:'faridabad'
// };
// console.log(person)
// ➤ Create a switch statement that prints the day of the week based on a number (1–7).
// let daynumber = 5;
// switch (daynumber) {
//   case 1:
//     console.log("monday");
//     break;
//   case 2:
//     console.log("tuesday");
//     break;
//   case 3:
//     console.log("wednesday");
//     break;
//   case 4:
//     console.log("thursday");
//     break;
//   case 5:
//     console.log("friday");
//     break;
//   case 6:
//     console.log("saturday");
//     break;
//   case 7:
//     console.log("sunday");
//     break;
//   default:
//     console.log(" not a day");
// }
// ➤ Create a string str = "JavaScript is awesome" and print its length and uppercase version.
//const str = "javascript is awesome";
//console.log(`${str.toUpperCase()}${str.length}`);
//  Build a function calculate(a, b, operator) that takes two numbers and an operator (+, -, *, /) and returns the result.
// function calculate(a, b, operator) {
//   switch (operator) {
//     case "+":
//       return a + b;
//     case "-":
//       return a - b;
//     case "*":
//       return a * b;
//     case "/":
//       if (b === 0) {
//         return "cannot divide by zero";
//       }
//       return a / b;
//     default:
//       return "invalid operator";
//   }
// }
// console.log(calculate(10, 5, "+"));
// console.log(calculate(10, 5, "-"));
// console.log(calculate(10, 5, "*"));
// console.log(calculate(10, 5, "/"));

// {
//     //json( {} braces in not objectvariable )

// }

//functions and parameters
// function hello(n1, n2) {
//   console.log(n1 + n2);
// }
// hello(3, "6");

// function hello(n1, n2) {
//   //let result=n1 + n2
//   //return result
//   return n1 + n2;
// }
// const result = hello(3, "6");
// //console.log("result", result);
// function login(ussername = "sam") {
//   if (ussername === undefined) {
//     console.log("please enter a name");
//     return;
//   }
//   return `${ussername}just login in`;
// }
// console.log(login());


