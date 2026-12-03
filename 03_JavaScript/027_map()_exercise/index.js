// Objective:

// Learn how to use the map method to create a new array by transforming each element of an existing array in JavaScript. Unlike forEach, map returns a new array.

// Instructions:

// 1. Initialize an Array of Numbers:
//    * Create an array called numbers containing the following values in order: 1, 2, 3, 4, 5.

// 2. Use the map Method to Create a New Array with Doubled Values:
//    * Use the map method to create a new array called doubledNumbers where each value is double the corresponding value in numbers.
//    * Print the doubledNumbers array to the console.

// 3. Use the map Method to Create a New Array of Strings:
//    * Use the map method to create a new array called stringNumbers where each value is the corresponding number in numbers converted to a string with the prefix "Number: ".
//    * Print the stringNumbers array to the console.

// 4. Use the map Method to Create a New Array of Objects:
//    * Use the map method to create a new array called numberObjects where each value is an object with the properties original (the original number) and squared (the square of the number).
//    * Print the numberObjects array to the console.


const numbers = [1, 2, 3, 4, 5];

console.info('Original array:');
console.log(numbers);
console.log(' ');

console.info('Doubled values array:');
const doubledNumbers = numbers.map((number) => number * 2);
console.log(doubledNumbers);
console.log(' ');

console.info('Numbers converted to strings array:');
const stringNumbers = numbers.map((number) => `Number: ${number}`);
console.log(stringNumbers);
console.log(' ');

console.info('Objects array:');
const numberObjects = numbers.map((number) => ({
  original: number,
  squared: number * number,
}));
console.log(numberObjects);
console.log(' ');