This is the **lecture demo for React events** (module 14 of your Intro to React course). It's a small single-page "Event Playground" that shows the three most common kinds of event: **click**, **change**, and **submit**. It has no state yet, so every handler just logs to the console or shows an alert. The matching lecture notes are in [../events.md](../events.md).

---

## 1. Project structure and tooling

```
08-events/
├── index.html         ← the one HTML page
├── package.json       ← dependencies and scripts
├── vite.config.js     ← build tool config
└── src/
    ├── main.jsx       ← entry point: mounts React
    ├── App.jsx        ← the component with all the event code
    └── App.css        ← pulls in Tailwind from a CDN
```

- **[package.json](package.json)**: the app depends on React 19 and react-dom. Vite and `@vitejs/plugin-react` are dev tools. Run `npm run dev` for the dev server and `npm run build` for a production build.
- **[vite.config.js](vite.config.js)**: turns on the React plugin, which handles JSX and hot reload.
- **[index.html](index.html)**: an empty `<div id="root">` plus `<script type="module" src="/src/main.jsx">`. React renders the whole UI into that div.
- **[src/main.jsx](src/main.jsx)**: `createRoot(...)` attaches React to `#root` and renders `<App />` inside `<StrictMode>`. StrictMode is a development helper that runs some extra checks; it doesn't change anything visible.
- **[src/App.css](src/App.css)**: imports **Tailwind v2 from a CDN**. That's why class names like `bg-gray-50`, `rounded`, and `hover:bg-red-700` work without any Tailwind setup. The comment explains the reason: Tailwind v4 has no prebuilt CSS file on a CDN.

---

## 2. The core idea: events are just functions

In plain HTML you'd write `onclick="doSomething()"`, which is a **string**. In React you write a **camelCase prop** and give it a **function reference**:

```jsx
<button onClick={handleClick}>   // ✅ pass the function
<button onClick={handleClick()}> // ❌ calls it during render
```

When the event happens, React calls your function and passes it an event object, usually named `e`.

---

## 3. The three demos in [App.jsx](src/App.jsx)

### a) Click event: [App.jsx:6-8](src/App.jsx#L6-L8)

```jsx
const handleClick = (e) => {
  console.log('Clicked button — SyntheticEvent:', e);
};
...
<button onClick={handleClick}>
```

Clicking the red button logs the event object. In DevTools it shows up as a **SyntheticEvent**, not a raw browser `MouseEvent`. React wraps native events so they have the same shape in every browser. You still get familiar properties like `e.target`, `e.type`, and `e.clientX`, and `e.nativeEvent` holds the original browser event.

### b) Change event: [App.jsx:11-13](src/App.jsx#L11-L13)

```jsx
const handleChange = (e) => {
  console.log(e.target.value);
};
...
<input onChange={handleChange} />
```

- `e.target` is the element that fired the event (the `<input>`), and `.value` is its current text.
- **React difference:** in React, `onChange` fires on **every keystroke**. In plain DOM, the `change` event only fires when the input loses focus. React's `onChange` behaves like the native `input` event.
- This input is **uncontrolled**: the browser stores its value and React only reads it. Once you learn `useState`, you'll usually store the value in state and pass it back with `value={...}`. That's called a *controlled input*.

### c) Submit event: [App.jsx:16-20](src/App.jsx#L16-L20)

```jsx
const handleSubmit = (e) => {
  e.preventDefault();
  const input = e.target.elements.message.value;
  alert(`Form submitted 🎉: ${input}`);
};
...
<form onSubmit={handleSubmit}>
  <input name="message" />
  <button type="submit">Submit form</button>
</form>
```

- **`onSubmit` goes on the `<form>`, not the button.** It fires whether you click the button or press Enter in the input.
- **`e.preventDefault()`** stops the browser's default behaviour, which is to send the form and **reload the page**. Without it the alert would flash and the page would refresh.
- **`e.target`** is the form here, because the form fired the event. `form.elements` gives you the form's fields by their `name`, so `name="message"` becomes `elements.message`, and `.value` reads the text. This is a handy way to read a form without any state.

---

## 4. The JSX layout

All three demos sit inside a centred white card (`<main>` → `<div>`). A few JSX details to notice:
- You write `className` instead of `class`, because `class` is a reserved word in JavaScript.
- `{/* ... */}` is how you comment inside JSX.
- The headings are only labels; all the work happens in the three handlers.

---

## 5. Things to try

1. Run `npm run dev`, open the browser console, and use each section.
2. Remove `e.preventDefault()` and submit the form. You'll see the page reload.
3. Change `onClick={handleClick}` to `onClick={handleClick()}` and watch it fire once when the page loads, not when you click.
4. Expand the logged SyntheticEvent and compare `e.target` with `e.currentTarget`, then look at `e.nativeEvent`.
5. Try an inline arrow function, which the notes mention for short one-liners: `onClick={() => console.log('hi')}`.

**Where this goes next:** these handlers only *log*. The next step in React is usually `useState`, where a handler updates state and React re-renders the UI. That's what makes events actually change what's on screen.
