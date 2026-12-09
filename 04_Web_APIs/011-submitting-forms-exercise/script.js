// ### DOM API: Submitting Forms

/*
Objective:

In this exercise, you will create a simple contact form and use JavaScript to handle the form submission, validate the fields, and display the submitted data.

Instructions:

    Add an event listener to handle form submission.
    Validate that all fields are not empty.
        If validation passes, output the form data to the console and display it in the p element as a list (ul)
        If not output an error message in the p element, style it as an error. Maybe something red and flashy?
        Make sure to toggle the error and success styles!
        Clear the form fields

In a real-life scenario, we would use yet another Web API to send the data from the form over the network to store the data, sign up a user, create an order, process a payment and a very long et cetera, that other Web API is called Fetch API. We will talk about it very soon!
*/


const contactForm = document.querySelector('#contact-form');
const nameForm = document.querySelector('#name');
const emailForm = document.querySelector('#email');
const messageForm = document.querySelector('#message');
const outputForm = document.querySelector('#output');

const validationForm = () => {
    return (nameForm.value.trim() !== '' && emailForm.value.trim() !== '' && messageForm.value.trim() !== '')
};

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
        
    const userInput = {
        Name: nameForm.value,
        Email: emailForm.value,
        Message: messageForm.value
    }; 
    
    outputForm.replaceChildren();

    if (validationForm()) {
        console.log(userInput);
        const ul = document.createElement('ul');
        ul.classList.add('list-disc', 'pl-5');
        for (const [label, value] of Object.entries(userInput)) {
            const li = document.createElement('li');
            li.textContent = `${label}: ${value}`;
            ul.append(li);
        }
        outputForm.append(ul);
        outputForm.classList.remove('bg-red-500');
        outputForm.classList.add('bg-green-500');
        contactForm.reset();
    } else {
        const errorMessage = 'Error: Submission only possible after filling in all fields!';
        outputForm.append(errorMessage);
        outputForm.classList.remove('bg-green-500');
        outputForm.classList.add('bg-red-500');
    }
});