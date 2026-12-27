const marvel = ["thor", "ironman", "spiderman"];
const dc = ["superman", "batman", "flash"];

//marvel.push(dc);

//console.log(marvel.length);

//const heroes = marvel.concat(dc);
//console.log(heroes);

const heroes = [...marvel, ...dc];
//onsole.log(heroes);

const other_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [4, 5]]];

const real = other_array.flat(Infinity);
//console.log(real);

console.log(Array.isArray("anshika"));
console.log(Array.from("anshika"));
console.log(Array.from({ name: "anshika" }));

let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1, score2, score3));
