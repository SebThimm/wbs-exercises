// ### Web Storage API: More Complex Data

/*
Objective:

Get the value of an input field, store it in localStorage as an array of objects.

Instructions:

Store data:

    From the boilerplate, get the contents of the input once the form is submitted.
    Make sure the input is not empty before saving!
    For every user input, create an object with the following properties:
        id: check this out, since a UUID may not be a valid CSS selector, we will remove the hyphens and prepend the prefix task-
        content: the user input
    Store this value in localStorage as part of an array. Store the new value at the beginning of the array!
    Reset the form

Retrieve data:

    Every time you hit the "Submit" button, add a new list item to the empty ul. Make sure the new item is at the top!
        Set the id of the object as an id to the list item element, it'll come in handy.
        Within the list item, add a red button that reads 'Delete'. Make it look cool! 😀
        Attach an event to this button on click, for now, just log the id of the item!
    Make sure that when the document loads, you populate the contents of your storage item into the list. You can try to add an event listener of type load to the window itself!

Delete:

    Make sure that clicking on a given 'Delete' button, deletes the item from the DOM but also from the array in localStorage. Tip: use the .filter method

Reload:

    Just because we can. Add an event to the reload button so it reloads the preview. Your stored data should reload too!

Bonus:

    Chances are your code for creating the list items on load and new creation is VERY similar, if not the same, try to abstract it into a reusable function called createListItem. This approach is called DRY

Tip: Verify the Storage section in the browser's developer tools to make sure the data is there!
*/

document.querySelector('form').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent the default form submission behavior

  const inputField = document.querySelector('input');
  const inputValue = inputField.value.trim(); // Get the input value and trim whitespace

  if (inputValue) { // Check if the input is not empty
    const newTask = {
        // UUIDs can start with a digit, which isn't a valid CSS id selector -> strip hyphens, add "task-" prefix
        id: 'task-' + crypto.randomUUID().replaceAll('-', ''),
        content: inputValue,
    };
    let storedData = JSON.parse(localStorage.getItem('dataArray')) || []; // Retrieve existing data or initialize an empty array
    storedData.unshift(newTask); // Add the new value to the beginning of the array
    localStorage.setItem('dataArray', JSON.stringify(storedData)); // Store the updated array in localStorage

    event.target.reset(); // event.target is the form itself -> clears all its fields
    document.querySelector('ul').prepend(createListItem(newTask)); // prepend = insert as first child -> newest on top
  }
});

function loadTasks() {
  const ul = document.querySelector('ul');
  
  const storedData = JSON.parse(localStorage.getItem('dataArray')) || []; // Retrieve the stored data

  // Array is already newest-first (unshift), so append keeps that order on the page
  storedData.forEach(item => {
    ul.append(createListItem(item));
  });
}

// Builds (but doesn't insert) one <li> for a task -> reused on load and on submit (DRY)
function createListItem(task) {
    const li = document.createElement('li');
    li.id = task.id; // same id as in localStorage -> links DOM element and stored object
    const span = document.createElement('span');
    span.textContent = task.content;
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'bg-red-500 hover:bg-red-400 text-white px-2 py-1 rounded';
    li.className = 'flex justify-between items-center p-2 border-b';
    // Closure: the listener still "remembers" this li and task when clicked later
    deleteBtn.addEventListener('click', () => {
        li.remove(); // remove from DOM
        // Re-read storage at click time -> other tasks may have been added/deleted since
        const storedData = JSON.parse(localStorage.getItem('dataArray')) || [];
        // filter returns a NEW array with every task except the clicked one
        const updatedData = storedData.filter(item => item.id !== task.id);
        localStorage.setItem('dataArray', JSON.stringify(updatedData));
    });
    li.append(span, deleteBtn);
    return li;
}

// Populate the list when the document loads
window.addEventListener('load', loadTasks);

// Reload button functionality
document.querySelector('#reload').addEventListener('click', function() {
  location.reload(); // Reload the page
});