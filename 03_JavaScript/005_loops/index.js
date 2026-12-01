// ### Objective:

// Write JavaScript code to count animals in a zoo. You will use different types of loops to count the same list of animals, helping you understand the nuances and applications of each loop type.

// ## Tasks:

//  1.  Use a for loop to count the total number of animals.
//  2.  Use a while loop to count animals whose names have five or more letters. You can check the length of a string
//  3.  Use a do...while loop to count animals until you encounter an animal whose name starts with 'm'

// Yes, yes, we could do this with array methods! But those declarative approaches use these basic loop constructs under the hood! So we better learn them! 😊

// You can work here or download the template!
// Array of animals in the zoo
const animals = ['lion', 'tiger', 'bear', 'giraffe', 'zebra', 'monkey'];

console.info('Counting animals in the zoo!');
console.log(' ');

console.info('Using a for loop to count total number of animals:');
let count1 = 0;
for (count1; count1 < animals.length; count1++) {
    console.log('Current count: ' + count1);
}
console.log('Final count: ' + count1);
console.log(' ');

console.info('Using a while loop to count animals whose names have 5 or more characters:');
let count2 = 0;
let i = 0;
while (i < animals.length) {
    if (animals[i].length >= 5) {
        console.log('Current count: ' + ++count2);
    }
    i++;
}
console.log('Final count: ' + count2);
console.log(' ');

console.info('Using a do...while loop to count animals until we encounter an animal whose name starts with "m":');
let countUntilM = 0;
do {
    if (animals[countUntilM].startsWith('m')) {
        break;
    }
    countUntilM++;
    console.log('Current count: ' + countUntilM);
} while (countUntilM < animals.length);
console.log('Final count: ' + countUntilM);
console.log(' ');