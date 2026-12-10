// ### Web Storage API: Store and Retrieve Data

/*
Get the value of an input field, store it in localStorage as an array of strings

## Instructions:

Store data:

    From the boilerplate, get the contents of the input once the form is submitted.
    Make sure the input is not empty before saving!
    Store this value in localStorage as part of an array. Store the new value at the beginning of the array!
    Reset the form

Retrieve data:

    Every time you hit the "Submit" button, add a new list item to the empty ul. Make sure the new item is at the top!
    Make sure that when the document loads, you populate the contents of your storage item into the list. You can try to add an event listener of type load to the window itself!

Reload:

    Just because we can. Add an event to the reload button so it reloads the preview. Your stored data should reload too!

Tip: Verify the Storage section in the browser's developer tools to make sure the data is there!
*/

document.querySelector('form').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent the default form submission behavior

  const inputField = document.querySelector('input');
  const inputValue = inputField.value.trim(); // Get the input value and trim whitespace

  if (inputValue) { // Check if the input is not empty
    let storedData = JSON.parse(localStorage.getItem('dataArray')) || []; // Retrieve existing data or initialize an empty array
    storedData.unshift(inputValue); // Add the new value to the beginning of the array
    localStorage.setItem('dataArray', JSON.stringify(storedData)); // Store the updated array in localStorage

    inputField.value = ''; // Reset the form input field
    updateList(); // Update the list with the new data
  }
});

function updateList() {
  const ul = document.querySelector('ul');
  ul.innerHTML = ''; // Clear the existing list items

  const storedData = JSON.parse(localStorage.getItem('dataArray')) || []; // Retrieve the stored data

  storedData.forEach(item => {
    const li = document.createElement('li'); // Create a new list item
    li.textContent = item; // Set the text content to the stored item
    ul.appendChild(li); // Append the list item to the ul
  });
}

// Populate the list when the document loads
window.addEventListener('load', updateList);

// Reload button functionality
document.querySelector('#reload').addEventListener('click', function() {
  location.reload(); // Reload the page
});