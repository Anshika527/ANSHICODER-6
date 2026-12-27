const tinderUser = {};

tinderUser.id = "123abs";
tinderUser.name = "anshika";
tinderUser.isLoggedIn = false;

//console.log(tinderUser);

const regularUser = {
  email: "some@gmail.com",
  fullName: {
    userfullname: {
      firstname: "uma ",
      lastname: "bharti",
    },
  },
};

// console.log(regularUser.fullName?.userfullname);

const obj1 = { 1: "a", 2: "b" };
const obj2 = { 3: "a", 4: "b" };
const obj4 = { 5: "a", 6: "b" };

//const obj3 = { obj1, obj2 };

//const obj3 = Object.assign({}, obj4, obj1, obj2);
const obj3 = { ...obj1, ...obj2, ...obj4 };

//console.log(obj3);

const users = [
  {
    id: 1,
    email: "ha@gmail.com",
  },
  {
    id: 2,
    email: "sa@gmail.com",
  },
  {
    id: 3,
    email: "ra@gmail.com",
  },
];
//console.log(users[0].email);
//console.log(tinderUser);

//console.log(Object.keys(tinderUser));
//console.log(Object.values(tinderUser));
//console.log(Object.entries(tinderUser));

// console.log(tinderUser.hasOwnProperty("isLogged"));

const course = {
  courseName: "js in hindi",
  price: 999,
  courseTeacher: "hitesh",
};

// course.courseTeacher

const { courseTeacher: teacher } = course;

console.log(teacher);

/*{
  "name":"anshika",
  "course":"btech",
  "price":"8 lakh"
}*/

[{}, {}, {}];
