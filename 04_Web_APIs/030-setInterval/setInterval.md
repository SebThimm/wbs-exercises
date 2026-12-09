# 📚 setInterval

### `setInterval`

`setInterval` is a method that allows you to repeatedly execute a function at a specified interval in milliseconds.

### Syntax

```javascript
const intervalID = setInterval(function, interval, ...args);
```

- **function**: The function you want to execute repeatedly.
- **interval**: The time between each execution of the function, in milliseconds.
- **...args**: Optional arguments to pass to the function each time it is executed.

### Example

```javascript
function greet() {
  console.log("Hello, World!");
}

setInterval(greet, 1000); // Executes the greet function every 1 second
```

### Clearing `setInterval`

If you need to stop the repeated execution of a function scheduled with `setInterval`, you can use `clearInterval`.

```javascript
const intervalID = setInterval(greet, 1000);

// To cancel the interval
clearInterval(intervalID)
```

```javascript
function greet() {
  console.log('Hello, World!');
}

const intervalID = setInterval(greet, 1000); // Executes the greet function every 1 second

setTimeout(
  () =>
    // To cancel the interval
    clearInterval(intervalID),
  10000,
); // a timeout to remove the interval after 10 seconds!
```

### Using `setInterval` for Repeated Actions

`setInterval` is great for tasks that need to happen repeatedly at regular intervals, such as updating the time displayed on a web page or making periodic API calls.

```javascript
function updateClock() {
  let now = new Date();
  console.log(now.toLocaleTimeString());
}

setInterval(updateClock, 1000); // Updates the clock every second
```
