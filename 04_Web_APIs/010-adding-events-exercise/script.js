// Objective

// In this exercise, you will practice attaching events to elements using JavaScript. You will also explore the differences between addEventListener and onEvent properties.

// Instructions

//     HTML Structure:
//         Use the provided HTML structure which includes three buttons and an empty ul element.

//     JavaScript Tasks:
//         Attach an event to the first button to create a new li in the ul with a random task from the provided array.
//             Make sure you scroll to the last task so the last one is always visible!
//         Attach an event to the second button to display an alert with a custom message.
//         Attach an event to the third button to output a custom message to the console.

// What would happen if instead of element.addEventListener('click', listener) you used element.onclick = listener? What are the differences?



// You can work here or download the template
// Array of 10 random tasks as strings
const tasks = [
  'Complete the project',
  'Attend the meeting',
  'Write a report',
  'Review the code',
  'Fix the bugs',
  'Update the documentation',
  'Plan the next sprint',
  'Conduct user testing',
  'Optimize the performance',
  'Design',
];

const addItemBtn = document.querySelector('#add-item-btn');
const alertBtn = document.querySelector('#alert-btn');
const consoleBtn = document.querySelector('#console-btn');

const taskList = document.querySelector('#item-list');

// console.log(addItemBtn);
// console.log(alertBtn);
// console.log(consoleBtn);
// console.log(taskList);

addItemBtn.addEventListener('click', (e) => {
    const randomIndex = Math.floor(Math.random() * tasks.length);
    // console.log(randomIndex);
    const li = document.createElement('li');
    li.textContent = tasks[randomIndex];
    taskList.append(li);
    li.scrollIntoView({ behavior: 'smooth', block: 'end'});
    // alternative: taskList.scrollTop = taskList.scrollHeight;
});

// addItemBtn.onclick = (e) => {
//     const randomIndex = Math.floor(Math.random() * tasks.length);
//     // console.log(randomIndex);
//     const li = document.createElement('li');
//     li.textContent = tasks[randomIndex];
//     taskList.append(li);
//     li.scrollIntoView({ behavior: 'smooth', block: 'end'});
//     // alternative: taskList.scrollTop = taskList.scrollHeight;
// };

alertBtn.addEventListener('click', (e) => {
    alert("Hello! I am an alert box!!");
});

// alertBtn.onclick = (e) => {
//     alert("Hello! I am an alert box!!");
// };

consoleBtn.addEventListener('click', (e) => {
    console.log('Hello! I am a console message!!');
});

// consoleBtn.onclick = (e) => {
//     console.log('Hello! I am a console message!!');
// };

// onclick can hold only one handler, so a second assignment overwrites the first. addEventListener can register several handlers, supports options like once and capture, and pairs with removeEventListener. It's generally the preferred approach.
// Example of difference between onclick and addEventListener

// consoleBtn.onclick = () => console.log('first');
// consoleBtn.onclick = () => console.log('second');   // only "second" is logged

// consoleBtn.addEventListener('click', () => console.log('A'));
// consoleBtn.addEventListener('click', () => console.log('B')); // logs A and B