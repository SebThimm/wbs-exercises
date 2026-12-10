# 📚 Web Storage API: Intro

The Web Storage API provides mechanisms by which browsers can store key-value pairs on the client side for a given domain. This API is comprised of two main storage objects: **`window.localStorage`** and **`window.sessionStorage`**. Both provide a simple way to store data, but they differ in scope and lifetime of the data.

### **window.localStorage**

- **Scope**: Data is stored per origin (protocol + domain + port) and is accessible across all pages under the same origin.
- **Lifetime**: Data persists even after the browser is closed and reopened.
- **Use Case**: Ideal for storing long-term data like user settings, preferences, or any state that should persist beyond a single session.

### **window.sessionStorage**

- **Scope**: Data is stored per origin and per window (or tab). Data from different tabs or windows is not shared, even if they are from the same origin.
- **Lifetime**: Data is available only for the duration of the page session. Once the tab or window is closed, the data is cleared.
- **Use Case**: Suitable for storing temporary data specific to a particular window or tab session, such as form inputs during a multi-step form process.

### **Methods and Properties**

### **length**

- **Description**: Returns the number of data items stored.

### **key(index)**

- **Description**: Returns the name of the nth key in the storage.
- **Parameters**:
    - **`index`**: The index of the key to get the name of.

### **getItem(keyName)**

- **Description**: Returns the value associated with the given key.
- **Parameters**:
    - **`keyName`**: The name of the key whose value you want to retrieve.

### **setItem(keyName, keyValue)**

- **Description**: Adds a new key-value pair or updates the value of an existing key.
- **Parameters**:
    - **`keyName`**: The name of the key you want to create/update.
    - **`keyValue`**: The value you want to assign to the key.

### **removeItem(keyName)**

- **Description**: Removes the key-value pair with the given key.
- **Parameters**:
    - **`keyName`**: The name of the key you want to remove.

### **clear**

- **Description**: Clears all key-value pairs from the storage.