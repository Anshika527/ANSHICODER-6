function hello() {
  console.log("H");
  console.log("e");
  console.log("l");
  console.log("l");
  console.log("o");
}

// console.log(hello());

/*function addTwoNum(num1, num2) {
  console.log(num1 + num2);
}*/

function addTwoNum(num1, num2) {
  //let result = num1 + num2;
  //return result;
  return num1 + num2;
}

const result = addTwoNum(3, 5);
//console.log("result:", result);

function loginUserMsg(userName = "sam") {
  if (!userName) {
    console.log("Please enter a name!");
    return;
  }
  return `${userName} just logged In. `;
}

//console.log(loginUserMsg("anshika"));

function calculateCartPrice(val1, val2, ...num1) {
  return num1;
}
//console.log(calculateCartPrice(100, 200, 300, 4000));

const user = {
  username: "anshika",
  price: 999,
};

function handleObject(anyObject) {
  console.log(
    `Username is ${anyObject.username} and price is ${anyObject.price}`,
  );
}
//handleObject(user);
handleObject({
  username: "sam",
  price: 299,
});

const myNewArray = [200, 400, 600];

function returnSecondValue(getArray) {
  return getArray[1];
}

console.log(returnSecondValue(myNewArray));
