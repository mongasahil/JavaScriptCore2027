/*
String; Number; boolean; Object; Array; Regexp; Undefined and null
*/
// String
let str = "Hello";
let str1 = "Hola";
let str3 = `${str}, World!`; // String literal
console.log(str3);
// Number
let num = 5;
let num1 = 5.5;

// Boolean
let bool = true;

// Object
let obj = {};

// Array
let arr = [];

// Regexp
let re = /abc/;

// Undefined , null
let val3 = undefined;
let val4;
let tempObj = null;

console.log(`The type of str is ${typeof str}`);
console.log(`The type of number is ${typeof num}`);
console.log(`The type of boolean is ${typeof bool}`);
console.log(`The type of object is ${typeof obj}`);
console.log(`The type of Array is ${typeof arr}`);
console.log(`The type of regex is ${typeof re}`);
console.log(`The type of null is ${typeof tempObj}`);
