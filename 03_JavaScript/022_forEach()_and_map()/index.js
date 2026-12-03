// ## forEach()

// The .forEach() method in JavaScript is a versatile higher-order function that belongs to the Array prototype.

// It allows you to execute a provided function once for each element in an array.

// Unlike many other array methods that transform the array or generate a new one based on some criteria, .forEach() is typically used for performing operations on each element without creating a new array.

// This can include mutating the array, logging information, or performing side effects using the elements of the array.


// Array of numbers
const numbers = [1, 2, 3, 4, 5];

// Log each number multiplied by 2
console.info('Logging each number multiplied by 2:');
numbers.forEach((number, index) => {
  console.log(`Index ${index}: ${number * 2}`);
});

// Update array elements
// Mutating the array is technically possible but discouraged!
console.info('Updating array elements to be squared:');
const whateverItReturns = numbers.forEach((number, index, arr) => {
  arr[index] = number * number;
});
console.log('Squared Numbers: ', numbers);
console.log('forEach does not return anything: ', whateverItReturns);


// ## map()

// The .map() method in JavaScript is a powerful higher-order function that transforms an array by applying a function to each of its elements and returns a new array containing the results.

// It is part of the Array prototype, and it's a staple in functional programming because it allows you to implement transformations cleanly and efficiently without mutating the original array.

// # Characteristics of .map()

//  * Return Value: Every execution of the callback function should return a value; this value is then added to the new array that .map() returns.
//  * Functionality: It can be used for any purpose where you need to transform elements of an array into a new set of values, such as converting data formats, applying calculations, or altering data structure.

// # Practical Use Cases

//  * Data transformation: Useful for converting raw data into more useful formatted data.
//  * Applying calculations: Calculating values based on array elements, such as pricing after tax, scores adjustments, etc.
//  * Changing structure: Transforming the structure of objects within an array, like adding new keys to objects or converting objects to arrays.


// Array of numbers
// const numbers = [1, 2, 3, 4, 5]; // already declared above

// Create a new array of squares of the original numbers
console.info('New array with squared numbers');
const squares = numbers.map((number) => number * number);
console.log('Squares:', squares);

// Array of objects
const people = [
  { name: 'Alice', age: 17 },
  { name: 'Bob', age: 30 },
  { name: 'Carol', age: 35 },
];

// Increase age by 1 and add a new field 'canVote'
console.info('New array with additional properties');
const updatedPeople = people.map((person) => {
  const updatedAge = person.age + 1;

  return {
    ...person,
    age: updatedAge,
    canVote: updatedAge >= 18,
  };
});
console.log('The original people array remains the same:', people);
console.log('Updated People:', updatedPeople);

// Convert objects to array of names
const names = people.map((person) => person.name);
console.log('Names:', names);