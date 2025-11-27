// quiz2
let user = {
  "full name": "Mickey Mouse",
};
console.log(user["full name"]);
// quiz4
let geoposition = {
  lan: -30.11,
  lat: 120.027,
};
Object.keys(geoposition).forEach((key) => console.log(geoposition[key]));
// quiz6
let mountain1 = {
  name: "K2",
  range: "Himalayas",
};
let mountain2 = { ...mountain1, range: "Karakoram", height: 8611 };
mountain1.height = 8848;
console.log(`${mountain2.name} ${mountain2.range} ${mountain2.height}`);
// quiz7
let user1 = {
  name: "Huck",
  surname: "Finn",
  // Insert line of code here.
  show: function () {
    console.log(`${this.name} ${this.surname}`);
  },
};
user1.show();
// quiz8
let user2 = {
  _name: "Huck",
  _surname: "Finn",
  // Insert line of code here.
  set name(name) {
    this._name = name;
  },
};
user2.name = "Huckleberry";
console.log(user2._name);
// quiz9
let mountain = {
  name: "Everest",
  range: "Himalayas",
};
// Insert line of code here.
Object.preventExtensions(mountain);
delete mountain.range;
mountain.name = "Lhotse";
mountain.height = 8516;
console.log(`${mountain.name} ${mountain.range} ${mountain.height}`);
// quiz10
let getMountain = function (name, height) {
  // Insert line of code here.
  return { name, height };
};
let mountain3 = getMountain("Lhotse", 8516);
console.log(`${mountain3.name} ${mountain3.height}`);
// qiuz11
let Point = function (x, y) {
  // Insert line of code here.
  this.x = x;
  this.y = y;
};
let point = new Point(100, 0);
let ColorPoint = function (color) {
  this.color = color;
};
ColorPoint.prototype = point;
let cpoint = new ColorPoint("green");
console.log(cpoint.x);
// quiz13
/*You have defined a class called Mountain, whose constructor takes two arguments:
name and range.

You are asked:

Which of the following is the correct way to create an object (instance) of this class?*/
// class Mountain {
//   constructor(name, range) {
//     this.name = name;
//     this.range = range;
//   }
// }
// quiz14
class Mountain4 {
  constructor(name, height) {
    this.name = name;
    this.height = height;
  }
  setRange(range) {
    this.range = range;
  }
}
let mountain4 = new Mountain4("K2", 8611);
mountain4.setRange("Karakoram");
console.log(mountain4);
// quiz15
// class Tree {
//     _species = oak';
//     // Insert line of code here.
//     set species(species){
//       this._species = species;
//     }
// }
// let tree = new Tree();
// tree.species = 'maple';
// console.log(tree._species);
// quiz16
class First {
  hallo1() {
    return "First";
  }
}
// Insert line of code here.
class Second extends First {
  hallo2() {
    return "Second";
  }
}
let second = new Second();
console.log(`${second.hallo1()} ${second.hallo2()}`);
// quiz17
class Mountain5 {
  static className() {
    return "Mountain5";
  }
}
mountain5 = new Mountain5();
console.log(Mountain5.className());
// quiz18
function First1() {}
class Second1 extends First1 {}
let second1 = new Second1();
console.log(`${second1 instanceof First1} ${second1 instanceof Second1}`);
// quiz19
const findNumber = Number(12e-3).toFixed(2);
console.log(findNumber);
// quiz20
function test(str) {
  // Insert line of code here.
  return str.toUpperCase().split(" ");
}
console.log(test("Do cats eat bats"));
// quiz21
// let currentTime = new Date(Date.now());
let currentTime = new Date();
console.log(currentTime);
// quiz22
let points = [
  { x: 10, y: 20 },
  { x: 0, y: 30 },
  { x: 20, y: 100 },
];
let result1 = points.some((e) => e.y < 10);
let result2 = points.every((e) => e.y > 10);
console.log(`${result1} ${result2}`);
// quiz23
let points7 = [
  { x: 20, y: 20 },
  { x: 10, y: 30 },
  { x: 10, y: 100 },
];
// Insert line of code here.
let result = points7.map((e) => e.x + e.y);

console.log(result);
// quiz24
let x = ["a", "b", "c", "d", "e"];
x.splice(1, 3);
// Insert line of code here.
x.splice(1, 0, "x", "y");
console.log(x);
// quiz25
let s = new Set([1, 2, "100"]);
s.add(2);
s.add("2");
console.log(`${s.has(2)} ${s.has("2")} ${s.size}`);
// quiz26
let m = new Map([
  [1, "11"],
  ["2", 22],
]);
m.set(1, "11");
m.set(1, "111");
console.log(`${m.size}`);
// quiz27
let strMountain = '{ "name": "Lhotse", "range": "Himalayas" }';
console.log(JSON.parse(strMountain));
// quiz28
console.log(`${Math.round(1.5)} ${Math.floor(1.7)}
${Math.ceil(1.2)}`);
// quiz30
let a = [1, 2];
Array.prototype.test = function () {
  console.log("test");
};
let b = [3, 4];
a.test();
b.test();
// quiz31
let fn = function (a, b, ...rest) {
  console.log(`${a.length} ${rest.length}`);
};
fn("1", "2", "3", "4", "5");
// quiz32
let msg = "Bob";
let ret = (function () {
  let msg = "Marley";
  return msg;
})();
console.log(`${msg} ${ret}`);
// quiz33
let fn3 = function (msg, n) {
  console.log(`${msg}: ${this.a ** n}`);
};
// Insert line of code here.
let bfn3 = fn3.bind({ a: 5 }, "result");
bfn3(2, 3);
// quiz35
function* testGenerator() {
  // Insert line of code here.
  yield* ["a", "b", "c", "d"];
}
let gen = testGenerator(2);
console.log(`${gen.next().value} ${gen.next().value}`);
// quiz36
let fn8 = (msg) => console.log(msg);
setTimeout(() => {
  // Insert line of code here.
  fn8("test", 3000);
}, 1000);
// quiz37
// let p6 = new Promise (function(resolve, reject) {
//     setTimeout(() => resolve(1), 1000);
// });
// .then(a => console.log(`a ${a}`), b => console.log(`b ${b}`));
// quiz38
// let p = new Promise(function(resolve){
//     setTimeout(() => resolve(10), 100);
// });
// let r = new Promise(function(resolve){
//     setTimeout(() => resolve(30), 150);
// });
// p.then(a => {
//     console.log(a);
//     return r;
// })
// .then(a => {
//     console.log(a);
//     return 50;
// })
// .then(a => {
//     console.log(a)
// )
// }
// quiz39
let p = new Promise(function (resolve, reject) {
  setTimeout(() => resolve("abc"), 100);
});
async function afn() {
  console.log("def");
  let x = await p;
  console.log(x);
}
afn();
console.log("ghi");
