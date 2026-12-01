// ### Objective:

// This exercise aims to familiarize you with different types of variable declarations in JavaScript (var, let, and const) and understand their scopes—global, function, and block. You'll explore how var behaves differently from let and const, especially in terms of redeclaration and scope leakage.

// ## Background:

// Variables in JavaScript can be declared using var, let, or const. Each has different implications for scope control and mutability:

//  *   var has function scope or global scope if declared outside any function. It can be re-declared and updated.
//  *   let has block scope (like within an if block or loop), cannot be re-declared within the same scope, but can be updated.
//  *   const also has block scope and cannot be re-declared or updated. It's perfect for declaring constants and for arrays or objects where contents might change but the reference does not.

// ## Task:

//  1.  Global and Function Scope with var:
//      *   Declare a global variable using var and log it.
        var globalVar = 'I am a global var';
//      *   Inside a function, declare another var variable with the same name but different value and log it within the function.
        const myFunc = () => {
            var globalVar = 'I am a liar, I am function scoped';
            console.log('globalVar in functions:', globalVar);
        }
//      *   Call your function.
        myFunc();
//      *   Log your global variable. Did it change? No! This is function scope!
        console.log('globalVar outside:', globalVar);

//  2.  Block Scope with let and const:
//      *   Inside a block (use an if statement with a condition of true), declare variables using let and const. Try redeclaring them within the same block to observe errors.
        const globalConst = 'I am a globalConst';
        if (true) {
            const globalConst = 'I am a liar, I am block scoped';
            console.log('globalConst in ifs:', globalConst);
        }
        console.log('globalConst outside:', globalConst);
//      *   Try to log them inside and outside the if statement. What happens?
        
//  3.  Redeclaration with var:
//      *   Try to redeclare your original global variable with var within the if block, log it in and outside the statement. What happens?
        if (true) {
            var globalVar = 'I am in a block scope, but var is not block scoped';
        }
        console.log('globalVar redeclared in a block:', globalVar);

//  4.  Usage of const for Arrays and Objects:
//      *   Declare an array and an object using const. Modify the contents of both and log their values before and after the changes.
        const array = [1,2,3,4,5];
        const object = {one: 1, two: true, three: 'yesyes'};
        console.log(array);
        console.log(object);
//      *   const is suggested for array and object declaration since it's only the contents that change but not the reference!

// ## Discussion Points:
//      *   Discuss why var might lead to unexpected results when used in blocks.
//      *   Explain why let and const are generally safer to use for controlling scope.
//      *   Consider the mutability of arrays and objects declared with const.