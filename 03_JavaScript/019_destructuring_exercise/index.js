// ### Objective

// Learn how to use destructuring to extract values from objects and arrays in JavaScript.

// ## Instructions

//  * Simple Array Destructuring
//    Extract the first two elements from the fruits array and store them in variables fruit1 and fruit2.

//  * Skipping Elements in Array Destructuring
//    Extract the first and third elements from the fruits array, skipping the second element.

//  * Simple Object Destructuring
//    Extract the name and age properties from the person object.

//  * Nested Object Destructuring
//    Extract the city from the address property of the person object.

//  * Destructuring in Function Parameters
//    displayPerson is a function that takes a person object and logs the name and age properties using dot notation. Modify the function to destructure the name and age properties directly in the parameters.
//    Modify the function to use destructuring in the parameters

// You can work here or download the template!
// Initial array
const fruits = ['apple', 'banana', 'cherry', 'date'];
console.info('Initial array');
console.log(fruits);
console.log(' ');

console.info('Simple Array Destructuring');
const [fruit1, fruit2] = fruits;
console.log('fruit1:', fruit1);
console.log('fruit2:', fruit2);
console.log(' ');

console.info('Skipping Elements in Array Destructuring');
const [fruitA, , fruitC] = fruits;
console.log('fruitA:', fruitA);
console.log('fruitC:', fruitC);
console.log(' ');

// Initial object
console.info('Initial object');
const person = {
  name: 'John Doe',
  age: 30,
  address: {
    city: 'New York',
    zip: '10001',
  },
};
console.log(person);
console.log(' ');

console.info('Simple Object Destructuring');
const { name, age } = person;
console.log('name:', name);
console.log('age:', age);
console.log(' ');

console.info('Nested Object Destructuring');
const { 
  address: {city}
 } = person;
console.log('city:', city);
console.log(' ');

// Initial function
// function displayPerson(person) {
//   console.log(`Name: ${person.name}, Age: ${person.age}`);
// }

function displayPerson({ name, age }) {
  console.log(`Name: ${name}, Age: ${age}`);
}

console.info('Destructuring in Function Parameters');
displayPerson({ name: 'Alice', age: 25});
console.log(' ');