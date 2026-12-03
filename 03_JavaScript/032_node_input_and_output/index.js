// Node.js is a powerful runtime environment for executing JavaScript code server-side. One of its useful features is the ability to handle command-line arguments using process.argv. This guide will help you understand how to use process.argv to get input from a Node.js script run in the terminal.

// ## Understanding process.argv

// process.argv is an array that contains the command-line arguments passed when you run a Node.js script. The first two elements of this array are always:

// * The path to the Node.js executable (your installation of Node)
// * The path to the JavaScript file being executed (your file)

// Any additional command-line arguments follow these two elements.

// ## Example Structure of process.argv

// Consider a script called example.js:

// // example.js
// console.log(process.argv);

// If you run this script with some arguments:

// node example.js arg1 arg2 arg3

// The output will be:

// [  '/path/to/node',  '/path/to/example.js',  'arg1',  'arg2',  'arg3']

// ## How to Use process.argv

// To make use of the command-line arguments, you typically slice the first two elements off the array. Here’s how to do it:

// // example.js
// const args = process.argv.slice(2);
// console.log(args);

// Now, running the script with arguments:

// node example.js arg1 arg2 arg3

// Will output:

// [ 'arg1', 'arg2', 'arg3' ]

// ## A Practical Example

// Let’s create a simple script that takes two numbers as arguments and prints their sum:

// sum.js
// Get two numbers from the command line
const args = process.argv.slice(2);
// Check if the user provided exactly two numbers
if (args.length !== 2) {
  console.error('Please provide exactly two numbers');
  return;
}
// Parse the arguments into numbers
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseFloat
const num1 = parseFloat(args[0]);
const num2 = parseFloat(args[1]);
// Check if the user provided two numbers
if (isNaN(num1) || isNaN(num2)) {
  console.error('Both arguments must be numbers');
  return;
}

const sum = num1 + num2;
console.log(`The sum of ${num1} and ${num2} is ${sum}`);
return;

// Run the script like this:

// node sum.js 3 4

// The output will be:

// The sum of 3 and 4 is 7

// Using process.argv, you can easily access command-line arguments in your Node.js scripts. This enables you to create more interactive and flexible programs. You can build a wide range of applications directly from the terminal. Happy coding!