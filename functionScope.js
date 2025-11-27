// Local Variables has Function Scope
// They can only be accessed from within the function
function myFunction() {
  let message = "Hello"; // local variable
  console.log(message); // works
}

myFunction();
console.log(message); // ❌ ERROR: message is not defined

// No scripts or functions outside the function can access them
function first() {
  let secret = "I am hidden";
}

function second() {
  console.log(secret); // ❌ ERROR: secret is not defined
}

first();
second();

// Variables with the same name can be used outside the function
let name = "Asmaa"; // global variable

function showName() {
  let name = "Fatma"; // local variable with same name
  console.log(name); // prints: Fatma
}

showName();

console.log(name); // prints: Asmaa (global one)

// Variables with the same name can be used in different functions
function add() {
  let number = 5;
  console.log(number);
}

function subtract() {
  let number = 10;
  console.log(number);
}

add(); // prints 5
subtract(); // prints 10

// Local variables are created when a function starts
function demo() {
  let value = "I exist now!";
  console.log(value); // created here
}

demo();

// Local variables are deleted when the function is completed
function demo() {
  let msg = "Hello!";
  console.log(msg);
}

demo();

console.log(msg); // ❌ ERROR: msg was deleted after the function finished

// Arguments (parameters) work as local variables inside functions
