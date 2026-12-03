// TODO: Create a multiline string using template literals
let firstName = "Gabby";
let middleName = "Taylor";
let lastName = "Smith";

 return fullName = `Hello ${firstName} ${middleName} ${lastName}!`;
 console.log(fullName);
// TODO: Create a function that uses template literals for HTML generation
function generateList(items) {
  let header = "HTML template Strings";
  let list = `<h2>${header}</h2><ol>`;

  for (const item of items) {
    list += `<li>${item}</li>`;
  }
  list += `</ol>`;
  return list;}
  const container = document.getElementById("list-container");
console.log(generateList(["Ants", "Birds", "Cats"]));
// TODO: Convert regular functions to arrow functions
const greet = (name) => `Hello, ${name}!`;
console.log(greet("Emily"));
// TODO: Use arrow functions with array methods
const fullname = (names) => names.join(".");
console.log(fullname(["Jamie", "Taylor", "Abrams"]));