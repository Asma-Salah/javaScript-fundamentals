// quiz2
let str = "sample string";
// ...
let result = str.toUpperCase().split(" ");
console.log(result);
/* The .split(" ") method splits a string into an array based on the space (" ") separator.

Each word between spaces becomes an element in the array.

✅ Result of "SAMPLE STRING".split(" "):*/

// quiz3
let str1 = "sample string";
console.log(`${str1.includes("s")} ${str1.indexOf("s")}
${str1.lastIndexOf("s")}`);
/*The .includes() method checks whether the string contains the specified substring "s".

It returns:

true if found,

false if not.
*/
// quiz4
/*A call to Date.now() will return the number of 
milliseconds elapsed since January 1, 1970, 00:00:00
 UTC (the Unix epoch). */

//  quiz5
// let currentYear = new Date().getFullYear();
// console.log(currentYear);
let year = new Date(Date.now()).getFullYear();
console.log(year);

// quiz6
let points = [
  { x: 10, y: 20 },
  { x: 0, y: 30 },
  { x: 20, y: 100 },
];
let r1 = points.some((e) => e.x === 0);
let r2 = points.every((e) => e.x === 0);
console.log(`${r1} ${r2}`);
//
// quiz7
let points1 = [
  { x: 10, y: 20 },
  { x: 0, y: 30 },
  { x: 20, y: 100 },
];
// Insert line of code here.
let result1 = points.filter((e) => e.y > 0 && e.x > 0);
console.log(result1);
// quiz8
let points2 = [
  { x: 10, y: 20 },
  { x: 0, y: 30 },
  { x: 20, y: 100 },
];
// Insert line of code here.
let result2 = points2.sort((p1, p2) => p2.y - p1.y);
console.log(result2);
// quiz9
let points3 = [
  { x: 10, y: 20 },
  { x: 0, y: 30 },
  { x: 20, y: 100 },
];
// Insert line of code here.
let result3 = points3.map((e) => e.x + e.y);

console.log(result3);
//
// quiz10
let x = [100, 101, 102, 103];
// Insert line of code here.
let result4 = x.reduce((e, p) => e + p, 1000);
console.log(result4);
//
// quiz11
let points5 = [
  { x: 10, y: 20 },
  { x: 0, y: 30 },
  { x: 20, y: 100 },
];
// Insert line of code here.
let result5 = points.find((e) => e.x > 0);
console.log(result5);
//
// quiz12
let x1 = ["a", "b", "c", "d", "e"];
// Insert line of code here.
let y = x1.slice(1, -1);
console.log(y);
// quiz13
let x2 = ["a", "b", "c", "d", "e"];
x2.splice(2, 2, "x", "y");
// Insert line of code here.

console.log(x2);
// quiz14
let a = [1, 2, 30, 20];
// Insert line of code here.
let str2 = a.join("->");
console.log(str2);
// quiz15
let s = new Set([1, 2, "100"]);
s.add(2);
s.add("2");
console.log(`${s.has(2)} ${s.has("2")} ${s.size}`);
// quiz16
let s1 = new Set([1, 2, "100"]);
console.log(...s1);
// quiz17
let m = new Map([
  [1, "11"],
  ["2", 22],
]);
m.set(3, "33");
console.log(`${m.has(1)} ${m.has("1")} ${m.get(3)}`);
// quiz18
let m1 = new Map([
  [1, "11"],
  ["2", 22],
]);
m1.set(1, "11");
m1.set(1, "111");
console.log(`${m1.size}`);
// quiz19
/*You can convert a user object to JSON format in JavaScript using:

JSON.stringify(user)


*/
let user = {
  name: "Asmaa",
  age: 20,
  country: "Kenya",
};

let jsonString = JSON.stringify(user);
console.log(jsonString);
/* to convert back to object
JSON.parse(jsonString)

 */
// quiz20
let strPoint = '{"name":"Asmaa","age":20,"country":"Kenya"}';

let point = JSON.parse(strPoint);
console.log(point);
// quiz21
let r = RegExp("..js");

console.log(r);
// quiz23
console.log(`${Math.floor(5.7)} ${Math.ceil(5.2)}
${Math.round(5.5)}`);
// quiz24
let a2 = [1, 2];
Array.prototype.test = function () {
  console.log("test");
};
let b2 = [3, 4];
a2.test();
b2.test();
