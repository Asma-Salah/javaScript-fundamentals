function multiply(a, b) {
  return a * b;
}
let result = multiply(4, 3);
console.log(result);
// factorial using loop method
function factorial(n) {
  if (n == 0) {
    return 1;
  }
  if (n < 0) {
    return "error";
  }
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result = result * i;
  }
  return result;
}
console.log(factorial(5));
// result = 1
// i = 1 → result = 1 × 1 = 1
// i = 2 → result = 1 × 2 = 2
// i = 3 → result = 2 × 3 = 6
// i = 4 → result = 6 × 4 = 24
// i = 5 → result = 24 × 5 = 120

// recursive method
function factorial(n) {
  // Base cases
  if (n === 0) return 1; // 0! = 1
  if (n < 0) return "error"; // no factorial for negative numbers

  // Recursive step
  return n * factorial(n - 1);
}

console.log(factorial(5)); // 120
// factorial(5)
// = 5 * factorial(4)
// = 5 * (4 * factorial(3))
// = 5 * (4 * (3 * factorial(2)))
// = 5 * (4 * (3 * (2 * factorial(1))))
// = 5 * (4 * (3 * (2 * (1 * factorial(0)))))
// = 5 * 4 * 3 * 2 * 1 * 1
// = 120

function solveQuadratic(a, b, c) {
  // Step 1: calculate the discriminant
  let D = b * b - 4 * a * c;

  // Step 2: check the discriminant cases
  if (D > 0) {
    // Two real and distinct roots
    let x1 = (-b + Math.sqrt(D)) / (2 * a);
    let x2 = (-b - Math.sqrt(D)) / (2 * a);
    return {
      type: "Two real roots",
      root1: x1,
      root2: x2,
    };
  } else if (D === 0) {
    // One real root
    let x = -b / (2 * a);
    return {
      type: "One real root",
      root: x,
    };
  } else {
    // Complex roots (D < 0)
    let realPart = -b / (2 * a);
    let imaginaryPart = Math.sqrt(-D) / (2 * a);

    return {
      type: "Complex roots",
      root1: `${realPart} + ${imaginaryPart}i`,
      root2: `${realPart} - ${imaginaryPart}i`,
    };
  }
}

// TEST EXAMPLES
console.log(solveQuadratic(1, -3, 2)); // Two real roots
console.log(solveQuadratic(1, 2, 1)); // One real root
console.log(solveQuadratic(1, 2, 5)); // Complex roots
