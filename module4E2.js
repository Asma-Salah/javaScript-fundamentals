// quiz1
let point = (x = 0, y = 0, z) => {
  console.log(`${x} ${y} ${z}`);
};
point(100);
// quiz2
let fn = function (a, b, ...rest) {
  console.log(`${a.length} ${rest.length}`);
};
fn("a", "b", "c", "d", "e");
// quiz3
let fn1 = function (a, b, c, d) {
  console.log(`${a} ${b} ${c} ${d}`);
};
let letters = ["a", "b", "c", "d"];
fn1("x", ...letters);
// quiz4
let fn2 = function ({ x, y, z }) {
  console.log(`${x} ${y} ${z}`);
};
fn2({ z: 100, y: 200 });
// quiz5
let ofn = function () {
  let t = [];
  return function (n) {
    t.push(n);
    return t.length;
  };
};
let ifn = ofn();
console.log(`${ifn(2)} ${ifn(1)} ${ifn(3)}`);
// quiz6
let msg = "abc";
let ret = (function () {
  let msg = "def";
  return msg;
})();
console.log(`${msg} ${ret}`);
// quiz7
let fn3 = function (msg) {
  console.log(`${msg}: ${this.a + this.b}`);
};
fn3.call({ a: 5, b: 15, c: 20 }, "sum");
// quiz8
let fn4 = function (msg, n) {
  console.log(`${msg}: ${this.a ** n}`);
};
let bfn = fn4.bind({ a: 5 }, "result");
bfn(2, 3);
// quiz9
function* testGenerator() {
  let data = [10, 20];
  for (let element of data) {
    yield element;
  }
}
let gen = testGenerator();
gen.next();
console.log(`${gen.next().value} ${gen.next().done}`);
// quiz10
let set = new Set([10, 20, 30]);
let it = set[Symbol.iterator]();
console.log(`${[...set]} ${[...it]}`);
// quiz11
function* testGenerator(n) {
  let ret = 0;
  while (true) {
    yield (ret += n);
  }
}
let gen1 = testGenerator(2);
console.log(`${gen1.next().value} ${gen1.next().value} ${gen1.next().value}`);
// quiz12
function* testGenerator() {
  yield* ["a", "b", "c", "d"];
}
let gen2 = testGenerator(2);
console.log(`${gen2.next().value} ${gen2.next().value}`);
// quiz13
// let request = new XMLHttpRequest();
// let fn5 = function () {
//   console.log(request.status);
// };

// // Open a connection (GET request to an example URL)
// request.open("GET", "https://example.com");

// request.addEventListener("load", fn5);
// // Send the request
// request.send();
// node version
let fn5 = async function () {
  let response = await fetch("https://example.com");
  console.log(response.status); // should print 200 if success
};

fn5();
// quiz14
let array = [];
let p = new Promise(function (resolve, reject) {
  setTimeout(() => resolve(100), 1000);
});
p.then((a) => {
  array.push(a);
  console.log(...array);
});
array.push(200);
// quiz15
let p1 = new Promise(function (resolve, reject) {
  setTimeout(() => resolve(1), 1000);
});
p1.then(
  (a) => console.log(`a ${a}`),
  (b) => console.log(`b ${b}`)
);
// quiz16
let p2 = new Promise(function (resolve, reject) {
  setTimeout(() => reject(1), 1000);
});
p2.then((a) => console.log(`then ${a}`)).catch((b) =>
  console.log(`catch ${b}`)
);
// quiz17
let p3 = new Promise(function (resolve) {
  setTimeout(() => resolve("resolved"), 100);
});
p3.finally(() => console.log("finally"))
  .then((a) => console.log("then"))
  .catch((b) => console.log("catch"));
// quiz18
let p4 = new Promise(function (resolve) {
  setTimeout(() => resolve(10), 100);
});
let r = new Promise(function (resolve) {
  setTimeout(() => resolve(30), 200);
});
p4.then((a) => {
  console.log(a);
  return 20;
})
  .then((a) => {
    console.log(a);
    return r;
  })
  .then((a) => {
    console.log(a);
  });
// quiz19
let p5 = new Promise(function (resolve, reject) {
  setTimeout(() => resolve("abc"), 100);
});
async function afn() {
  console.log("def");
  let x = await p5;
  console.log(x);
}
afn();
console.log("ghi");
