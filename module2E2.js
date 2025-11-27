// class User {
//   // Insert line of code here.
//   constructor(n) {
//     this.name = n;
//   }
//   showName() {
//     console.log(this.name);
//   }
// }
// let user = new User("Alice");
// user.showName();
//
// analayze this code:let Point = class {};

// So yes, your code let Point = class {}; is valid JavaScript —
// it defines an empty anonymous class assigned to the variable Point.

// class User {
//   constructor(x, y) {
//     this.x = x;
//     this.y = y;
//   }

//   setColor(color) {
//     this.color = color;
//   }
// }
// let point = new User(100, 200);
// point.setColor("red");
// console.log(point);

//
// class Point {
//   name = "Point";
//   constructor(x, y) {
//     this.x = x;
//     this.y = y;
//   }

//   setColor(color) {
//     this.color = color;
//   }
// }
// let point = new Point(100, 200);
// point.setColor("red");
// console.log(point);
//

// class User {
//   // Insert line of code here.
//   #name = "bob";
//   get name() {
//     return this.#name;
//   }
// }
// let point = new User();
// point.x = 10;
// console.log(point.name); // Output: bob
//console.log(point.#name); // ❌ Error! Private field cannot be accessed outside the class

//
//

//
// class User {
//   constructor(firstName, lastName) {
//     this.firstName = firstName;
//     this.lastName = lastName;
//   }
//   get fullName() {
//     return `${this.firstName} ${this.lastName}`;
//   }
// }
// let user = new User("Bob Marley");
// console.log(user.getfullName);
//

// class User {
//   _name = "Alice";
//   // Insert line of code here.
//   set name(val) {
//     this._name = val;
//   }
// }
// let user = new User();
// user.name = "Bob";
// console.log(user._name);

//
// class A {
//   test1() {
//     return "A";
//   }
// }

// // Insert line of code here.
// class B extends A {
//   test2() {
//     return "B";
//   }
// }
// let b = new B();
// console.log(`${b.test1()} ${b.test2()}`); //A B

// //
// class User {}
// class EUser extends User {}
// class EEUser extends EUser {}
// let eeuser = new EEUser();
// console.log(
//   `${eeuser instanceof User} ${eeuser instanceof EUser} ${
//     eeuser instanceof EEUser
//   }`
// ); // true true true

//
// quiz15
// class A {
//   getName() {
//     return "A";
//   }
// }

// class B extends A {
//   getName() {
//     return "B";
//   }
//   test(x) {
//     return x ? this.getName() : super.getName();
//   }
// }

// let b = new B();
// console.log(`${b.test(true)} ${b.test(false)}`); //B A
//  quiz16
// class A {
//   constructor(val) {
//     console.log(`A: ${val}`);
//   }
// }

// class B extends A {
//   constructor(val) {
//     // Insert line of code here.
//     super(val);
//     console.log(`B: ${val}`);
//   }
// }

// let b = new B(10);

// quiz 17
//  a statistic method defined in a class:
//is bound to the class only and will not be available in the object created from it

// quiz18
// class Test {
//   static info() {
//     return "Test";
//   }
// }

// test = new Test();
// console.log(Test.info());
//
// quiz19
function A() {}
class B extends A {}
let b = new B();
console.log(`${b instanceof A} ${b instanceof B}`);
