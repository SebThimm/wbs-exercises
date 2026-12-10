// CRUD Operations

// CREATE / UPDATE
// .setItem()
localStorage.setItem('newThing', 'Look Ma, I set something in local storage!');
// Setting a second Item with same key, overwrites the old one.

// READ
// .getItem()
const myNewThing = localStorage.getItem('newThing');
console.log('value of newThing:', myNewThing);
localStorage.setItem('newThing', '???');

console.log(localStorage.getItem('newThing'));
console.log('value of newThing after change:', myNewThing);

// DELETE
// .removeItem()
console.log(localStorage.getItem("newThing"));
setTimeout(() => {
    localStorage.removeItem('newThing');
    console.log('after removing:', localStorage.getItem('newThing')); // null
    console.log('variable after removing:', myNewThing);
}, 2000);

// .clear()
localStorage.setItem(
    'secondThing',
    'Look Ma, I set something else in localStorage!'
);
localStorage.setItem(
    'thirdThing',
    'Look Ma, I set a third thing in localStorage'
);

setTimeout(() => {
    localStorage.clear()
}, 1000);
