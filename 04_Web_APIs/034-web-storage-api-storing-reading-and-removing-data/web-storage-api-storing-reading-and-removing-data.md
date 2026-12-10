# 📚 Web Storage API: Storing, Reading and Removing Data

### Storing data

The Web Storage API allows you to store data on the client side. This can be done using two types of storage objects: `localStorage` and `sessionStorage`.

There's a caveat though, you can only save data as `string`, this is not the end of the world!

Through a process called serialisation, we can convert an object, including arrays, into a string. However, we want a very particular string format, enter JSON

**JSON (JavaScript Object Notation)**

JSON is a lightweight data interchange format that is easy for humans to read and write and easy for machines to parse and generate. In JavaScript, objects and arrays can be easily converted to JSON strings using `JSON.stringify`, and JSON strings can be parsed back into JavaScript objects using `JSON.parse`. As the name suggests, a JSON string that represents an object looks VERY similar to a native JavaScript object.

**Spread Operator and Preserving Array Contents**

The spread operator (`...`) in JavaScript allows an iterable, such as an array, to be expanded in places where zero or more arguments or elements are expected. This is useful for various purposes, such as copying arrays, merging arrays, or adding new elements to an array while preserving the existing contents.

### Reading data

To read data from `localStorage`, you use the `localStorage.getItem(key)` method.

This method retrieves the value associated with the specified key.

When dealing with serialized data (like JSON strings), you'll need to parse the string back into its original format using `JSON.parse()`.

### Removing data

To manage the data stored in `localStorage` or `sessionStorage`, you might need to remove specific items or clear all stored data. This can be done using the `removeItem` and `clear` methods.

### Methods Overview

1. **`removeItem(key)`**:
    - **Description**: Removes the key-value pair associated with the specified key.
    - **Usage**: This method takes one argument, the key of the item you want to remove.
    - **Example**: `localStorage.removeItem('myKey');`
2. **`clear()`**:
    - **Description**: Clears all key-value pairs stored in `localStorage`.
    - **Usage**: This method does not take any arguments.
    - **Example**: `localStorage.clear();`