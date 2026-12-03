// Destructuring in JavaScript is a convenient way of extracting values from arrays or properties from objects into distinct variables.

// It allows for a concise syntax to unpack values from data structures directly into variables, making code more readable and expressive.

// It makes your code more concise and readable by allowing you to unpack values directly into variables.

// Whether you are working with arrays, objects, or nested data structures, destructuring provides a powerful syntax to handle them effectively.

// Array Destructuring
console.info('Array Destructuring');
const array = [1, 2, 3, 4];
console.log(' ');

// Basic array destructuring
console.info('Basic array destructuring');
const [a, b] = array;
console.log(a); // Output: 1
console.log(b); // Output: 2
console.log(' ');

// Skipping elements
console.info('Skipping elements');
const [first, , third] = array;
console.log(first); // Output: 1
console.log(third); // Output: 3
console.log(' ');

// Default values
console.info('Default values');
const [x = 10, y = 20, z = 30] = [1];
console.log(x); // Output: 1
console.log(y); // Output: 20
console.log(z); // Output: 30
console.log(' ');

// Nested array destructuring
console.info('Nested array destructuring');
const nestedArray = [1, [2, 3], 4];
const [n1, [n2, n3], n4] = nestedArray;
console.log(n1); // Output: 1
console.log(n2); // Output: 2
console.log(n3); // Output: 3
console.log(n4); // Output: 4
console.log(' ');

// Object Destructuring
console.info('Object Destructuring');
const person = {
  name: 'Alice',
  age: 25,
  city: 'New York',
  address: {
    street: '123 Main St',
    zipcode: '10001',
  },
};
console.log(' ');

// Basic object destructuring
console.info('Basic object destructuring');
const { name, age } = person;
console.log(name); // Output: Alice
console.log(age); // Output: 25
console.log(' ');

// Nested object destructuring
console.info('Nested object destructuring');
const {
  address: { street, zipcode },
} = person;
console.log(street);
console.log(zipcode);
console.log(' ');

// Be careful if a property is undefined
console.info('Be careful if a property is undefined');
const { something } = person;
// This will simply yield undefined
console.info('This will simply yield undefined');
console.log(something);
console.log(' ');


// but if we try to destructure from something...
console.info('but if we try to destructure from something...');
try {
  const {
    something: { somethingElse },
  } = person;
} catch (e) {
  console.error(e);
}
console.log(' ');

// Renaming variables
console.info('Renaming variables');
const { name: fullName, age: years } = person;
console.log(fullName); // Output: Alice
console.log(years); // Output: 25
console.log(' ');

// Default values
console.info('Default values');
const { name: n, country = 'Unknown' } = person;
console.log(' ');

// Function parameters
console.info('Function parameters');

// This function takes an object as a parameter. We can destructure the object directly in the parameter list!
function greet({ name, age }) {
  console.log(`Hello, my name is ${name} and I am ${age} years old.`);
}

greet(person); // Output: Hello, my name is Alice and I am 25 years old.
console.log(' ');