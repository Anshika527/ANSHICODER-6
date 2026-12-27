// singleton
//Object.create

// object literals

const mySym = Symbol("key1");

const jsUser = {
  name: "anshika",
  "full name": "anshika singh",
  [mySym]: "mykey1",
  age: 19,
  location: "ghaziabad",
  email: "anshika@gmail.com",
  isLoggedIn: false,
  lastLoggingDays: ["monday", "thursday"],
};

//console.log(jsUser.email);
//console.log(jsUser["email"]);
//console.log(jsUser["full name"]);
//console.log(jsUser[mySym]);
//Object.freeze(jsUser);
jsUser.email = "anshika@yahoo.com";

//console.log(jsUser.email);
//console.log(jsUser);

jsUser.greeting = function () {
  console.log("hello js user");
};
jsUser.greetingTwo = function () {
  console.log(`hello js user,${this.name}`);
};

console.log(jsUser.greetingTwo());
