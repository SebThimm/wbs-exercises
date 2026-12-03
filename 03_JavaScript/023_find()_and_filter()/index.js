// ## find()

// The .find() method in JavaScript is a versatile array method that is used to search for an element in an array that meets a specific condition specified in a callback function.

// It returns the first element that satisfies the condition or undefined if no such element is found.

// Unlike methods like .filter(), which returns all elements that meet the condition, .find() stops searching once it locates the first matching element, making it efficient for finding a single item in an array.

// # Characteristics of .find()
//  * Non-mutating: It does not alter the original array.
//  * Immediate return: Returns as soon as a matching element is found, or undefined if no match is found.
//  * Single element return: Only returns the first element that satisfies the provided testing function, rather than a subset of elements.

// # Practical Use Cases
//  * Locating a specific item: Finding an item in an array based on specific criteria, such as finding a user by a unique identifier.
//  * Conditional checks: Checking for the presence of an element that meets certain conditions without needing to traverse the entire array if not necessary.
//  * Data retrieval: Useful in scenarios where you need to retrieve an object from a collection that meets certain criteria, such as fetching details about a product based on its ID.

/*
// Array of objects representing people
const people = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 },
  { name: 'Carol', age: 35 },
];
*/
const people = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 },
  { name: 'Carol', age: 35 },
  { name: 'Dave', age: 20 },
];

// Find a person named 'Bob'
console.info('Find Bob');
const bob = people.find((person) => person.name === 'Bob');
console.log('Found Bob: ', bob);
console.info('Try to find Rumpelstilzchen');
const rumpelstilzchen = people.find(
  (person) => person.name === 'Rumpelstilzchen',
);
console.log('Found Rumpelstilzchen: ', rumpelstilzchen);

// Array of numbers
const numbers = [10, 20, 30, 40, 50, 24, 26];

console.info('Find first number larger than condition');
// Find the first number greater than 25
const firstLargeNumber = numbers.find((number) => number > 25);
console.log('First number greater than 25: ', firstLargeNumber);
console.log(numbers); // in their order inside the array


// ## filter()

// The .filter() method in JavaScript is an essential array method that creates a new array with all elements that pass the test implemented by the provided function.

// Unlike the .find() method which stops at the first match, .filter() continues to iterate over the entire array, collecting all elements that meet the condition into a new array.

// This makes .filter() ideal for extracting multiple elements based on specific criteria.

// # Characteristics of .filter()
//  * Non-mutating: It does not alter the original array but instead returns a new array.
//  * Selective: Only elements that return true from the callback function are included in the new array.
//  * Versatile: Commonly used in data processing, such as extracting subsets of data that match certain criteria.

// # Practical Use Cases
//  * Data separation: Useful for separating or sorting data into different categories based on conditions.
//  * Search functionality: Implementing search features where multiple items may match the search criteria.
//  * Condition-based processing: Processing elements that meet specific conditions, useful in applications like rendering lists that fit certain parameters.


// Array of objects representing people with ages
/*
const people = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 },
  { name: 'Carol', age: 35 },
  { name: 'Dave', age: 20 },
];
*/
// moved this declaration up

console.info('Find people older or 30');
// Filter people who are 30 or older
const adults = people.filter((person) => person.age >= 30);
console.log('People 30 or older:', adults);

console.info('Filter only numbers');
// Array of mixed types of data
const data = [1, 'two', 3, 'four', 5];

// Filter only numeric values
const numbersOnly = data.filter((item) => typeof item === 'number');
console.log('Original array remains the same:', data);
console.log('Numeric values:', numbersOnly);