// The .some() and .every() methods are both higher-order functions in JavaScript used for testing elements in an array. They serve similar but distinct purposes for determining whether array elements meet certain conditions. These methods are especially useful when you need to check elements against a condition and get a Boolean return value indicating the outcome of those checks.

// ## .some() Method

// The .some() method tests whether at least one element in the array passes the test implemented by the provided function. It returns true as soon as it finds an element that satisfies the condition, otherwise it returns false.

//  * Non-mutating: Does not change the original array.
//  * Short-circuiting: Stops processing as soon as it finds an element that meets the condition.

// # Use Cases:
//  * Checking if any elements meet a certain threshold.
//  * Validating data to see if any items in a collection are valid or invalid based on criteria.

// ## .every() Method

// The .every() method tests whether all elements in the array pass the test implemented by the provided function. It returns true only if all elements meet the condition; otherwise, it returns false.


// Array of objects representing people with ages
const people = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 },
  { name: 'Carol', age: 17 },
];

// Check if there is any person younger than 18
console.info('Check if there is any person younger than 18');
const hasMinors = people.some((person) => person.age < 18);
console.log('Contains minors: ', hasMinors); // Output: true

// Check if all persons are older than 20
console.info('Check if all persons are older than 20');
const allAdults = people.every((person) => person.age > 20);
console.log('All are adults: ', allAdults); // Output: false

// Array of numbers
const numbers = [2, 4, 6, 8, 10];

// Check if any number is odd
console.info('Check if any number is odd');
const hasOddNumber = numbers.some((number) => number % 2 !== 0);
console.log('Contains odd number: ', hasOddNumber); // Output: false

// Check if all numbers are even
console.info('Check if all numbers are even');
const allEven = numbers.every((number) => number % 2 === 0);
console.log('All numbers are even: ', allEven); // Output: true