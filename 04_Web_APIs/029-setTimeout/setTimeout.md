# 📚 setTimeout

### `setTimeout`

`setTimeout` is a method that allows you to execute a function once after a specified delay in milliseconds.

### Syntax

```javascript
const timeoutID = setTimeout(function, delay, ...args);
```

- **function**: The function you want to execute after the delay.
- **delay**: The time to wait before executing the function, in milliseconds.
- **...args**: Optional arguments to pass to the function when it is executed.

### Example

```javascript
function greet() {
  console.log("Hello, World!");
}

setTimeout(greet, 2000); // Executes the greet function after 2 seconds
```

### Clearing `setTimeout`

If you need to cancel the execution of a function scheduled with `setTimeout`, you can use `clearTimeout`. This is important to remove any unwanted side-effect if you move to a different page or section of your app

```javascript
const timeoutID = setTimeout(greet, 2000);

// To cancel the timeout
clearTimeout(timeoutID);
```

```javascript
function greet() {
  console.log('Hello, World!');
}

setTimeout(greet, 2000); // Executes the greet function after 2 seconds

// this will never get executed because the next line cancels it before it can be fired!
const timeoutID = setTimeout(greet, 2000);

// To cancel the timeout
clearTimeout(timeoutID);
```

### Using `setTimeout` for Delayed Execution

`setTimeout` is particularly useful for delaying actions that should not occur immediately. For instance, you might use `setTimeout` to show a message to users after they have been on a page for a certain period.

```javascript
function showWelcomeMessage() {
  console.log("Welcome to our website!");
}

setTimeout(showWelcomeMessage, 5000); // Shows the message after 5 seconds
```