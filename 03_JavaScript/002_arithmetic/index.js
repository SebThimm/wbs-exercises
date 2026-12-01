// ### Objective:

// Write a JavaScript program that performs a series of arithmetic operations using mixed data types and prints the results to the console. You will explore how JavaScript handles operations involving both strings and numbers.

// ## Tasks:

//  1.  Addition with Mixed Types
//      *   Create a variable that stores a number.
        let num = 12;
//      *   Create a variable that stores a string representation of a number.
        let stringNum = '11';
//      *   Add these two variables and print the result.
        console.log(num + stringNum);
        console.log(typeof(num + stringNum));
//      *   Explain the output.
        // + concatenates if either operand is a string, so 12 becomes "12" -> "1211" (string)

//  2.  Subtraction with Mixed Types
//      *   Using the same string and number variables, subtract the string from the number and print the result.
        console.log(num - stringNum);
        console.log(typeof(num - stringNum));
//      *   Explain why the output differs from the addition.
        // - converts both operands to numbers, so '11' becomes 11 -> 1 (number)

//  3.  Multiplication with a String
//      *   Multiply the string variable by a new number and print the result.
        console.log(stringNum * 3);
        // * converts both operands to numbers, so '11' becomes 11 -> 11 * 3 = 33 (number)

//  4.  Division by a String
//      *   Divide a number by the string variable and print the result.
        console.log(stringNum / 3);
        // / also converts both operands to numbers -> 11 / 3 = 3.6666666666666665 (number)
        // The long decimal is floating-point precision, not a coercion effect

//  5.  Modulus Operation
//      *   Use modulus on two number variables and print the result.
        let num2 = 5;
        console.log(num % num2);
//      *   Change one of the numbers to a string and perform the modulus operation again. Print the result.
        console.log(num % stringNum);

//  6.  Perform a Series of Numeric Operations
//      *   Define several new numeric variables.
        let numA = 2;
        let numB = 5;
        let numC = 7;
        let numD = 1234;
//      *   Perform and print the result of each operation: addition, subtraction, multiplication, division, and modulus.
        console.log(numA + numB + numC);
        console.log(numA - numB - numC);
        console.log(numA * numB * numC);
        console.log(numA / numB / numC);
        console.log(numD % numC % numA);
//      *   For each operation, include at least one example that uses more than two numbers.

// ## Notes:
//  *   Consider what happens when operations are performed on different data types.
//  *   JavaScript performs type coercion in certain operations. Reflect on how this affects the results.

/*
Things to keep in mind

    Order matters: JavaScript evaluates left to right, so 1 + 2 + '3' gives "33", but '1' + 2 + 3 gives "123".

    Non-numeric strings give NaN: 12 - 'abc' is NaN, and NaN is a number type. With +, 12 + 'abc' is just "12abc".

    Empty and whitespace strings become 0: 5 * '' is 0, and 5 * ' ' is also 0.

    Explicit conversion is the safer habit: Use Number('11'), parseInt('11', 10) or unary +'11', so you don't depend on coercion. num + Number(stringNum) gives 23.

    Check types with typeof: typeof (num + stringNum) is "string", and typeof (num - stringNum) is "number". Adding this to your output proves your explanation.

    console.log hides quotes: It prints the string "1211" as 1211, so you can't see the type from the output alone. console.log(typeof ...) or console.log([num + stringNum]) shows the difference.

    Floating point: 0.1 + 0.2 gives 0.30000000000000004, the same effect behind the long decimal in your division results.
*/