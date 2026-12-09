# 📚 Fetch API: Intro
Welcome to our lecture on the Fetch API! Today, we're diving into a crucial part of modern web development that helps us interact with APIs over HTTP. We'll focus on three main interfaces: `fetch`, `Request`, and `Response`.

### Fetch API Overview

The Fetch API is a modern, promise-based (more on this later) way to make HTTP requests and handle responses. With fetch, you can easily request resources, send data, and handle responses—all while keeping your code straightforward and readable.

![[image.png]]

### Main Interfaces

### 1. Fetch

The `fetch` function is the primary way we make requests. It's a global function that returns a promise. Here's a simple example:

```javascript
fetch('https://api.example.com/data')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

In this example, we're fetching data from an API, converting the response to JSON, and logging it to the console.

### 2. Request

The `Request` interface represents a resource request. You can create a new request object using the `Request` constructor, which allows for more customization.

### 3. Response

The `Response` interface represents the response to a request. It provides methods to read the body content and check the response status.

### Interaction with APIs

We'll mainly use the Fetch API to interact with APIs over HTTP. These APIs are often RESTful, meaning they follow a set of principles to provide a consistent and predictable interface.

### RESTful Principles

RESTful APIs adhere to the following principles:

- **Uniform Interface**: A standard way to interact with the server, usually through HTTP methods like GET, POST, PUT, DELETE.
- **Stateless**: Each request from a client to a server must contain all the information needed to understand and process the request. The server does not store client context between requests.
- **Client-Server**: The client (usually our app) and the server (where the API runs) are separate entities. The client handles the user interface and user experience, while the server manages the data and business logic.
- **Cacheable**: Responses from the server can be cached by the client or intermediate proxies to improve performance.
- **Layered System**: The API can be composed of multiple layers, with each layer providing different functionality without exposing the underlying complexity.

### Client and Server

In our context, the client is where the request originates—typically our web application running in the user's browser. The server is where the API is hosted, handling requests and sending back responses. Understanding this separation helps us design better applications and debug issues more effectively.

### HTTP Status Codes

HTTP status codes are essential for understanding how your requests to a server are processed. They provide information about whether a request was successful, if there was an error, or if further action is needed. Here's an overview of the different ranges, from 100 to 500, of HTTP status codes

- **1xx: Informational Responses**
- **2xx: Successful Responses**
- **3xx: Redirection Messages**
- **4xx: Client Error Responses**
- **5xx: Server Error Responses**

[For a full and detailed list, refer to MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Status)

### Conclusion

That's a brief overview of the Fetch API and its main interfaces: `fetch`, `Request`, and `Response`. We'll be using these tools to interact with APIs, most often following RESTful principles, to build powerful web applications.