// let names = [];
// let isOver = false;
// while (!isOver) {
//   let name = prompt("Enter another name or press cancel.");
//   if (name != null) {
//     names.push(name);
//   } else {
//     isOver = true;);
// }

// // forloop
// let values = [10, 30, 50, 100];
// let sum = 0;
// for (let i = 0; i
//   }
// }
// for (let i = 0; i < names.length; i++) {
//   console.log(names[i]< values.length; i++) {
//   sum += values[i];
// }
// console.log(sum);

// // for...of
// let values1 = [10, 30, 50, 100];
// let sum1 = 0;
// for (let number of values1) {
//   sum1 += number;
// }
// console.log(sum1);

// for ..of
// let cities = [
//   { name: "New York", population: 18.65e6 },
//   { name: "Cairo", population: 18.82e6 },
//   { name: "Mumbai", population: 19.32e6 },
//   { name: "São Paulo", population: 20.88e6 },
//   { name: "Mexico City", population: 21.34e6 },
//   { name: "Shanghai", population: 23.48e6 },
//   { name: "Delhi", population: 25.87e6 },
//   { name: "Tokyo", population: 37.26e6 },
// ];
// for (let city of cities) {
//   if (city.population > 20e6) {
//     console.log(`${city.name} (${city.population})`);
//   }
// }

// for..in
let user = {
  name: "Calvin",
  surname: "Hart",
  age: 66,
  email: "CalvinMHart@teleworm.us",
};
for (let key in user) {
  console.log(key); // -> name, surname, age, email
}
// In each loop iteration, the names of successive fields of the user object are assigned to the key variable, i.e.: name, surname, age, email.
// Then we write them on the console.
// But what if we want to retrieve the values stored in the fields with these names?
// In order to get access to the specified field,
// we use dot notation (the part of the course dedicated to data types) that is,
// after the name of the object, we write a dot and the field name (key).
// The key given in this notation is always treated as a literal.
// In the for ... in loop, this approach will not work, because the field name (key) is placed in a variable.
// Fortunately, we have an alternative solution, bracket notation.
//  It allows you to refer to the selected object field using brackets (like in arrays). In the square bracket behind the object name, we place the field name, which can be either a literal or a variable containing that name.

// console.log(user.name); // -> Calvin
// console.log(user[name]); // -> Calvin
for (let key in user) {
  console.log(`${key} -> ${user[key]}`);
}

//  4: Write a program using a loop that will ask the user for the name of the movie (first prompt) and its rating from www.imdb.com (second prompt). The program will allow you to enter as many movies as you want into the movies array. Each element of the array will be an object, consisting of two fields: title and imdb. The input is completed if the user presses Cancel in the prompt dialog. Then the program should first print out to the console all movies that have a rating of less than 7, then those whose rating is greater than or equal to 7. Write the name of the movie and its rating next to each other, e.g.:
let movies = [];
while (true) {
  let title = prompt("Enter movie title");
  let rating = prompt("Enter movie rating (imdb)");

  if (title === null || rating === null) {
    break;
  } else {
    movies.push({
      title: title,
      rating: Number(rating),
    });
  }
}

console.log("All with ratings under 7:");
for (movie of movies) {
  if (movie.rating < 7) {
    console.log(`${movie.title} (${movie.rating})`);
  }
}

console.log("All with ratings over 7:");
for (movie of movies) {
  if (movie.rating >= 7) {
    console.log(`${movie.title} (${movie.rating})`);
    break;
  }
}

// 6: Modify the calculator program that you made in Module 4 Section 2 in such a way that it will work in the loop until the user inputs Q in any of the prompt boxes.
while (true) {
  let firstNumber = prompt("Enter first number");
  let secondNumber = prompt("Enter second number");
  let operand = prompt("Enter operand (+, -, * or /)");
  let result;

  if (firstNumber === "Q" || secondNumber === "Q" || operand === "Q") {
    break;
  }

  firstNumber = Number(firstNumber);
  secondNumber = Number(secondNumber);

  if (!Number.isNaN(firstNumber) && !Number.isNaN(secondNumber)) {
    switch (operand) {
      case "+":
        result = firstNumber + secondNumber;
        break;
      case "-":
        result = firstNumber - secondNumber;
        break;
      case "*":
        result = firstNumber * secondNumber;
        break;
      case "/":
        result = firstNumber / secondNumber;
        break;
      default:
        result = "Error: unknown operand";
    }
  } else {
    result = "Error: at least one of the entered values is not a number";
  }
  alert(result);
}

//
// Initial contact list
let contacts = [
  { name: "John", phone: "123-456-789", email: "john@example.com" },
  { name: "Emma", phone: "987-654-321", email: "emma@example.com" },
  { name: "Mateo", phone: "555-222-111", email: "mateo@example.com" },
];

let action; // variable to store user choice

// Main program loop
do {
  action = prompt(
    "What do you want to do? (first / last / all / new / quit)"
  ).toLowerCase();

  if (action === "first") {
    console.log("First contact:", contacts[0]);
  } else if (action === "last") {
    console.log("Last contact:", contacts[contacts.length - 1]);
  } else if (action === "all") {
    console.log("All contacts:");
    for (let i = 0; i < contacts.length; i++) {
      console.log(i + 1 + ".", contacts[i]);
    }
  } else if (action === "new") {
    let newName = prompt("Enter the name of the new contact:");
    let newPhone = prompt("Enter the phone number of the new contact:");
    let newEmail = prompt("Enter the email of the new contact:");

    if (newName && newPhone && newEmail) {
      let newContact = { name: newName, phone: newPhone, email: newEmail };
      contacts.push(newContact);
      console.log("New contact added:", newContact);
    } else {
      console.log(
        "Contact not added. All fields (name, phone, email) are required."
      );
    }
  } else if (action !== "quit") {
    console.log("Invalid choice! Please type: first, last, all, new, or quit.");
  }
} while (action !== "quit");

console.log("Program ended. Goodbye!");
