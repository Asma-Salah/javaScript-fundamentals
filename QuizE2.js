// //
// let user = {
//   name: "bob",
//   age: 30,
// };
// console.log(user.name);
// //
// let car = {
//   make: "Dodge",
//   model: "Dakota",
// };
// // Insert line of code here.
// car.model = "Viper";
// car.color = "red";
// console.log(`${car.make} ${car.model}, color: ${car.color}`);
// //
// let circle = {
//   centre: {
//     x: 10,
//     y: 20,
//   },
//   radius: 100,
// };
// console.log(circle.centre.x);
// //
// let key = "x";
// let point = {
//   x: 100,
//   y: 200,
// };
// // Insert line of code here.
// console.log(point[key]);
// //
// let user1 = {
//   name: "Ian",
//   age: 44,
// };
// Object.keys(user1).forEach((key) => console.log(user1[key]));
// //
// let user11 = {
//   name: "Ian",
//   age: 44,
// };
// let user2 = user11;
// user2.age = 40;
// console.log(`${user2.name} ${user11.age}`);
// //
// let car1 = {
//   make: "Dodge",
//   model: "Viper",
// };
// let car2 = Object.assign(
//   {},
//   car1,
//   { model: "RAM", transmission: "automatic" },
//   { color: "red" }
// );
// car1.color = "green";
// console.log(`${car2.make} ${car2.model} ${car2.transmission} ${car2.color}`);
// //
// let car12 = {
//   make: "Dodge",
//   model: "Viper",
// };
// let car22 = { ...car12, model: "RAM", color: "red" };
// car12.color = "green";
// console.log(`${car22.make} ${car22.model} ${car22.color}`);
// //
// let point1 = {
//   x: 100,
//   y: 100,
//   // Insert line of code here.
//   show: function () {
//     console.log(`${this.x}  ${this.y}`);
//   },
// };
// point1.show();
// //
// let point2 = {
//   x: 100,
//   y: 100,
//   show2: function () {
//     console.log(`${x}:${y}`);
//   },
// };
// point2.show2;
// //
// let point3 = {
//   x: 100,
//   y: 200,
//   // Insert line of code here.
//   set positionX(x) {
//     this.x = x;
//   },
// };
// point3.positionX = 0;
// console.log(point3.x);
// //
// let car20 = {
//   make: "Dodge",
//   model: "Viper",
// };
// // Insert line of code here.
// // object.preventExtensions(car20);
// delete car20.model;
// car20.make = "Toyota";
// car20.color = "red";
// console.log(`${car20.make} ${car20.model} ${car20.color}`);
// //
// let Car22 = function (make, model) {
//   this.make = make;
//   this.model = model;
// };
// // Insert line of code here.4
// let car13 = new Car22("dodge", "viper");
// console.log(`${car13.make} ${car13.model}`);
// //

// let getCar = function (make, model) {
//   // Insert line of code here.
//   return { make, model };
// };
// let car14 = getCar("Dodge", "Viper");
// console.log(`${car14.make} ${car14.model}`);
// //

// // Insert line of code here.
// let getCar2 = (make, model) => {
//   make, model;
// };

// let car15 = getCar2("Dodge", "Viper");
// console.log(`${car15.make} ${car15.model}`);
//

let Point = function (x, y) {
  this.x = x;
  this.y = y;
};
let point = new Point(0, 0);
let ColorPoint = function (color) {
  this.color = color;
};
// Insert line of code here.
ColorPoint.prototype = point;
let cpoint = new ColorPoint("red");
console.log(cpoint.x);
