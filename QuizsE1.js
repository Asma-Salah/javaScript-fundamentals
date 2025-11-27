let id = "100";
{
  let id = 200;
  id = id + 1;
}
console.log(id);
//
let x = 3e-3;
console.log(x);
//
let movie = {
  title: "Life",
  year: 1999,
};
movie.title = "Matrix";
console.log(movie);
//
let link = "http://somethingNew.org";
console.log(link);
//
let winter = ["December", "January", "February"];
let index = winter.indexOf("February");
console.log(index);
//
let msg1 = "hello";
let msg2 = msg1.slice(-1);
console.log(msg2 ? msg2 : msg2 + msg1);
//
let x2 = false || true;
let y = "true" && "false";
let z = false && true;
console.log(`${x2} ${y} ${z}`);
//
let a = true && 20;
let b = 0 || 20;
let c = 0 && 20;
console.log(`${a} ${b} ${c}`);
//
let a1 = 20 + "10";
let b1 = 20 + +"10";
let c1 = 20 + -"10" + "10";
let d = "10" - "10" + "100";
let e = "A" - "B" + 0xa;
console.log(`${a1}, ${b1}, ${c1}, ${d}, ${e}`);
//
let x3 = [10, 20, 30, 40];
let y3 = [50, 60];
x3.reverse().push(y3);
console.log(x3.length);
//
for (let a = 1; a < 10; a += 2) {
  console.log(a);
}
//
let counter = 1;
while (counter++ < 10) console.log(counter++);
//
let colors = ["red", "green", "blue"];
for (let c of colors) console.log(c);
//
let route = { distance: 131, elevation: 1.4 };
for (let k in route) console.log(k);
//
let a4 = (n) => {
  return n > 2 ? n * a4(n - 1) : 2;
};
console.log(a4(6));
//
let x5 = function (a, b) {
  return a * b;
};

console.log(x5(4, 5)); // -> 20
//sorting in ascending order
x = [40, 10, 30, 20, 50];
let cmp = (a, b) => a - b;
console.log(x.sort(cmp));
//
let counter1 = 2;
let interval = setInterval(() => {
  console.log(counter1);
  // Insert missing line here.
  if (counter1-- <= 0) clearInterval(interval);
}, 1000);
//
let counter2 = 2;
let interval1 = setInterval(() => {
  console.log(counter2);
  // Insert missing line here.
  while (counter2-- >= 0) clearInterval(interval1);
}, 1000);
//
function execute(todo, a, b) {
  return todo(a, b);
}
let power = (x, y) => x ** y;
console.log(execute(power, 3, 2));
//
const a5 = "hello";
try {
  console.log(a5.toUpperCase());
} catch (error) {
  console.log(a5);
} finally {
  console.log(a5);
}
