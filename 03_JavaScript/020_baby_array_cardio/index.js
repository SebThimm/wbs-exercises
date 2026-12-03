// Declare two variables, one with const and one with let
// Give each one any value you'd like (string, number, array, object, boolean)

const one = 'one';
let two = 2;

// Log the values of each one of them to the console

console.log(one);
console.log(two);

// Create an ES5 function (function declaration or function expression) with no parameters that prints a string to the console. Then call it.

function sayHello() {
  console.log('Hello, World!');
}
sayHello();

// Create an ES5 function that takes 2 parameters and **RETURNS** a string that includes those 2 parameters using template literal. Then log the value of that function to the console.

function sayHelloToNamePlusExclaim(name, exclamation) {
  console.log(`Hello, ${name}! Say it with me: ${exclamation}`);
}
sayHelloToNamePlusExclaim('Sebastian','Yaaaaay!!!');

// Transform the 2 ES5 functions from the previous exercises into ES6 (arrow function)

sayHelloES6 = () => {
  console.log('Hello, World!');
}
sayHelloES6();

sayHelloToNamePlusExclaimES6 = (personname, exclamation) => {
  console.log(`Hello, ${personname}! Say it with me: ${exclamation}`);
}
sayHelloToNamePlusExclaimES6('Sebastian','Yaaaaay!!!');

// Create an array containing 5 elements.

const myArray = [1,2,3,4,5];

// Log the first 2 values to the console

console.log(myArray[0],myArray[1]);

  // // 1. Destructuring
  // const [first, second] = myArray;
  // console.log(first, second);

  // // 2. slice, which logs them as an array: [ 1, 2 ]
  // console.log(myArray.slice(0, 2));

  // // 3. slice with spread, which logs them as separate values: 1 2
  // console.log(...myArray.slice(0, 2));

  // // 4. forEach with an index check
  // myArray.forEach((value, i) => {
  //   if (i < 2) console.log(value);
  // });

  // // 5. A for loop, which logs each value on its own line
  // for (let i = 0; i < 2; i++) {
  //   console.log(myArray[i]);
  // }

// Log the last element in the array to the console

console.log(myArray[myArray.length-1]);

  // // 1. at() with a negative index (ES2022)
  // console.log(myArray.at(-1));

  // // 2. slice with a negative index, which returns an array: [ 5 ]
  // console.log(myArray.slice(-1));

  // // 3. slice plus destructuring
  // const [last] = myArray.slice(-1);
  // console.log(last);

  // // 4. pop(), which removes the element from the array
  // console.log(myArray.pop());

  // // 5. Reverse a copy, then take the first element
  // console.log([...myArray].reverse()[0]);

  // // 6. findLast (ES2023), which finds the last element matching a condition
  // console.log(myArray.findLast(() => true));

// Log elements 3 and 4 in the array to the console

console.log(myArray[2],myArray[3]);

// Create an object with the keys "name", "age", "occupation" and "hobbies" (hobbies should be an array)

const person = {
  name: 'Bobo',
  age: '4',
  occupation: 'Toddler',
  hobbies: ['laughing', 'jumping', 'sleeping'],
}
console.log(person);

// Log the name to the console

console.log(person.name);

// Log the occupation and age to the console

console.log(person.occupation, person.age);

// Log all the hobbies to the console

console.log(person.hobbies);

for (hobby of person.hobbies) {
  console.log(hobby);
}

// Log only the first hobby to the console

console.log(person.hobbies[0]);

// Create an array containing 3 objects. The objects should have the same keys as the one in the previous exercise

const kindergarten = [
  {
    name: 'Bobo',
    age: 4,
    occupation: 'Toddler',
    hobbies: ['laughing', 'jumping', 'sleeping'],
  },
  {
    name: 'Mia',
    age: 5,
    occupation: 'Kindergartener',
    hobbies: ['drawing', 'singing', 'climbing'],
  },
  {
    name: 'Leo',
    age: 3,
    occupation: 'Toddler',
    hobbies: ['building', 'running', 'reading'],
  },
];

// Loop through the array of objects and log all the names to the console

for (child of kindergarten) {
  console.log(child.name);
}