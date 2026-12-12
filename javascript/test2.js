// primitive

// 7 types: string,Number,Boolean ,null , undefined ,symbol, bigint

//refernce type or non primitive

// array ,objects ,functions

//javascript is dynamically typed language do not require explicit conversions.

const score = 100;
const scoreValue = 100.9;
const isLoggedIn = false;
let userEmail;

const id = Symbol("123");

const heroes = ["ironman", "spiderman", "shaktiman", "doga"];
let myObj = {
  name: "hitesh",
  age: 20,
};

const myFunction = function () {
  console.log("Hello World");
};

console.log(typeof myFunction);
