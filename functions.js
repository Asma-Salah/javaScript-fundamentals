// function getElement(elements, index) {
//   return elements[index];
// }
// let names = ["Alice", "Bob", "Eve", "John"];
// let name = getElement(names, 2);
// console.log(name);

// // factorial
// function factorial(n) {
//   let result = 1;
//   while (n > 1) {
//     result *= n;
//     n--;
//   }
//   return result;
// }
// console.log(factorial(6)); // -> 720
// // recursion
// function factorial(n) {
//   return n > 1 ? n * factorial(n - 1) : 1;
// }
// console.log(factorial(6)); // -> 720
// // callbak
// let inner = function () {
//   console.log("inner 1");
// };
// let outer = function (callback) {
//   console.log("outer 1");
//   callback();
//   console.log("outer 2");
// };
// console.log("test 1");
// outer(inner);
// console.log("test 2");

// // asycn callbacks
// let inner1 = function () {
//   console.log("inner 1");
// };
// let outer2 = function (callback) {
//   console.log("outer 1");
//   setTimeout(callback, 1000) /*ms*/;
//   console.log("outer 2");
// };
// console.log("test 1");
// outer2(inner1);
// console.log("test 2");
// // settimeot and setinternal functions
// let inner3 = function () {
//   console.log("inner 1");
// };
// let outer3 = function (callback) {
//   console.log("outer 1");
//   let timerId = setInterval(callback, 1000); /*ms*/
//   console.log("outer 2");
//   setTimeout(function () {
//     clearInterval(timerId);
//   }, 5500);
// };
// console.log("test 1");
// outer3(inner3);
// console.log("test 2");

// // fabinocci;
// // let fibbRec = function (n) {
// //   let retVal = 0;
// //   if (n != 0) {
// //     if (n === 1) {
// //       retVal = 1;
// //     } else {
// //       retVal = fibbRec(n - 1) + fibbRec(n - 2);
// //     }
// //     console.log(fibbRec);
// //   }

// //   return retVal;
// // };
// // console.log(fibbRec);
// // let fibb = (n) => (n == 0 ? 0 : n == 1 ? 1 : fibb(n - 1) + fibb(n - 2));

// function test(counter) {
//   console.log("test");
//   if (counter > 0) test(--counter);
// }
// test(3);

// let x = 10;
// function test() {
//   let x = 20;
//   console.log(x);
// }

// let y = 10;
// function test(y) {
//   console.log(y);
// }
// test(20);

// let x = 10;
// let y = 20;
// function test(y) {
//   console.log(y);
// }
// test(x);
// let show = function () {
//   console.log("test");
// };
// setTimeout(show, 2000);
