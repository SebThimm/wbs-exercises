# 📚 setTimeout and setInterval

As we know by now, JavaScript is a powerful and versatile language that offers various built-in functions for handling asynchronous operations. Two of the most commonly used functions for managing time-based tasks are `setTimeout` and `setInterval`. These functions are crucial for executing code after a specified delay or at regular intervals, respectively. Let's dive into their details.

```javascript
function greet1() {
  console.log('Hello, World!');
}

setTimeout(greet1, 2000); // Executes the greet function after 2 seconds

function greet2() {
  console.log('Hello, World!');
}

setInterval(greet2, 1000); // Executes the greet function every 1 second
```

Understanding `setTimeout` and `setInterval` is fundamental for managing time-based operations in JavaScript. They enable you to control the timing of function execution, which is essential for creating dynamic and responsive web applications. By mastering these methods, you can enhance user experiences with timed notifications, animations, and periodic updates.

A bit of trivia:

What do you think is the output of the following snippet?

```javascript
setTimeout(() => console.log('First'), 0);
setTimeout(() => console.log('Second'), 3);
console.log('Third');
```

Why? [Because of the event loop](https://www.youtube.com/watch?v=8aGhZQkoFbQ)!