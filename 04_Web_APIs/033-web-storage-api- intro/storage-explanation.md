# How localStorage and sessionStorage are defined and initialized

## The short answer: you don't create them, the browser does

`localStorage` and `sessionStorage` are never declared anywhere in [script.js](script.js). They are **built-in global objects** that the browser puts on `window` before your script runs, so `localStorage` is just shorthand for `window.localStorage`. Each one is a `Storage` object. Think of it as a small key-value store, and both have the same methods (`getItem`, `setItem`, `removeItem`, `clear`, `length`, `key`).

The only difference between them is **which store** the browser gives you:

- **`localStorage`**: one store per origin (protocol + domain + port, e.g. `http://127.0.0.1:5500`). It is saved to disk and survives closing the tab or the whole browser.
- **`sessionStorage`**: one store per origin **and per tab**. It survives a reload (the Reload button) but is deleted when you close the tab.

## How the script "initializes" its data

Storage only holds **strings**, so the script stores a whole array of tasks under one key as JSON. There is no setup step. The key simply doesn't exist until the first `setItem`.

### 1. Reading, with an empty array as the fallback ([script.js:29](script.js#L29))

```js
const previousData = JSON.parse(localStorage.getItem('localExample')) || [];
```

- On the very first click, `'localExample'` doesn't exist, so `getItem` returns `null`.
- `JSON.parse(null)` returns `null`, and `null || []` gives `[]`.
- That `|| []` is the real initialization: "if nothing is stored yet, start with an empty list."

### 2. Writing the old list plus the new task ([script.js:31](script.js#L31))

```js
localStorage.setItem('localExample', JSON.stringify([...previousData, task]));
```

- `[...previousData, task]` makes a new array with the new task at the end.
- `JSON.stringify` turns it into a string like `'["Fix the bugs","Design"]'`.
- `setItem` creates the key the first time and overwrites it after that.

The sessionStorage button ([script.js:42-47](script.js#L42-L47)) does exactly the same thing under the key `'sessionExample'`.

### 3. Restoring on page load ([script.js:55-77](script.js#L55-L77))

The IIFE (a function that runs immediately) reads each key with the same `|| []` fallback and creates one `<li>` per stored task. This is why the lists come back after you click Reload.

## A bug in the session part

At [script.js:69](script.js#L69), the restore code reads the wrong key:

```js
JSON.parse(sessionStorage.getItem('localExample')) || [];
```

The button saves under `'sessionExample'`, but this line reads `'localExample'` from sessionStorage, which never exists. So the red list is always empty after a reload. Changing it to `'sessionExample'` fixes it.

## Tip

In DevTools, open **Application → Storage → Local Storage / Session Storage** to watch the keys appear and change as you click.
