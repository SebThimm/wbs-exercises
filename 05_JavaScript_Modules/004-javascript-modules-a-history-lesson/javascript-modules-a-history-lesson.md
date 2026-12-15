# 📖 JS modules: a history lesson

This week’s project requires two separate JavaScript files, with scripts that don’t communicate with each other or reuse parts of each other but what if we actually want to do that? As we know JavaScript is a powerful language that’s been around for decades, evolving from simple scripts for web pages to a versatile tool for building complex applications. One key development in this evolution is the introduction of modules.

### Why Break Applications into Modules?

Imagine working on a huge jigsaw puzzle without being able to see the box. That’s what building a large application without modules can feel like—overwhelming and chaotic. Here are a few reasons why breaking applications into modules makes life easier:

- **Organized Code**: Modules allow you to divide your code into smaller, manageable chunks. Each module typically handles a specific part of your application, making your code cleaner and more organized.
- **Reusability**: Once a module is written, it can be reused across different parts of your application, or even in different projects. This saves time and effort because you don’t have to write the same code twice.
- **Maintainability**: When your code is modular, it’s easier to find and fix bugs. If there’s an issue in one part of your application, you can often isolate it to a specific module.
- **Scalability**: As your application grows, having a modular structure allows you to add new features without disrupting existing functionality.

### The Early Days: Lack of Official Module Specification

In the early days of JavaScript, there was no official way to create modules. Developers had to come up with their own solutions, which led to various patterns and conventions. This lack of standardisation made it difficult to share and reuse code across different projects.

To address this, two primary module systems emerged from the community: CommonJS and Asynchronous Module Definition (AMD).

### CommonJS: The Node.js Standard

CommonJS was created for server-side JavaScript environments, like Node.js. It introduced a simple way to export and import modules. Here’s a quick example:

**Exporting a module (math.js)**:

```javascript
// math.js
module.exports = {
  add: function (a, b) {
    return a + b;
  },
};
```

**Importing a module (app.js)**:

```javascript
// app.js
const math = require("./math");
console.log(math.add(2, 3)); // Outputs: 5
```

CommonJS made it easy to include dependencies, paving the way for large-scale Node.js applications.

### AMD: Asynchronous Module Definition

AMD was designed for the browser, where loading speed and efficiency are crucial. It allows modules to be loaded asynchronously, meaning they can be fetched while other parts of the application continue to run. RequireJS is a popular implementation of AMD. Here’s how it looks:

**Defining a module (math.js)**:

```javascript
// math.js
define(function () {
  return {
    add: function (a, b) {
      return a + b;
    },
  };
});
```

**Using a module (app.js)**:

```javascript
// app.js
require(["math"], function (math) {
  console.log(math.add(2, 3)); // Outputs: 5
});
```

AMD is great for web applications where you want to load scripts on demand.

### ECMAScript Modules (ESM): The Modern Standard

Finally, the official module system was introduced in ECMAScript 2015 (ES6), called ECMAScript Modules (ESM). This brought a native way to use modules in both browsers and Node.js. The syntax is clean and straightforward:

**Exporting a module (math.js)**:

```javascript
// math.js
export function add(a, b) {
  return a + b;
}
```

**Importing a module (app.js)**:

```javascript
// app.js
import { add } from "./math.js";
console.log(add(2, 3)); // Outputs: 5
```

ESM has quickly become the standard for modern JavaScript development due to its simplicity and built-in support across environments.

### Conclusion

Breaking applications into modules is like organizing your toolbox—each tool has its place, and you can find and use what you need efficiently. With the evolution from no module specification to CommonJS, AMD, and now ESM, JavaScript has grown into a language capable of handling complex, large-scale applications with ease. So, as you dive into JavaScript development, embrace modules and enjoy the structured, scalable, and maintainable code you’ll be able to create.
