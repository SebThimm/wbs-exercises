console.info('Function constructors');
function Person(name, age) {
  this.name = name;
  this.age = age;

  this.describe = function () {
    return `${this.name} is ${this.age} years old.`;
  };
}

let alice = new Person('Alice', 25);
let sarah = new Person('Sarah', 30);
console.log(alice.describe()); // Outputs: "Alice is 25 years old."
console.log(sarah.describe()); // Outputs: "Sarah is 30 years old."

console.info('Classes');
class Human {
  // Sorry, couldn't reuse Person :D
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  describe() {
    return `${this.name} is ${this.age} years old.`;
  }
}

let bob = new Human('Bob', 30);
console.log(bob.describe()); // Outputs: "Bob is 30 years old."

/* 
Both a class and a function constructor, are internally functions
Classes are just syntax sugar and brought JS closes to the way objects work in 
other languages
*/
console.info('Syntax sugar');
console.log(typeof Person);
console.log(typeof Human);
