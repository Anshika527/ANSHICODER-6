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

//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// stack (primitive),heap(non-primitive)

// strings
const name = "anshika";
const repoCount = 50;
console.log(name + " " + repoCount + " value");
console.log(`hello my name is ${name} and repo count is ${repoCount} value`);
console.log(name.length);
console.log(name.toUpperCase());
console.log(name.charAt(2));
const Name = new String("Anshika");
console.log(Name);

const newString = name.substring(4, 12);
console.log(newString);

const anotherString = name.slice(-4, 12);
console.log(anotherString);

const newStringOne = "    anshika    ";
console.log(newStringOne.trim());
console.log(newStringOne);

const url = "anshika://anshi.com/anshika%20chrome";
console.log(url.replace("%20", "_"));
console.log(url.includes("anshika"));
