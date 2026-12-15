# 📖 ESM

With the introduction of ECMAScript Modules (ESM) in ES6, JavaScript developers gained a powerful and flexible way to manage and organize code. One of the key features of ESM is the ability to export and import functions, objects, or values from one module to another. There are two main types of exports in ESM: default exports and named exports. Understanding how and when to use each can greatly enhance your coding experience.

### First things first: What is ECMA?

ECMA (European Computer Manufacturers Association) is an industry association dedicated to standardizing information and communication systems. For JavaScript, ECMA is significant because it publishes the ECMAScript specification, the standardized scripting language upon which JavaScript is based. This specification defines the core features and syntax of the language, ensuring consistency and compatibility across different implementations. The ECMAScript standard is updated periodically to introduce new features and improvements, which JavaScript engines then implement. This process helps maintain JavaScript's evolution and interoperability across various platforms and environments. ❤️

### Default Exports

A default export allows you to export a single value from a module. This value can be a function, class, object, or primitive. The key characteristic of a default export is that it can be imported with any name, making it highly flexible.

**Example: Default Export**

Let’s say you have a file called `math.js` where you want to export a function as the default export.

```javascript
// math.js
export default function add(a, b) {
  return a + b;
}
```

To import this default export in another file, you can use any name you like:

```javascript
// app.js
import addFunction from "./math.js";
console.log(addFunction(2, 3)); // Outputs: 5
```

In this example, `addFunction` is just a name chosen for the import. You could just as easily name it `add`, `sum`, or anything else.

### Named Exports

Named exports allow you to export multiple values from a module. Each exported value must be imported using the same name it was declared with. This is useful for exporting multiple functions, classes, or constants from a single module.

**Example: Named Exports**

In the same `math.js` file, you might have multiple functions that you want to export:

```javascript
// math.js
export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}
```

To import these functions in another file, you must use their exact names:

```javascript
// app.js
import { add, subtract } from "./math.js";
console.log(add(2, 3)); // Outputs: 5
console.log(subtract(5, 2)); // Outputs: 3
```

Notice the use of curly braces `{ }` when importing named exports. This indicates that you are importing specific values by their names.

### Combining Default and Named Exports

It’s also possible to combine default and named exports in a single module. This can be useful if you want to provide a primary function or class as the default export, along with additional utility functions or constants.

**Example: Combining Default and Named Exports**

Consider the following `math.js` file:

```javascript
// math.js
export default function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

export const PI = 3.14159;
```

To import these in another file, you can do it like this:

```javascript
// app.js
import addFunction, { subtract, PI } from "./math.js";
console.log(addFunction(2, 3)); // Outputs: 5
console.log(subtract(5, 2)); // Outputs: 3
console.log(PI); // Outputs: 3.14159
```

In this example, `addFunction` is the default export, while `subtract` and `PI` are named exports.

### Re-exporting

Another powerful feature of ESM is the ability to re-export values from another module. This is useful for creating a central module that consolidates exports from multiple modules. This time, we will have the modules in a dedicated `modules` directory.

**Example: Re-exporting**

Imagine you have two modules, `modules/math.js` and `modules/geometry.js`:

```javascript
// modules/math.js
export function add(a, b) {
  return a + b;
}
export function subtract(a, b) {
  return a - b;
}
```

```javascript
// modules/geometry.js
export const PI = 3.14159;
export function calculateCircumference(radius) {
  return 2 * PI * radius;
}
```

You can create a central module, `modules/index.js`, that re-exports these values:

```javascript
// modules/index.js
export { add, subtract } from "./math.js";
export { PI, calculateCircumference } from "./geometry.js";
```

Now, you can import everything from the `index.js` module:

```javascript
// app.js
import { add, subtract, PI, calculateCircumference } from "./modules/index.js";
console.log(add(2, 3)); // Outputs: 5
console.log(subtract(5, 2)); // Outputs: 3
console.log(PI); // Outputs: 3.14159
console.log(calculateCircumference(10)); // Outputs: 62.8318
```

### Support

ESM are supported both in the browser and in Node.js. In the browser there’s a little trick however: **the script tag needs an attribute** **`type`** **with a value of** **`module`**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Example</title>
  </head>
  <body>
    <header>
        <h1>Website</h1>
      </div>
    </header>
    <main>
      <div id="output"></div>
    </main>
    <script type="module" src="app.js"></script>
  </body>
</html>
```

### Demo

[Fork and clone this GH repo to check the demo](https://github.com/WebDev-WBSCodingSchool/esm-demo) . Check out the `README.md` file for further explanation.

Deciding how to export and import things comes down to the particular library or framework you are working on. Some even go as far as enforcing conventions. If, however, you have control over it, we recommend named exports. The reason is that with named exports you need to import by that exact name, reducing the chances of messing things up!

Understanding default and named exports in ECMAScript Modules (ESM) is crucial for writing clean, modular, and maintainable JavaScript code. Default exports are great for exporting a single primary value from a module, while named exports allow for multiple exports that can be individually imported. Combining and re-exporting these can help you build well-organized and efficient applications. As you get more comfortable with these concepts, you’ll find it easier to manage and scale your projects.
