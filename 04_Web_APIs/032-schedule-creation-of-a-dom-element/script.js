// ### Schedule the creation of a DOM element

/*
Objective:

Use setTimeout to schedule the creation of a DOM element that displays a promotion message styled with Tailwind CSS.

Instructions:

Use setTimeout to schedule the creation of a promotion message after 3 seconds.
Create a new DOM element (e.g., a <div>) for the promotion message.
Add some text to the promotion message, like "Special Offer: Get 20% off your next purchase!".
Use Tailwind CSS to style the message with a background color, padding, rounded corners, and centered text.
Append the new element to the message-container div.
*/

const messageContainer = document.querySelector('#message-container');

const promotionMessage = () => {
    const div = document.createElement('div');
    div.textContent = "Special Offer: Get 20% off your next purchase!";
    div.classList.add(
        'inline-block',          // shrink to fit the text, centered by the parent's text-center
        'bg-amber-400',          // background color
        'text-amber-950',        // dark text for contrast
        'font-semibold',
        'text-lg',
        'px-8', 'py-4',          // padding
        'rounded-xl',            // rounded corners
        'shadow-lg',
        'ring-2', 'ring-amber-500',
        'text-center',
        'transition-all', 'duration-700', 'opacity-0', 'translate-y-4'
    );
    messageContainer.append(div);
    // requestAnimationFrame(() => {
    //     requestAnimationFrame(() => {
    //         div.classList.remove('opacity-0', 'translate-y-4');
    //     });
    // });
    div.offsetHeight; // reading a layout property forces the browser to apply the starting styles now
    div.classList.remove('opacity-0', 'translate-y-4');
}

const timeoutId = setTimeout(promotionMessage, 3000);