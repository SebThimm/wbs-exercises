// In programming, a language is said to have First-class functions when functions in that language are treated like any other variable.

// This means a function can be passed as an argument to other functions, can be returned by another function and can be assigned as a value to a variable.

// This concept is a cornerstone of functional programming and is widely utilized in many programming languages, including JavaScript.

// Higher-order functions allow you to create more abstract, concise, and reusable code which can manipulate other functions or data structures efficiently.

// ## Higher-Order Array Methods in JavaScript

// Methods in arrays that are higher-order functions are known as, well, higher-order array methods!

// Using these methods can help reduce the complexity of the code, avoid common mistakes with loop management, and improve readability.

// We cannot stress enough how important it is to get familiar with them!

console.info('First-class functions');
// A function can be assigned to a variable
const myFunc = (param) => console.log(param);
myFunc('Hello');
// A function can be passed as a parameter to another function
const anotherFunction = (callback, value) => {
  // This is a callback because the function passed down is called back in the body of this function!
  callback(value);
};
anotherFunction(myFunc, 'Jorge');
// A function can be returned by another function
const addFactory = (add) => {
  return (num) => num + add;
};
const addTwo = addFactory(2);
const addThree = addFactory(3);
const addFour = addFactory(4);
console.log(addTwo(3)); // Outputs: 5
console.log(addThree(3)); // Outputs: 6
console.log(addFour(3)); // Outputs: 7
// And that kiddos, is a function factory
console.info('Higher-order array methods');
// Observe how each method takes a function as parameter!
const numbers = [1, 2, 3, 4, 5, 6];
const squares = numbers.map((x) => x * x);
console.log(squares); // [1, 4, 9, 16, 25, 36]

const even = numbers.filter((x) => x % 2 === 0);
console.log(even); // [2, 4, 6]

numbers.forEach((x) => console.log(x)); // 1, 2, 3, 4, 5, 6
