// Dates

let myDate = new Date();
/*console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toISOString());
console.log(myDate.toTimeString());
console.log(myDate.toLocaleDateString());
console.log(myDate.toLocaleString());
console.log(typeof myDate);*/

//let myCreateDate = new Date(2026, 0, 24);
let myCreateDate = new Date(2026, 11, 24, 5, 3);
//console.log(myCreateDate.toLocaleString());

let myTimeStamp = Date.now();
//console.log(myTimeStamp);
//console.log(myCreateDate.getTime());
//console.log(Math.floor(Date.now() / 1000));

let newDate = new Date();
//console.log(newDate);
newDate.toLocaleDateString("default", {
  weekday: "long",
});
console.log(newDate);
