// let contacts = [
//   {
//     name: "Maxwell Wright",
//     phone: "(0191) 719 6495",
//     email: "Curabitur.egestas.nunc@nonummyac.co.uk",
//   },
//   {
//     name: "Raja Villarreal",
//     phone: "0866 398 2895",
//     email: "posuere.vulputate@sed.com",
//   },
//   {
//     name: "Helen Richards",
//     phone: "0800 1111",
//     email: "libero@convallis.edu",
//   },
// ];

// // write your code here
// let newName = prompt("Enter the name of the new contact:");
// let newPhone = prompt("Enter the phone number of the new contact:");
// let newEmail = prompt("Enter the email address of the new contact:");

// // Step 3: Create a new contact object from the user's input
// let newContact = {
//   name: newName,
//   phone: newPhone,
//   email: newEmail,
// };

// // Step 4: Add the new contact to the end of the array
// contacts.push(newContact);

// let last = contacts.length - 1;

// console.log(
//   `${contacts[0].name} / ${contacts[0].phone} / ${contacts[0].email}`
// );
// console.log(
//   `${contacts[last].name} / ${contacts[last].phone} / ${contacts[last].email}`
// );

// // adsaf
// let contacts = [
//   {
//     name: "Maxwell Wright",
//     phone: "(0191) 719 6495",
//     email: "Curabitur.egestas.nunc@nonummyac.co.uk",
//   },
//   {
//     name: "Raja Villarreal",
//     phone: "0866 398 2895",
//     email: "posuere.vulputate@sed.com",
//   },
//   {
//     name: "Helen Richards",
//     phone: "0800 1111",
//     email: "libero@convallis.edu",
//   },
// ];
// // Step 2: Ask user what they want to do
// let action = prompt(
//   "What do you want to do? (first / last / new)"
// ).toLowerCase();

// // Step 3: Decide based on user's choice
// if (action === "first") {
//   console.log("First contact:", contacts[0]);
// } else if (action === "last") {
//   console.log("Last contact:", contacts[contacts.length - 1]);
// } else if (action === "new") {
//   // Ask for new contact details
//   let newName = prompt("Enter the name of the new contact:");
//   let newPhone = prompt("Enter the phone number of the new contact:");
//   let newEmail = prompt("Enter the email address of the new contact:");

//   // Step 4: Validation
//   if (newName && newPhone && newEmail) {
//     let newContact = { name: newName, phone: newPhone, email: newEmail };
//     contacts.push(newContact);
//     console.log("New contact added!");
//     console.log("Last contact (newly added):", contacts[contacts.length - 1]);
//   } else {
//     console.log(
//       "Contact not added. All fields (name, phone, email) are required."
//     );
//   }
// } else {
//   console.log("Invalid choice! Please type 'first', 'last', or 'new'.");
// }
